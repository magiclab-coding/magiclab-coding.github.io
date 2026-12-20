(()=>{var jp=Object.create;var _l=Object.defineProperty;var Zp=Object.getOwnPropertyDescriptor;var Jp=Object.getOwnPropertyNames;var Kp=Object.getPrototypeOf,Qp=Object.prototype.hasOwnProperty;var em=(n,e,t)=>e in n?_l(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var tm=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var ns=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var nm=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Jp(e))!Qp.call(n,r)&&r!==t&&_l(n,r,{get:()=>e[r],enumerable:!(i=Zp(e,r))||i.enumerable});return n};var ch=(n,e,t)=>(t=n!=null?jp(Kp(n)):{},nm(e||!n||!n.__esModule?_l(t,"default",{value:n,enumerable:!0}):t,n));var uh=(n,e,t)=>em(n,typeof e!="symbol"?e+"":e,t);var Tl=ns(nr=>{"use strict";Object.defineProperty(nr,"__esModule",{value:!0});nr.loop=nr.conditional=nr.parse=void 0;var pm=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(o){return n(e,o,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};nr.parse=pm;var mm=function(e,t){return function(i,r,s,o){t(i,r,s)&&o(i,e,r,s)}};nr.conditional=mm;var gm=function(e,t){return function(i,r,s,o){for(var a=[],l=i.pos;t(i,r,s);){var c={};if(o(i,e,r,c),i.pos===l)break;l=i.pos,a.push(c)}return a}};nr.loop=gm});var Cl=ns(an=>{"use strict";Object.defineProperty(an,"__esModule",{value:!0});an.readBits=an.readArray=an.readUnsigned=an.readString=an.peekBytes=an.readBytes=an.peekByte=an.readByte=an.buildStream=void 0;var vm=function(e){return{data:e,pos:0}};an.buildStream=vm;var wh=function(){return function(e){return e.data[e.pos++]}};an.readByte=wh;var xm=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};an.peekByte=xm;var ko=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};an.readBytes=ko;var ym=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};an.peekBytes=ym;var _m=function(e){return function(t){return Array.from(ko(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};an.readString=_m;var bm=function(e){return function(t){var i=ko(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};an.readUnsigned=bm;var Mm=function(e,t){return function(i,r,s){for(var o=typeof t=="function"?t(i,r,s):t,a=ko(e),l=new Array(o),c=0;c<o;c++)l[c]=a(i);return l}};an.readArray=Mm;var Sm=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},wm=function(e){return function(t){for(var i=wh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(o,a){var l=e[a];return l.length?o[a]=Sm(r,l.index,l.length):o[a]=r[l.index],o},{})}};an.readBits=wm});var Eh=ns(Vo=>{"use strict";Object.defineProperty(Vo,"__esModule",{value:!0});Vo.default=void 0;var ir=Tl(),wt=Cl(),zo={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,o=(0,wt.readByte)()(e);o!==t&&o;o=(0,wt.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;i.push((0,wt.readBytes)(a)(e)),s+=a;break}i.push((0,wt.readBytes)(o)(e)),s+=o}for(var l=new Uint8Array(s),c=0,u=0;u<i.length;u++)l.set(i[u],c),c+=i[u].length;return l}},Em=(0,ir.conditional)({gce:[{codes:(0,wt.readBytes)(2)},{byteSize:(0,wt.readByte)()},{extras:(0,wt.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,wt.readUnsigned)(!0)},{transparentColorIndex:(0,wt.readByte)()},{terminator:(0,wt.readByte)()}]},function(n){var e=(0,wt.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),Am=(0,ir.conditional)({image:[{code:(0,wt.readByte)()},{descriptor:[{left:(0,wt.readUnsigned)(!0)},{top:(0,wt.readUnsigned)(!0)},{width:(0,wt.readUnsigned)(!0)},{height:(0,wt.readUnsigned)(!0)},{lct:(0,wt.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,ir.conditional)({lct:(0,wt.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,wt.readByte)()},zo]}]},function(n){return(0,wt.peekByte)()(n)===44}),Tm=(0,ir.conditional)({text:[{codes:(0,wt.readBytes)(2)},{blockSize:(0,wt.readByte)()},{preData:function(e,t,i){return(0,wt.readBytes)(i.text.blockSize)(e)}},zo]},function(n){var e=(0,wt.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),Cm=(0,ir.conditional)({application:[{codes:(0,wt.readBytes)(2)},{blockSize:(0,wt.readByte)()},{id:function(e,t,i){return(0,wt.readString)(i.blockSize)(e)}},zo]},function(n){var e=(0,wt.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),Rm=(0,ir.conditional)({comment:[{codes:(0,wt.readBytes)(2)},zo]},function(n){var e=(0,wt.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),Pm=[{header:[{signature:(0,wt.readString)(3)},{version:(0,wt.readString)(3)}]},{lsd:[{width:(0,wt.readUnsigned)(!0)},{height:(0,wt.readUnsigned)(!0)},{gct:(0,wt.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,wt.readByte)()},{pixelAspectRatio:(0,wt.readByte)()}]},(0,ir.conditional)({gct:(0,wt.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,ir.loop)([Em,Cm,Rm,Am,Tm],function(n){var e=(0,wt.peekByte)()(n);return e===33||e===44})}],Im=Pm;Vo.default=Im});var Ah=ns(Ho=>{"use strict";Object.defineProperty(Ho,"__esModule",{value:!0});Ho.deinterlace=void 0;var Lm=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(f,d){var g=e.slice(d*t,(d+1)*t);i.splice.apply(i,[f*t,t].concat(g))},o=[0,4,2,1],a=[8,8,4,2],l=0,c=0;c<4;c++)for(var u=o[c];u<r;u+=a[c])s(u,l),l++;return i};Ho.deinterlace=Lm});var Th=ns(Go=>{"use strict";Object.defineProperty(Go,"__esModule",{value:!0});Go.lzw=void 0;var Dm=function(e,t,i){var r=4096,s=-1,o=i,a,l,c,u,h,f,d,T,g,y,U,p,F,X,S,_,m=new Array(i),w=new Array(r),b=new Array(r),E=new Array(r+1);for(p=e,l=1<<p,h=l+1,a=l+2,d=s,u=p+1,c=(1<<u)-1,g=0;g<l;g++)w[g]=0,b[g]=g;var U,T,R,F,X,_,S;for(U=T=R=F=X=_=S=0,y=0;y<o;){if(X===0){if(T<u){U+=t[S]<<T,T+=8,S++;continue}if(g=U&c,U>>=u,T-=u,g>a||g==h)break;if(g==l){u=p+1,c=(1<<u)-1,a=l+2,d=s;continue}if(d==s){E[X++]=b[g],d=g,F=g;continue}for(f=g,g==a&&(E[X++]=F,g=d);g>l;)E[X++]=b[g],g=w[g];F=b[g]&255,E[X++]=F,a<r&&(w[a]=d,b[a]=F,a++,(a&c)===0&&a<r&&(u++,c+=a)),d=f}X--,m[_++]=E[X],y++}for(y=_;y<o;y++)m[y]=0;return m};Go.lzw=Dm});var Rh=ns(rr=>{"use strict";Object.defineProperty(rr,"__esModule",{value:!0});rr.decompressFrames=rr.decompressFrame=rr.parseGIF=void 0;var Um=km(Eh()),Nm=Tl(),Fm=Cl(),Om=Ah(),Bm=Th();function km(n){return n&&n.__esModule?n:{default:n}}var zm=function(e){var t=new Uint8Array(e);return(0,Nm.parse)((0,Fm.buildStream)(t),Um.default)};rr.parseGIF=zm;var Vm=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];i[s]=a[0],i[s+1]=a[1],i[s+2]=a[2],i[s+3]=o!==e.transparentIndex?255:0}return i},Ch=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,Bm.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,Om.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),i&&(a.patch=Vm(a)),a};rr.decompressFrame=Ch;var Hm=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return Ch(i,e.gct,t)})};rr.decompressFrames=Hm});var im={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},rm={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function bl(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&rm[r],o=s?5:3,a=s||im[r];if(!a)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(a,l=>Array.from({length:o},(c,u)=>+l>>o-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(o=>[...o[s],0]).slice(0,-1))}function hh(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,o)=>Array.from({length:e},(a,l)=>n[o-r]?.[l-i]||0))}function sm(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),o=[],a=u=>u.toFixed(3)+" mm";i<e-1e-8&&o.push("Tabique axial "+a(i)),r<e-1e-8&&o.push("Tabique transversal "+a(r)),s<t-1e-8&&o.push("Abertura peque\xF1a "+a(s));let l=0,c=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let h=1;h<=16;h++){let f=n.radius*h/17,d=Math.sqrt(n.radius**2-f**2),g=u.cuts.filter(y=>Math.abs((y.axialSlope||0)*f)<=n.slot/2).map(y=>y.z+f*y.slope).filter(y=>Math.abs(y)<d+n.width/2).sort((y,p)=>y-p);for(let y=1;y<g.length;y++){let p=g[y]-g[y-1]-n.width;p>1e-6&&(c++,p<e-1e-8&&l++)}}return l&&o.push("Secciones interiores bajo el l\xEDmite en "+l+" de "+c+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&o.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||o.push("Matriz sin perforaciones"),{messages:o,thin:l,axial:i,transverse:r,detail:s}}function dh(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";n("machine").insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function fh(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:o}=sm(e,t,i),a=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=a,n("buildReport").classList.toggle("warning",!!r.length);let l=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+o.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=l,n("exportAdvice").textContent=a+". "+l}var Di={magic:"0.9.0",digital:"0.8.0",video:"0.7.0",picture:"0.7.0",poem:"0.7.0",calendar:"0.7.0",ring:"0.8.0",engine:"0.5.0",custom:"0.7.0",planar:"0.8.0",shadow:"0.2.0"};var am={planar:"Dos m\xE1scaras independientes con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},He=n=>document.getElementById(n),lm={custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},ph=n=>lm[n]||"Sun"+n[0].toUpperCase()+n.slice(1),mh=[[/matriz|medidas/i,"El di\xE1metro fija el paso entre filas. M\xE1s filas reducen el espacio disponible. El tabique m\xEDnimo limita la abertura y puede exigir mayor di\xE1metro."],[/evaluar|diagnóstico/i,"Compara el objetivo y la luz que alcanza cada celda. El rojo identifica luz par\xE1sita y el naranja, se\xF1al insuficiente."],[/receptor/i,"El radio y la altura cambian d\xF3nde se recoge la proyecci\xF3n. Comprueba los rayos perdidos y la luz bloqueada antes de grabar."],[/mecánica/i,"Elige piezas y holguras para el montaje. Comprueba los ajustes en despiece y contrasta las medidas con una probeta."],[/secuenciador/i,"Secuencia reparte los estados alrededor de la hora central. Puntual asigna una fecha y una hora solar a cada dibujo. Aplica para perforar la matriz."],[/biblioteca|archivo/i,"Guarda los par\xE1metros antes de experimentar. Importar recupera el dise\xF1o y los dibujos. Un JSON de secuencia solo contiene el programa."],[/lugar|ubicación|sol y ubicación/i,"La latitud cambia la trayectoria. Longitud, fecha y huso horario determinan la diferencia entre hora civil y solar."],[/canal/i,"Selecciona fila y columna para examinar los t\xFAneles. Cegar una salida permite localizar su contribuci\xF3n a la imagen."],[/inscrip|trazado|grabado/i,"Ajusta l\xEDneas, textos y marcas sobre la superficie de lectura. Revisa la escala y las interferencias en el desarrollo plano."],[/óptica|aro/i,"El orificio define el haz. Una abertura grande facilita encontrarlo y ensancha el punto. La posici\xF3n estacional desplaza la lectura."]],cm=`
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
h1:has(#variant){display:flex;flex-wrap:wrap;align-items:center;gap:8px}
h1 .local-tabs{display:flex;flex-wrap:wrap;margin:0;padding:0;gap:4px}
h1 :is(.local-tabs button,#reference,#defaults){font:500 14px system-ui;min-height:36px;margin:0;padding:6px 10px}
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
`;function um(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector("aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let l=()=>r?n.querySelector("aside").offsetWidth:t.offsetHeight;function c(h,f=!0){let d=Math.round(Math.max(r?310:240,Math.min(h,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",d+"px"):t.style.setProperty("height",d+"px","important"),s.setAttribute("aria-valuenow",d),f&&localStorage.setItem(a,d)}let u=()=>{+localStorage.getItem(a)&&c(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=h=>{if(h.target!==s)return;h.preventDefault(),s.setPointerCapture(h.pointerId);let f=l(),d=r?h.clientX:h.clientY;s.onpointermove=g=>c(f+(r?d-g.clientX:g.clientY-d)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=h=>{h.key.startsWith("Arrow")&&(h.preventDefault(),c(l()+(/Left|Down/.test(h.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function Ml(n,e,t,i){let r=n==="ring",s=He(r?"stage":"viewport"),o=He(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:cm})),um(document.querySelector(r?".workspace":"main"),s,r?s:o),He("reset").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 12V5a1.5 1.5 0 013 0v6-8a1.5 1.5 0 013 0v8-6a1.5 1.5 0 013 0v7-4a1.5 1.5 0 013 0v8q0 6-7 6-4 0-6-4l-4-7q1-3 5 1Z"/></svg></button>');function a(){He("follow")?.getAttribute("aria-pressed")==="true"&&He("follow").click()}He("pan").onclick=()=>{let P=He("pan").getAttribute("aria-pressed")!=="true";He("pan").setAttribute("aria-pressed",P),o.style.cursor=P?"move":"grab",P&&a()},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let l=He("infobox"),c=He("working");c.querySelector("button").onclick=t;function u(P,L){l.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+L,l.querySelector("h2").textContent=P,l.querySelector("button").onclick=()=>l.close(),l.showModal()}let h=r?"guia.html":new URL("guia.html?instrument="+n,e).href;function f(){for(let P of document.querySelectorAll("aside summary,#orn summary")){if(P.querySelector(".infoBtn"))continue;let L=P.textContent.trim(),B=document.createElement("button");B.className="infoBtn",B.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v2"/></svg>',B.setAttribute("aria-label","Informaci\xF3n \xB7 "+L),B.onclick=H=>{H.preventDefault(),H.stopPropagation();let re=[...P.parentNode.querySelectorAll("label")].filter(ue=>!ue.closest("[hidden]")).map(ue=>ue.firstChild?.textContent.trim()).filter(Boolean).slice(0,6),ee=mh.findIndex(([ue])=>ue.test(L));u(L,'<svg viewBox="0 0 300 108" fill="none" stroke="currentColor" stroke-width="2"><path d="'+(ee===2?"M85 34Q150 134 215 34":ee===9?"M100 48a50 43 0 1 1 100 0a50 43 0 1 1-100 0":"M100 21h100v42H100z M120 21v42M140 21v42M160 21v42M180 21v42")+'"/><path stroke-dasharray="4 4" d="M40 95H260"/><path d="M100 1L190 95" stroke-width="4"><animateTransform attributeName="transform" type="rotate" values="-20 150 51;25 150 51;-20 150 51" dur="5s" repeatCount="indefinite"/></path></svg><p></p><small></small><p><a href="'+h+'">Manual \xB7 '+ph(n)+"</a></p>"),l.querySelector("p").textContent=ee===0&&document.body.dataset.family==="planar"?"Separar las l\xE1minas distancia las ventanas. Un espesor alto bloquea los rayos oblicuos. Comprueba las fugas en Diagn\xF3stico de lectura.":mh[ee]?.[1]||"Ajusta los par\xE1metros y comprueba su efecto en el modelo antes de exportar.",l.querySelector("small").textContent=re.join(" \xB7 ")},P.append(B)}}f(),new MutationObserver(f).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",P=>P.target.classList.add("modified"));let d=document.createElement("div");d.id="history",(r?document.querySelector(".left"):He("render").parentElement).append(d);function g(P){d.replaceChildren();for(let L of["magic",...P?["planar"]:[],n,...r?[]:["engine"]]){let B=document.createElement("button"),H="read."+L,re=ph(L)+" "+Di[L];B.textContent=re+(localStorage.getItem(H)===Di[L]?"":" \u2022"),B.onclick=()=>{localStorage.setItem(H,Di[L]),B.textContent=re,u(re,"<p>"+(Di[L]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+am[L]+"</p><a href='"+new URL("changelog.html#"+L,e)+"'>Historial completo</a>")},d.append(B)}}g(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(P=>P.json()).then(P=>{if(P[n]!==Di[n]){let L=document.createElement("button");L.textContent="Actualizar a "+P[n],L.onclick=()=>location.reload(),d.append(L)}}).catch(()=>{});let y=document.createElement("a");if(y.textContent="Cuaderno de uso \xB7 PDF",y.href=h+"#pdf",r?He("outputs").before(y):He("files").append(y),r)return;let p=P=>He(P).closest("label");for(let P of["finish","lockD","lockW","tracking","trim","offset","lift"])p(P).hidden=!0;He("dial").hidden=!0;let m=document.createElement("div");m.className="pair",He("matrix").querySelector("summary").after(m),m.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(p)),m.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let w=!1,b=!1,E=1;function U(P,L){let B=document.createElement("button");B.className="lock",B.type="button";function H(){let re=L?He(L).value==="yes":P==="lengthMm"?w:b;B.title=(re?"Desbloquear ":"Bloquear ")+(P==="mx"?"proporciones":p(P).firstChild.textContent),B.setAttribute("aria-label",B.title),B.setAttribute("aria-pressed",re);let ee=P==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(re?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):re?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";B.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+ee+'"/></svg>'}return B.onclick=re=>{re.preventDefault(),L?He(L).value=He(L).value==="yes"?"no":"yes":P==="lengthMm"?w=!w:(b=!b,E=+He("mx").value/+He("my").value),H(),L&&He(L).dispatchEvent(new Event("change",{bubbles:!0}))},He(P).before(B),H(),H}let T=[U("diam","lockD"),U("width","lockW"),U("lengthMm"),U("mx")];for(let P of["mx","my"])He(P).addEventListener("change",()=>{b&&(P==="mx"?He("my").value=Math.round(He("mx").value/E):He("mx").value=Math.round(He("my").value*E))},!0);He("lengthMm").onchange=()=>{w=!0,T[2]()},He("ratio").step="any",He("trim").disabled=!1;let R=He("align").parentElement;He("matrix").append(R);for(let[P,L]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let B=He(P);B.hidden=!1,B.title=B.textContent,B.setAttribute("aria-label",B.title),B.textContent=L}s.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Posici\xF3n del instrumento</summary><button id="axisReset">Restaurar posici\xF3n</button><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');let F=document.createElement("div");F.className="axisActions",He("axes").querySelector("summary").after(F),F.append(He("axisReset"),He("tiltAuto"));function X(){He("needle").setAttribute("transform","rotate("+He("trim").value+" 85 42)"),He("tiltAuto").setAttribute("aria-pressed",He("tracking").value==="auto");for(let P of["trim","offset","lift"]){let L=He(P).value;He(P+"Range").value=L,He(P+"Num").textContent=L+(P==="lift"?" mm":"\xB0")+(P==="offset"?" \xB7 "+(+L*4).toFixed(1)+" min":"")}}for(let[P,L]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let B=He(P);He("axes").insertAdjacentHTML("beforeend","<label>"+L+' <b id="'+P+'Num"></b><input type="range" min="'+B.min+'" max="'+B.max+'" step="'+(P==="lift"?1:.1)+'" id="'+P+'Range"></label>');let H=He(P+"Range");H.oninput=()=>{B.value=H.value,P==="trim"&&(He("tracking").value="manual"),X(),i()},H.onchange=()=>B.dispatchEvent(new Event("change",{bubbles:!0}))}He("axes").querySelector("svg").setAttribute("viewBox","0 -24 170 78");let _=document.createElement("div");_.className="axisGrid",_.append(...He("axes").querySelectorAll("label")),He("axes").append(_),s.after(He("axes")),He("axisReset").onclick=()=>{for(let P of["trim","offset","lift"])He(P).value=He(P).defaultValue;He("tracking").value="auto",X(),He("reset").click(),He("align").click()},He("tiltAuto").title="Ajustar la inclinaci\xF3n a la fecha",He("tiltAuto").onclick=()=>He("align").click(),document.querySelector("aside").prepend(He("matrix"),He("sequence"));let S=[He("matrix"),He("panel"),document.querySelector("#matrix")];S[2]=[...document.querySelectorAll("aside details")].find(P=>/Mecánica/.test(P.querySelector("summary")?.textContent))||S[0],S.forEach((P,L)=>{for(let B of["pointerenter","pointerleave"])P.addEventListener(B,()=>o.dispatchEvent(new CustomEvent("part",{detail:B==="pointerenter"?L:-1})))}),o.addEventListener("pick",P=>{let L=S[P.detail];L.open=!0,L.scrollIntoView({block:"nearest"}),L.classList.add("lit"),setTimeout(()=>L.classList.remove("lit"),1300)});let Y;return{profile(P,L){n=P,h=new URL("guia.html?instrument="+n+(L?"&family=planar":""),e).href,y.href=h+"#pdf",g(L),b=w=!1;for(let B of["diam","ratio","lengthMm"])p(B).hidden=L;p("width").querySelector("button").hidden=L;for(let B of["machine","exportKit","fit","auto","reviewLimits"])He(B).hidden=L;He("plates").hidden=!L},dimensions(P){if(w){let L=+He("diam").value,B=(He("lengthMm").value-.22*L)*100*P.length/(P[0].length*L*.68*.96);if(B<45||B>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");He("ratio").value=B}},sync(P){T.forEach(L=>L()),X(),He("resolution").value==="native"&&(He("mx").value=P.cols,He("my").value=P.rows),He("lengthMm").value=P.length.toFixed(5),He("dims").textContent=(P.planar?P.height.toFixed(1):" \xD8 "+P.radius*2)+" \xD7 "+P.length.toFixed(1)+" mm",He("dimensions").textContent+=" \xB7 Paso "+P.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(P.pitch-P.width).toFixed(3)+" mm"},busy(P,L=!0){c.querySelector("button").hidden=!L,clearInterval(Y);let B=performance.now();c.hidden=!1;function H(){c.firstChild.textContent=P+" \xB7 "+((performance.now()-B)/1e3).toFixed(1)+" s"}H(),Y=setInterval(H,200)},idle(){clearInterval(Y),c.hidden=!0}}}He("stage")&&He("canvas")&&Ml("ring",new URL("/sunmagic/",location.href));var hm=Math.PI/180,{sin:js,cos:Zs,tan:hb,atan2:db,asin:fb,max:pb,min:mb,abs:gb}=Math;function jt(n){let e=Date.parse(n+"T12:00Z"),t=new Date(e).getUTCFullYear(),i=Date.UTC(t,0,1,12),r=2*Math.PI*(e-i)/(Date.UTC(t+1,0,1,12)-i);return(.006918-.399912*Zs(r)+.070257*js(r)-.006758*Zs(2*r)+907e-6*js(2*r)-.002697*Zs(3*r)+.00148*js(3*r))/hm}function Js(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(n+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),l=229.18*(75e-6+.001868*Zs(a)-.032077*js(a)-.014615*Zs(2*a)-.040849*js(2*a)),c=new Date(o+Math.round(e-4*t-l)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(c)}var er=Math.PI/180,{sin:Ks,cos:Qs,tan:dm,sqrt:gh,abs:Sl,min:eo,max:Cr}=Math;function Fo(n,e,t){let i=t*er,r=Qs(i),s=Ks(i),o=(e+1)%3,a=(e+2)%3,l=[...n];return l[o]=r*n[o]-s*n[a],l[a]=s*n[o]+r*n[a],l}function Rr(n,e,t,i,r,s=!1,o=0){let a=(t-720)/4,l=e*er,c=Fo(Fo([Ks(l),Qs(l),0],0,-a),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+o],[2,n]],h=d=>u.reduce((g,[y,p])=>Fo(g,y,p),d),f=d=>u.reduceRight((g,[y,p])=>Fo(g,y,-p),d);return{world:c,forward:h,inverse:f,local:f(c),alt:Math.asin(eo(1,Cr(-1,c[1])))/er}}function wl(n,e,t,i,r=!1,s=-1){let o=n[0].length,a=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(g=>g.length!==o||g.some(y=>y.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let l=e*1.36/o,c=l*.96,u=c*.85,h=a*c+e*.44,f=Array.from({length:a},(g,y)=>({x:(y-(a-1)/2)*c,cuts:[]})),d=[];for(let g=0;g<o;g++)for(let y=0;y<a;y++){let p=f[y],m=(g-(o-1)/2)*l,w=g*a+y;d.push({id:w,x:p.x,z:m,col:y}),w!==s&&n.forEach((b,E)=>{b[g][y]&&p.cuts.push({z:m,slope:dm((E-(n.length-1)/2)*(r?23.44:-i/4)*er),id:w,k:E})})}return{rows:o,cols:a,columns:f,cells:d,radius:e,width:t,slot:u,length:h,pitch:l,axial:c,frames:n,block:s}}function to(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,l=(gh((1+o*o)*n.radius*n.radius-a*a)-o*a)/(1+o*o);if(n.directions)return fm(n,e.x+i,a,s,o,l);let c=Sl(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/Sl(s),u=0,h=[];for(let d of n.columns[e.col].cuts){let g=o-d.slope,y=d.z-a-n.width/2,p=y+n.width;if(Sl(g)<1e-10){y<=0&&p>=0&&h.push([0,l]);continue}let m=eo(y/g,p/g),w=Cr(y/g,p/g);w>=0&&m<=l&&h.push([m,w])}h.sort((d,g)=>d[0]-g[0]);for(let[d,g]of h)if(d>u+1e-8||(u=Cr(u,g),u>=l))break;let f=eo(l,c,u);return{open:f>=l-1e-8,end:f}}function fm(n,e,t,i,r,s){let o=[];for(let l of n.columns)for(let c of l.cuts){let u=0,h=s,f=i-c.axialSlope,d=r-c.slope,g=l.x-e,y=c.z-t;if(Math.abs(f)<1e-10){if(Math.abs(g)>n.slot/2)continue}else{let p=g/f,m=n.slot/2/Math.abs(f);if(u=Cr(u,p-m),h=eo(h,p+m),u>h)continue}if(Math.abs(d)<1e-10){if(Math.abs(y)>n.width/2)continue}else{let p=y/d,m=n.width/2/Math.abs(d);if(u=Cr(u,p-m),h=eo(h,p+m),u>h)continue}if(u===0&&h>=s)return{open:!0,end:s};o.push([u,h])}o.sort((l,c)=>l[0]-c[0]);let a=0;for(let[l,c]of o){if(l>a+1e-8)break;a=Cr(a,c)}return{open:a>=s-1e-8,end:a}}function vh(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,o]=e[i.k];i.slope=o/s,i.axialSlope=r/s}return n.directions=e,n}function Pr(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,o=[0,r/s,-i/s],a=[-s,t*i/s,t*r/s];return Array.from({length:e},(l,c)=>{let u=2.39996323*c,h=Math.tan(.266*er)*gh(c/e);return n.map((f,d)=>f+h*(o[d]*Qs(u)+a[d]*Ks(u)))})}function xh(n,e,t,i=!0){let r=Pr(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,l=0,c=0,u=0,h=n.frames[t]?.flat()??[];return{flux:n.cells.map(d=>{let g=0;if(e.alt>0)for(let p of r)for(let[m,w]of s)to(n,d,p,m*n.slot,w*n.width).open&&g++;let y=g/(r.length*s.length);return h[d.id]?(o++,a+=y,y<.25&&c++):(l=Cr(l,y),y>=.25&&u++),y}),signal:a/(o||1),leak:l,ghosts:u,lost:c}}function yh(n,e){let t=n*er,i=e*er,r=Ks(t)*Ks(i),s=Qs(t)*Qs(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/er*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function tr(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}function Ir(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function El(n,e,t){let i=(n.frames.length-1)/2,r=Ir(e,i*t),s=n.frames.map((o,a)=>{let[l,c,u]=Rr(0,e,720+(a-i)*t,720,r).local;return u/c});for(let o of n.columns)for(let a of o.cuts)a.slope=s[a.k];return n}function Al(n,e,t){let i=[],r=[],s=new Map,o=new Map;function a(f,d){let g=f+","+d;return s.has(g)||(s.set(g,i.length),i.push([f,d,0],[f,d,t])),s.get(g)}let l=n[e],c=(f,d)=>f-d,u=[...new Set([0,n.height,...l.flatMap(f=>[f.y,f.y+f.h])])].sort(c),h=u.map(f=>[0,...l.filter(d=>d.y===f||d.y+d.h===f).flatMap(d=>[d.x,d.x+d.w]),n.length].sort(c));for(let f=1;f<u.length;f++){let d=u[f-1],g=u[f],y=[0,...l.filter(p=>p.y<=d&&p.y+p.h>=g).flatMap(p=>[p.x,p.x+p.w]),n.length].sort(c);for(let p=0;p<y.length;p+=2){let m=y[p],w=y[p+1],b=T=>h[T].filter(R=>R>=m&&R<=w).map(R=>a(R,u[T])),E=[...b(f-1),...b(f).reverse()],U=a((m+w)/2,(d+g)/2);E.forEach((T,R)=>{let F=E[(R+1)%E.length];r.push([F,T,U],[T+1,F+1,U+1]),o.delete(F+","+T)||o.set(T+","+F,[T,F])})}}for(let[f,d]of o.values())r.push([f,d,d+1],[f,d+1,f+1]);return{vertices:i,faces:r}}function bi({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,l]=s.map(d=>n[d]),c=a.map((d,g)=>d-o[g]),u=l.map((d,g)=>d-o[g]),h=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],f=Math.hypot(...h);if(!f)throw Error("Tri\xE1ngulo degenerado");for(let d of[...h.map(g=>g/f),...o,...a,...l])i.setFloat32(r,d,!0),r+=4;r+=2}return t}function Lr({vertices:n,faces:e}){let t=[];function i(E){let U="#"+(t.length+1);return t.push(U+"="+E+";"),U}let r=n.map(E=>i("CARTESIAN_POINT('',("+E.map(U=>U.toFixed(8)).join(",")+"))")),s=e.map(E=>{let U=i("POLY_LOOP('',("+E.map(H=>r[H]).join(",")+"))"),T=i("FACE_OUTER_BOUND('',"+U+",.T.)"),[R,F,X]=E.map(H=>n[H]),_=F.map((H,re)=>H-R[re]),S=X.map((H,re)=>H-R[re]),Y=[_[1]*S[2]-_[2]*S[1],_[2]*S[0]-_[0]*S[2],_[0]*S[1]-_[1]*S[0]],P=H=>i("DIRECTION('',("+H.map(re=>(re/Math.hypot(...H)).toFixed(10)).join(",")+"))"),L=i("AXIS2_PLACEMENT_3D('',"+r[E[0]]+","+P(Y)+","+P(_)+")"),B=i("PLANE('',"+L+")");return i("FACE_SURFACE('',("+T+"),"+B+",.T.)")}),o=i("CLOSED_SHELL('',("+s.join(",")+"))"),a=i("FACETED_BREP('SunMagic',"+o+")"),l=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),h=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[l,c,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),f=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+h+")"),d=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+d+")");let g=i("PRODUCT_CONTEXT('',"+d+",'mechanical')"),y=i("PRODUCT('Mask','Mask','',("+g+"))"),p=i("PRODUCT_DEFINITION_FORMATION('','',"+y+")"),m=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+d+",'design')"),w=i("PRODUCT_DEFINITION('','',"+p+","+m+")"),b=i("PRODUCT_DEFINITION_SHAPE('','',"+w+")");return i("SHAPE_DEFINITION_REPRESENTATION("+b+","+f+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}function _h(n,e,t,i,r){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");let s=e.vectors.map(({local:[p,m,w]},b)=>{if(m<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[b].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[p/m,w/m]}),o=n.width/2,a=Math.max(.4,r),l=p=>2*(o+Math.max(...s.map(m=>Math.abs(m[p])))*(t+i))+a,c=l(0),u=l(1),h=n.rows*u+4,f=n.cols*c+4;if(Math.max(f,h)>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz o intervalo.");let d=[],g=[];Object.assign(n,{planar:!0,axial:c,pitch:u,length:f,height:h,radius:h/2,slot:n.width,separation:t,thickness:i,front:d,back:g,merged:0,web:a});let y=(p,m,w,b)=>({x:p+f/2,y:m+h/2,w,h:b});for(let p of n.cells){let m=p.x=(p.col-(n.cols-1)/2)*c,w=p.z=(Math.floor(p.id/n.cols)-(n.rows-1)/2)*u;if(n.columns[p.col].x=m,p.windows=[],n.block===p.id)continue;let b=Math.floor(p.id/n.cols);for(let[E,[U,T]]of s.entries()){if(!n.frames[E][b][p.col])continue;let R=t+i/2,F=m+R*U-o-Math.abs(U)*i/2,X=m+R*U+o+Math.abs(U)*i/2,_=w+R*T-o-Math.abs(T)*i/2,S=w+R*T+o+Math.abs(T)*i/2;for(let Y=0;Y<p.windows.length;){let P=p.windows[Y];if(P.l>X+1e-6||F>P.r+1e-6||P.lo>S+1e-6||_>P.hi+1e-6){Y++;continue}F=Math.min(F,P.l),X=Math.max(X,P.r),_=Math.min(_,P.lo),S=Math.max(S,P.hi),p.windows.splice(Y,1),n.merged++,Y=0}p.windows.push({l:F,r:X,lo:_,hi:S})}if(p.windows.length){d.push(y(m-o,w-o,n.width,n.width));for(let E of p.windows){g.push(y(E.l,E.lo,E.r-E.l,E.hi-E.lo));for(let U of p.windows)E!==U&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,E.l-U.r,U.l-E.r),Math.max(0,E.lo-U.hi,U.lo-E.hi))))}}}if(!d.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(g.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function is(n,e,t,i=0,r=0){if(!n.planar)return to(n,e,t,i,r);let[s,o,a]=t,l=n.thickness,c=n.separation;if(o<=0||!e.windows.length)return{open:!1,end:0};let u=s/o,h=a/o;if(Math.max(Math.abs(i),Math.abs(r),Math.abs(i+u*l),Math.abs(r+h*l))>n.width/2)return{open:!1,end:0};let f=e.x+i+u*c,d=e.z+r+h*c,g=Math.round(f/n.axial+(n.cols-1)/2),y=Math.round(d/n.pitch+(n.rows-1)/2),p=g<0||g>=n.cols?[]:n.cells[y*n.cols+g]?.windows||[];for(let m of p)if(f>=m.l&&f<=m.r&&d>=m.lo&&d<=m.hi&&f+l*u>=m.l&&f+l*u<=m.r&&d+l*h>=m.lo&&d+l*h<=m.hi)return{open:!0,end:c+l};return{open:!1,end:c}}function jn(n,e,t,i=!0){if(!n.planar)return xh(n,e,t,i);let r=Pr(e.local,i?7:1),s=n.width*.32,o=i?[[0,0],[s,s],[-s,s],[s,-s],[-s,-s]]:[[0,0]],a=n.frames[t]?.flat()||[],l=0,c=0,u=0,h=0,f=0;return{flux:n.cells.map(g=>{let y=0;if(e.alt>0)for(let m of r)for(let[w,b]of o)is(n,g,m,w,b).open&&y++;let p=y/(r.length*o.length);return a[g.id]?(l++,c+=p,p<.25&&f++):(u=Math.max(u,p),p>=.25&&h++),p}),signal:c/(l||1),leak:u,ghosts:h,lost:f}}function bh(n,e){return'<svg xmlns="http://www.w3.org/2000/svg" width="'+n.length+'mm" height="'+n.height+'mm" viewBox="0 0 '+n.length+" "+n.height+'"><g fill="none" stroke="black" stroke-width=".01"><rect width="'+n.length+'" height="'+n.height+'"/>'+n[e].map(t=>'<rect x="'+t.x+'" y="'+(n.height-t.y-t.h)+'" width="'+t.w+'" height="'+t.h+'"/>').join("")+"</g></svg>"}var Ue=n=>document.getElementById(n),yt=n=>Ue(n).value,Kt=n=>+yt(n),no=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",ni=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',Oo=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function Bo(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let l=(a-11.5)/8,c=(7.5-s)/8,u=Math.hypot(l,c),h=l+.85-1.7*t;return n==="video"?+[Math.abs(c-Math.abs(h)*Math.cos(i))<.13&&Math.abs(h)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(c,l))),(l*l+c*c-.26-.09*Math.sin(i))**3<l*l*c*c*c,u<.75&&Math.hypot(h,c)>.62,u<.23||Math.hypot(l-Math.cos(i),c-.7*Math.sin(i))<.19][e]:+[Math.abs(c-(.67-Math.min(Math.abs(l-.42),Math.abs(l+.6))*1.6-.2*t))<.14||Math.hypot(h,c-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([f,d])=>Math.hypot(l-f,c-d)<.1+.05*t),(u<.61||Math.abs(l)>.28&&Math.abs(l)<.57&&c<.85&&c>0&&c<Math.abs(l)*1.6)&&Math.hypot(Math.abs(l)-.27,c-.12)>.12,u<.74&&Math.hypot(l-1.8*t,c)>.65,Math.abs(l)<(.9-c)*(.35+.1*t)&&c>-.5||Math.abs(l)<.1&&c<0][e]}))}function Mh(){let n=(e,t)=>Ue(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+ni("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+no("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+ni("mx","Columnas",24,2,128,1)+ni("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",no("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),Ue("trim").closest("label").insertAdjacentHTML("afterend",no("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function Sh(n,e){Ue("resolution").onchange=()=>{yt("resolution").includes("\xD7")&&([Ue("mx").value,Ue("my").value]=yt("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||yt("lockW")==="yes"||yt("resolution")!=="native"&&(Ue("width").value=Math.max(.05,Math.min(Kt("width"),Kt("diam")*.42/Kt("my"))).toFixed(3))}for(let r of["mx","my"])Ue(r).onchange=()=>{Ue("resolution").value="Personalizada",t()};Ue("trim").onchange=()=>Ue("tracking").value="manual",Ue("scan").onclick=async()=>{let{m:r,times:s,position:o,target:a}=n(),l=Ue("yearMap").getContext("2d"),c=yt("date").slice(0,4);if(!r)return;let u=r.seasonal?[720]:s;l.fillStyle="#132422",l.fillRect(0,0,540,300),l.font="15px system-ui";for(let h=0;h<12;h++){if(n().m!==r)return;let f=jt(c+"-"+String(h+1).padStart(2,"0")+"-15");l.fillStyle="#ecd5ae",l.fillText(h+1,3,18+h*25),u.forEach((d,g)=>{let y=o(d,f),p=a(d,f),m=tr(y,jn(r,y,p,!1),!0);l.fillStyle=y.alt<=0?"#445255":m==="clear"?"#56be94":m==="weak"?"#e8b769":"#d66954",l.fillRect(32+505*g/u.length,h*25,505/u.length-1,23)}),await new Promise(requestAnimationFrame)}},Ue("compare").onclick=()=>{let{m:r,mesh:s,position:o,times:a,target:l}=n();if(!r)return;let c=0,u=0,h=jt(yt("date")),f=r.seasonal?[720]:a;for(let g of f){let y=o(g,h),p=jn(r,y,l(g,h),!1);u+=p.signal-p.leak,c+=tr(y,p,!0)==="clear"}let d=document.createElement("p");d.textContent=yt("date")+(r.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*r.radius+" \xD7 "+r.length.toFixed(1)+" mm \xB7 "+(s.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+c+"/"+f.length+" claras \xB7 contraste medio "+Math.round(u*100/f.length)+" %",Ue("compareRows").prepend(d),Ue("compareRows").children.length>2&&Ue("compareRows").lastChild.remove()};let i=document.createElement("script");return i.src="/sunring-design/atlas.js",i.onload=()=>{Ue("atlas").innerHTML='<svg viewBox="0 0 360 180"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64"/></svg>';let r=Ue("atlas").firstChild;function s(){r.lastChild.setAttribute("transform","translate("+(180+Kt("lon"))+" "+(90-Kt("lat"))+")")}function o(l,c,u,h){Ue("locality").value=l,Ue("lat").value=c,Ue("lon").value=u,Ue("city").value="Personalizada",Ue("elev").value=0,Ue("matches").replaceChildren();let f={ES:u<-13?"Atlantic/Canary":"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires"}[h];f&&(Ue("zone").value=f),s(),e(!1)}r.onclick=l=>{let c=new DOMPoint(l.clientX,l.clientY).matrixTransform(r.getScreenCTM().inverse());o("",(90-c.y).toFixed(4),(c.x-180).toFixed(4))};let a=l=>l.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");Ue("locality").oninput=()=>{let l=a(yt("locality").trim());if(Ue("matches").replaceChildren(),!(l.length<2))for(let[c,u,h,f]of cities.filter(d=>a(d[0]).startsWith(l)||{London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york"}[d[0]]?.startsWith(l)).slice(0,6)){let d=document.createElement("button");d.textContent=c+" \xB7 "+u,d.onclick=()=>o(c,h,f,u),Ue("matches").append(d)}},Ue("city").addEventListener("change",()=>{Ue("locality").value=yt("city"),s()});for(let l of["lat","lon"])Ue(l).addEventListener("input",s);s()},document.head.append(i),()=>{Ue("lat").dispatchEvent(new Event("input")),Ue("programHint").textContent=yt("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var Xo=ch(Rh(),1),dt=n=>document.getElementById(n),Mi=n=>JSON.parse(JSON.stringify(n)),io=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Wo=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},Ih=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,o)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((o+.5)*n[0].length/e)]));function Ui(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:Wo(r.hour),delta:jt(r.date)}})}let e=+n.n,t=Wo(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:jt(n.date)}))}function qo(n,e){let t=Ui(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(l=>l.t))+Math.max(...t.map(l=>l.t)))/2):Wo(n.center),s=i&&t.length>1&&t.every(l=>l.t===r),o=s?0:i?t.reduce((l,c)=>l+c.delta,0)/t.length:Ir(t[0].delta,(n.n-1)*n.step/2),a=t.map(({t:l,delta:c})=>Rr(e,c,l,r,o,s));return{slots:t,point:i,calendar:s,center:r,tilt:o,vectors:a}}function Lh(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,i=a)}),r}function Dh(n,e){vh(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var Ph=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function Uh(n,e,t,i,r,s){let o=dt("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${Ph([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${Ph([5,10,15,20,30,60].map(ie=>[ie,ie+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label>Tipograf\xEDa<select id="seqFont">${dt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map((ie,de)=>'<button data-pen="'+de+'">'+ie+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map((ie,de)=>'<option value="'+de+'">'+ie+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json"><div id="stored"></div></details>`;let l={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},c,u=0,h,f=[],d=new Set,g=60,y,p=[],m=[],w=1,b=!1,E="sunmagic.sequences",U=0,T="sunmagic.draft."+n;function R(ie){dt("pending").textContent=ie}function F(){b=!0;try{sessionStorage.setItem(T,JSON.stringify(c))}catch{}R("Cambios pendientes de aplicar")}function X(){for(let[de,W]of Object.entries(l))dt(de).value=c[W];let ie=c.kind==="point";dt("seriesFields").hidden=ie,dt("points").hidden=dt("addPoint").hidden=!ie,dt("contentKind").closest("label").hidden=ie,dt("preset").closest("label").hidden=c.type!=="clock",dt("points").replaceChildren(),ie&&c.points.forEach((de,W)=>{let q=document.createElement("div");q.className="eventRow",q.innerHTML='<button title="Seleccionar">'+(W+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[oe,pe,Ie]=q.querySelectorAll("button");oe.onclick=()=>Y(W),q.querySelectorAll("input").forEach((Pe,Oe)=>{let Xe=["date","hour","duration"][Oe];Pe.value=de[Xe],Pe.onchange=()=>{de[Xe]=Oe===2?+Pe.value:Pe.value,u=W,F(),P()}});function ke(Pe){if(!Pe&&c.points.length===1||Pe===2&&c.points.length>=97)return;let Oe=c.points.map((k,mt)=>c.texts?.[mt]);Oe.splice(W,1,...Array(Pe).fill(Oe[W])),c.texts=Object.fromEntries(Oe.map((k,mt)=>[mt,k]).filter(k=>k[1]));let Xe=c.points.map((k,mt)=>c.art[mt]||f[mt]);Xe.splice(W,1,...Array(Pe).fill(Xe[W])),c.points.splice(W,1,...Array.from({length:Pe},()=>Mi(de))),c.art=Object.fromEntries(Xe.map((k,mt)=>[mt,k]).filter(k=>k[1])),F(),X(),P()}pe.onclick=()=>ke(2),Ie.onclick=()=>ke(0),dt("points").append(q)}),ie&&dt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function _(ie,de){let W=ie.getContext("2d");W.fillStyle="#101b20",W.fillRect(0,0,ie.width,ie.height),W.fillStyle="#f1c783";let q=ie.width/de[0].length,oe=ie.height/de.length;de.forEach((pe,Ie)=>pe.forEach((ke,Pe)=>{W.fillStyle=ke?"#f1c783":"#213537",W.fillRect(q*Pe,oe*Ie,q*.92,oe*.92)}))}function S(){if(!f.length)return;let ie=f[u],de=Ui(c)[u];_(dt("frame"),ie),dt("frameLabel").textContent=u+1+" / "+f.length+" \xB7 "+de.date+" \xB7 "+io(de.t)+" \xB7 "+ie[0].length+" \xD7 "+ie.length+" \xB7 Declinaci\xF3n de dise\xF1o "+de.delta.toFixed(2)+"\xB0",[...dt("timeline").children].forEach((W,q)=>{if(W.setAttribute("aria-pressed",q===u||d.has(q)),q===u){_(W.firstChild,ie);let oe=dt("timeline");oe.scrollLeft+=W.getBoundingClientRect().left-oe.getBoundingClientRect().left-(oe.clientWidth-W.offsetWidth)/2}})}function Y(ie,de=!0){f.length&&(u=(ie+f.length)%f.length,S(),de&&i(Ui(c)[u]))}function P(){try{let{slots:ie,vectors:de}=qo(c,+dt("lat").value);f=e(c),u=Math.min(u,f.length-1),dt("rangeInfo").textContent=io(ie[0].t)+" \u2013 "+io(ie[ie.length-1].t)+" \xB7 "+ie.length+" estados"+(c.kind==="series"?" \xB7 "+c.step/4+"\xB0 entre lecturas":""),de.some(W=>W.alt<=0)&&(dt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),c.kind==="point"&&ie.some((W,q)=>ie.slice(0,q).some(oe=>Math.hypot(W.delta-oe.delta,(W.t-oe.t)/4)<.53))&&(dt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),dt("timeline").replaceChildren(),f.forEach((W,q)=>{let oe=document.createElement("button"),pe=document.createElement("canvas");pe.width=100,pe.height=64,_(pe,W),oe.append(pe,io(ie[q].t)),oe.onclick=Ie=>{Ie.ctrlKey||Ie.shiftKey||Ie.metaKey?d.has(q)?d.delete(q):d.add(q):d.clear(),Y(q)},dt("timeline").append(oe)}),S()}catch(ie){f=[],R(ie.message)}}function L(ie,de=!1){if(B(),c=Mi(ie),b=!1,p=[],m=[],d.clear(),u=0,de||sessionStorage.removeItem(T),de)try{let W=sessionStorage.getItem(T);W&&(c=JSON.parse(W),b=!0)}catch{}X(),R(b?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),P()}a.addEventListener("change",ie=>ie.stopPropagation());for(let[ie,de]of Object.entries(l))dt(ie).onchange=()=>{if(c[de]=["step","n"].includes(de)?+dt(ie).value:dt(ie).value,de==="font")try{let W={...c.art};for(let[q,oe]of Object.entries(c.texts||{}))W[q]=s(oe,c.font);c.art=W}catch(W){R(W.message);return}["step","center","n","kind","type"].includes(de)&&(c.preset="custom"),de==="preset"&&c.preset!=="custom"&&(c.center=["am","dual"].includes(c.preset)?"09:00":c.preset==="pm"?"15:00":"12:00",c.step=20,c.n=c.preset==="full"?35:19),de==="kind"&&c.kind==="point"&&(c.type==="clock"&&(c.base=Mi(f)),c.type="custom"),F(),X(),P()};dt("addPoint").onclick=()=>{if(c.points.length>=97)return;let ie=c.points[c.points.length-1];c.points.push({...ie,hour:io((Wo(ie.hour)+20)%1440)}),u=c.points.length-1,F(),X(),P()},dt("prev").onclick=()=>Y(u-1),dt("next").onclick=()=>Y(u+1);function B(){clearInterval(h),h=null,dt("previewPlay").textContent="\u25B6 Vista previa"}dt("previewPlay").onclick=()=>{if(h)return B();h=setInterval(()=>Y(u+1,!1),420),dt("previewPlay").textContent="\u2161 Pausa"};for(let ie of["grow","shrink"])dt(ie).onclick=()=>{dt("timeline").style.setProperty("--thumb",(g=Math.min(150,Math.max(46,g+(ie==="grow"?14:-14))))+"px")};function H(){p.push(Mi([c.art,c.texts||{}])),p.length>24&&p.shift(),m=[]}let re=dt("frame"),ee=dt("paintTools");re.onkeydown=ie=>{ie.key==="Enter"&&(ee.hidden=!1)},re.onpointerdown=ie=>{if(!f.length)return;if(B(),ee.hidden){ee.hidden=!1;return}re.setPointerCapture(ie.pointerId),H(),c.texts&&delete c.texts[u];let de=c.art[u]=Mi(f[u]);f[u]=de;let W=q=>{let oe=re.getBoundingClientRect(),pe=Math.floor(de[0].length*(q.clientX-oe.left)/oe.width),Ie=Math.floor(de.length*(q.clientY-oe.top)/oe.height);de[Ie]?.[pe]!=null&&(de[Ie][pe]=w,S(),F())};re.onpointermove=W,re.onlostpointercapture=()=>re.onpointermove=null,W(ie)},ee.onclick=ie=>{if(!ie.target.dataset.pen||!f.length)return;let de=+ie.target.dataset.pen;if(de<2){w=1-de;for(let W of ee.children)W.setAttribute("aria-pressed",W===ie.target);return}if(de===8){ee.hidden=!0;return}if(de===4){y=Mi(f[u]);return}if(de===6||de===7){let W=de===6?p:m,q=de===6?m:p;if(!W.length)return;q.push(Mi([c.art,c.texts||{}])),[c.art,c.texts]=W.pop()}else{H();for(let W of new Set([u,...d]))f[W]&&(c.texts&&delete c.texts[W],c.art[W]=de===5&&y?Mi(y):f[W].map(q=>q.map(oe=>de===2?1-oe:de===3?0:oe)))}F(),P()};function ye(ie,de){!f.length||!ie.length||(H(),ie.slice(0,f.length-u).forEach((W,q)=>{c.art[u+q]=W,c.texts??(c.texts={}),de?c.texts[u+q]=de[q]:delete c.texts[u+q]}),F(),P(),ie.length>f.length-u&&R("Se insertaron "+(f.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}dt("putText").onclick=()=>{try{let ie=dt("caption").value.split(`
`);ye(ie.map(de=>s(de,c.font)),ie)}catch(ie){R(ie.message)}},dt("examples").onchange=ie=>{if(!ie.target.value)return;let de=+ie.target.value;de>=10?(dt("caption").value=Oo[de-10],dt("putText").click()):ye(Array.from({length:de<5?f.length-u:1},(W,q)=>Bo(de<5?"video":"picture",de%5,q/Math.max(1,f.length-u-1)))),ie.target.value=""},dt("importMedia").onchange=async ie=>{let de=U,W=[...ie.target.files];ie.target.value="";let q=document.createElement("canvas"),oe=q.getContext("2d",{willReadFrequently:!0}),pe=[];if(!f.length)return;q.width=f[0][0].length,q.height=f[0].length;function Ie(Pe){if(de!==U)throw Error();oe.fillStyle="#000",oe.fillRect(0,0,q.width,q.height),oe.drawImage(Pe,0,0,q.width,q.height);let Oe=oe.getImageData(0,0,q.width,q.height).data;pe.push(f[0].map((Xe,k)=>Xe.map((mt,be)=>{let Ge=4*(be+k*q.width);return+(Oe[Ge]*.3+Oe[Ge+1]*.59+Oe[Ge+2]*.11>127)})))}let ke=f.length-u;try{R("Leyendo archivos\u2026");for(let Pe of W){if(pe.length>=ke)break;if(Pe.type==="image/gif"){let Oe=(0,Xo.parseGIF)(await Pe.arrayBuffer()),Xe=document.createElement("canvas"),k=Xe.getContext("2d");if(Xe.width=Oe.lsd.width,Xe.height=Oe.lsd.height,Xe.width*Xe.height*Oe.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let mt of(0,Xo.decompressFrames)(Oe,!0)){let{left:be,top:Ge,width:Le,height:Ee}=mt.dims,Be=document.createElement("canvas");Be.width=Le,Be.height=Ee,Be.getContext("2d").putImageData(new ImageData(mt.patch,Le,Ee),0,0);let D=mt.disposalType===3?k.getImageData(0,0,Xe.width,Xe.height):null;if(k.drawImage(Be,be,Ge),Ie(Xe),pe.length>=ke)break;mt.disposalType===2&&k.clearRect(be,Ge,Le,Ee),D&&k.putImageData(D,0,0)}}else if(Pe.type.startsWith("video")){let Oe=document.createElement("video"),Xe=URL.createObjectURL(Pe);try{await new Promise((mt,be)=>{Oe.onloadeddata=mt,Oe.onerror=be,Oe.src=Xe});let k=ke-pe.length;for(let mt=0;mt<k;mt++)await new Promise((be,Ge)=>{Oe.onseeked=be,Oe.onerror=Ge,Oe.currentTime=Oe.duration*(mt+.5)/k}),Ie(Oe)}finally{URL.revokeObjectURL(Xe)}}else{let Oe=await createImageBitmap(Pe);Ie(Oe),Oe.close()}}de===U&&ye(pe)}catch(Pe){de===U&&R(Pe.message||"No se pudo leer el archivo.")}};function ue(ie){if(Ui(ie),!["series","point"].includes(ie.kind)||!["clock","custom"].includes(ie.type)||!Array.isArray(ie.points)||!ie.points.length||ie.points.length>97)throw Error();if(e(ie),!Array.isArray(ie.points)||!ie.art||!Array.isArray(ie.base)||!ie.base.length)throw Error("Formato incompatible");L(ie),F()}function Ce(){let ie=JSON.parse(localStorage.getItem(E)||"[]");return dt("stored").replaceChildren(),ie.forEach((de,W)=>{let q=document.createElement("button");q.textContent=de.name,q.onclick=()=>ue(de.data),dt("stored").append(q)}),ie}dt("storeSeq").onclick=()=>{let ie=prompt("Nombre de la secuencia");if(ie)try{localStorage.setItem(E,JSON.stringify([{name:ie,data:c},...Ce().filter(de=>de.name!==ie)])),Ce()}catch{R("Sin espacio. Exporta el JSON.")}},dt("downloadSeq").onclick=()=>{let ie=document.createElement("a");ie.href=URL.createObjectURL(new Blob([JSON.stringify(c)],{type:"application/json"})),ie.download="secuencia-solar.json",ie.click(),setTimeout(()=>URL.revokeObjectURL(ie.href),3e3)},dt("loadSeq").onchange=async ie=>{try{ue(JSON.parse(await ie.target.files[0].text()))}catch{R("Secuencia incompatible.")}ie.target.value=""};try{Ce()}catch{}return dt("discard").onclick=()=>{B(),sessionStorage.removeItem(T),L(r())},dt("generate").onclick=async()=>{B();let ie=U;try{Ui(c);let de=JSON.stringify(c);R("Calculando geometr\xEDa\u2026");let W=await t(Mi(c));if(ie!==U)return;W&&JSON.stringify(c)===de?(b=!1,sessionStorage.removeItem(T),R("Modelo actualizado.")):R("Revisa los cambios pendientes.")}catch(de){R(de.message)}},{recover:L,refresh:P,pause:B,loadDraft:ue,snapshot(){return Ui(c),e(c),Mi(c)},profile(ie){U++,B(),T="sunmagic.draft."+ie,y=null,ee.hidden=!0}}}var rs=n=>tr({alt:1},n,!0)==="clear";function Nh(n,e,t,i,r,s,o){let a=.68/n,l=a*.96*i/100;if(r>0){let c=Math.max((r+.05)/a,(r+.05)/l);if(e=Math.max(e,o?(t+r)/a:0,c),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function Fh(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let o=294/n.cols,a=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let l=n.frames[e]?.flat()||[];t.flux.forEach((c,u)=>{let h=10+u%n.cols*o,f=40+Math.floor(u/n.cols)*a;s.fillStyle=l[u]?"#f5da99":"#283537",s.fillRect(h,f,o*.92,a*.92),s.fillStyle=l[u]?c<.25?"#eb995e":"#72d9c3":c>=.25?"#ff6576":"#283537",s.fillRect(h+309,f,o*.92,a*.92)}),r.onclick=c=>{let u=r.getBoundingClientRect(),h=Math.floor(((c.clientX-u.left)*620/u.width%309-10)/o),f=Math.floor(((c.clientY-u.top)*r.height/u.height-40)/a);if(h<0||f<0||h>=n.cols||f>=n.rows)return;let d=document.getElementById("col");d.value=h+1,document.getElementById("row").value=f+1,d.closest("details").open=!0,i(),d.scrollIntoView({block:"center"})}}function Oh(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div><div id="motion"></div></div>'),n("viewport").prepend(n("scene"));for(let o of["plus","minus","reset"])n("lens").append(n(o));for(let o of["spin","rays","explode"])n("motion").append(n(o));n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=n("receiver").value==="flat"};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var Gm=0,Bh=1,Wm=2;var Gd=1,Xm=2,zi=3,pr=0,Cn=1,Nn=2,dr=0,_s=1,kh=2,zh=3,Vh=4,qm=5,zr=100,Ym=101,$m=102,jm=103,Zm=104,Jm=200,Km=201,Qm=202,eg=203,cc=204,uc=205,tg=206,ng=207,ig=208,rg=209,sg=210,og=211,ag=212,lg=213,cg=214,hc=0,dc=1,fc=2,ws=3,pc=4,mc=5,gc=6,vc=7,Wd=0,ug=1,hg=2,fr=0,dg=1,fg=2,pg=3,Au=4,mg=5,gg=6,vg=7;var Xd=300,Es=301,As=302,xc=303,yc=304,qa=306,_c=1e3,Gi=1001,bc=1002,ri=1003,xg=1004;var Yo=1005;var pi=1006,Rl=1007;var Hr=1008;var qi=1009,qd=1010,Yd=1011,mo=1012,Tu=1013,Gr=1014,Wi=1015,So=1016,Cu=1017,Ru=1018,Ts=1020,$d=35902,jd=1021,Zd=1022,mi=1023,Jd=1024,Kd=1025,bs=1026,Cs=1027,Qd=1028,Pu=1029,ef=1030,Iu=1031;var Lu=1033,xa=33776,ya=33777,_a=33778,ba=33779,Mc=35840,Sc=35841,wc=35842,Ec=35843,Ac=36196,Tc=37492,Cc=37496,Rc=37808,Pc=37809,Ic=37810,Lc=37811,Dc=37812,Uc=37813,Nc=37814,Fc=37815,Oc=37816,Bc=37817,kc=37818,zc=37819,Vc=37820,Hc=37821,Ma=36492,Gc=36494,Wc=36495,tf=36283,Xc=36284,qc=36285,Yc=36286;var wa=2300,$c=2301,Pl=2302,Hh=2400,Gh=2401,Wh=2402;var yg=3200,_g=3201;var nf=0,bg=1,hr="",Kn="srgb",xr="srgb-linear",Du="display-p3",Ya="display-p3-linear",Ea="linear",Yt="srgb",Aa="rec709",Ta="p3";var ss=7680;var Xh=519,Mg=512,Sg=513,wg=514,rf=515,Eg=516,Ag=517,Tg=518,Cg=519,qh=35044;var Yh="300 es",Xi=2e3,Ca=2001,mr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,jc=180/Math.PI;function wo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function zn(n,e,t){return Math.max(e,Math.min(t,n))}function Rg(n,e){return(n%e+e)%e}function Ll(n,e,t){return(1-t)*n+t*e}function ro(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Rt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],y=r[0],p=r[3],m=r[6],w=r[1],b=r[4],E=r[7],U=r[2],T=r[5],R=r[8];return s[0]=o*y+a*w+l*U,s[3]=o*p+a*b+l*T,s[6]=o*m+a*E+l*R,s[1]=c*y+u*w+h*U,s[4]=c*p+u*b+h*T,s[7]=c*m+u*E+h*R,s[2]=f*y+d*w+g*U,s[5]=f*p+d*b+g*T,s[8]=f*m+d*E+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=f*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new bt;function sf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pg(){let n=Ra("canvas");return n.style.display="block",n}var $h={};function Sa(n){n in $h||($h[n]=!0,console.warn(n))}function Ig(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Lg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var jh=new bt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Zh=new bt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),so={[xr]:{transfer:Ea,primaries:Aa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Kn]:{transfer:Yt,primaries:Aa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ya]:{transfer:Ea,primaries:Ta,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Zh),fromReference:n=>n.applyMatrix3(jh)},[Du]:{transfer:Yt,primaries:Ta,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Zh),fromReference:n=>n.applyMatrix3(jh).convertLinearToSRGB()}},Ug=new Set([xr,Ya]),Bt={enabled:!0,_workingColorSpace:xr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Ug.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=so[e].toReference,r=so[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return so[n].primaries},getTransfer:function(n){return n===hr?Ea:so[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(so[e].luminanceCoefficients)}};function Ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ul(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var os,Zc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{os===void 0&&(os=Ra("canvas")),os.width=e.width,os.height=e.height;let i=os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=os}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ms(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ms(t[i]/255)*255):t[i]=Ms(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ng=0,Pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=wo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Nl(r[o].image)):s.push(Nl(r[o]))}else s=Nl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fg=0,Qn=class n extends mr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gi,r=Gi,s=pi,o=Hr,a=mi,l=qi,c=n.DEFAULT_ANISOTROPY,u=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=wo(),this.name="",this.source=new Pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _c:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _c:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=Xd;Qn.DEFAULT_ANISOTROPY=1;var Ht=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,E=(d+1)/2,U=(m+1)/2,T=(u+f)/4,R=(h+y)/4,F=(g+p)/4;return b>E&&b>U?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=T/i,s=R/i):E>U?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=T/r,s=F/r):U<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),i=R/s,r=F/s),this.set(i,r,s,t),this}let w=Math.sqrt((p-g)*(p-g)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(h-y)/w,this.z=(f-u)/w,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends mr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Qn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Pa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yi=class extends Jc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ia=class extends Qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ri,this.minFilter=ri,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends Qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ri,this.minFilter=ri,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==f||c!==d||u!==g){let p=1-a,m=l*f+c*d+u*g+h*y,w=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let U=Math.sqrt(b),T=Math.atan2(U,m*w);p=Math.sin(p*T)/U,a=Math.sin(a*T)/U}let E=a*w;if(l=l*p+f*E,c=c*p+d*E,u=u*p+g*E,h=h*p+y*E,p===1-a){let U=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=U,c*=U,u*=U,h*=U}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new j,Jh=new gr,si=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(s,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$o.copy(i.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),jo.subVectors(this.max,oo),as.subVectors(e.a,oo),ls.subVectors(e.b,oo),cs.subVectors(e.c,oo),sr.subVectors(ls,as),or.subVectors(cs,ls),Dr.subVectors(as,cs);let t=[0,-sr.z,sr.y,0,-or.z,or.y,0,-Dr.z,Dr.y,sr.z,0,-sr.x,or.z,0,-or.x,Dr.z,0,-Dr.x,-sr.y,sr.x,0,-or.y,or.x,0,-Dr.y,Dr.x,0];return!Ol(t,as,ls,cs,jo)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,as,ls,cs,jo))?!1:(Zo.crossVectors(sr,or),t=[Zo.x,Zo.y,Zo.z],Ol(t,as,ls,cs,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ni=[new j,new j,new j,new j,new j,new j,new j,new j],hi=new j,$o=new si,as=new j,ls=new j,cs=new j,sr=new j,or=new j,Dr=new j,oo=new j,jo=new j,Zo=new j,Ur=new j;function Ol(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ur.fromArray(n,s);let a=r.x*Math.abs(Ur.x)+r.y*Math.abs(Ur.y)+r.z*Math.abs(Ur.z),l=e.dot(Ur),c=t.dot(Ur),u=i.dot(Ur);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Og=new si,ao=new j,Bl=new j,Rs=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Og.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ao,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(Bl)),this.expandByPoint(ao.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fi=new j,kl=new j,Jo=new j,ar=new j,zl=new j,Ko=new j,Vl=new j,go=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){kl.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),ar.copy(this.origin).sub(kl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Jo),a=ar.dot(this.direction),l=-ar.dot(Jo),c=ar.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(kl).addScaledVector(Jo,f),d}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let i=Fi.dot(this.direction),r=Fi.dot(Fi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,r,s){zl.subVectors(t,e),Ko.subVectors(i,e),Vl.crossVectors(zl,Ko);let o=this.direction.dot(Vl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ar.subVectors(this.origin,e);let l=a*this.direction.dot(Ko.crossVectors(ar,Ko));if(l<0)return null;let c=a*this.direction.dot(zl.cross(ar));if(c<0||l+c>o)return null;let u=-a*ar.dot(Vl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class n{constructor(e,t,i,r,s,o,a,l,c,u,h,f,d,g,y,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,d,g,y,p)}set(e,t,i,r,s,o,a,l,c,u,h,f,d,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/us.setFromMatrixColumn(e,0).length(),s=1/us.setFromMatrixColumn(e,1).length(),o=1/us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,y=c*h;t[0]=f+y*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bg,e,kg)}lookAt(e,t,i){let r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),lr.crossVectors(i,Zn),lr.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),lr.crossVectors(i,Zn)),lr.normalize(),Qo.crossVectors(Zn,lr),r[0]=lr.x,r[4]=Qo.x,r[8]=Zn.x,r[1]=lr.y,r[5]=Qo.y,r[9]=Zn.y,r[2]=lr.z,r[6]=Qo.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],y=i[6],p=i[10],m=i[14],w=i[3],b=i[7],E=i[11],U=i[15],T=r[0],R=r[4],F=r[8],X=r[12],_=r[1],S=r[5],Y=r[9],P=r[13],L=r[2],B=r[6],H=r[10],re=r[14],ee=r[3],ye=r[7],ue=r[11],Ce=r[15];return s[0]=o*T+a*_+l*L+c*ee,s[4]=o*R+a*S+l*B+c*ye,s[8]=o*F+a*Y+l*H+c*ue,s[12]=o*X+a*P+l*re+c*Ce,s[1]=u*T+h*_+f*L+d*ee,s[5]=u*R+h*S+f*B+d*ye,s[9]=u*F+h*Y+f*H+d*ue,s[13]=u*X+h*P+f*re+d*Ce,s[2]=g*T+y*_+p*L+m*ee,s[6]=g*R+y*S+p*B+m*ye,s[10]=g*F+y*Y+p*H+m*ue,s[14]=g*X+y*P+p*re+m*Ce,s[3]=w*T+b*_+E*L+U*ee,s[7]=w*R+b*S+E*B+U*ye,s[11]=w*F+b*Y+E*H+U*ue,s[15]=w*X+b*P+E*re+U*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],y=e[7],p=e[11],m=e[15];return g*(+s*l*h-r*c*h-s*a*f+i*c*f+r*a*d-i*l*d)+y*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+p*(+t*c*h-t*a*d-s*o*h+i*o*d+s*a*u-i*c*u)+m*(-r*a*u-t*l*h+t*a*f+r*o*h-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],y=e[13],p=e[14],m=e[15],w=h*p*c-y*f*c+y*l*d-a*p*d-h*l*m+a*f*m,b=g*f*c-u*p*c-g*l*d+o*p*d+u*l*m-o*f*m,E=u*y*c-g*h*c+g*a*d-o*y*d-u*a*m+o*h*m,U=g*h*l-u*y*l-g*a*f+o*y*f+u*a*p-o*h*p,T=t*w+i*b+r*E+s*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=w*R,e[1]=(y*f*s-h*p*s-y*r*d+i*p*d+h*r*m-i*f*m)*R,e[2]=(a*p*s-y*l*s+y*r*c-i*p*c-a*r*m+i*l*m)*R,e[3]=(h*l*s-a*f*s-h*r*c+i*f*c+a*r*d-i*l*d)*R,e[4]=b*R,e[5]=(u*p*s-g*f*s+g*r*d-t*p*d-u*r*m+t*f*m)*R,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*m-t*l*m)*R,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*d+t*l*d)*R,e[8]=E*R,e[9]=(g*h*s-u*y*s-g*i*d+t*y*d+u*i*m-t*h*m)*R,e[10]=(o*y*s-g*a*s+g*i*c-t*y*c-o*i*m+t*a*m)*R,e[11]=(u*a*s-o*h*s-u*i*c+t*h*c+o*i*d-t*a*d)*R,e[12]=U*R,e[13]=(u*y*r-g*h*r+g*i*f-t*y*f-u*i*p+t*h*p)*R,e[14]=(g*a*r-o*y*r-g*i*l+t*y*l+o*i*p-t*a*p)*R,e[15]=(o*h*r-u*a*r+u*i*l-t*h*l-o*i*f+t*a*f)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,y=o*u,p=o*h,m=a*h,w=l*c,b=l*u,E=l*h,U=i.x,T=i.y,R=i.z;return r[0]=(1-(y+m))*U,r[1]=(d+E)*U,r[2]=(g-b)*U,r[3]=0,r[4]=(d-E)*T,r[5]=(1-(f+m))*T,r[6]=(p+w)*T,r[7]=0,r[8]=(g+b)*R,r[9]=(p-w)*R,r[10]=(1-(f+y))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=us.set(r[0],r[1],r[2]).length(),o=us.set(r[4],r[5],r[6]).length(),a=us.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],di.copy(this);let c=1/s,u=1/o,h=1/a;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=u,di.elements[5]*=u,di.elements[6]*=u,di.elements[8]*=h,di.elements[9]*=h,di.elements[10]*=h,t.setFromRotationMatrix(di),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Xi){let l=this.elements,c=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),d,g;if(a===Xi)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ca)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Xi){let l=this.elements,c=1/(t-e),u=1/(i-r),h=1/(o-s),f=(t+e)*c,d=(i+r)*u,g,y;if(a===Xi)g=(o+s)*h,y=-2*h;else if(a===Ca)g=s*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},us=new j,di=new qt,Bg=new j(0,0,0),kg=new j(1,1,1),lr=new j,Qo=new j,Zn=new j,Kh=new qt,Qh=new gr,Ei=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(zn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(zn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-zn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(zn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-zn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zg=0,ed=new j,hs=new gr,Oi=new qt,ea=new j,lo=new j,Vg=new j,Hg=new gr,td=new j(1,0,0),nd=new j(0,1,0),id=new j(0,0,1),rd={type:"added"},Gg={type:"removed"},ds={type:"childadded",child:null},Hl={type:"childremoved",child:null},Rn=class n extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new j,t=new Ei,i=new gr,r=new j(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qt},normalMatrix:{value:new bt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(td,e)}rotateY(e){return this.rotateOnAxis(nd,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,t){return ed.copy(e).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(td,e)}translateY(e){return this.translateOnAxis(nd,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ea.copy(e):ea.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(lo,ea,this.up):Oi.lookAt(ea,lo,this.up),this.quaternion.setFromRotationMatrix(Oi),r&&(Oi.extractRotation(r.matrixWorld),hs.setFromRotationMatrix(Oi),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rd),ds.child=e,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rd),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,Vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Rn.DEFAULT_UP=new j(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new j,Bi=new j,Gl=new j,ki=new j,fs=new j,ps=new j,sd=new j,Wl=new j,Xl=new j,ql=new j,Yl=new Ht,$l=new Ht,jl=new Ht,Hi=class n{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),fi.subVectors(e,t),r.cross(fi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){fi.subVectors(r,t),Bi.subVectors(i,t),Gl.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(Bi),l=fi.dot(Gl),c=Bi.dot(Bi),u=Bi.dot(Gl),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Yl.setScalar(0),$l.setScalar(0),jl.setScalar(0),Yl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,i),jl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Yl,s.x),o.addScaledVector($l,s.y),o.addScaledVector(jl,s.z),o}static isFrontFacing(e,t,i,r){return fi.subVectors(i,t),Bi.subVectors(e,t),fi.cross(Bi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),fi.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;fs.subVectors(r,i),ps.subVectors(s,i),Wl.subVectors(e,i);let l=fs.dot(Wl),c=ps.dot(Wl);if(l<=0&&c<=0)return t.copy(i);Xl.subVectors(e,r);let u=fs.dot(Xl),h=ps.dot(Xl);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(fs,o);ql.subVectors(e,s);let d=fs.dot(ql),g=ps.dot(ql);if(g>=0&&d<=g)return t.copy(s);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(ps,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return sd.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(sd,a);let m=1/(p+y+f);return o=y*m,a=f*m,t.copy(i).addScaledVector(fs,o).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},ta={h:0,s:0,l:0};function Zl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Bt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Bt.workingColorSpace){if(e=Rg(e,1),t=zn(t,0,1),i=zn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Zl(o,s,e+1/3),this.g=Zl(o,s,e),this.b=Zl(o,s,e-1/3)}return Bt.toWorkingColorSpace(this,r),this}setStyle(e,t=Kn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){let i=of[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=Ul(e.r),this.g=Ul(e.g),this.b=Ul(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return Bt.fromWorkingColorSpace(Tn.copy(this),e),Math.round(zn(Tn.r*255,0,255))*65536+Math.round(zn(Tn.g*255,0,255))*256+Math.round(zn(Tn.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.fromWorkingColorSpace(Tn.copy(this),t);let i=Tn.r,r=Tn.g,s=Tn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Bt.workingColorSpace){return Bt.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Kn){Bt.fromWorkingColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,r=Tn.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+t,cr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cr),e.getHSL(ta);let i=Ll(cr.h,ta.h,t),r=Ll(cr.s,ta.s,t),s=Ll(cr.l,ta.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Et;Et.NAMES=of;var Wg=0,vr=class extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=wo(),this.name="",this.type="Material",this.blending=_s,this.side=pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=uc,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(i.blending=this.blending),this.side!==pr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==cc&&(i.blendSrc=this.blendSrc),this.blendDst!==uc&&(i.blendDst=this.blendDst),this.blendEquation!==zr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},oi=class extends vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ln=new j,na=new Rt,bn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qh,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ro(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ro(t,this.array)),t}setX(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ro(t,this.array)),t}setY(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ro(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ro(t,this.array)),t}setW(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),i=kn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),i=kn(i,this.array),r=kn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),i=kn(i,this.array),r=kn(r,this.array),s=kn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qh&&(e.usage=this.usage),e}};var La=class extends bn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Da=class extends bn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var cn=class extends bn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Xg=0,ii=new qt,Jl=new Rn,ms=new j,Jn=new si,co=new si,gn=new j,Pn=class n extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=wo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sf(e)?Da:La)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new bt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new cn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];co.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(Jn.min,co.min),Jn.expandByPoint(gn),gn.addVectors(Jn.max,co.max),Jn.expandByPoint(gn)):(Jn.expandByPoint(co.min),Jn.expandByPoint(co.max))}Jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)gn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(gn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)gn.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(e,c),gn.add(ms)),r=Math.max(r,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<i.count;F++)a[F]=new j,l[F]=new j;let c=new j,u=new j,h=new j,f=new Rt,d=new Rt,g=new Rt,y=new j,p=new j;function m(F,X,_){c.fromBufferAttribute(i,F),u.fromBufferAttribute(i,X),h.fromBufferAttribute(i,_),f.fromBufferAttribute(s,F),d.fromBufferAttribute(s,X),g.fromBufferAttribute(s,_),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(S),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(S),a[F].add(y),a[X].add(y),a[_].add(y),l[F].add(p),l[X].add(p),l[_].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,X=w.length;F<X;++F){let _=w[F],S=_.start,Y=_.count;for(let P=S,L=S+Y;P<L;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let b=new j,E=new j,U=new j,T=new j;function R(F){U.fromBufferAttribute(r,F),T.copy(U);let X=a[F];b.copy(X),b.sub(U.multiplyScalar(U.dot(X))).normalize(),E.crossVectors(T,X);let S=E.dot(l[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,S)}for(let F=0,X=w.length;F<X;++F){let _=w[F],S=_.start,Y=_.count;for(let P=S,L=S+Y;P<L;P+=3)R(e.getX(P+0)),R(e.getX(P+1)),R(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new j,s=new j,o=new j,a=new j,l=new j,c=new j,u=new j,h=new j;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new bn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=new qt,Nr=new go,ia=new Rs,ad=new j,ra=new j,sa=new j,oa=new j,Kl=new j,aa=new j,ld=new j,la=new j,kt=class extends Rn{constructor(e=new Pn,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){aa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Kl.fromBufferAttribute(h,e),o?aa.addScaledVector(Kl,u):aa.addScaledVector(Kl.sub(t),u))}t.add(aa)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(s),Nr.copy(e.ray).recast(e.near),!(ia.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(ia,ad)===null||Nr.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(od.copy(s).invert(),Nr.copy(e.ray).applyMatrix4(od),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],w=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let E=w,U=b;E<U;E+=3){let T=a.getX(E),R=a.getX(E+1),F=a.getX(E+2);r=ca(this,m,e,i,c,u,h,T,R,F),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let w=a.getX(p),b=a.getX(p+1),E=a.getX(p+2);r=ca(this,o,e,i,c,u,h,w,b,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],w=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let E=w,U=b;E<U;E+=3){let T=E,R=E+1,F=E+2;r=ca(this,m,e,i,c,u,h,T,R,F),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let w=p,b=p+1,E=p+2;r=ca(this,o,e,i,c,u,h,w,b,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function qg(n,e,t,i,r,s,o,a){let l;if(e.side===Cn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===pr,a),l===null)return null;la.copy(a),la.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(la);return c<t.near||c>t.far?null:{distance:c,point:la.clone(),object:n}}function ca(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,ra),n.getVertexPosition(l,sa),n.getVertexPosition(c,oa);let u=qg(n,e,t,i,ra,sa,oa,ld);if(u){let h=new j;Hi.getBarycoord(ld,ra,sa,oa,h),r&&(u.uv=Hi.getInterpolatedAttribute(r,a,l,c,h,new Rt)),s&&(u.uv1=Hi.getInterpolatedAttribute(s,a,l,c,h,new Rt)),o&&(u.normal=Hi.getInterpolatedAttribute(o,a,l,c,h,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new j,materialIndex:0};Hi.getNormal(ra,sa,oa,f.normal),u.face=f,u.barycoord=h}return u}var Wr=class n extends Pn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(u,3)),this.setAttribute("uv",new cn(h,2));function g(y,p,m,w,b,E,U,T,R,F,X){let _=E/R,S=U/F,Y=E/2,P=U/2,L=T/2,B=R+1,H=F+1,re=0,ee=0,ye=new j;for(let ue=0;ue<H;ue++){let Ce=ue*S-P;for(let ie=0;ie<B;ie++){let de=ie*_-Y;ye[y]=de*w,ye[p]=Ce*b,ye[m]=L,c.push(ye.x,ye.y,ye.z),ye[y]=0,ye[p]=0,ye[m]=T>0?1:-1,u.push(ye.x,ye.y,ye.z),h.push(ie/R),h.push(1-ue/F),re+=1}}for(let ue=0;ue<F;ue++)for(let Ce=0;Ce<R;Ce++){let ie=f+Ce+B*ue,de=f+Ce+B*(ue+1),W=f+(Ce+1)+B*(ue+1),q=f+(Ce+1)+B*ue;l.push(ie,de,q),l.push(de,W,q),ee+=6}a.addGroup(d,ee,X),d+=ee,f+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ps(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Un(n){let e={};for(let t=0;t<n.length;t++){let i=Ps(n[t]);for(let r in i)e[r]=i[r]}return e}function Yg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function af(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}var $g={clone:Ps,merge:Un},jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ai=class extends vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jg,this.fragmentShader=Zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=Yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ua=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ur=new j,cd=new Rt,ud=new Rt,Vn=class extends Ua{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=jc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jc*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,cd,ud),t.subVectors(ud,cd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Il*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=-90,vs=1,Qc=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vn(gs,vs,e,t);r.layers=this.layers,this.add(r);let s=new Vn(gs,vs,e,t);s.layers=this.layers,this.add(s);let o=new Vn(gs,vs,e,t);o.layers=this.layers,this.add(o);let a=new Vn(gs,vs,e,t);a.layers=this.layers,this.add(a);let l=new Vn(gs,vs,e,t);l.layers=this.layers,this.add(l);let c=new Vn(gs,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Na=class extends Qn{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Es,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eu=class extends Yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Na(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wr(5,5,5),s=new Ai({name:"CubemapFromEquirect",uniforms:Ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:dr});s.uniforms.tEquirect.value=t;let o=new kt(r,s),a=t.minFilter;return t.minFilter===Hr&&(t.minFilter=pi),new Qc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ql=new j,Jg=new j,Kg=new bt,Vi=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ql.subVectors(i,t).cross(Jg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ql),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Kg.getNormalMatrix(e),r=this.coplanarPoint(Ql).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fr=new Rs,ua=new j,xo=class{constructor(e=new Vi,t=new Vi,i=new Vi,r=new Vi,s=new Vi,o=new Vi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xi){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],y=r[10],p=r[11],m=r[12],w=r[13],b=r[14],E=r[15];if(i[0].setComponents(l-s,f-c,p-d,E-m).normalize(),i[1].setComponents(l+s,f+c,p+d,E+m).normalize(),i[2].setComponents(l+o,f+u,p+g,E+w).normalize(),i[3].setComponents(l-o,f-u,p-g,E-w).normalize(),i[4].setComponents(l-a,f-h,p-y,E-b).normalize(),t===Xi)i[5].setComponents(l+a,f+h,p+y,E+b).normalize();else if(t===Ca)i[5].setComponents(a,h,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(e){return Fr.center.set(0,0,0),Fr.radius=.7071067811865476,Fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ua.x=r.normal.x>0?e.max.x:e.min.x,ua.y=r.normal.y>0?e.max.y:e.min.y,ua.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lf(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Qg(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],y=h[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let y=h[d];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Is=class n extends Pn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],y=[],p=[];for(let m=0;m<u;m++){let w=m*f-o;for(let b=0;b<c;b++){let E=b*h-s;g.push(E,-w,0),y.push(0,0,1),p.push(b/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let b=w+c*m,E=w+c*(m+1),U=w+1+c*(m+1),T=w+1+c*m;d.push(b,E,T),d.push(E,U,T)}this.setIndex(d),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(y,3)),this.setAttribute("uv",new cn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},e0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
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
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,a0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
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
#endif`,c0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,p0=`#ifdef USE_BUMPMAP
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,w0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`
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
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V0=`#ifdef USE_GRADIENTMAP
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
}`,H0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X0=`uniform bool receiveShadow;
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
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,K0=`struct PhysicalMaterial {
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
}`,Q0=`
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,tv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cv=`#if defined( USE_POINTS_UV )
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
#endif`,uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`#ifdef USE_MORPHTARGETS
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
#endif`,gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mv=`#ifdef USE_NORMALMAP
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
#endif`,Sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Av=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bv=`float getShadowMask() {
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
}`,kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zv=`#ifdef USE_SKINNING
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
#endif`,Vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hv=`#ifdef USE_SKINNING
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
#endif`,Gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,$v=`#ifdef USE_TRANSMISSION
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ex=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
}`,ax=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,vx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,yx=`#define NORMAL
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
}`,_x=`#define NORMAL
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
}`,bx=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
}`,Ex=`#define TOON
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
}`,Ax=`#define TOON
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
}`,Tx=`uniform float size;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Px=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:e0,alphahash_pars_fragment:t0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:r0,alphatest_pars_fragment:s0,aomap_fragment:o0,aomap_pars_fragment:a0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:u0,beginnormal_vertex:h0,bsdfs:d0,iridescence_fragment:f0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:x0,color_fragment:y0,color_pars_fragment:_0,color_pars_vertex:b0,color_vertex:M0,common:S0,cube_uv_reflection_fragment:w0,defaultnormal_vertex:E0,displacementmap_pars_vertex:A0,displacementmap_vertex:T0,emissivemap_fragment:C0,emissivemap_pars_fragment:R0,colorspace_fragment:P0,colorspace_pars_fragment:I0,envmap_fragment:L0,envmap_common_pars_fragment:D0,envmap_pars_fragment:U0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:q0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:k0,fog_pars_fragment:z0,gradientmap_pars_fragment:V0,lightmap_pars_fragment:H0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:W0,lights_pars_begin:X0,lights_toon_fragment:Y0,lights_toon_pars_fragment:$0,lights_phong_fragment:j0,lights_phong_pars_fragment:Z0,lights_physical_fragment:J0,lights_physical_pars_fragment:K0,lights_fragment_begin:Q0,lights_fragment_maps:ev,lights_fragment_end:tv,logdepthbuf_fragment:nv,logdepthbuf_pars_fragment:iv,logdepthbuf_pars_vertex:rv,logdepthbuf_vertex:sv,map_fragment:ov,map_pars_fragment:av,map_particle_fragment:lv,map_particle_pars_fragment:cv,metalnessmap_fragment:uv,metalnessmap_pars_fragment:hv,morphinstance_vertex:dv,morphcolor_vertex:fv,morphnormal_vertex:pv,morphtarget_pars_vertex:mv,morphtarget_vertex:gv,normal_fragment_begin:vv,normal_fragment_maps:xv,normal_pars_fragment:yv,normal_pars_vertex:_v,normal_vertex:bv,normalmap_pars_fragment:Mv,clearcoat_normal_fragment_begin:Sv,clearcoat_normal_fragment_maps:wv,clearcoat_pars_fragment:Ev,iridescence_pars_fragment:Av,opaque_fragment:Tv,packing:Cv,premultiplied_alpha_fragment:Rv,project_vertex:Pv,dithering_fragment:Iv,dithering_pars_fragment:Lv,roughnessmap_fragment:Dv,roughnessmap_pars_fragment:Uv,shadowmap_pars_fragment:Nv,shadowmap_pars_vertex:Fv,shadowmap_vertex:Ov,shadowmask_pars_fragment:Bv,skinbase_vertex:kv,skinning_pars_vertex:zv,skinning_vertex:Vv,skinnormal_vertex:Hv,specularmap_fragment:Gv,specularmap_pars_fragment:Wv,tonemapping_fragment:Xv,tonemapping_pars_fragment:qv,transmission_fragment:Yv,transmission_pars_fragment:$v,uv_pars_fragment:jv,uv_pars_vertex:Zv,uv_vertex:Jv,worldpos_vertex:Kv,background_vert:Qv,background_frag:ex,backgroundCube_vert:tx,backgroundCube_frag:nx,cube_vert:ix,cube_frag:rx,depth_vert:sx,depth_frag:ox,distanceRGBA_vert:ax,distanceRGBA_frag:lx,equirect_vert:cx,equirect_frag:ux,linedashed_vert:hx,linedashed_frag:dx,meshbasic_vert:fx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:vx,meshmatcap_frag:xx,meshnormal_vert:yx,meshnormal_frag:_x,meshphong_vert:bx,meshphong_frag:Mx,meshphysical_vert:Sx,meshphysical_frag:wx,meshtoon_vert:Ex,meshtoon_frag:Ax,points_vert:Tx,points_frag:Cx,shadow_vert:Rx,shadow_frag:Px,sprite_vert:Ix,sprite_frag:Lx},We={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Si={basic:{uniforms:Un([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Un([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Et(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Un([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Un([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Un([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Et(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Un([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Un([We.points,We.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Un([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Un([We.common,We.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Un([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Un([We.sprite,We.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Un([We.common,We.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Un([We.lights,We.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Si.physical={uniforms:Un([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var ha={r:0,b:0,g:0},Or=new Ei,Dx=new qt;function Ux(n,e,t,i,r,s,o){let a=new Et(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?t:e).get(b)),b}function y(w){let b=!1,E=g(w);E===null?m(a,l):E&&E.isColor&&(m(E,1),b=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(w,b){let E=g(b);E&&(E.isCubeTexture||E.mapping===qa)?(u===void 0&&(u=new kt(new Wr(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Ps(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Or.copy(b.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(Or)),u.material.toneMapped=Bt.getTransfer(E.colorSpace)!==Yt,(h!==E||f!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new kt(new Is(2,2),new Ai({name:"BackgroundMaterial",uniforms:Ps(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:pr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Bt.getTransfer(E.colorSpace)!==Yt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,b){w.getRGB(ha,af(n)),i.buffers.color.setClear(ha.r,ha.g,ha.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:y,addToRenderList:p}}function Nx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(_,S,Y,P,L){let B=!1,H=h(P,Y,S);s!==H&&(s=H,c(s.object)),B=d(_,P,Y,L),B&&g(_,P,Y,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,E(_,S,Y,P),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function h(_,S,Y){let P=Y.wireframe===!0,L=i[_.id];L===void 0&&(L={},i[_.id]=L);let B=L[S.id];B===void 0&&(B={},L[S.id]=B);let H=B[P];return H===void 0&&(H=f(l()),B[P]=H),H}function f(_){let S=[],Y=[],P=[];for(let L=0;L<t;L++)S[L]=0,Y[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:Y,attributeDivisors:P,object:_,attributes:{},index:null}}function d(_,S,Y,P){let L=s.attributes,B=S.attributes,H=0,re=Y.getAttributes();for(let ee in re)if(re[ee].location>=0){let ue=L[ee],Ce=B[ee];if(Ce===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(Ce=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(Ce=_.instanceColor)),ue===void 0||ue.attribute!==Ce||Ce&&ue.data!==Ce.data)return!0;H++}return s.attributesNum!==H||s.index!==P}function g(_,S,Y,P){let L={},B=S.attributes,H=0,re=Y.getAttributes();for(let ee in re)if(re[ee].location>=0){let ue=B[ee];ue===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor));let Ce={};Ce.attribute=ue,ue&&ue.data&&(Ce.data=ue.data),L[ee]=Ce,H++}s.attributes=L,s.attributesNum=H,s.index=P}function y(){let _=s.newAttributes;for(let S=0,Y=_.length;S<Y;S++)_[S]=0}function p(_){m(_,0)}function m(_,S){let Y=s.newAttributes,P=s.enabledAttributes,L=s.attributeDivisors;Y[_]=1,P[_]===0&&(n.enableVertexAttribArray(_),P[_]=1),L[_]!==S&&(n.vertexAttribDivisor(_,S),L[_]=S)}function w(){let _=s.newAttributes,S=s.enabledAttributes;for(let Y=0,P=S.length;Y<P;Y++)S[Y]!==_[Y]&&(n.disableVertexAttribArray(Y),S[Y]=0)}function b(_,S,Y,P,L,B,H){H===!0?n.vertexAttribIPointer(_,S,Y,L,B):n.vertexAttribPointer(_,S,Y,P,L,B)}function E(_,S,Y,P){y();let L=P.attributes,B=Y.getAttributes(),H=S.defaultAttributeValues;for(let re in B){let ee=B[re];if(ee.location>=0){let ye=L[re];if(ye===void 0&&(re==="instanceMatrix"&&_.instanceMatrix&&(ye=_.instanceMatrix),re==="instanceColor"&&_.instanceColor&&(ye=_.instanceColor)),ye!==void 0){let ue=ye.normalized,Ce=ye.itemSize,ie=e.get(ye);if(ie===void 0)continue;let de=ie.buffer,W=ie.type,q=ie.bytesPerElement,oe=W===n.INT||W===n.UNSIGNED_INT||ye.gpuType===Tu;if(ye.isInterleavedBufferAttribute){let pe=ye.data,Ie=pe.stride,ke=ye.offset;if(pe.isInstancedInterleavedBuffer){for(let Pe=0;Pe<ee.locationSize;Pe++)m(ee.location+Pe,pe.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Pe=0;Pe<ee.locationSize;Pe++)p(ee.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,de);for(let Pe=0;Pe<ee.locationSize;Pe++)b(ee.location+Pe,Ce/ee.locationSize,W,ue,Ie*q,(ke+Ce/ee.locationSize*Pe)*q,oe)}else{if(ye.isInstancedBufferAttribute){for(let pe=0;pe<ee.locationSize;pe++)m(ee.location+pe,ye.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let pe=0;pe<ee.locationSize;pe++)p(ee.location+pe);n.bindBuffer(n.ARRAY_BUFFER,de);for(let pe=0;pe<ee.locationSize;pe++)b(ee.location+pe,Ce/ee.locationSize,W,ue,Ce*q,Ce/ee.locationSize*pe*q,oe)}}else if(H!==void 0){let ue=H[re];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(ee.location,ue);break;case 3:n.vertexAttrib3fv(ee.location,ue);break;case 4:n.vertexAttrib4fv(ee.location,ue);break;default:n.vertexAttrib1fv(ee.location,ue)}}}}w()}function U(){F();for(let _ in i){let S=i[_];for(let Y in S){let P=S[Y];for(let L in P)u(P[L].object),delete P[L];delete S[Y]}delete i[_]}}function T(_){if(i[_.id]===void 0)return;let S=i[_.id];for(let Y in S){let P=S[Y];for(let L in P)u(P[L].object),delete P[L];delete S[Y]}delete i[_.id]}function R(_){for(let S in i){let Y=i[S];if(Y[_.id]===void 0)continue;let P=Y[_.id];for(let L in P)u(P[L].object),delete P[L];delete Y[_.id]}}function F(){X(),o=!0,s!==r&&(s=r,c(s.object))}function X(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:F,resetDefaultState:X,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:p,disableUnusedAttributes:w}}function Fx(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y];for(let y=0;y<f.length;y++)t.update(g,i,f[y])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ox(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==mi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let F=R===So&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==qi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Wi&&!F)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){let R=e.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:E,vertexTextures:U,maxSamples:T}}function Bx(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Vi,a=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let w=s?0:i,b=w*4,E=m.clippingState||null;l.value=E,E=u(g,f,b,d);for(let U=0;U!==b;++U)E[U]=t[U];m.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=d+y*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,E=d;b!==y;++b,E+=4)o.copy(h[b]).applyMatrix4(w,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function kx(n){let e=new WeakMap;function t(o,a){return a===xc?o.mapping=Es:a===yc&&(o.mapping=As),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===xc||a===yc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new eu(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ls=class extends Ua{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ys=4,hd=[.125,.215,.35,.446,.526,.582],Vr=20,ec=new Ls,dd=new Et,tc=null,nc=0,ic=0,rc=!1,kr=(1+Math.sqrt(5))/2,xs=1/kr,fd=[new j(-kr,xs,0),new j(kr,xs,0),new j(-xs,0,kr),new j(xs,0,kr),new j(0,kr,-xs),new j(0,kr,xs),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],Ds=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=rc,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pi,minFilter:pi,generateMipmaps:!1,type:So,format:mi,colorSpace:xr,depthBuffer:!1},r=pd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zx(s)),this._blurMaterial=Vx(s,e,t)}return r}_compileMaterial(e){let t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,i,r){let a=new Vn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(dd),u.toneMapping=fr,u.autoClear=!1;let d=new oi({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),g=new kt(new Wr,d),y=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,y=!0):(d.color.copy(dd),y=!0);for(let m=0;m<6;m++){let w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let b=this._cubeSize;da(r,w*b,m>2?b:0,b,b),u.setRenderTarget(r),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Es||e.mapping===As;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;da(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ec)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=fd[(r-s-1)%fd.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new kt(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Vr-1),y=s/g,p=isFinite(s)?1+Math.floor(u*y):Vr;p>Vr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Vr}`);let m=[],w=0;for(let R=0;R<Vr;++R){let F=R/y,X=Math.exp(-F*F/2);m.push(X),R===0?w+=X:R<p&&(w+=2*X)}for(let R=0;R<m.length;R++)m[R]=m[R]/w;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let E=this._sizeLods[r],U=3*E*(r>b-ys?r-b+ys:0),T=4*(this._cubeSize-E);da(t,U,T,3*E,2*E),l.setRenderTarget(t),l.render(h,ec)}};function zx(n){let e=[],t=[],i=[],r=n,s=n-ys+1+hd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-ys?l=hd[o-n+ys-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,y=3,p=2,m=1,w=new Float32Array(y*g*d),b=new Float32Array(p*g*d),E=new Float32Array(m*g*d);for(let T=0;T<d;T++){let R=T%3*2/3-1,F=T>2?0:-1,X=[R,F,0,R+2/3,F,0,R+2/3,F+1,0,R,F,0,R+2/3,F+1,0,R,F+1,0];w.set(X,y*g*T),b.set(f,p*g*T);let _=[T,T,T,T,T,T];E.set(_,m*g*T)}let U=new Pn;U.setAttribute("position",new bn(w,y)),U.setAttribute("uv",new bn(b,p)),U.setAttribute("faceIndex",new bn(E,m)),e.push(U),r>ys&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function pd(n,e,t){let i=new Yi(n,e,t);return i.texture.mapping=qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function da(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Vx(n,e,t){let i=new Float32Array(Vr),r=new j(0,1,0);return new Ai({name:"SphericalGaussianBlur",defines:{n:Vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function md(){return new Ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function gd(){return new Ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Uu(){return`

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
	`}function Hx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===xc||l===yc,u=l===Es||l===As;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ds(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Ds(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Gx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Sa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Wx(n,e,t,i){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)e.remove(y[p])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let y=d[g];for(let p=0,m=y.length;p<m;p++)e.update(y[p],n.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,y=0;if(d!==null){let w=d.array;y=d.version;for(let b=0,E=w.length;b<E;b+=3){let U=w[b+0],T=w[b+1],R=w[b+2];f.push(U,T,T,R,R,U)}}else if(g!==void 0){let w=g.array;y=g.version;for(let b=0,E=w.length/3-1;b<E;b+=3){let U=b+0,T=b+1,R=b+2;f.push(U,T,T,R,R,U)}}else return;let p=new(sf(f)?Da:La)(f,1);p.version=y;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Xx(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,i,1)}function h(f,d,g,y){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,y,0,g);let m=0;for(let w=0;w<g;w++)m+=d[w];for(let w=0;w<y.length;w++)t.update(m,i,y[w])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function qx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Yx(n,e,t){let i=new WeakMap,r=new Ht;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let X=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",X)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let E=a.attributes.position.count*b,U=1;E>e.maxTextureSize&&(U=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let T=new Float32Array(E*U*4*h),R=new Ia(T,E,U,h);R.type=Wi,R.needsUpdate=!0;let F=b*4;for(let _=0;_<h;_++){let S=p[_],Y=m[_],P=w[_],L=E*U*4*_;for(let B=0;B<S.count;B++){let H=B*F;d===!0&&(r.fromBufferAttribute(S,B),T[L+H+0]=r.x,T[L+H+1]=r.y,T[L+H+2]=r.z,T[L+H+3]=0),g===!0&&(r.fromBufferAttribute(Y,B),T[L+H+4]=r.x,T[L+H+5]=r.y,T[L+H+6]=r.z,T[L+H+7]=0),y===!0&&(r.fromBufferAttribute(P,B),T[L+H+8]=r.x,T[L+H+9]=r.y,T[L+H+10]=r.z,T[L+H+11]=P.itemSize===4?r.w:1)}}f={count:h,texture:R,size:new Rt(E,U)},i.set(a,f),a.addEventListener("dispose",X)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function $x(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Fa=class extends Qn{constructor(e,t,i,r,s,o,a,l,c,u=bs){if(u!==bs&&u!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===bs&&(i=Gr),i===void 0&&u===Cs&&(i=Ts),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ri,this.minFilter=l!==void 0?l:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cf=new Qn,vd=new Fa(1,1),uf=new Ia,hf=new Kc,df=new Na,xd=[],yd=[],_d=new Float32Array(16),bd=new Float32Array(9),Md=new Float32Array(4);function Os(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=xd[r];if(s===void 0&&(s=new Float32Array(r),xd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $a(n,e){let t=yd[e];t===void 0&&(t=new Int32Array(e),yd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function Jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function Kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function Qx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,i))return;Md.set(i),n.uniformMatrix2fv(this.addr,!1,Md),pn(t,i)}}function ey(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,i))return;bd.set(i),n.uniformMatrix3fv(this.addr,!1,bd),pn(t,i)}}function ty(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,i))return;_d.set(i),n.uniformMatrix4fv(this.addr,!1,_d),pn(t,i)}}function ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function oy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function uy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(vd.compareFunction=rf,s=vd):s=cf,t.setTexture2D(e||s,r)}function hy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||hf,r)}function dy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||df,r)}function fy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||uf,r)}function py(n){switch(n){case 5126:return jx;case 35664:return Zx;case 35665:return Jx;case 35666:return Kx;case 35674:return Qx;case 35675:return ey;case 35676:return ty;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return ry;case 35669:case 35673:return sy;case 5125:return oy;case 36294:return ay;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}function my(n,e){n.uniform1fv(this.addr,e)}function gy(n,e){let t=Os(e,this.size,2);n.uniform2fv(this.addr,t)}function vy(n,e){let t=Os(e,this.size,3);n.uniform3fv(this.addr,t)}function xy(n,e){let t=Os(e,this.size,4);n.uniform4fv(this.addr,t)}function yy(n,e){let t=Os(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _y(n,e){let t=Os(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function by(n,e){let t=Os(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function My(n,e){n.uniform1iv(this.addr,e)}function Sy(n,e){n.uniform2iv(this.addr,e)}function wy(n,e){n.uniform3iv(this.addr,e)}function Ey(n,e){n.uniform4iv(this.addr,e)}function Ay(n,e){n.uniform1uiv(this.addr,e)}function Ty(n,e){n.uniform2uiv(this.addr,e)}function Cy(n,e){n.uniform3uiv(this.addr,e)}function Ry(n,e){n.uniform4uiv(this.addr,e)}function Py(n,e,t){let i=this.cache,r=e.length,s=$a(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||cf,s[o])}function Iy(n,e,t){let i=this.cache,r=e.length,s=$a(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||hf,s[o])}function Ly(n,e,t){let i=this.cache,r=e.length,s=$a(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||df,s[o])}function Dy(n,e,t){let i=this.cache,r=e.length,s=$a(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||uf,s[o])}function Uy(n){switch(n){case 5126:return my;case 35664:return gy;case 35665:return vy;case 35666:return xy;case 35674:return yy;case 35675:return _y;case 35676:return by;case 5124:case 35670:return My;case 35667:case 35671:return Sy;case 35668:case 35672:return wy;case 35669:case 35673:return Ey;case 5125:return Ay;case 36294:return Ty;case 36295:return Cy;case 36296:return Ry;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Dy}}var tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=py(t.type)}},nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uy(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},sc=/(\w+)(\])?(\[|\.)?/g;function Sd(n,e){n.seq.push(e),n.map[e.id]=e}function Ny(n,e,t){let i=n.name,r=i.length;for(sc.lastIndex=0;;){let s=sc.exec(i),o=sc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Sd(t,c===void 0?new tu(a,n,e):new nu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new iu(a),Sd(t,h)),t=h}}}var Ss=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Ny(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function wd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Fy=37297,Oy=0;function By(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function ky(n){let e=Bt.getPrimaries(Bt.workingColorSpace),t=Bt.getPrimaries(n),i;switch(e===t?i="":e===Ta&&t===Aa?i="LinearDisplayP3ToLinearSRGB":e===Aa&&t===Ta&&(i="LinearSRGBToLinearDisplayP3"),n){case xr:case Ya:return[i,"LinearTransferOETF"];case Kn:case Du:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ed(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+By(n.getShaderSource(e),o)}else return r}function zy(n,e){let t=ky(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Vy(n,e){let t;switch(e){case dg:t="Linear";break;case fg:t="Reinhard";break;case pg:t="Cineon";break;case Au:t="ACESFilmic";break;case gg:t="AgX";break;case vg:t="Neutral";break;case mg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fa=new j;function Hy(){Bt.getLuminanceCoefficients(fa);let n=fa.x.toFixed(4),e=fa.y.toFixed(4),t=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function Wy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function fo(n){return n!==""}function Ad(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Td(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(qy,$y)}var Yy=new Map;function $y(n,e){let t=_t[e];if(t===void 0){let i=Yy.get(e);if(i!==void 0)t=_t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ru(t)}var jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(n){return n.replace(jy,Zy)}function Zy(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Rd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Jy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ky(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Es:case As:e="ENVMAP_TYPE_CUBE";break;case qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===As&&(e="ENVMAP_MODE_REFRACTION"),e}function e_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wd:e="ENVMAP_BLENDING_MULTIPLY";break;case ug:e="ENVMAP_BLENDING_MIX";break;case hg:e="ENVMAP_BLENDING_ADD";break}return e}function t_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function n_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Jy(t),c=Ky(t),u=Qy(t),h=e_(t),f=t_(t),d=Gy(t),g=Wy(s),y=r.createProgram(),p,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),m.length>0&&(m+=`
`)):(p=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),m=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fr?"#define TONE_MAPPING":"",t.toneMapping!==fr?_t.tonemapping_pars_fragment:"",t.toneMapping!==fr?Vy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,zy("linearToOutputTexel",t.outputColorSpace),Hy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),o=ru(o),o=Ad(o,t),o=Td(o,t),a=ru(a),a=Ad(a,t),a=Td(a,t),o=Cd(o),a=Cd(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=w+p+o,E=w+m+a,U=wd(r,r.VERTEX_SHADER,b),T=wd(r,r.FRAGMENT_SHADER,E);r.attachShader(y,U),r.attachShader(y,T),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function R(S){if(n.debug.checkShaderErrors){let Y=r.getProgramInfoLog(y).trim(),P=r.getShaderInfoLog(U).trim(),L=r.getShaderInfoLog(T).trim(),B=!0,H=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,U,T);else{let re=Ed(r,U,"vertex"),ee=Ed(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+Y+`
`+re+`
`+ee)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(P===""||L==="")&&(H=!1);H&&(S.diagnostics={runnable:B,programLog:Y,vertexShader:{log:P,prefix:p},fragmentShader:{log:L,prefix:m}})}r.deleteShader(U),r.deleteShader(T),F=new Ss(r,y),X=Xy(r,y)}let F;this.getUniforms=function(){return F===void 0&&R(this),F};let X;this.getAttributes=function(){return X===void 0&&R(this),X};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(y,Fy)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Oy++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=U,this.fragmentShader=T,this}var i_=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ou(e),t.set(e,i)),i}},ou=class{constructor(e){this.id=i_++,this.code=e,this.usedTimes=0}};function r_(n,e,t,i,r,s,o){let a=new vo,l=new su,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.reverseDepthBuffer,d=r.vertexTextures,g=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,S,Y,P,L){let B=P.fog,H=L.geometry,re=_.isMeshStandardMaterial?P.environment:null,ee=(_.isMeshStandardMaterial?t:e).get(_.envMap||re),ye=ee&&ee.mapping===qa?ee.image.height:null,ue=y[_.type];_.precision!==null&&(g=r.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let Ce=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ie=Ce!==void 0?Ce.length:0,de=0;H.morphAttributes.position!==void 0&&(de=1),H.morphAttributes.normal!==void 0&&(de=2),H.morphAttributes.color!==void 0&&(de=3);let W,q,oe,pe;if(ue){let nn=Si[ue];W=nn.vertexShader,q=nn.fragmentShader}else W=_.vertexShader,q=_.fragmentShader,l.update(_),oe=l.getVertexShaderID(_),pe=l.getFragmentShaderID(_);let Ie=n.getRenderTarget(),ke=L.isInstancedMesh===!0,Pe=L.isBatchedMesh===!0,Oe=!!_.map,Xe=!!_.matcap,k=!!ee,mt=!!_.aoMap,be=!!_.lightMap,Ge=!!_.bumpMap,Le=!!_.normalMap,Ee=!!_.displacementMap,Be=!!_.emissiveMap,D=!!_.metalnessMap,M=!!_.roughnessMap,ne=_.anisotropy>0,me=_.clearcoat>0,ve=_.dispersion>0,ge=_.iridescence>0,Ye=_.sheen>0,Ae=_.transmission>0,ze=ne&&!!_.anisotropyMap,pt=me&&!!_.clearcoatMap,xe=me&&!!_.clearcoatNormalMap,Fe=me&&!!_.clearcoatRoughnessMap,nt=ge&&!!_.iridescenceMap,it=ge&&!!_.iridescenceThicknessMap,Ve=Ye&&!!_.sheenColorMap,gt=Ye&&!!_.sheenRoughnessMap,je=!!_.specularMap,Mt=!!_.specularColorMap,V=!!_.specularIntensityMap,ce=Ae&&!!_.transmissionMap,$=Ae&&!!_.thicknessMap,le=!!_.gradientMap,Me=!!_.alphaMap,Te=_.alphaTest>0,Je=!!_.alphaHash,St=!!_.extensions,Nt=fr;_.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(Nt=n.toneMapping);let ft={shaderID:ue,shaderType:_.type,shaderName:_.name,vertexShader:W,fragmentShader:q,defines:_.defines,customVertexShaderID:oe,customFragmentShaderID:pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:Pe,batchingColor:Pe&&L._colorsTexture!==null,instancing:ke,instancingColor:ke&&L.instanceColor!==null,instancingMorph:ke&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:xr,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:Xe,envMap:k,envMapMode:k&&ee.mapping,envMapCubeUVHeight:ye,aoMap:mt,lightMap:be,bumpMap:Ge,normalMap:Le,displacementMap:d&&Ee,emissiveMap:Be,normalMapObjectSpace:Le&&_.normalMapType===bg,normalMapTangentSpace:Le&&_.normalMapType===nf,metalnessMap:D,roughnessMap:M,anisotropy:ne,anisotropyMap:ze,clearcoat:me,clearcoatMap:pt,clearcoatNormalMap:xe,clearcoatRoughnessMap:Fe,dispersion:ve,iridescence:ge,iridescenceMap:nt,iridescenceThicknessMap:it,sheen:Ye,sheenColorMap:Ve,sheenRoughnessMap:gt,specularMap:je,specularColorMap:Mt,specularIntensityMap:V,transmission:Ae,transmissionMap:ce,thicknessMap:$,gradientMap:le,opaque:_.transparent===!1&&_.blending===_s&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:Te,alphaHash:Je,combine:_.combine,mapUv:Oe&&p(_.map.channel),aoMapUv:mt&&p(_.aoMap.channel),lightMapUv:be&&p(_.lightMap.channel),bumpMapUv:Ge&&p(_.bumpMap.channel),normalMapUv:Le&&p(_.normalMap.channel),displacementMapUv:Ee&&p(_.displacementMap.channel),emissiveMapUv:Be&&p(_.emissiveMap.channel),metalnessMapUv:D&&p(_.metalnessMap.channel),roughnessMapUv:M&&p(_.roughnessMap.channel),anisotropyMapUv:ze&&p(_.anisotropyMap.channel),clearcoatMapUv:pt&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:gt&&p(_.sheenRoughnessMap.channel),specularMapUv:je&&p(_.specularMap.channel),specularColorMapUv:Mt&&p(_.specularColorMap.channel),specularIntensityMapUv:V&&p(_.specularIntensityMap.channel),transmissionMapUv:ce&&p(_.transmissionMap.channel),thicknessMapUv:$&&p(_.thicknessMap.channel),alphaMapUv:Me&&p(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Le||ne),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(Oe||Me),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:f,skinning:L.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:de,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&Y.length>0,shadowMapType:n.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&Bt.getTransfer(_.map.colorSpace)===Yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nn,flipSided:_.side===Cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:St&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&_.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function w(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let Y in _.defines)S.push(Y),S.push(_.defines[Y]);return _.isRawShaderMaterial===!1&&(b(S,_),E(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function b(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function E(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),_.push(a.mask)}function U(_){let S=y[_.type],Y;if(S){let P=Si[S];Y=$g.clone(P.uniforms)}else Y=_.uniforms;return Y}function T(_,S){let Y;for(let P=0,L=u.length;P<L;P++){let B=u[P];if(B.cacheKey===S){Y=B,++Y.usedTimes;break}}return Y===void 0&&(Y=new n_(n,S,_,s),u.push(Y)),Y}function R(_){if(--_.usedTimes===0){let S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function F(_){l.remove(_)}function X(){l.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:U,acquireProgram:T,releaseProgram:R,releaseShaderCache:F,programs:u,dispose:X}}function s_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function o_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Pd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Id(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,f,d,g,y,p){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:y,group:p},n[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=y,m.group=p),e++,m}function a(h,f,d,g,y,p){let m=o(h,f,d,g,y,p);d.transmission>0?i.push(m):d.transparent===!0?r.push(m):t.push(m)}function l(h,f,d,g,y,p){let m=o(h,f,d,g,y,p);d.transmission>0?i.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||o_),i.length>1&&i.sort(f||Pd),r.length>1&&r.sort(f||Pd)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function a_(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Id,n.set(i,[o])):r>=s.length?(o=new Id,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function l_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new Et};break;case"SpotLight":t={position:new j,direction:new j,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function c_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var u_=0;function h_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function d_(n){let e=new l_,t=c_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);let r=new j,s=new qt,o=new qt;function a(c){let u=0,h=0,f=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let d=0,g=0,y=0,p=0,m=0,w=0,b=0,E=0,U=0,T=0,R=0;c.sort(h_);for(let X=0,_=c.length;X<_;X++){let S=c[X],Y=S.color,P=S.intensity,L=S.distance,B=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=Y.r*P,h+=Y.g*P,f+=Y.b*P;else if(S.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(S.sh.coefficients[H],P);R++}else if(S.isDirectionalLight){let H=e.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let re=S.shadow,ee=t.get(S);ee.shadowIntensity=re.intensity,ee.shadowBias=re.bias,ee.shadowNormalBias=re.normalBias,ee.shadowRadius=re.radius,ee.shadowMapSize=re.mapSize,i.directionalShadow[d]=ee,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=S.shadow.matrix,w++}i.directional[d]=H,d++}else if(S.isSpotLight){let H=e.get(S);H.position.setFromMatrixPosition(S.matrixWorld),H.color.copy(Y).multiplyScalar(P),H.distance=L,H.coneCos=Math.cos(S.angle),H.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),H.decay=S.decay,i.spot[y]=H;let re=S.shadow;if(S.map&&(i.spotLightMap[U]=S.map,U++,re.updateMatrices(S),S.castShadow&&T++),i.spotLightMatrix[y]=re.matrix,S.castShadow){let ee=t.get(S);ee.shadowIntensity=re.intensity,ee.shadowBias=re.bias,ee.shadowNormalBias=re.normalBias,ee.shadowRadius=re.radius,ee.shadowMapSize=re.mapSize,i.spotShadow[y]=ee,i.spotShadowMap[y]=B,E++}y++}else if(S.isRectAreaLight){let H=e.get(S);H.color.copy(Y).multiplyScalar(P),H.halfWidth.set(S.width*.5,0,0),H.halfHeight.set(0,S.height*.5,0),i.rectArea[p]=H,p++}else if(S.isPointLight){let H=e.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),H.distance=S.distance,H.decay=S.decay,S.castShadow){let re=S.shadow,ee=t.get(S);ee.shadowIntensity=re.intensity,ee.shadowBias=re.bias,ee.shadowNormalBias=re.normalBias,ee.shadowRadius=re.radius,ee.shadowMapSize=re.mapSize,ee.shadowCameraNear=re.camera.near,ee.shadowCameraFar=re.camera.far,i.pointShadow[g]=ee,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=S.shadow.matrix,b++}i.point[g]=H,g++}else if(S.isHemisphereLight){let H=e.get(S);H.skyColor.copy(S.color).multiplyScalar(P),H.groundColor.copy(S.groundColor).multiplyScalar(P),i.hemi[m]=H,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let F=i.hash;(F.directionalLength!==d||F.pointLength!==g||F.spotLength!==y||F.rectAreaLength!==p||F.hemiLength!==m||F.numDirectionalShadows!==w||F.numPointShadows!==b||F.numSpotShadows!==E||F.numSpotMaps!==U||F.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=E+U-T,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,F.directionalLength=d,F.pointLength=g,F.spotLength=y,F.rectAreaLength=p,F.hemiLength=m,F.numDirectionalShadows=w,F.numPointShadows=b,F.numSpotShadows=E,F.numSpotMaps=U,F.numLightProbes=R,i.version=u_++)}function l(c,u){let h=0,f=0,d=0,g=0,y=0,p=u.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let b=c[m];if(b.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),h++}else if(b.isSpotLight){let E=i.spot[d];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(b.isRectAreaLight){let E=i.rectArea[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(b.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let E=i.hemi[y];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),y++}}}return{setup:a,setupView:l,state:i}}function Ld(n){let e=new d_(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function f_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Ld(n),e.set(r,[a])):s>=o.length?(a=new Ld(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var au=class extends vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lu=class extends vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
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
}`;function g_(n,e,t){let i=new xo,r=new Rt,s=new Rt,o=new Ht,a=new au({depthPacking:_g}),l=new lu,c={},u=t.maxTextureSize,h={[pr]:Cn,[Cn]:pr,[Nn]:Nn},f=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Pn;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new kt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gd;let m=this.type;this.render=function(T,R,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let X=n.getRenderTarget(),_=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(dr),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let P=m!==zi&&this.type===zi,L=m===zi&&this.type!==zi;for(let B=0,H=T.length;B<H;B++){let re=T[B],ee=re.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;r.copy(ee.mapSize);let ye=ee.getFrameExtents();if(r.multiply(ye),s.copy(ee.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ye.x),r.x=s.x*ye.x,ee.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ye.y),r.y=s.y*ye.y,ee.mapSize.y=s.y)),ee.map===null||P===!0||L===!0){let Ce=this.type!==zi?{minFilter:ri,magFilter:ri}:{};ee.map!==null&&ee.map.dispose(),ee.map=new Yi(r.x,r.y,Ce),ee.map.texture.name=re.name+".shadowMap",ee.camera.updateProjectionMatrix()}n.setRenderTarget(ee.map),n.clear();let ue=ee.getViewportCount();for(let Ce=0;Ce<ue;Ce++){let ie=ee.getViewport(Ce);o.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),Y.viewport(o),ee.updateMatrices(re,Ce),i=ee.getFrustum(),E(R,F,ee.camera,re,this.type)}ee.isPointLightShadow!==!0&&this.type===zi&&w(ee,F),ee.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(X,_,S)};function w(T,R){let F=e.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Yi(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,F,f,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,F,d,y,null)}function b(T,R,F,X){let _=null,S=F.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)_=S;else if(_=F.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let Y=_.uuid,P=R.uuid,L=c[Y];L===void 0&&(L={},c[Y]=L);let B=L[P];B===void 0&&(B=_.clone(),L[P]=B,R.addEventListener("dispose",U)),_=B}if(_.visible=R.visible,_.wireframe=R.wireframe,X===zi?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:h[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,F.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let Y=n.properties.get(_);Y.light=F}return _}function E(T,R,F,X,_){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===zi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,T.matrixWorld);let P=e.update(T),L=T.material;if(Array.isArray(L)){let B=P.groups;for(let H=0,re=B.length;H<re;H++){let ee=B[H],ye=L[ee.materialIndex];if(ye&&ye.visible){let ue=b(T,ye,X,_);T.onBeforeShadow(n,T,R,F,P,ue,ee),n.renderBufferDirect(F,null,P,ue,T,ee),T.onAfterShadow(n,T,R,F,P,ue,ee)}}}else if(L.visible){let B=b(T,L,X,_);T.onBeforeShadow(n,T,R,F,P,B,null),n.renderBufferDirect(F,null,P,B,T,null),T.onAfterShadow(n,T,R,F,P,B,null)}}let Y=T.children;for(let P=0,L=Y.length;P<L;P++)E(Y[P],R,F,X,_)}function U(T){T.target.removeEventListener("dispose",U);for(let F in c){let X=c[F],_=T.target.uuid;_ in X&&(X[_].dispose(),delete X[_])}}}var v_={[hc]:dc,[fc]:gc,[pc]:vc,[ws]:mc,[dc]:hc,[gc]:fc,[vc]:pc,[mc]:ws};function x_(n){function e(){let V=!1,ce=new Ht,$=null,le=new Ht(0,0,0,0);return{setMask:function(Me){$!==Me&&!V&&(n.colorMask(Me,Me,Me,Me),$=Me)},setLocked:function(Me){V=Me},setClear:function(Me,Te,Je,St,Nt){Nt===!0&&(Me*=St,Te*=St,Je*=St),ce.set(Me,Te,Je,St),le.equals(ce)===!1&&(n.clearColor(Me,Te,Je,St),le.copy(ce))},reset:function(){V=!1,$=null,le.set(-1,0,0,0)}}}function t(){let V=!1,ce=!1,$=null,le=null,Me=null;return{setReversed:function(Te){ce=Te},setTest:function(Te){Te?oe(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(Te){$!==Te&&!V&&(n.depthMask(Te),$=Te)},setFunc:function(Te){if(ce&&(Te=v_[Te]),le!==Te){switch(Te){case hc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case fc:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case pc:n.depthFunc(n.EQUAL);break;case mc:n.depthFunc(n.GEQUAL);break;case gc:n.depthFunc(n.GREATER);break;case vc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=Te}},setLocked:function(Te){V=Te},setClear:function(Te){Me!==Te&&(n.clearDepth(Te),Me=Te)},reset:function(){V=!1,$=null,le=null,Me=null}}}function i(){let V=!1,ce=null,$=null,le=null,Me=null,Te=null,Je=null,St=null,Nt=null;return{setTest:function(ft){V||(ft?oe(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(ft){ce!==ft&&!V&&(n.stencilMask(ft),ce=ft)},setFunc:function(ft,nn,sn){($!==ft||le!==nn||Me!==sn)&&(n.stencilFunc(ft,nn,sn),$=ft,le=nn,Me=sn)},setOp:function(ft,nn,sn){(Te!==ft||Je!==nn||St!==sn)&&(n.stencilOp(ft,nn,sn),Te=ft,Je=nn,St=sn)},setLocked:function(ft){V=ft},setClear:function(ft){Nt!==ft&&(n.clearStencil(ft),Nt=ft)},reset:function(){V=!1,ce=null,$=null,le=null,Me=null,Te=null,Je=null,St=null,Nt=null}}}let r=new e,s=new t,o=new i,a=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,f=[],d=null,g=!1,y=null,p=null,m=null,w=null,b=null,E=null,U=null,T=new Et(0,0,0),R=0,F=!1,X=null,_=null,S=null,Y=null,P=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,re=n.getParameter(n.VERSION);re.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(re)[1]),B=H>=1):re.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),B=H>=2);let ee=null,ye={},ue=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),ie=new Ht().fromArray(ue),de=new Ht().fromArray(Ce);function W(V,ce,$,le){let Me=new Uint8Array(4),Te=n.createTexture();n.bindTexture(V,Te),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<$;Je++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(ce+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Te}let q={};q[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),s.setFunc(ws),be(!1),Ge(Bh),oe(n.CULL_FACE),k(dr);function oe(V){c[V]!==!0&&(n.enable(V),c[V]=!0)}function pe(V){c[V]!==!1&&(n.disable(V),c[V]=!1)}function Ie(V,ce){return u[V]!==ce?(n.bindFramebuffer(V,ce),u[V]=ce,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ce),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function ke(V,ce){let $=f,le=!1;if(V){$=h.get(ce),$===void 0&&($=[],h.set(ce,$));let Me=V.textures;if($.length!==Me.length||$[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,Je=Me.length;Te<Je;Te++)$[Te]=n.COLOR_ATTACHMENT0+Te;$.length=Me.length,le=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,le=!0);le&&n.drawBuffers($)}function Pe(V){return d!==V?(n.useProgram(V),d=V,!0):!1}let Oe={[zr]:n.FUNC_ADD,[Ym]:n.FUNC_SUBTRACT,[$m]:n.FUNC_REVERSE_SUBTRACT};Oe[jm]=n.MIN,Oe[Zm]=n.MAX;let Xe={[Jm]:n.ZERO,[Km]:n.ONE,[Qm]:n.SRC_COLOR,[cc]:n.SRC_ALPHA,[sg]:n.SRC_ALPHA_SATURATE,[ig]:n.DST_COLOR,[tg]:n.DST_ALPHA,[eg]:n.ONE_MINUS_SRC_COLOR,[uc]:n.ONE_MINUS_SRC_ALPHA,[rg]:n.ONE_MINUS_DST_COLOR,[ng]:n.ONE_MINUS_DST_ALPHA,[og]:n.CONSTANT_COLOR,[ag]:n.ONE_MINUS_CONSTANT_COLOR,[lg]:n.CONSTANT_ALPHA,[cg]:n.ONE_MINUS_CONSTANT_ALPHA};function k(V,ce,$,le,Me,Te,Je,St,Nt,ft){if(V===dr){g===!0&&(pe(n.BLEND),g=!1);return}if(g===!1&&(oe(n.BLEND),g=!0),V!==qm){if(V!==y||ft!==F){if((p!==zr||b!==zr)&&(n.blendEquation(n.FUNC_ADD),p=zr,b=zr),ft)switch(V){case _s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFunc(n.ONE,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}m=null,w=null,E=null,U=null,T.set(0,0,0),R=0,y=V,F=ft}return}Me=Me||ce,Te=Te||$,Je=Je||le,(ce!==p||Me!==b)&&(n.blendEquationSeparate(Oe[ce],Oe[Me]),p=ce,b=Me),($!==m||le!==w||Te!==E||Je!==U)&&(n.blendFuncSeparate(Xe[$],Xe[le],Xe[Te],Xe[Je]),m=$,w=le,E=Te,U=Je),(St.equals(T)===!1||Nt!==R)&&(n.blendColor(St.r,St.g,St.b,Nt),T.copy(St),R=Nt),y=V,F=!1}function mt(V,ce){V.side===Nn?pe(n.CULL_FACE):oe(n.CULL_FACE);let $=V.side===Cn;ce&&($=!$),be($),V.blending===_s&&V.transparent===!1?k(dr):k(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),s.setFunc(V.depthFunc),s.setTest(V.depthTest),s.setMask(V.depthWrite),r.setMask(V.colorWrite);let le=V.stencilWrite;o.setTest(le),le&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ee(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(V){X!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),X=V)}function Ge(V){V!==Gm?(oe(n.CULL_FACE),V!==_&&(V===Bh?n.cullFace(n.BACK):V===Wm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),_=V}function Le(V){V!==S&&(B&&n.lineWidth(V),S=V)}function Ee(V,ce,$){V?(oe(n.POLYGON_OFFSET_FILL),(Y!==ce||P!==$)&&(n.polygonOffset(ce,$),Y=ce,P=$)):pe(n.POLYGON_OFFSET_FILL)}function Be(V){V?oe(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function D(V){V===void 0&&(V=n.TEXTURE0+L-1),ee!==V&&(n.activeTexture(V),ee=V)}function M(V,ce,$){$===void 0&&(ee===null?$=n.TEXTURE0+L-1:$=ee);let le=ye[$];le===void 0&&(le={type:void 0,texture:void 0},ye[$]=le),(le.type!==V||le.texture!==ce)&&(ee!==$&&(n.activeTexture($),ee=$),n.bindTexture(V,ce||q[V]),le.type=V,le.texture=ce)}function ne(){let V=ye[ee];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function me(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ye(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ze(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xe(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Fe(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(V){ie.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),ie.copy(V))}function Ve(V){de.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),de.copy(V))}function gt(V,ce){let $=l.get(ce);$===void 0&&($=new WeakMap,l.set(ce,$));let le=$.get(V);le===void 0&&(le=n.getUniformBlockIndex(ce,V.name),$.set(V,le))}function je(V,ce){let le=l.get(ce).get(V);a.get(ce)!==le&&(n.uniformBlockBinding(ce,le,V.__bindingPointIndex),a.set(ce,le))}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},ee=null,ye={},u={},h=new WeakMap,f=[],d=null,g=!1,y=null,p=null,m=null,w=null,b=null,E=null,U=null,T=new Et(0,0,0),R=0,F=!1,X=null,_=null,S=null,Y=null,P=null,ie.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:oe,disable:pe,bindFramebuffer:Ie,drawBuffers:ke,useProgram:Pe,setBlending:k,setMaterial:mt,setFlipSided:be,setCullFace:Ge,setLineWidth:Le,setPolygonOffset:Ee,setScissorTest:Be,activeTexture:D,bindTexture:M,unbindTexture:ne,compressedTexImage2D:me,compressedTexImage3D:ve,texImage2D:Fe,texImage3D:nt,updateUBOMapping:gt,uniformBlockBinding:je,texStorage2D:pt,texStorage3D:xe,texSubImage2D:ge,texSubImage3D:Ye,compressedTexSubImage2D:Ae,compressedTexSubImage3D:ze,scissor:it,viewport:Ve,reset:Mt}}function Dd(n,e,t,i){let r=y_(i);switch(t){case jd:return n*e;case Jd:return n*e;case Kd:return n*e*2;case Qd:return n*e/r.components*r.byteLength;case Pu:return n*e/r.components*r.byteLength;case ef:return n*e*2/r.components*r.byteLength;case Iu:return n*e*2/r.components*r.byteLength;case Zd:return n*e*3/r.components*r.byteLength;case mi:return n*e*4/r.components*r.byteLength;case Lu:return n*e*4/r.components*r.byteLength;case xa:case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _a:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:case Ec:return Math.max(n,16)*Math.max(e,8)/4;case Mc:case wc:return Math.max(n,8)*Math.max(e,8)/2;case Ac:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ma:case Gc:case Wc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tf:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qc:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y_(n){switch(n){case qi:case qd:return{byteLength:1,components:1};case mo:case Yd:case So:return{byteLength:2,components:1};case Cu:case Ru:return{byteLength:2,components:4};case Gr:case Tu:case Wi:return{byteLength:4,components:1};case $d:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function __(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,M){return d?new OffscreenCanvas(D,M):Ra("canvas")}function y(D,M,ne){let me=1,ve=Be(D);if((ve.width>ne||ve.height>ne)&&(me=ne/Math.max(ve.width,ve.height)),me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ge=Math.floor(me*ve.width),Ye=Math.floor(me*ve.height);h===void 0&&(h=g(ge,Ye));let Ae=M?g(ge,Ye):h;return Ae.width=ge,Ae.height=Ye,Ae.getContext("2d").drawImage(D,0,0,ge,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+ge+"x"+Ye+")."),Ae}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),D;return D}function p(D){return D.generateMipmaps&&D.minFilter!==ri&&D.minFilter!==pi}function m(D){n.generateMipmap(D)}function w(D,M,ne,me,ve=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ge=M;if(M===n.RED&&(ne===n.FLOAT&&(ge=n.R32F),ne===n.HALF_FLOAT&&(ge=n.R16F),ne===n.UNSIGNED_BYTE&&(ge=n.R8)),M===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(ge=n.R8UI),ne===n.UNSIGNED_SHORT&&(ge=n.R16UI),ne===n.UNSIGNED_INT&&(ge=n.R32UI),ne===n.BYTE&&(ge=n.R8I),ne===n.SHORT&&(ge=n.R16I),ne===n.INT&&(ge=n.R32I)),M===n.RG&&(ne===n.FLOAT&&(ge=n.RG32F),ne===n.HALF_FLOAT&&(ge=n.RG16F),ne===n.UNSIGNED_BYTE&&(ge=n.RG8)),M===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(ge=n.RG8UI),ne===n.UNSIGNED_SHORT&&(ge=n.RG16UI),ne===n.UNSIGNED_INT&&(ge=n.RG32UI),ne===n.BYTE&&(ge=n.RG8I),ne===n.SHORT&&(ge=n.RG16I),ne===n.INT&&(ge=n.RG32I)),M===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(ge=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(ge=n.RGB16UI),ne===n.UNSIGNED_INT&&(ge=n.RGB32UI),ne===n.BYTE&&(ge=n.RGB8I),ne===n.SHORT&&(ge=n.RGB16I),ne===n.INT&&(ge=n.RGB32I)),M===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(ge=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(ge=n.RGBA16UI),ne===n.UNSIGNED_INT&&(ge=n.RGBA32UI),ne===n.BYTE&&(ge=n.RGBA8I),ne===n.SHORT&&(ge=n.RGBA16I),ne===n.INT&&(ge=n.RGBA32I)),M===n.RGB&&ne===n.UNSIGNED_INT_5_9_9_9_REV&&(ge=n.RGB9_E5),M===n.RGBA){let Ye=ve?Ea:Bt.getTransfer(me);ne===n.FLOAT&&(ge=n.RGBA32F),ne===n.HALF_FLOAT&&(ge=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(ge=Ye===Yt?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return(ge===n.R16F||ge===n.R32F||ge===n.RG16F||ge===n.RG32F||ge===n.RGBA16F||ge===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function b(D,M){let ne;return D?M===null||M===Gr||M===Ts?ne=n.DEPTH24_STENCIL8:M===Wi?ne=n.DEPTH32F_STENCIL8:M===mo&&(ne=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Gr||M===Ts?ne=n.DEPTH_COMPONENT24:M===Wi?ne=n.DEPTH_COMPONENT32F:M===mo&&(ne=n.DEPTH_COMPONENT16),ne}function E(D,M){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==ri&&D.minFilter!==pi?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function U(D){let M=D.target;M.removeEventListener("dispose",U),R(M),M.isVideoTexture&&u.delete(M)}function T(D){let M=D.target;M.removeEventListener("dispose",T),X(M)}function R(D){let M=i.get(D);if(M.__webglInit===void 0)return;let ne=D.source,me=f.get(ne);if(me){let ve=me[M.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&F(D),Object.keys(me).length===0&&f.delete(ne)}i.remove(D)}function F(D){let M=i.get(D);n.deleteTexture(M.__webglTexture);let ne=D.source,me=f.get(ne);delete me[M.__cacheKey],o.memory.textures--}function X(D){let M=i.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(M.__webglFramebuffer[me]))for(let ve=0;ve<M.__webglFramebuffer[me].length;ve++)n.deleteFramebuffer(M.__webglFramebuffer[me][ve]);else n.deleteFramebuffer(M.__webglFramebuffer[me]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[me])}else{if(Array.isArray(M.__webglFramebuffer))for(let me=0;me<M.__webglFramebuffer.length;me++)n.deleteFramebuffer(M.__webglFramebuffer[me]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let me=0;me<M.__webglColorRenderbuffer.length;me++)M.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[me]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ne=D.textures;for(let me=0,ve=ne.length;me<ve;me++){let ge=i.get(ne[me]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(ne[me])}i.remove(D)}let _=0;function S(){_=0}function Y(){let D=_;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),_+=1,D}function P(D){let M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function L(D,M){let ne=i.get(D);if(D.isVideoTexture&&Le(D),D.isRenderTargetTexture===!1&&D.version>0&&ne.__version!==D.version){let me=D.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(ne,D,M);return}}t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+M)}function B(D,M){let ne=i.get(D);if(D.version>0&&ne.__version!==D.version){de(ne,D,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+M)}function H(D,M){let ne=i.get(D);if(D.version>0&&ne.__version!==D.version){de(ne,D,M);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+M)}function re(D,M){let ne=i.get(D);if(D.version>0&&ne.__version!==D.version){W(ne,D,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+M)}let ee={[_c]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[bc]:n.MIRRORED_REPEAT},ye={[ri]:n.NEAREST,[xg]:n.NEAREST_MIPMAP_NEAREST,[Yo]:n.NEAREST_MIPMAP_LINEAR,[pi]:n.LINEAR,[Rl]:n.LINEAR_MIPMAP_NEAREST,[Hr]:n.LINEAR_MIPMAP_LINEAR},ue={[Mg]:n.NEVER,[Cg]:n.ALWAYS,[Sg]:n.LESS,[rf]:n.LEQUAL,[wg]:n.EQUAL,[Tg]:n.GEQUAL,[Eg]:n.GREATER,[Ag]:n.NOTEQUAL};function Ce(D,M){if(M.type===Wi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===pi||M.magFilter===Rl||M.magFilter===Yo||M.magFilter===Hr||M.minFilter===pi||M.minFilter===Rl||M.minFilter===Yo||M.minFilter===Hr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,ee[M.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,ee[M.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,ee[M.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ye[M.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ye[M.minFilter]),M.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ri||M.minFilter!==Yo&&M.minFilter!==Hr||M.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ie(D,M){let ne=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",U));let me=M.source,ve=f.get(me);ve===void 0&&(ve={},f.set(me,ve));let ge=P(M);if(ge!==D.__cacheKey){ve[ge]===void 0&&(ve[ge]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),ve[ge].usedTimes++;let Ye=ve[D.__cacheKey];Ye!==void 0&&(ve[D.__cacheKey].usedTimes--,Ye.usedTimes===0&&F(M)),D.__cacheKey=ge,D.__webglTexture=ve[ge].texture}return ne}function de(D,M,ne){let me=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(me=n.TEXTURE_3D);let ve=ie(D,M),ge=M.source;t.bindTexture(me,D.__webglTexture,n.TEXTURE0+ne);let Ye=i.get(ge);if(ge.version!==Ye.__version||ve===!0){t.activeTexture(n.TEXTURE0+ne);let Ae=Bt.getPrimaries(Bt.workingColorSpace),ze=M.colorSpace===hr?null:Bt.getPrimaries(M.colorSpace),pt=M.colorSpace===hr||Ae===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let xe=y(M.image,!1,r.maxTextureSize);xe=Ee(M,xe);let Fe=s.convert(M.format,M.colorSpace),nt=s.convert(M.type),it=w(M.internalFormat,Fe,nt,M.colorSpace,M.isVideoTexture);Ce(me,M);let Ve,gt=M.mipmaps,je=M.isVideoTexture!==!0,Mt=Ye.__version===void 0||ve===!0,V=ge.dataReady,ce=E(M,xe);if(M.isDepthTexture)it=b(M.format===Cs,M.type),Mt&&(je?t.texStorage2D(n.TEXTURE_2D,1,it,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,it,xe.width,xe.height,0,Fe,nt,null));else if(M.isDataTexture)if(gt.length>0){je&&Mt&&t.texStorage2D(n.TEXTURE_2D,ce,it,gt[0].width,gt[0].height);for(let $=0,le=gt.length;$<le;$++)Ve=gt[$],je?V&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Ve.width,Ve.height,Fe,nt,Ve.data):t.texImage2D(n.TEXTURE_2D,$,it,Ve.width,Ve.height,0,Fe,nt,Ve.data);M.generateMipmaps=!1}else je?(Mt&&t.texStorage2D(n.TEXTURE_2D,ce,it,xe.width,xe.height),V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe.width,xe.height,Fe,nt,xe.data)):t.texImage2D(n.TEXTURE_2D,0,it,xe.width,xe.height,0,Fe,nt,xe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){je&&Mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,it,gt[0].width,gt[0].height,xe.depth);for(let $=0,le=gt.length;$<le;$++)if(Ve=gt[$],M.format!==mi)if(Fe!==null)if(je){if(V)if(M.layerUpdates.size>0){let Me=Dd(Ve.width,Ve.height,M.format,M.type);for(let Te of M.layerUpdates){let Je=Ve.data.subarray(Te*Me/Ve.data.BYTES_PER_ELEMENT,(Te+1)*Me/Ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,Te,Ve.width,Ve.height,1,Fe,Je,0,0)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Ve.width,Ve.height,xe.depth,Fe,Ve.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,it,Ve.width,Ve.height,xe.depth,0,Ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Ve.width,Ve.height,xe.depth,Fe,nt,Ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,it,Ve.width,Ve.height,xe.depth,0,Fe,nt,Ve.data)}else{je&&Mt&&t.texStorage2D(n.TEXTURE_2D,ce,it,gt[0].width,gt[0].height);for(let $=0,le=gt.length;$<le;$++)Ve=gt[$],M.format!==mi?Fe!==null?je?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,Ve.width,Ve.height,Fe,Ve.data):t.compressedTexImage2D(n.TEXTURE_2D,$,it,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?V&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Ve.width,Ve.height,Fe,nt,Ve.data):t.texImage2D(n.TEXTURE_2D,$,it,Ve.width,Ve.height,0,Fe,nt,Ve.data)}else if(M.isDataArrayTexture)if(je){if(Mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,it,xe.width,xe.height,xe.depth),V)if(M.layerUpdates.size>0){let $=Dd(xe.width,xe.height,M.format,M.type);for(let le of M.layerUpdates){let Me=xe.data.subarray(le*$/xe.data.BYTES_PER_ELEMENT,(le+1)*$/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,xe.width,xe.height,1,Fe,nt,Me)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Fe,nt,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,it,xe.width,xe.height,xe.depth,0,Fe,nt,xe.data);else if(M.isData3DTexture)je?(Mt&&t.texStorage3D(n.TEXTURE_3D,ce,it,xe.width,xe.height,xe.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Fe,nt,xe.data)):t.texImage3D(n.TEXTURE_3D,0,it,xe.width,xe.height,xe.depth,0,Fe,nt,xe.data);else if(M.isFramebufferTexture){if(Mt)if(je)t.texStorage2D(n.TEXTURE_2D,ce,it,xe.width,xe.height);else{let $=xe.width,le=xe.height;for(let Me=0;Me<ce;Me++)t.texImage2D(n.TEXTURE_2D,Me,it,$,le,0,Fe,nt,null),$>>=1,le>>=1}}else if(gt.length>0){if(je&&Mt){let $=Be(gt[0]);t.texStorage2D(n.TEXTURE_2D,ce,it,$.width,$.height)}for(let $=0,le=gt.length;$<le;$++)Ve=gt[$],je?V&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Fe,nt,Ve):t.texImage2D(n.TEXTURE_2D,$,it,Fe,nt,Ve);M.generateMipmaps=!1}else if(je){if(Mt){let $=Be(xe);t.texStorage2D(n.TEXTURE_2D,ce,it,$.width,$.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,nt,xe)}else t.texImage2D(n.TEXTURE_2D,0,it,Fe,nt,xe);p(M)&&m(me),Ye.__version=ge.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function W(D,M,ne){if(M.image.length!==6)return;let me=ie(D,M),ve=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+ne);let ge=i.get(ve);if(ve.version!==ge.__version||me===!0){t.activeTexture(n.TEXTURE0+ne);let Ye=Bt.getPrimaries(Bt.workingColorSpace),Ae=M.colorSpace===hr?null:Bt.getPrimaries(M.colorSpace),ze=M.colorSpace===hr||Ye===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let pt=M.isCompressedTexture||M.image[0].isCompressedTexture,xe=M.image[0]&&M.image[0].isDataTexture,Fe=[];for(let le=0;le<6;le++)!pt&&!xe?Fe[le]=y(M.image[le],!0,r.maxCubemapSize):Fe[le]=xe?M.image[le].image:M.image[le],Fe[le]=Ee(M,Fe[le]);let nt=Fe[0],it=s.convert(M.format,M.colorSpace),Ve=s.convert(M.type),gt=w(M.internalFormat,it,Ve,M.colorSpace),je=M.isVideoTexture!==!0,Mt=ge.__version===void 0||me===!0,V=ve.dataReady,ce=E(M,nt);Ce(n.TEXTURE_CUBE_MAP,M);let $;if(pt){je&&Mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,gt,nt.width,nt.height);for(let le=0;le<6;le++){$=Fe[le].mipmaps;for(let Me=0;Me<$.length;Me++){let Te=$[Me];M.format!==mi?it!==null?je?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me,0,0,Te.width,Te.height,it,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me,gt,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me,0,0,Te.width,Te.height,it,Ve,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me,gt,Te.width,Te.height,0,it,Ve,Te.data)}}}else{if($=M.mipmaps,je&&Mt){$.length>0&&ce++;let le=Be(Fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,gt,le.width,le.height)}for(let le=0;le<6;le++)if(xe){je?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Fe[le].width,Fe[le].height,it,Ve,Fe[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,gt,Fe[le].width,Fe[le].height,0,it,Ve,Fe[le].data);for(let Me=0;Me<$.length;Me++){let Je=$[Me].image[le].image;je?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me+1,0,0,Je.width,Je.height,it,Ve,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me+1,gt,Je.width,Je.height,0,it,Ve,Je.data)}}else{je?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,it,Ve,Fe[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,gt,it,Ve,Fe[le]);for(let Me=0;Me<$.length;Me++){let Te=$[Me];je?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me+1,0,0,it,Ve,Te.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me+1,gt,it,Ve,Te.image[le])}}}p(M)&&m(n.TEXTURE_CUBE_MAP),ge.__version=ve.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function q(D,M,ne,me,ve,ge){let Ye=s.convert(ne.format,ne.colorSpace),Ae=s.convert(ne.type),ze=w(ne.internalFormat,Ye,Ae,ne.colorSpace);if(!i.get(M).__hasExternalTextures){let xe=Math.max(1,M.width>>ge),Fe=Math.max(1,M.height>>ge);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,ge,ze,xe,Fe,M.depth,0,Ye,Ae,null):t.texImage2D(ve,ge,ze,xe,Fe,0,Ye,Ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ve,i.get(ne).__webglTexture,0,be(M)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ve,i.get(ne).__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(D,M,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,D),M.depthBuffer){let me=M.depthTexture,ve=me&&me.isDepthTexture?me.type:null,ge=b(M.stencilBuffer,ve),Ye=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=be(M);Ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,ge,M.width,M.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,ge,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ge,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ye,n.RENDERBUFFER,D)}else{let me=M.textures;for(let ve=0;ve<me.length;ve++){let ge=me[ve],Ye=s.convert(ge.format,ge.colorSpace),Ae=s.convert(ge.type),ze=w(ge.internalFormat,Ye,Ae,ge.colorSpace),pt=be(M);ne&&Ge(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,ze,M.width,M.height):Ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,ze,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ze,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(D,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),L(M.depthTexture,0);let me=i.get(M.depthTexture).__webglTexture,ve=be(M);if(M.depthTexture.format===bs)Ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else if(M.depthTexture.format===Cs)Ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Ie(D){let M=i.get(D),ne=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){let me=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),me){let ve=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,me.removeEventListener("dispose",ve)};me.addEventListener("dispose",ve),M.__depthDisposeCallback=ve}M.__boundDepthTexture=me}if(D.depthTexture&&!M.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");pe(M.__webglFramebuffer,D)}else if(ne){M.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[me]),M.__webglDepthbuffer[me]===void 0)M.__webglDepthbuffer[me]=n.createRenderbuffer(),oe(M.__webglDepthbuffer[me],D,!1);else{let ve=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),oe(M.__webglDepthbuffer,D,!1);else{let me=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(D,M,ne){let me=i.get(D);M!==void 0&&q(me.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&Ie(D)}function Pe(D){let M=D.texture,ne=i.get(D),me=i.get(M);D.addEventListener("dispose",T);let ve=D.textures,ge=D.isWebGLCubeRenderTarget===!0,Ye=ve.length>1;if(Ye||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=M.version,o.memory.textures++),ge){ne.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(M.mipmaps&&M.mipmaps.length>0){ne.__webglFramebuffer[Ae]=[];for(let ze=0;ze<M.mipmaps.length;ze++)ne.__webglFramebuffer[Ae][ze]=n.createFramebuffer()}else ne.__webglFramebuffer[Ae]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Ae=0;Ae<M.mipmaps.length;Ae++)ne.__webglFramebuffer[Ae]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(Ye)for(let Ae=0,ze=ve.length;Ae<ze;Ae++){let pt=i.get(ve[Ae]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Ge(D)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ve.length;Ae++){let ze=ve[Ae];ne.__webglColorRenderbuffer[Ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[Ae]);let pt=s.convert(ze.format,ze.colorSpace),xe=s.convert(ze.type),Fe=w(ze.internalFormat,pt,xe,ze.colorSpace,D.isXRRenderTarget===!0),nt=be(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,Fe,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,ne.__webglColorRenderbuffer[Ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(ne.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,M);for(let Ae=0;Ae<6;Ae++)if(M.mipmaps&&M.mipmaps.length>0)for(let ze=0;ze<M.mipmaps.length;ze++)q(ne.__webglFramebuffer[Ae][ze],D,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ze);else q(ne.__webglFramebuffer[Ae],D,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);p(M)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Ae=0,ze=ve.length;Ae<ze;Ae++){let pt=ve[Ae],xe=i.get(pt);t.bindTexture(n.TEXTURE_2D,xe.__webglTexture),Ce(n.TEXTURE_2D,pt),q(ne.__webglFramebuffer,D,pt,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,0),p(pt)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Ae=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ae=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,me.__webglTexture),Ce(Ae,M),M.mipmaps&&M.mipmaps.length>0)for(let ze=0;ze<M.mipmaps.length;ze++)q(ne.__webglFramebuffer[ze],D,M,n.COLOR_ATTACHMENT0,Ae,ze);else q(ne.__webglFramebuffer,D,M,n.COLOR_ATTACHMENT0,Ae,0);p(M)&&m(Ae),t.unbindTexture()}D.depthBuffer&&Ie(D)}function Oe(D){let M=D.textures;for(let ne=0,me=M.length;ne<me;ne++){let ve=M[ne];if(p(ve)){let ge=D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ye=i.get(ve).__webglTexture;t.bindTexture(ge,Ye),m(ge),t.unbindTexture()}}}let Xe=[],k=[];function mt(D){if(D.samples>0){if(Ge(D)===!1){let M=D.textures,ne=D.width,me=D.height,ve=n.COLOR_BUFFER_BIT,ge=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ye=i.get(D),Ae=M.length>1;if(Ae)for(let ze=0;ze<M.length;ze++)t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let ze=0;ze<M.length;ze++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),Ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[ze]);let pt=i.get(M[ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,ne,me,0,0,ne,me,ve,n.NEAREST),l===!0&&(Xe.length=0,k.length=0,Xe.push(n.COLOR_ATTACHMENT0+ze),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Xe.push(ge),k.push(ge),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ae)for(let ze=0;ze<M.length;ze++){t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[ze]);let pt=i.get(M[ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,pt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let M=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function be(D){return Math.min(r.maxSamples,D.samples)}function Ge(D){let M=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Le(D){let M=o.render.frame;u.get(D)!==M&&(u.set(D,M),D.update())}function Ee(D,M){let ne=D.colorSpace,me=D.format,ve=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ne!==xr&&ne!==hr&&(Bt.getTransfer(ne)===Yt?(me!==mi||ve!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),M}function Be(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=S,this.setTexture2D=L,this.setTexture2DArray=B,this.setTexture3D=H,this.setTextureCube=re,this.rebindTextures=ke,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Ge}function b_(n,e){function t(i,r=hr){let s,o=Bt.getTransfer(r);if(i===qi)return n.UNSIGNED_BYTE;if(i===Cu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$d)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qd)return n.BYTE;if(i===Yd)return n.SHORT;if(i===mo)return n.UNSIGNED_SHORT;if(i===Tu)return n.INT;if(i===Gr)return n.UNSIGNED_INT;if(i===Wi)return n.FLOAT;if(i===So)return n.HALF_FLOAT;if(i===jd)return n.ALPHA;if(i===Zd)return n.RGB;if(i===mi)return n.RGBA;if(i===Jd)return n.LUMINANCE;if(i===Kd)return n.LUMINANCE_ALPHA;if(i===bs)return n.DEPTH_COMPONENT;if(i===Cs)return n.DEPTH_STENCIL;if(i===Qd)return n.RED;if(i===Pu)return n.RED_INTEGER;if(i===ef)return n.RG;if(i===Iu)return n.RG_INTEGER;if(i===Lu)return n.RGBA_INTEGER;if(i===xa||i===ya||i===_a||i===ba)if(o===Yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===Sc||i===wc||i===Ec)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Tc||i===Cc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ac||i===Tc)return o===Yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Cc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===kc||i===zc||i===Vc||i===Hc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Rc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ic)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ma||i===Gc||i===Wc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ma)return o===Yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tf||i===Xc||i===qc||i===Yc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ma)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var cu=class extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},wi=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},M_={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(M_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w_=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Qn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ai({vertexShader:S_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new Is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends mr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,y=new uu,p=t.getContextAttributes(),m=null,w=null,b=[],E=[],U=new Rt,T=null,R=new Vn;R.layers.enable(1),R.viewport=new Ht;let F=new Vn;F.layers.enable(2),F.viewport=new Ht;let X=[R,F],_=new cu;_.layers.enable(1),_.layers.enable(2);let S=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let q=b[W];return q===void 0&&(q=new po,b[W]=q),q.getTargetRaySpace()},this.getControllerGrip=function(W){let q=b[W];return q===void 0&&(q=new po,b[W]=q),q.getGripSpace()},this.getHand=function(W){let q=b[W];return q===void 0&&(q=new po,b[W]=q),q.getHandSpace()};function P(W){let q=E.indexOf(W.inputSource);if(q===-1)return;let oe=b[q];oe!==void 0&&(oe.update(W.inputSource,W.frame,c||o),oe.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",B);for(let W=0;W<b.length;W++){let q=E[W];q!==null&&(E[W]=null,b[W].disconnect(q))}S=null,Y=null,y.reset(),e.setRenderTarget(m),d=null,f=null,h=null,r=null,w=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",L),r.addEventListener("inputsourceschange",B),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(U),r.renderState.layers===void 0){let q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,q),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Yi(d.framebufferWidth,d.framebufferHeight,{format:mi,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let q=null,oe=null,pe=null;p.depth&&(pe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=p.stencil?Cs:bs,oe=p.stencil?Ts:Gr);let Ie={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Ie),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Yi(f.textureWidth,f.textureHeight,{format:mi,type:qi,depthTexture:new Fa(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),de.setContext(r),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function B(W){for(let q=0;q<W.removed.length;q++){let oe=W.removed[q],pe=E.indexOf(oe);pe>=0&&(E[pe]=null,b[pe].disconnect(oe))}for(let q=0;q<W.added.length;q++){let oe=W.added[q],pe=E.indexOf(oe);if(pe===-1){for(let ke=0;ke<b.length;ke++)if(ke>=E.length){E.push(oe),pe=ke;break}else if(E[ke]===null){E[ke]=oe,pe=ke;break}if(pe===-1)break}let Ie=b[pe];Ie&&Ie.connect(oe)}}let H=new j,re=new j;function ee(W,q,oe){H.setFromMatrixPosition(q.matrixWorld),re.setFromMatrixPosition(oe.matrixWorld);let pe=H.distanceTo(re),Ie=q.projectionMatrix.elements,ke=oe.projectionMatrix.elements,Pe=Ie[14]/(Ie[10]-1),Oe=Ie[14]/(Ie[10]+1),Xe=(Ie[9]+1)/Ie[5],k=(Ie[9]-1)/Ie[5],mt=(Ie[8]-1)/Ie[0],be=(ke[8]+1)/ke[0],Ge=Pe*mt,Le=Pe*be,Ee=pe/(-mt+be),Be=Ee*-mt;if(q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Be),W.translateZ(Ee),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ie[10]===-1)W.projectionMatrix.copy(q.projectionMatrix),W.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let D=Pe+Ee,M=Oe+Ee,ne=Ge-Be,me=Le+(pe-Be),ve=Xe*Oe/M*D,ge=k*Oe/M*D;W.projectionMatrix.makePerspective(ne,me,ve,ge,D,M),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ye(W,q){q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let q=W.near,oe=W.far;y.texture!==null&&(y.depthNear>0&&(q=y.depthNear),y.depthFar>0&&(oe=y.depthFar)),_.near=F.near=R.near=q,_.far=F.far=R.far=oe,(S!==_.near||Y!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),S=_.near,Y=_.far);let pe=W.parent,Ie=_.cameras;ye(_,pe);for(let ke=0;ke<Ie.length;ke++)ye(Ie[ke],pe);Ie.length===2?ee(_,R,F):_.projectionMatrix.copy(R.projectionMatrix),ue(W,_,pe)};function ue(W,q,oe){oe===null?W.matrix.copy(q.matrixWorld):(W.matrix.copy(oe.matrixWorld),W.matrix.invert(),W.matrix.multiply(q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(q.projectionMatrix),W.projectionMatrixInverse.copy(q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=jc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let Ce=null;function ie(W,q){if(u=q.getViewerPose(c||o),g=q,u!==null){let oe=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let pe=!1;oe.length!==_.cameras.length&&(_.cameras.length=0,pe=!0);for(let ke=0;ke<oe.length;ke++){let Pe=oe[ke],Oe=null;if(d!==null)Oe=d.getViewport(Pe);else{let k=h.getViewSubImage(f,Pe);Oe=k.viewport,ke===0&&(e.setRenderTargetTextures(w,k.colorTexture,f.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(w))}let Xe=X[ke];Xe===void 0&&(Xe=new Vn,Xe.layers.enable(ke),Xe.viewport=new Ht,X[ke]=Xe),Xe.matrix.fromArray(Pe.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Pe.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),ke===0&&(_.matrix.copy(Xe.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),pe===!0&&_.cameras.push(Xe)}let Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let ke=h.getDepthInformation(oe[0]);ke&&ke.isValid&&ke.texture&&y.init(e,ke,r.renderState)}}for(let oe=0;oe<b.length;oe++){let pe=E[oe],Ie=b[oe];pe!==null&&Ie!==void 0&&Ie.update(pe,q,c||o)}Ce&&Ce(W,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),g=null}let de=new lf;de.setAnimationLoop(ie),this.setAnimationLoop=function(W){Ce=W},this.dispose=function(){}}},Br=new Ei,E_=new qt;function A_(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,af(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,w,b,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,E)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),y(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,w,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=e.get(m),b=w.envMap,E=w.envMapRotation;b&&(p.envMap.value=b,Br.copy(E),Br.x*=-1,Br.y*=-1,Br.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),p.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(Br)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let w=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function T_(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let E=b.program;i.uniformBlockBinding(w,E)}function c(w,b){let E=r[w.id];E===void 0&&(g(w),E=u(w),r[w.id]=E,w.addEventListener("dispose",p));let U=b.program;i.updateUBOMapping(w,U);let T=e.render.frame;s[w.id]!==T&&(f(w),s[w.id]=T)}function u(w){let b=h();w.__bindingPointIndex=b;let E=n.createBuffer(),U=w.__size,T=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,U,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,E),E}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=r[w.id],E=w.uniforms,U=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,R=E.length;T<R;T++){let F=Array.isArray(E[T])?E[T]:[E[T]];for(let X=0,_=F.length;X<_;X++){let S=F[X];if(d(S,T,X,U)===!0){let Y=S.__offset,P=Array.isArray(S.value)?S.value:[S.value],L=0;for(let B=0;B<P.length;B++){let H=P[B],re=y(H);typeof H=="number"||typeof H=="boolean"?(S.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,Y+L,S.__data)):H.isMatrix3?(S.__data[0]=H.elements[0],S.__data[1]=H.elements[1],S.__data[2]=H.elements[2],S.__data[3]=0,S.__data[4]=H.elements[3],S.__data[5]=H.elements[4],S.__data[6]=H.elements[5],S.__data[7]=0,S.__data[8]=H.elements[6],S.__data[9]=H.elements[7],S.__data[10]=H.elements[8],S.__data[11]=0):(H.toArray(S.__data,L),L+=re.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,b,E,U){let T=w.value,R=b+"_"+E;if(U[R]===void 0)return typeof T=="number"||typeof T=="boolean"?U[R]=T:U[R]=T.clone(),!0;{let F=U[R];if(typeof T=="number"||typeof T=="boolean"){if(F!==T)return U[R]=T,!0}else if(F.equals(T)===!1)return F.copy(T),!0}return!1}function g(w){let b=w.uniforms,E=0,U=16;for(let R=0,F=b.length;R<F;R++){let X=Array.isArray(b[R])?b[R]:[b[R]];for(let _=0,S=X.length;_<S;_++){let Y=X[_],P=Array.isArray(Y.value)?Y.value:[Y.value];for(let L=0,B=P.length;L<B;L++){let H=P[L],re=y(H),ee=E%U,ye=ee%re.boundary,ue=ee+ye;E+=ye,ue!==0&&U-ue<re.storage&&(E+=U-ue),Y.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=E,E+=re.storage}}}let T=E%U;return T>0&&(E+=U-T),w.__size=E,w.__cache={},this}function y(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function p(w){let b=w.target;b.removeEventListener("dispose",p);let E=o.indexOf(b.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function m(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Oa=class{constructor(e={}){let{canvas:t=Pg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),g=new Int32Array(4),y=null,p=null,m=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kn,this.toneMapping=fr,this.toneMappingExposure=1;let b=this,E=!1,U=0,T=0,R=null,F=-1,X=null,_=new Ht,S=new Ht,Y=null,P=new Et(0),L=0,B=t.width,H=t.height,re=1,ee=null,ye=null,ue=new Ht(0,0,B,H),Ce=new Ht(0,0,B,H),ie=!1,de=new xo,W=!1,q=!1,oe=new qt,pe=new qt,Ie=new j,ke=new Ht,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Xe(){return R===null?re:1}let k=i;function mt(C,Z){return t.getContext(C,Z)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",Te,!1),k===null){let Z="webgl2";if(k=mt(Z,C),k===null)throw mt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let be,Ge,Le,Ee,Be,D,M,ne,me,ve,ge,Ye,Ae,ze,pt,xe,Fe,nt,it,Ve,gt,je,Mt,V;function ce(){be=new Gx(k),be.init(),je=new b_(k,be),Ge=new Ox(k,be,e,je),Le=new x_(k),Ge.reverseDepthBuffer&&Le.buffers.depth.setReversed(!0),Ee=new qx(k),Be=new s_,D=new __(k,be,Le,Be,Ge,je,Ee),M=new kx(b),ne=new Hx(b),me=new Qg(k),Mt=new Nx(k,me),ve=new Wx(k,me,Ee,Mt),ge=new $x(k,ve,me,Ee),it=new Yx(k,Ge,D),xe=new Bx(Be),Ye=new r_(b,M,ne,be,Ge,Mt,xe),Ae=new A_(b,Be),ze=new a_,pt=new f_(be),nt=new Ux(b,M,ne,Le,ge,f,l),Fe=new g_(b,ge,Ge),V=new T_(k,Ee,Ge,Le),Ve=new Fx(k,be,Ee),gt=new Xx(k,be,Ee),Ee.programs=Ye.programs,b.capabilities=Ge,b.extensions=be,b.properties=Be,b.renderLists=ze,b.shadowMap=Fe,b.state=Le,b.info=Ee}ce();let $=new hu(b,k);this.xr=$,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(C){C!==void 0&&(re=C,this.setSize(B,H,!1))},this.getSize=function(C){return C.set(B,H)},this.setSize=function(C,Z,se=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,H=Z,t.width=Math.floor(C*re),t.height=Math.floor(Z*re),se===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(B*re,H*re).floor()},this.setDrawingBufferSize=function(C,Z,se){B=C,H=Z,re=se,t.width=Math.floor(C*se),t.height=Math.floor(Z*se),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(_)},this.getViewport=function(C){return C.copy(ue)},this.setViewport=function(C,Z,se,ae){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,Z,se,ae),Le.viewport(_.copy(ue).multiplyScalar(re).round())},this.getScissor=function(C){return C.copy(Ce)},this.setScissor=function(C,Z,se,ae){C.isVector4?Ce.set(C.x,C.y,C.z,C.w):Ce.set(C,Z,se,ae),Le.scissor(S.copy(Ce).multiplyScalar(re).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(C){Le.setScissorTest(ie=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){ye=C},this.getClearColor=function(C){return C.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(C=!0,Z=!0,se=!0){let ae=0;if(C){let Q=!1;if(R!==null){let De=R.texture.format;Q=De===Lu||De===Iu||De===Pu}if(Q){let De=R.texture.type,$e=De===qi||De===Gr||De===mo||De===Ts||De===Cu||De===Ru,et=nt.getClearColor(),rt=nt.getClearAlpha(),lt=et.r,ht=et.g,ot=et.b;$e?(d[0]=lt,d[1]=ht,d[2]=ot,d[3]=rt,k.clearBufferuiv(k.COLOR,0,d)):(g[0]=lt,g[1]=ht,g[2]=ot,g[3]=rt,k.clearBufferiv(k.COLOR,0,g))}else ae|=k.COLOR_BUFFER_BIT}Z&&(ae|=k.DEPTH_BUFFER_BIT,k.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),se&&(ae|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ze.dispose(),pt.dispose(),Be.dispose(),M.dispose(),ne.dispose(),ge.dispose(),Mt.dispose(),V.dispose(),Ye.dispose(),$.dispose(),$.removeEventListener("sessionstart",Xn),$.removeEventListener("sessionend",Fn),qn.stop()};function le(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=Ee.autoReset,Z=Fe.enabled,se=Fe.autoUpdate,ae=Fe.needsUpdate,Q=Fe.type;ce(),Ee.autoReset=C,Fe.enabled=Z,Fe.autoUpdate=se,Fe.needsUpdate=ae,Fe.type=Q}function Te(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Je(C){let Z=C.target;Z.removeEventListener("dispose",Je),St(Z)}function St(C){Nt(C),Be.remove(C)}function Nt(C){let Z=Be.get(C).programs;Z!==void 0&&(Z.forEach(function(se){Ye.releaseProgram(se)}),C.isShaderMaterial&&Ye.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,se,ae,Q,De){Z===null&&(Z=Pe);let $e=Q.isMesh&&Q.matrixWorld.determinant()<0,et=ul(C,Z,se,ae,Q);Le.setMaterial(ae,$e);let rt=se.index,lt=1;if(ae.wireframe===!0){if(rt=ve.getWireframeAttribute(se),rt===void 0)return;lt=2}let ht=se.drawRange,ot=se.attributes.position,Ct=ht.start*lt,Vt=(ht.start+ht.count)*lt;De!==null&&(Ct=Math.max(Ct,De.start*lt),Vt=Math.min(Vt,(De.start+De.count)*lt)),rt!==null?(Ct=Math.max(Ct,0),Vt=Math.min(Vt,rt.count)):ot!=null&&(Ct=Math.max(Ct,0),Vt=Math.min(Vt,ot.count));let Gt=Vt-Ct;if(Gt<0||Gt===1/0)return;Mt.setup(Q,ae,et,se,rt);let Dn,It=Ve;if(rt!==null&&(Dn=me.get(rt),It=gt,It.setIndex(Dn)),Q.isMesh)ae.wireframe===!0?(Le.setLineWidth(ae.wireframeLinewidth*Xe()),It.setMode(k.LINES)):It.setMode(k.TRIANGLES);else if(Q.isLine){let Ke=ae.linewidth;Ke===void 0&&(Ke=1),Le.setLineWidth(Ke*Xe()),Q.isLineSegments?It.setMode(k.LINES):Q.isLineLoop?It.setMode(k.LINE_LOOP):It.setMode(k.LINE_STRIP)}else Q.isPoints?It.setMode(k.POINTS):Q.isSprite&&It.setMode(k.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)It.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))It.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ke=Q._multiDrawStarts,hn=Q._multiDrawCounts,Pt=Q._multiDrawCount,En=rt?me.get(rt).bytesPerElement:1,Qi=Be.get(ae).currentProgram.getUniforms();for(let xn=0;xn<Pt;xn++)Qi.setValue(k,"_gl_DrawID",xn),It.render(Ke[xn]/En,hn[xn])}else if(Q.isInstancedMesh)It.renderInstances(Ct,Gt,Q.count);else if(se.isInstancedBufferGeometry){let Ke=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,hn=Math.min(se.instanceCount,Ke);It.renderInstances(Ct,Gt,hn)}else It.render(Ct,Gt)};function ft(C,Z,se){C.transparent===!0&&C.side===Nn&&C.forceSinglePass===!1?(C.side=Cn,C.needsUpdate=!0,Sr(C,Z,se),C.side=pr,C.needsUpdate=!0,Sr(C,Z,se),C.side=Nn):Sr(C,Z,se)}this.compile=function(C,Z,se=null){se===null&&(se=C),p=pt.get(se),p.init(Z),w.push(p),se.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),C!==se&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights();let ae=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let De=Q.material;if(De)if(Array.isArray(De))for(let $e=0;$e<De.length;$e++){let et=De[$e];ft(et,se,Q),ae.add(et)}else ft(De,se,Q),ae.add(De)}),w.pop(),p=null,ae},this.compileAsync=function(C,Z,se=null){let ae=this.compile(C,Z,se);return new Promise(Q=>{function De(){if(ae.forEach(function($e){Be.get($e).currentProgram.isReady()&&ae.delete($e)}),ae.size===0){Q(C);return}setTimeout(De,10)}be.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let nn=null;function sn(C){nn&&nn(C)}function Xn(){qn.stop()}function Fn(){qn.start()}let qn=new lf;qn.setAnimationLoop(sn),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(C){nn=C,$.setAnimationLoop(C),C===null?qn.stop():qn.start()},$.addEventListener("sessionstart",Xn),$.addEventListener("sessionend",Fn),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(Z),Z=$.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,Z,R),p=pt.get(C,w.length),p.init(Z),w.push(p),pe.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),de.setFromProjectionMatrix(pe),q=this.localClippingEnabled,W=xe.init(this.clippingPlanes,q),y=ze.get(C,m.length),y.init(),m.push(y),$.enabled===!0&&$.isPresenting===!0){let De=b.xr.getDepthSensingMesh();De!==null&&wn(De,Z,-1/0,b.sortObjects)}wn(C,Z,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(ee,ye),Oe=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Oe&&nt.addToRenderList(y,C),this.info.render.frame++,W===!0&&xe.beginShadows();let se=p.state.shadowsArray;Fe.render(se,C,Z),W===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=y.opaque,Q=y.transmissive;if(p.setupLights(),Z.isArrayCamera){let De=Z.cameras;if(Q.length>0)for(let $e=0,et=De.length;$e<et;$e++){let rt=De[$e];yi(ae,Q,C,rt)}Oe&&nt.render(C);for(let $e=0,et=De.length;$e<et;$e++){let rt=De[$e];Mr(y,C,rt,rt.viewport)}}else Q.length>0&&yi(ae,Q,C,Z),Oe&&nt.render(C),Mr(y,C,Z);R!==null&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(b,C,Z),Mt.resetDefaultState(),F=-1,X=null,w.pop(),w.length>0?(p=w[w.length-1],W===!0&&xe.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function wn(C,Z,se,ae){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||de.intersectsSprite(C)){ae&&ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pe);let $e=ge.update(C),et=C.material;et.visible&&y.push(C,$e,et,se,ke.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||de.intersectsObject(C))){let $e=ge.update(C),et=C.material;if(ae&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ke.copy(C.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),ke.copy($e.boundingSphere.center)),ke.applyMatrix4(C.matrixWorld).applyMatrix4(pe)),Array.isArray(et)){let rt=$e.groups;for(let lt=0,ht=rt.length;lt<ht;lt++){let ot=rt[lt],Ct=et[ot.materialIndex];Ct&&Ct.visible&&y.push(C,$e,Ct,se,ke.z,ot)}}else et.visible&&y.push(C,$e,et,se,ke.z,null)}}let De=C.children;for(let $e=0,et=De.length;$e<et;$e++)wn(De[$e],Z,se,ae)}function Mr(C,Z,se,ae){let Q=C.opaque,De=C.transmissive,$e=C.transparent;p.setupLightsView(se),W===!0&&xe.setGlobalState(b.clippingPlanes,se),ae&&Le.viewport(_.copy(ae)),Q.length>0&&Ii(Q,Z,se),De.length>0&&Ii(De,Z,se),$e.length>0&&Ii($e,Z,se),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function yi(C,Z,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ae.id]===void 0&&(p.state.transmissionRenderTarget[ae.id]=new Yi(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?So:qi,minFilter:Hr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Bt.workingColorSpace}));let De=p.state.transmissionRenderTarget[ae.id],$e=ae.viewport||_;De.setSize($e.z,$e.w);let et=b.getRenderTarget();b.setRenderTarget(De),b.getClearColor(P),L=b.getClearAlpha(),L<1&&b.setClearColor(16777215,.5),b.clear(),Oe&&nt.render(se);let rt=b.toneMapping;b.toneMapping=fr;let lt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),p.setupLightsView(ae),W===!0&&xe.setGlobalState(b.clippingPlanes,ae),Ii(C,se,ae),D.updateMultisampleRenderTarget(De),D.updateRenderTargetMipmap(De),be.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let ot=0,Ct=Z.length;ot<Ct;ot++){let Vt=Z[ot],Gt=Vt.object,Dn=Vt.geometry,It=Vt.material,Ke=Vt.group;if(It.side===Nn&&Gt.layers.test(ae.layers)){let hn=It.side;It.side=Cn,It.needsUpdate=!0,Ws(Gt,se,ae,Dn,It,Ke),It.side=hn,It.needsUpdate=!0,ht=!0}}ht===!0&&(D.updateMultisampleRenderTarget(De),D.updateRenderTargetMipmap(De))}b.setRenderTarget(et),b.setClearColor(P,L),lt!==void 0&&(ae.viewport=lt),b.toneMapping=rt}function Ii(C,Z,se){let ae=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,De=C.length;Q<De;Q++){let $e=C[Q],et=$e.object,rt=$e.geometry,lt=ae===null?$e.material:ae,ht=$e.group;et.layers.test(se.layers)&&Ws(et,Z,se,rt,lt,ht)}}function Ws(C,Z,se,ae,Q,De){C.onBeforeRender(b,Z,se,ae,Q,De),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(b,Z,se,ae,C,De),Q.transparent===!0&&Q.side===Nn&&Q.forceSinglePass===!1?(Q.side=Cn,Q.needsUpdate=!0,b.renderBufferDirect(se,Z,ae,Q,C,De),Q.side=pr,Q.needsUpdate=!0,b.renderBufferDirect(se,Z,ae,Q,C,De),Q.side=Nn):b.renderBufferDirect(se,Z,ae,Q,C,De),C.onAfterRender(b,Z,se,ae,Q,De)}function Sr(C,Z,se){Z.isScene!==!0&&(Z=Pe);let ae=Be.get(C),Q=p.state.lights,De=p.state.shadowsArray,$e=Q.state.version,et=Ye.getParameters(C,Q.state,De,Z,se),rt=Ye.getProgramCacheKey(et),lt=ae.programs;ae.environment=C.isMeshStandardMaterial?Z.environment:null,ae.fog=Z.fog,ae.envMap=(C.isMeshStandardMaterial?ne:M).get(C.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,lt===void 0&&(C.addEventListener("dispose",Je),lt=new Map,ae.programs=lt);let ht=lt.get(rt);if(ht!==void 0){if(ae.currentProgram===ht&&ae.lightsStateVersion===$e)return Do(C,et),ht}else et.uniforms=Ye.getUniforms(C),C.onBeforeCompile(et,b),ht=Ye.acquireProgram(et,rt),lt.set(rt,ht),ae.uniforms=et.uniforms;let ot=ae.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ot.clippingPlanes=xe.uniform),Do(C,et),ae.needsLights=dl(C),ae.lightsStateVersion=$e,ae.needsLights&&(ot.ambientLightColor.value=Q.state.ambient,ot.lightProbe.value=Q.state.probe,ot.directionalLights.value=Q.state.directional,ot.directionalLightShadows.value=Q.state.directionalShadow,ot.spotLights.value=Q.state.spot,ot.spotLightShadows.value=Q.state.spotShadow,ot.rectAreaLights.value=Q.state.rectArea,ot.ltc_1.value=Q.state.rectAreaLTC1,ot.ltc_2.value=Q.state.rectAreaLTC2,ot.pointLights.value=Q.state.point,ot.pointLightShadows.value=Q.state.pointShadow,ot.hemisphereLights.value=Q.state.hemi,ot.directionalShadowMap.value=Q.state.directionalShadowMap,ot.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ot.spotShadowMap.value=Q.state.spotShadowMap,ot.spotLightMatrix.value=Q.state.spotLightMatrix,ot.spotLightMap.value=Q.state.spotLightMap,ot.pointShadowMap.value=Q.state.pointShadowMap,ot.pointShadowMatrix.value=Q.state.pointShadowMatrix),ae.currentProgram=ht,ae.uniformsList=null,ht}function Ki(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=Ss.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Do(C,Z){let se=Be.get(C);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.batchingColor=Z.batchingColor,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.instancingMorph=Z.instancingMorph,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function ul(C,Z,se,ae,Q){Z.isScene!==!0&&(Z=Pe),D.resetTextureUnits();let De=Z.fog,$e=ae.isMeshStandardMaterial?Z.environment:null,et=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:xr,rt=(ae.isMeshStandardMaterial?ne:M).get(ae.envMap||$e),lt=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ht=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),ot=!!se.morphAttributes.position,Ct=!!se.morphAttributes.normal,Vt=!!se.morphAttributes.color,Gt=fr;ae.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Gt=b.toneMapping);let Dn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,It=Dn!==void 0?Dn.length:0,Ke=Be.get(ae),hn=p.state.lights;if(W===!0&&(q===!0||C!==X)){let On=C===X&&ae.id===F;xe.setState(ae,C,On)}let Pt=!1;ae.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==hn.state.version||Ke.outputColorSpace!==et||Q.isBatchedMesh&&Ke.batching===!1||!Q.isBatchedMesh&&Ke.batching===!0||Q.isBatchedMesh&&Ke.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Ke.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Ke.instancing===!1||!Q.isInstancedMesh&&Ke.instancing===!0||Q.isSkinnedMesh&&Ke.skinning===!1||!Q.isSkinnedMesh&&Ke.skinning===!0||Q.isInstancedMesh&&Ke.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ke.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ke.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ke.instancingMorph===!1&&Q.morphTexture!==null||Ke.envMap!==rt||ae.fog===!0&&Ke.fog!==De||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==xe.numPlanes||Ke.numIntersection!==xe.numIntersection)||Ke.vertexAlphas!==lt||Ke.vertexTangents!==ht||Ke.morphTargets!==ot||Ke.morphNormals!==Ct||Ke.morphColors!==Vt||Ke.toneMapping!==Gt||Ke.morphTargetsCount!==It)&&(Pt=!0):(Pt=!0,Ke.__version=ae.version);let En=Ke.currentProgram;Pt===!0&&(En=Sr(ae,Z,Q));let Qi=!1,xn=!1,Xs=!1,Jt=En.getUniforms(),_i=Ke.uniforms;if(Le.useProgram(En.program)&&(Qi=!0,xn=!0,Xs=!0),ae.id!==F&&(F=ae.id,xn=!0),Qi||X!==C){Ge.reverseDepthBuffer?(oe.copy(C.projectionMatrix),Lg(oe),Dg(oe),Jt.setValue(k,"projectionMatrix",oe)):Jt.setValue(k,"projectionMatrix",C.projectionMatrix),Jt.setValue(k,"viewMatrix",C.matrixWorldInverse);let On=Jt.map.cameraPosition;On!==void 0&&On.setValue(k,Ie.setFromMatrixPosition(C.matrixWorld)),Ge.logarithmicDepthBuffer&&Jt.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Jt.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),X!==C&&(X=C,xn=!0,Xs=!0)}if(Q.isSkinnedMesh){Jt.setOptional(k,Q,"bindMatrix"),Jt.setOptional(k,Q,"bindMatrixInverse");let On=Q.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Jt.setValue(k,"boneTexture",On.boneTexture,D))}Q.isBatchedMesh&&(Jt.setOptional(k,Q,"batchingTexture"),Jt.setValue(k,"batchingTexture",Q._matricesTexture,D),Jt.setOptional(k,Q,"batchingIdTexture"),Jt.setValue(k,"batchingIdTexture",Q._indirectTexture,D),Jt.setOptional(k,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Jt.setValue(k,"batchingColorTexture",Q._colorsTexture,D));let wr=se.morphAttributes;if((wr.position!==void 0||wr.normal!==void 0||wr.color!==void 0)&&it.update(Q,se,En),(xn||Ke.receiveShadow!==Q.receiveShadow)&&(Ke.receiveShadow=Q.receiveShadow,Jt.setValue(k,"receiveShadow",Q.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(_i.envMap.value=rt,_i.flipEnvMap.value=rt.isCubeTexture&&rt.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&Z.environment!==null&&(_i.envMapIntensity.value=Z.environmentIntensity),xn&&(Jt.setValue(k,"toneMappingExposure",b.toneMappingExposure),Ke.needsLights&&hl(_i,Xs),De&&ae.fog===!0&&Ae.refreshFogUniforms(_i,De),Ae.refreshMaterialUniforms(_i,ae,re,H,p.state.transmissionRenderTarget[C.id]),Ss.upload(k,Ki(Ke),_i,D)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Ss.upload(k,Ki(Ke),_i,D),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Jt.setValue(k,"center",Q.center),Jt.setValue(k,"modelViewMatrix",Q.modelViewMatrix),Jt.setValue(k,"normalMatrix",Q.normalMatrix),Jt.setValue(k,"modelMatrix",Q.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let On=ae.uniformsGroups;for(let ts=0,fl=On.length;ts<fl;ts++){let Uo=On[ts];V.update(Uo,En),V.bind(Uo,En)}}return En}function hl(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function dl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,Z,se){Be.get(C.texture).__webglTexture=Z,Be.get(C.depthTexture).__webglTexture=se;let ae=Be.get(C);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=se===void 0,ae.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Z){let se=Be.get(C);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,se=0){R=C,U=Z,T=se;let ae=!0,Q=null,De=!1,$e=!1;if(C){let rt=Be.get(C);if(rt.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(k.FRAMEBUFFER,null),ae=!1;else if(rt.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(rt.__hasExternalTextures)D.rebindTextures(C,Be.get(C.texture).__webglTexture,Be.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ot=C.depthTexture;if(rt.__boundDepthTexture!==ot){if(ot!==null&&Be.has(ot)&&(C.width!==ot.image.width||C.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}let lt=C.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&($e=!0);let ht=Be.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ht[Z])?Q=ht[Z][se]:Q=ht[Z],De=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?Q=Be.get(C).__webglMultisampledFramebuffer:Array.isArray(ht)?Q=ht[se]:Q=ht,_.copy(C.viewport),S.copy(C.scissor),Y=C.scissorTest}else _.copy(ue).multiplyScalar(re).floor(),S.copy(Ce).multiplyScalar(re).floor(),Y=ie;if(Le.bindFramebuffer(k.FRAMEBUFFER,Q)&&ae&&Le.drawBuffers(C,Q),Le.viewport(_),Le.scissor(S),Le.setScissorTest(Y),De){let rt=Be.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Z,rt.__webglTexture,se)}else if($e){let rt=Be.get(C.texture),lt=Z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,rt.__webglTexture,se||0,lt)}F=-1},this.readRenderTargetPixels=function(C,Z,se,ae,Q,De,$e){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=Be.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$e!==void 0&&(et=et[$e]),et){Le.bindFramebuffer(k.FRAMEBUFFER,et);try{let rt=C.texture,lt=rt.format,ht=rt.type;if(!Ge.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-ae&&se>=0&&se<=C.height-Q&&k.readPixels(Z,se,ae,Q,je.convert(lt),je.convert(ht),De)}finally{let rt=R!==null?Be.get(R).__webglFramebuffer:null;Le.bindFramebuffer(k.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(C,Z,se,ae,Q,De,$e){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=Be.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$e!==void 0&&(et=et[$e]),et){let rt=C.texture,lt=rt.format,ht=rt.type;if(!Ge.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=C.width-ae&&se>=0&&se<=C.height-Q){Le.bindFramebuffer(k.FRAMEBUFFER,et);let ot=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.bufferData(k.PIXEL_PACK_BUFFER,De.byteLength,k.STREAM_READ),k.readPixels(Z,se,ae,Q,je.convert(lt),je.convert(ht),0);let Ct=R!==null?Be.get(R).__webglFramebuffer:null;Le.bindFramebuffer(k.FRAMEBUFFER,Ct);let Vt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ig(k,Vt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,De),k.deleteBuffer(ot),k.deleteSync(Vt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Z=null,se=0){C.isTexture!==!0&&(Sa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,C=arguments[1]);let ae=Math.pow(2,-se),Q=Math.floor(C.image.width*ae),De=Math.floor(C.image.height*ae),$e=Z!==null?Z.x:0,et=Z!==null?Z.y:0;D.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,se,0,0,$e,et,Q,De),Le.unbindTexture()},this.copyTextureToTexture=function(C,Z,se=null,ae=null,Q=0){C.isTexture!==!0&&(Sa("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,C=arguments[1],Z=arguments[2],Q=arguments[3]||0,se=null);let De,$e,et,rt,lt,ht;se!==null?(De=se.max.x-se.min.x,$e=se.max.y-se.min.y,et=se.min.x,rt=se.min.y):(De=C.image.width,$e=C.image.height,et=0,rt=0),ae!==null?(lt=ae.x,ht=ae.y):(lt=0,ht=0);let ot=je.convert(Z.format),Ct=je.convert(Z.type);D.setTexture2D(Z,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);let Vt=k.getParameter(k.UNPACK_ROW_LENGTH),Gt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Dn=k.getParameter(k.UNPACK_SKIP_PIXELS),It=k.getParameter(k.UNPACK_SKIP_ROWS),Ke=k.getParameter(k.UNPACK_SKIP_IMAGES),hn=C.isCompressedTexture?C.mipmaps[Q]:C.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,hn.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,hn.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,et),k.pixelStorei(k.UNPACK_SKIP_ROWS,rt),C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Q,lt,ht,De,$e,ot,Ct,hn.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Q,lt,ht,hn.width,hn.height,ot,hn.data):k.texSubImage2D(k.TEXTURE_2D,Q,lt,ht,De,$e,ot,Ct,hn),k.pixelStorei(k.UNPACK_ROW_LENGTH,Vt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Gt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Dn),k.pixelStorei(k.UNPACK_SKIP_ROWS,It),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ke),Q===0&&Z.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),Le.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,se=null,ae=null,Q=0){C.isTexture!==!0&&(Sa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,ae=arguments[1]||null,C=arguments[2],Z=arguments[3],Q=arguments[4]||0);let De,$e,et,rt,lt,ht,ot,Ct,Vt,Gt=C.isCompressedTexture?C.mipmaps[Q]:C.image;se!==null?(De=se.max.x-se.min.x,$e=se.max.y-se.min.y,et=se.max.z-se.min.z,rt=se.min.x,lt=se.min.y,ht=se.min.z):(De=Gt.width,$e=Gt.height,et=Gt.depth,rt=0,lt=0,ht=0),ae!==null?(ot=ae.x,Ct=ae.y,Vt=ae.z):(ot=0,Ct=0,Vt=0);let Dn=je.convert(Z.format),It=je.convert(Z.type),Ke;if(Z.isData3DTexture)D.setTexture3D(Z,0),Ke=k.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)D.setTexture2DArray(Z,0),Ke=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);let hn=k.getParameter(k.UNPACK_ROW_LENGTH),Pt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),En=k.getParameter(k.UNPACK_SKIP_PIXELS),Qi=k.getParameter(k.UNPACK_SKIP_ROWS),xn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Gt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Gt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,rt),k.pixelStorei(k.UNPACK_SKIP_ROWS,lt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ht),C.isDataTexture||C.isData3DTexture?k.texSubImage3D(Ke,Q,ot,Ct,Vt,De,$e,et,Dn,It,Gt.data):Z.isCompressedArrayTexture?k.compressedTexSubImage3D(Ke,Q,ot,Ct,Vt,De,$e,et,Dn,Gt.data):k.texSubImage3D(Ke,Q,ot,Ct,Vt,De,$e,et,Dn,It,Gt),k.pixelStorei(k.UNPACK_ROW_LENGTH,hn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,En),k.pixelStorei(k.UNPACK_SKIP_ROWS,Qi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,xn),Q===0&&Z.generateMipmaps&&k.generateMipmap(Ke),Le.unbindTexture()},this.initRenderTarget=function(C){Be.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),Le.unbindTexture()},this.resetState=function(){U=0,T=0,R=null,Le.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Du?"display-p3":"srgb",t.unpackColorSpace=Bt.workingColorSpace===Ya?"display-p3":"srgb"}};var Us=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ns=class extends vr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ba=new j,ka=new j,Ud=new qt,uo=new go,pa=new Rs,oc=new j,Nd=new j,yo=class extends Rn{constructor(e=new Pn,t=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ba.fromBufferAttribute(t,r-1),ka.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ba.distanceTo(ka);e.setAttribute("lineDistance",new cn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),pa.radius+=s,e.ray.intersectsSphere(pa)===!1)return;Ud.copy(r).invert(),uo.copy(e.ray).applyMatrix4(Ud);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=d,p=g-1;y<p;y+=c){let m=u.getX(y),w=u.getX(y+1),b=ma(this,e,uo,l,m,w);b&&t.push(b)}if(this.isLineLoop){let y=u.getX(g-1),p=u.getX(d),m=ma(this,e,uo,l,y,p);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=d,p=g-1;y<p;y+=c){let m=ma(this,e,uo,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=ma(this,e,uo,l,g-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ma(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(Ba.fromBufferAttribute(o,r),ka.fromBufferAttribute(o,s),t.distanceSqToSegment(Ba,ka,oc,Nd)>i)return;oc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(oc);if(!(l<e.near||l>e.far))return{distance:l,point:Nd.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Fd=new j,Od=new j,du=class extends yo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Fd.fromBufferAttribute(t,r),Od.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Fd.distanceTo(Od);e.setAttribute("lineDistance",new cn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _o=class extends Qn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var za=class n extends Pn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new j,f=new j,d=[],g=[],y=[],p=[];for(let m=0;m<=i;m++){let w=[],b=m/i,E=0;m===0&&o===0?E=.5/t:m===i&&l===Math.PI&&(E=-.5/t);for(let U=0;U<=t;U++){let T=U/t;h.x=-e*Math.cos(r+T*s)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(r+T*s)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),p.push(T+E,1-b),w.push(c++)}u.push(w)}for(let m=0;m<i;m++)for(let w=0;w<t;w++){let b=u[m][w+1],E=u[m][w],U=u[m+1][w],T=u[m+1][w+1];(m!==0||o>0)&&d.push(b,E,T),(m!==i-1||l<Math.PI)&&d.push(E,U,T)}this.setIndex(d),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(y,3)),this.setAttribute("uv",new cn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xr=class extends vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nf,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ga(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function C_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fu=class extends Fs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gh:s=e,a=2*t-i;break;case Wh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:o=e,l=2*i-t;break;case Wh:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),y=g*g,p=y*g,m=-f*p+2*f*y-f*g,w=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*g+1,b=(-1-d)*p+(1.5+d)*y+.5*g,E=d*p-d*y;for(let U=0;U!==a;++U)s[U]=m*o[u+U]+w*o[c+U]+b*o[l+U]+E*o[h+U];return s}},pu=class extends Fs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},mu=class extends Fs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ga(t,this.TimeBufferType),this.values=ga(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ga(e.times,Array),values:ga(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case $c:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&C_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Pl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let y=t[h+g];if(y!==t[f+g]||y!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=$c;var qr=class extends gi{constructor(e,t,i){super(e,t,i)}};qr.prototype.ValueTypeName="bool";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=wa;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends gi{};gu.prototype.ValueTypeName="color";var vu=class extends gi{};vu.prototype.ValueTypeName="number";var xu=class extends Fs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)gr.slerpFlat(s,0,o,c-a,o,c,l);return s}},Va=class extends gi{InterpolantFactoryMethodLinear(e){return new xu(this.times,this.values,this.getValueSize(),e)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends gi{constructor(e,t,i){super(e,t,i)}};Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=wa;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends gi{};yu.prototype.ValueTypeName="vector";var _u=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},R_=new _u,bu=class{constructor(e){this.manager=e!==void 0?e:R_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bu.DEFAULT_MATERIAL_NAME="__DEFAULT";var bo=class extends Rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ha=class extends bo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ac=new qt,Bd=new j,kd=new j,Ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bd),kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kd),t.updateMatrixWorld(),ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zd=new qt,ho=new j,lc=new j,Mu=class extends Ga{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Ht(2,1,1,1),new Ht(0,1,1,1),new Ht(3,1,1,1),new Ht(1,1,1,1),new Ht(3,0,1,1),new Ht(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ho.setFromMatrixPosition(e.matrixWorld),i.position.copy(ho),lc.copy(i.position),lc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(lc),i.updateMatrixWorld(),r.makeTranslation(-ho.x,-ho.y,-ho.z),zd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd)}},Wa=class extends bo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Su=class extends Ga{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new Su}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Nu="\\[\\]\\.:\\/",P_=new RegExp("["+Nu+"]","g"),Fu="[^"+Nu+"]",I_="[^"+Nu.replace("\\.","")+"]",L_=/((?:WC+[\/:])*)/.source.replace("WC",Fu),D_=/(WCOD+)?/.source.replace("WCOD",I_),U_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),N_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),F_=new RegExp("^"+L_+D_+U_+N_+"$"),O_=["material","materials","bones","map"],wu=class{constructor(e,t,i){let r=i||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(P_,"")}static parseTrackName(e){let t=F_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);O_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=wu;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hb=new Float32Array(1);var Vd=new qt,$r=class{constructor(e,t,i=0,r=1/0){this.ray=new go(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(e,t=!0,i=[]){return Eu(e,this,i,t),i.sort(Hd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Eu(e[r],this,i,t);return i.sort(Hd),i}};function Hd(n,e){return n.distance-e.distance}function Eu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Eu(s[o],e,t,!0)}}var va=new si,Xa=class extends du{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Pn;s.setIndex(new bn(i,1)),s.setAttribute("position",new bn(r,3)),super(s,new Ns({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&va.setFromObject(this.object),va.isEmpty())return;let t=va.min,i=va.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Bs=(n,e,t)=>no(n,e,Object.entries(t)),jr=Math.PI/180,ks=n=>+n.toFixed(3),B_=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),Zr=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function Ou(){let n=yt("date"),e=Date.parse(yt("fromDay")),t=Date.parse(yt("toDay"));if(yt("period")==="day")return[n];if(yt("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function k_(n,e,t,i){let[r,s,o]=n.local,a=s*s+o*o;if(a<1e-8||n.alt<=0||s<=0)return null;let l=(i*o+Math.sqrt(Math.max(0,i*i*o*o+a*(e*e-i*i))))/a;return[t-r*l,Math.atan2(i-o*l,s*l)/jr]}function z_({m:n,times:e,position:t,mode:i}){let r=Math.max(Kt("radius"),Math.ceil(n.radius+3)),s=Kt("margin"),o=[],a=i==="calendar"?[720]:e;for(let h of Ou())for(let f of a){let d=t(f,jt(h));for(let g of[-1,1])for(let y=-6;y<=6;y++){let p=k_(d,r,g*(n.cols*n.axial/2),y/6*n.rows*n.pitch/2);p&&o.push(p)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let l=Math.min(354,Math.ceil(o.reduce((h,f)=>Math.max(h,Math.abs(f[1])*2),15)+2*s/r/jr)),c=Array.from({length:41},(h,f)=>{let d=(f/40-.5)*l,g=o.filter(m=>Math.abs(d-m[1])<l/40+8+s/r/jr);g.length||(g=[o.reduce((m,w)=>Math.abs(m[1]-d)<Math.abs(w[1]-d)?m:w)]);let y=g.reduce((m,w)=>Math.min(m,w[0]),1/0)-s,p=g.reduce((m,w)=>Math.max(m,w[0]),-1/0)+s;return[ks((y+p)/2),ks(Math.max(n.length*.55,p-y))]}),u=Math.max(...c.map(([h,f])=>2*Math.abs(h)+f));if(u>Kt("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");Ue("radius").value=r,Ue("aperture").value=l;for(let h of["rx","ry","rz","tilt"])Ue(h).value=0;return["orbit","sella","petal","double"].includes(yt("receiver"))||(Ue("receiver").value="orbit"),Ue("envelope").value=JSON.stringify({rows:c,width:u}),o.length+" puntos \xB7 "+Ou().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function Bu(n,{position:e}){let t=n.width,i=n.height,r=yt("date").slice(0,4),s=yt("date"),o={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},a=(g,y,p)=>o.signature.push({x:g,y,t:p}),l=(g,y)=>{y.length>1&&o[g].push(y)};function c(g,y){let p=e(g,jt(y));if(p.alt<=0)return null;let m=n.trace(new j,new j(...p.world).negate());return m?.face.materialIndex===0?[ks(m.uv.x*t),ks((1-m.uv.y)*i)]:null}function u(g,y){let p=[];for(let m of y)(!m||p.length&&Math.abs(p.at(-1)[1]-m[1])>i*.55)&&(l(g,p),p=[]),m&&p.push(m);l(g,p)}let h=Math.max(1,Kt("spacing"));if(yt("grid")==="polar"){for(let g=0;g<360;g+=30)l("grid",[[t/2,i/2],[t/2+Math.min(t,i)*.47*Math.cos(g*jr),i/2+Math.min(t,i)*.47*Math.sin(g*jr)]]);for(let g=h;g<Math.min(t,i)/2;g+=h)l("grid",Array.from({length:73},(y,p)=>[t/2+g*Math.cos(p*5*jr),i/2+g*Math.sin(p*5*jr)]))}else if(yt("grid")!=="off"){for(let g=h;g<t;g+=h)l("grid",[[g,0],[g,i]]);for(let g=h;g<i;g+=h)l("grid",[[0,g],[t,g]])}let f=Array.from({length:12},(g,y)=>r+"-"+String(y+1).padStart(2,"0")+"-21"),d=[r+"-12-21",r+"-03-20",r+"-06-21"];if(yt("lines")!=="off"){for(let g of yt("lines")==="monthly"?f:[s,...d])u("tracks",Array.from({length:73},(y,p)=>c(360+p*10,g)));for(let g=360;g<=1080;g+=Math.max(1,Kt("hourStep")))u("hours",Array.from({length:13},(y,p)=>c(g,new Date(Date.UTC(+r,5,21+p*15)).toISOString().slice(0,10)))),g%60===0&&yt("lines")==="monthly"&&u("analemmas",[...f,f[0]].map(y=>{let p=Js(y,g,Kt("lon"),yt("zone")).match(/(\d\d):(\d\d)/);if(!p)return null;let m=60*+p[1]+ +p[2]-g;return m-=1440*Math.round(m/1440),c(g-m,y)}))}if(yt("border")!=="off")for(let g of yt("border")==="two"?[.6,1.2]:[.6])l("frame",[[g,g],[t-g,g],[t-g,i-g],[g,i-g],[g,g]]);return yt("importArt")&&(o.external=JSON.parse(yt("importArt")).map(g=>g.map(([y,p])=>[y*t,p*i]))),yt("legendText")&&a(Kt("tx"),Kt("ty"),yt("legendText")),yt("coords")==="yes"&&a(2,i-2,yt("lat")+"\xB0  "+yt("lon")+"\xB0  "+yt("elev")+" m"),{layers:o,w:t,h:i,stroke:Kt("stroke"),font:Kt("letterSize"),exclusion:Kt("reserve"),color:yt("inkColor")}}function Eo(n,e,t){let{w:i,h:r,layers:s,color:o,font:a,stroke:l,exclusion:c}=n;if(!/^#[a-f0-9]{6}$/i.test(o)||![i,r,l,a,c].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-c)/2+" 0h"+c+"v"+r+"h-"+c+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-c)/2,0,c,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=l,e.font=a+"px Georgia");for(let[h,f]of Object.entries(s))if(!(!/^[a-z]+$/.test(h)||t&&t!==h)){u+='<g id="'+h+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+l+'" fill="none">';for(let d of f){if(d.t!=null){if(![d.x,d.y].every(Number.isFinite))continue;e?.fillText(d.t,d.x,d.y),u+='<text x="'+d.x+'" y="'+d.y+'" font-size="'+a+'" font-family="Georgia" stroke="none" fill="'+o+'">'+B_(d.t)+"</text>";continue}let g="M"+d.map(y=>y.map(ks).join(" ")).join("L");e&&e.stroke(new Path2D(g)),u+='<path d="'+g+'"/>'}u+="</g>"}return e&&e.restore(),Zr(i,r,u)}function pf(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))Ue("receiver").add(new Option(e,n));Ue("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art">'+Bs("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+ni("margin","Margen \xB7 mm",3,0,25)+ni("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),Ue("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+Bs("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+Bs("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+Bs("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+Bs("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+Bs("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+ni("spacing","Paso \xB7 mm",5,1,50)+ni("stroke","Trazo \xB7 mm",.12,.02,1)+ni("letterSize","Texto \xB7 mm",2,.5,8)+ni("reserve","Franja libre \xB7 mm",0,0,100)+ni("tx","X \xB7 mm",2,0,600)+ni("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function mf(n,e,t,i){Ue("emptyLines").onclick=()=>{Ue("importArt").value="",Ue("applyArt").click()},Ue("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),l=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!l||l.length!==4||!l.every(Number.isFinite)||l[2]<=0||l[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let c=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let h=u.localName==="line"?["x1","y1","x2","y2"].map(f=>u.getAttribute(f)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!h||/[^0-9ML., +\s-]/.test(h))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let f of h.split("M").filter(Boolean)){let d=f.trim().split(/[ ,L\s]+/).map(Number);if(d.length<4||d.length%2||!d.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");c.push(Array.from({length:d.length/2},(g,y)=>[(d[2*y]-l[0])/l[2],(d[2*y+1]-l[1])/l[3]]))}}if(!c.length)throw Error("No hay trayectorias lineales.");Ue("importArt").value=JSON.stringify(c),Ue("applyArt").click()}catch(o){Ue("artInfo").textContent=o.message}finally{s.target.value=""}},Ue("adapt").onclick=async()=>{let s=Ue("adaptInfo");try{let o=z_(n());Ue("art").value="",e(!1);let{m:a,viewer:l,times:c,position:u,mode:h}=n(),f=l.receiver,d=h==="calendar"?[720]:c,g=Ou(),y=Ue("cover"),p=y.getContext("2d");y.hidden=!1,p.clearRect(0,0,480,180);let m=0,w=0;for(let[b,E]of g.entries()){if(l.receiver!==f)return;for(let[U,T]of d.entries()){let R=i(f,a,u(T,jt(E)));p.fillStyle=R.open?R.hits===R.open?"#479f83":R.hits?"#d19a41":"#c55043":"#566465",p.fillRect(480*U/d.length,180*b/g.length,480/d.length-1,180/g.length-1),m+=R.open,w+=R.hits}s.textContent=o+" "+w+"/"+m+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=n().viewer.receiver;if(!s){Ue("artInfo").textContent="Activa primero un receptor.";return}return Bu(s,n())}Ue("applyArt").onclick=()=>{let s=r();s&&(Ue("art").value=JSON.stringify(s),e(!1),Ue("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},Ue("clearArt").onclick=()=>{Ue("art").value="",e(!1)},Ue("svgArt").onclick=()=>{let s=r();s&&t("svg",Eo(s),"inscripciones")}}function gf(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,o=t.H+i.radius+55,a=t.foot+15,l=i.radius+25,c=ks,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',h=(L,B,H,re)=>u+='<rect x="'+L+'" y="'+B+'" width="'+H+'" height="'+re+'"/>';h(a+t.B,l-i.radius*.58,i.length,i.radius),h(a-5,l+18,10,r),h(a-t.foot,l+t.H,2*t.foot,7),h(a-6,l-6,12,24),h(a+4,l-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+l+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(l+t.H+12)+"M6 "+l+"H"+(s-6)+'"/></g>';let f=(L,B,H)=>'<text x="'+L+'" y="'+B+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+H+"</text>";u+=f(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+f(a+t.B,l-i.radius*.58-3,"L "+c(i.length)+" \xD7 R "+i.radius)+f(a+8,l+18,"Eje \xD84 \xB7 Z")+f(a+8,l+20+r/2,"\xD810 \xD7 "+r)+f(a-t.foot,l+t.H+13,"\xD8"+c(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let d={"planos/alzado.svg":Zr(s,o,u)};if(!n)return d;d["receptor/completo.svg"]=Eo(e);for(let L of Object.keys(e.layers))d["receptor/"+L+".svg"]=Eo(e,null,L);let{o:g,width:y,height:p}=n,m=["orbit","petal","double"].includes(g.kind),w=Array.from({length:121},(L,B)=>m?n.section(B/120):[0,y]),b=Math.min(...w.map(([L,B])=>L-B/2)),E=Math.max(...w.map(([L,B])=>L+B/2));function U([L,B]){let[H,re]=m?n.section(Math.max(0,Math.min(1,B/p))):[0,y];return[c(H-b+(L/y-.5)*re),c(B)]}let T=[...w.map((L,B)=>U([0,p*B/120])),...w.map((L,B)=>U([y,p*B/120])).reverse()],R=["sphere","sella","spiral"].includes(g.kind),F=R?"receptor/mapa-uv":"receptor/desarrollo-interior";T.push(T[0]);let X=[[R?"UV":"CUT",T]];for(let[L,B]of Object.entries(e.layers))for(let H of B)if(Array.isArray(H)){let re=[];for(let ee=1;ee<H.length;ee++){let[ye,ue]=H[ee-1],[Ce,ie]=H[ee],de=Math.min(240,Math.max(1,Math.ceil(Math.hypot(Ce-ye,ie-ue))));for(let W=0;W<=de;W++){let q=[ye+(Ce-ye)*W/de,ue+(ie-ue)*W/de];e.exclusion>0&&Math.abs(q[0]-y/2)<e.exclusion/2?(re.length>1&&X.push([L,re]),re=[]):re.push(U(q))}}re.length>1&&X.push([L,re])}let _=X.map(([L,B])=>'<polyline data-layer="'+L+'" stroke="'+(L==="CUT"?"#d02824":"#175791")+'" points="'+B.map(H=>H.join(",")).join(" ")+'"/>'),S=L=>Zr(c(E-b),c(p),'<g fill="none" stroke-width="'+e.stroke+'">'+L+"</g>");d[F+".svg"]=S(_.join("")),d[F+"-contorno.svg"]=S(_[0]);let Y=["0","SECTION","2","ENTITIES"];for(let[L,B]of X)for(let H=1;H<B.length;H++){let[re,ee]=B[H-1],[ye,ue]=B[H];(re!==ye||ee!==ue)&&Y.push(0,"LINE",8,L,10,c(re),20,c(p-ee),30,0,11,c(ye),21,c(p-ue),31,0)}d[F+".dxf"]=Y.concat(0,"ENDSEC",0,"EOF","").join(`
`);let P=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let L=0;L<=12;L++){let B=0;for(let re=0;re<80;re++)B+=n.point(re/80,L/12).distanceTo(n.point((re+1)/80,L/12));let H=w[L*10][1];P.push([c(L/12),c(H),c(B),c(B-H)].join(";"))}return d["receptor/deformacion.csv"]=P.join(`
`),d}var vf={magic:"0.9.0",digital:"0.8.0",video:"0.7.0",picture:"0.7.0",poem:"0.7.0",calendar:"0.7.0",ring:"0.8.0",engine:"0.5.0",custom:"0.7.0",planar:"0.8.0",shadow:"0.2.0"};function xf(n){let e=new TextEncoder,t=[],i=[],r=(...a)=>{let l=new Uint8Array(a.reduce((h,f)=>h+(Array.isArray(f)?4:2),0)),c=new DataView(l.buffer),u=0;for(let h of a)Array.isArray(h)?(c.setUint32(u,h[0],!0),u+=4):(c.setUint16(u,h,!0),u+=2);return l},s=0,o=0;for(let[a,l]of Object.entries(n)){let c=e.encode(a),u=typeof l=="string"?e.encode(l):new Uint8Array(l),h=-1;for(let y of u){h^=y;for(let p=0;p<8;p++)h=h>>>1^(h&1?3988292384:0)}let f=[20,2048,0,0,33,[~h],[u.length],[u.length],c.length,0],d=r([67324752],...f),g=r([33639248],20,...f,0,0,0,[0],[s]);t.push(d,c,u),i.push(g,c),s+=d.length+c.length+u.length,o+=g.length+c.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[o],[s],0)],{type:"application/zip"})}var Wt=n=>+n.toFixed(3),yf=Math.PI/180;function Ti(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function ku(n,e,t,i,r,s=0,o=!0,a=0){let l=n.Manifold,c=[],u=X=>(c.push(X),X),h=(X,_,S,Y)=>u(X.translate([_,S,Y])),f=(X,_,S,Y,P,L)=>h(u(l.cube([Y,P,L],!0)),X,_,S),d=(X,_,S=0,Y=0,P=0,L=2,B=72)=>{let H=u(l.cylinder(_,X,X,B,!0));return L!==2&&(H=u(H.rotate(L===0?[0,90,0]:[-90,0,0]))),h(H,S,Y,P)},g=(...X)=>u(l.difference(X)),y=(...X)=>u(l.union(X)),p=e.radius,m=e.length,w=19+p*.67,b=i+18,E=Math.max(32,p*1.54+6),U=Math.min(3.2,p*.185),T=[],R=[];function F(X,_,S,Y,P,L=!1){if(S.status()!=="NoError"||S.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+X);let B=L?u(S.rotate([0,0,r])):S,H=B.getMesh(),re={vertices:Ti(H.vertProperties),faces:Ti(H.triVerts)};return T.push({name:X,material:_,mesh:re,note:Y,dir:P,volume:Wt(B.volume())}),S}try{let _=function(Pe,Oe){let Xe=Pe+Oe*(U-2)/2,k=g(d(p+t+1,U+2,Xe,X,0,0),f(Xe,X-p-2,0,U+4,2*p+2,2*p+8)),mt=d(p+t,U+1,Pe+Oe*(U+1)/2,X,0,0);return g(k,mt,f(Pe+Oe*(U+1)/2,X-p,0,U+1,2*p,2*p+6))},X=-p*.42,S=u(l.hull([f(14,0,0,1,6,9),f(w-1.6,0,0,1.3,Math.max(3,p*.65),p*1.35)])),Y=g(y(d(5.8,11.8),f(8,0,0,13,6,9),S,_(w,1)),d(3.025,14)),P=h(u(u(l.sphere(p,64)).scale([.68,1,1])),w+m+1,X,0),L=u(l.intersection([P,f(w+m+1+p/2,X+p/2,0,p,p,2*p+2)])),B=y(_(w+m,-1),L);F("01-portacartucho","Aluminio",Y,"Cajera R"+Wt(p+t)+" \xB7 fondo 2 \xB7 alojamiento \xD86,05",[-1,0,0],!0),F("02-nariz","Resina opaca",B,"Cajera R"+Wt(p+t)+" \xB7 fondo 2 \xB7 labio "+Wt(U),[2,0,0],!0);let H=g(y(f(-9,-15.9,0,9,4.2,12),f(-13,-7,0,5,17,12),d(4,27,-24.5,0,0,0),...[-1,1].map(Pe=>y(f(0,-7,Pe*7.8,12,14,3.6),d(6,3.6,0,0,Pe*7.8))),f(0,-15.9,0,12,4.2,19.2)),d(2.15,24),d(1.05,12,-27,0,0,2),d(1.05,12,-27,0,0,1));F("03-horquilla","Aluminio",H,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let re=g(d(3,11.7),d(2.05,14));F("04-casquillo","Bronce",re,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let ee=(Pe,Oe,Xe,k)=>h(u(u(l.cylinder(Xe,Pe,Oe,96,!0)).rotate([-90,0,0])),0,k+Xe/2,0),ye=E*.88,ue=i-12,Ce=y(ee(ye,ye,3,-b),ee(ye,ye*.95,ue*.49,-b+2),ee(ye*.95,10,ue*.51+1,-b+2+ue*.49),ee(10,8,7,-27.5),d(6,4,0,-20,0,1)),ie=g(ee(ye-3,6,ue,-b-.1),d(6,i+1,0,-b+i/2,0,1)),de=g(Ce,ie,d(1.65,14,0,-24,0,1),d(1.65,14,0,-b+6,0,1));F("05-pedestal","Aluminio",de,"Campana \xD8"+Wt(2*ye)+" \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let W=g(y(d(E,5,0,-b-4.5,0,1),ee(E,E-2,2,-b-2)),d(2.2,10,0,-b-3,0,1),d(4,5,0,-b-5.3,0,1));F("06-base","Lat\xF3n",W,"\xD8"+Wt(2*E)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),F("07-apoyo","Elast\xF3mero",g(d(E-1,1,0,-b-7.5,0,1),d(5,3,0,-b-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let q=g(d(13,.8,0,0,-10),d(2.25,2,0,0,-10));F("08-limbo","Lat\xF3n",q,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),F("09-eje","Acero",y(d(2,25,0,0,2.1),d(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),F("10-tuerca","Acero",g(d(4.04,3.2,0,0,11.2,2,6),d(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let oe=(Pe,Oe,Xe)=>y(d(3.5,Xe,0,Pe+Oe*Xe/2,0,1),d(1.63,12.1,0,Pe-Oe*5.95,0,1));F("11-fijacion-superior","Acero",d(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),F("12-fijacion-inferior","Acero",oe(-b-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let pe=u(d(4.075,65,0,0,0,0).rotate([0,0,s])),Ie=(Pe,Oe)=>u(u(d(Pe,Oe).rotate([a,0,0])).rotate([0,0,s])),ke=g(y(u(d(9,18,0,0,0,0).rotate([0,0,s])),d(5,15,0,-10.5,0,1)),pe,Ie(1.1,28),d(1.65,10,0,-14,0,1));F("14-cojinete-polar","Bronce",ke,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),F("15-pasador","Acero",Ie(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Wt(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let Pe of o?[...new Set([...Array.from({length:61},(Oe,Xe)=>Xe-30),r])]:[]){let Oe=u(Y.rotate([0,0,Pe])),Xe=u(l.intersection([Oe,H])).volume();R.push([Pe,Wt(Xe)])}return{parts:T,tests:R,B:w,H:b,y:X,angle:r,foot:E,gap:t}}finally{c.reverse().forEach(X=>X.delete())}}function Mf(n,e,t,i,r){let s=i.forward([-27,0,0]),o=s.map(l=>-l),a=(l,c)=>l.map((u,h)=>u+c[h]);n.center=a(t.forward([n.B+e.length/2,n.y,0]),o);for(let l of n.parts){let c=parseInt(l.name),u=c<=2?t.forward:[3,4,8,9,10].includes(c)?i.forward:null;u&&(l.mesh.vertices=l.mesh.vertices.map(h=>a(u(h),o)),l.dir=u(l.dir))}return n.lat=r,n}function ja(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function Sf(n,e,t){let i=n.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(ja(n,t.mesh)),l=s(a.translate(e.center));if(l.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let c=[.22,.78,.5,.38,.62].flatMap(f=>Array.from({length:15},(d,g)=>t.point(f,.15+.05*g,t.o.thick).toArray().map((y,p)=>y+e.center[p]))).sort((f,d)=>f[1]-d[1]),u=[],h=0;for(let[f,d,g]of c){if(d-o<12||Math.hypot(f,g)<e.foot+8||u.some(R=>Math.hypot(R[0]-f,R[1]-g)<18))continue;if(++h>24)break;let y=(R,F,X)=>s(s(i.cylinder(F,R,R,32)).rotate([-90,0,0])).translate([f,X,g]),p=s(y(2.5,d-o+10,o)),m=s(y(7,3,o)),w=s(y(1.25,10,o-1)),U=s(i.difference([s(i.union([p,m])),w,l])).decompose().map(s).find(R=>R.boundingBox().min[1]<o+.01);if(!U||U.boundingBox().max[1]>d+9.99)continue;let T=U.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:U.volume(),mesh:{vertices:Ti(T.vertProperties),faces:Ti(T.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Wt(f)+" Z "+Wt(g)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([f,g]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function H_(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=ja(n,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let l=0;l<t.length-1;l++){let c=t[l],u=c.boundingBox();if(o.some((f,d)=>f>=u.max[d]-1e-5||a[d]<=u.min[d]+1e-5))continue;let h=n.Manifold.intersection([s,c]);try{if(h.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let f=h.volume();f>1e-4&&i.push([e[l].name,r.name,f.toFixed(5)].join(";"))}finally{h.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function _f(n,e,t,i){let r=(l,c)=>[Wt(13+c*Math.sin(l*yf)),Wt(13-c*Math.cos(l*yf))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',o="";function a(l,c,u){let[h,f]=r(l,12-c),[d,g]=r(l,12);if(s+='<path d="M'+h+" "+f+"L"+d+" "+g+'"/>',u!=null){let[y,p]=r(l,9.3);o+='<text x="'+y+'" y="'+p+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(n==="calendar")for(let l=1;l<=12;l++){let c=jt(yt("date").slice(0,4)+"-"+String(l).padStart(2,"0")+"-21"),u=t==="digital"?Ir(c,Math.min(330,i)):c,h=r(u,12),f=l<7?1.8:24.2,d=5+(l-1)%6*3;s+='<path d="M'+h.join(" ")+"L"+f+" "+d+'"/>',o+='<text x="'+(f-1)+'" y="'+d+'">'+l+"</text>"}else if(n==="vernier")for(let l=0;l<=10;l++)a(l*.9,l%5?1:2,l%5?null:l);else for(let l=-90;l<=90;l+=e)a(l,l%10===0?2:l%5===0?1.4:.75,l%10?null:l);return Zr(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+o+"</g>")}function bf({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let h=0;h<=e.cols-i;h++){let f=e.columns.slice(h,h+i).reduce((d,g)=>d+g.cuts.length,0);f>s&&(s=f,r=h)}let o=(e.columns[r].x+e.columns[r+i-1].x)/2,a=ja(n,{vertices:Ti(t.points),faces:Ti(t.indices)}),l=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),c=l.translate([o,0,0]),u=n.Manifold.intersection([a,c]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let h=u.getMesh();return{first:r+1,count:i,mesh:{vertices:Ti(h.vertProperties).map(([f,d,g])=>[f-o,-g,d]),faces:Ti(h.triVerts)}}}finally{for(let h of[u,c,l,a])h.delete()}}function wf(){Ue("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),Ue("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function Ef(n,e){let t;function i(){let{m:s,mesh:o,lib:a,valid:l,viewer:c}=n();if(!l)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...c.kit,parts:[...c.kit.parts]};u.tests=ku(a,s,u.gap,u.H-18,-Kt("trim"),Kt("lat")).tests;let h={vertices:Ti(o.points).map(([U,T,R])=>n().sun.forward([U,T,R]).map((F,X)=>F+u.center[X])),faces:Ti(o.indices)};u.parts.unshift({name:"00-matriz",mesh:h,volume:o.volume,material:yt("process")==="filament"?"Filamento opaco":yt("process")==="own"?"Material personalizado":"Resina opaca",note:"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],c.receiver&&t.push({name:"13-receptor",mesh:{vertices:c.receiver.mesh.vertices.map(U=>U.map((T,R)=>T+u.center[R])),faces:c.receiver.mesh.faces},material:yt("surface"),note:"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=H_(a,t);let f=u.tests.some(U=>U[1]>1e-4),d=s.axial-s.slot,g=h.vertices.reduce((U,T)=>Math.min(U,T[1]),1/0)+u.H+8;Ue("measures").textContent="Barrido terminal / horquilla \xB7 "+(f?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Wt(d)+" mm"+(d<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Wt(g)+" mm"+(g<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let y={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2},p=0,m=0,w=0;u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm"];for(let U of t){let{vertices:T,faces:R}=U.mesh,F=0,X=0,_=0;for(let[B,H,re]of R){let[ee,ye,ue]=T[B],[Ce,ie,de]=T[H],[W,q,oe]=T[re],pe=ee*(ie*oe-de*q)-ye*(Ce*oe-de*W)+ue*(Ce*q-ie*W);F+=pe,X+=pe*(ee+Ce+W),_+=pe*(ue+de+oe)}if(Math.abs(F)<1e-8)throw Error("Volumen nulo \xB7 "+U.name);let S=y[U.material]||1,Y=S*Math.abs(F)/6e3,P=X/(4*F),L=_/(4*F);u.mass.push([U.name,S,Wt(Y),Wt(P),Wt(L)].join(";")),p+=Y,m+=Y*P,w+=Y*L}let b=u.foot-1-Math.hypot(m,w)/p;u.balance="Masa estimada "+Wt(p)+" g \xB7 margen est\xE1tico "+Wt(b)+" mm sobre el apoyo. "+(b<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",Ue("measures").textContent+=" "+u.balance+(c.receiver?" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. "+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let E=Ue("parts");E.replaceChildren();for(let U of t){let T=document.createElement("button");T.textContent=U.name+" \xB7 STL",T.onclick=()=>e("stl",bi(U.mesh),U.name);let R=document.createElement("p");R.textContent=U.note,E.append(T,R)}return u}function r(s){try{s()}catch(o){Ue("measures").textContent=o.message,console.error(o)}}return Ue("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let o=bf(s);e("stl",bi(o.mesh),"probeta-"+o.first+"-"+(o.first+o.count-1))}),Ue("inspect").onclick=()=>r(i),Ue("collection").onchange=()=>{let[s,o,a,l]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][Ue("collection").selectedIndex];Ue("finish").value=s,Ue("surface").value=o,Ue("sheen").value=a,Ue("inkColor").value=l},Ue("scale").onclick=()=>e("svg",_f("angular",Kt("tick")),"limbo"),Ue("exportKit").onclick=()=>{Ue("files").close(),Ue("machine").open=!0,Ue("machine").scrollIntoView(),Ue("package").click()},Ue("package").onclick=()=>r(()=>{let s=i(),o=n(),a=o.viewer.receiver,l={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:vf},null,2)},c=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[h,f]of t.entries()){let d=(h===0||f.name==="02-nariz"?"aditiva/":h===7?"corte/":h>=9&&h<=12?"comerciales/":f.name.startsWith("13-")?"receptor/":f.name.startsWith("15-")?"comerciales/":"cnc/")+f.name;l[d+".stl"]=bi(f.mesh),f.mesh.faces.length<=35e3&&(l[d+".step"]=Lr(f.mesh)),c.push([f.name,1,f.material,f.note].join(";")),u.push('color("'+(h===0?"DimGray":h%2?"Goldenrod":"Silver")+'") import("'+d+'.stl");')}if(a){let h=(s.mounts||[]).map(([f,d])=>'<circle cx="'+Wt(f+300)+'" cy="'+Wt(d+300)+'" r="1.7"/>').join("");l["planos/anclajes.svg"]=Zr(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+h+"</g>"),l["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}try{let h=bf(o);l["control/probeta.stl"]=bi(h.mesh),l["control/probeta.txt"]="Columnas "+h.first+" a "+(h.first+h.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(h){l["control/probeta.txt"]=h.message}l["solapes.csv"]=s.clashes.join(`
`),l["ajustes.csv"]=`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,l["masas.csv"]=s.mass.join(`
`),l["equilibrio.txt"]=s.balance,l["limites-de-fabricacion.txt"]=Ue("buildAdvice").textContent+`
`+Ue("measures").textContent,l["origen.txt"]="Referencia de proporciones y principio \xF3ptico: Digital Sundial, Mojoptix, https://www.thingiverse.com/thing:1068443 \xB7 Creative Commons Attribution. Geometr\xEDa param\xE9trica nueva, cartucho, articulaci\xF3n y base propios de SunMagic.",l["bom.csv"]=c.join(`
`),l["montaje.scad"]=u.join(`
`),l["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(h=>h.join(";")).join(`
`),l["montaje.txt"]=["Prototipo \xB7 mm. STEP facetado hasta 35 000 caras. Roscas indicadas en BOM, sin h\xE9lice. Los v\xE1stagos de las fijaciones se representan por el n\xFAcleo, no son planos de torniller\xEDa.","1. Comprobar el di\xE1metro impreso y ensayar el juego radial de "+s.gap+" mm antes del acabado. Fijar portacartucho y nariz con adhesivo compatible en los labios. Cambiar el cartucho completo retirando la tuerca y el eje M4. Evitar el campo de canales.","2. Escariar el alojamiento del casquillo a 6,05 y comprobar el paso del eje. Centrar con adhesivo sin invadir el interior. El eje M4 representado es una envolvente. Elegir un tramo liso sobre el cojinete.","3. Roscar pedestal M4 en ambos extremos. Unir la base desde abajo y el cojinete con esp\xE1rrago desde arriba antes de insertar el terminal. Pegar el apoyo al final.","4. Adherir limbo, centrar el terminal, insertar el eje y ajustar la tuerca. Comprobar fricci\xF3n y movimiento antes de soltar la carga. Verificar la necesidad de calces y retenci\xF3n.","5. Comprobar soporte del receptor y estabilidad antes del montaje.","6. Introducir el mu\xF1\xF3n en el cojinete y retener con pasador. Retirar antes de girar 90\xB0 y reinsertar. Prever bloqueo angular adicional. Solapes CSV eval\xFAa el montaje actual. El barrido solo incluye terminal y horquilla.","7. Los desarrollos interiores son geom\xE9tricos, sin compensaci\xF3n de plegado o fibra neutra. DXF en mm sin texto. Los mapas UV no son contornos de corte. El CSV compara las secciones transversales.","8. No hay certificaci\xF3n de tolerancias ISO, resistencia ni validaci\xF3n f\xEDsica."].join(`
`);for(let h of["angular","calendar","vernier"])l["escalas/"+h+".svg"]=_f(h,Kt("tick"),o.mode,(Kt("count")-1)*o.step/2);Object.assign(l,gf(a,a?Bu(a,o):null,s,o.m,s.H-18)),l["planos/alzado.svg"]=G_(o.lib,t),e("zip",xf(l),"fabricacion")}),()=>{Ue("parts").replaceChildren(),Ue("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function G_(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,o=[];for(let c of e){let u=ja(n,c.mesh);try{let h=u.project();try{let f="";for(let d of h.toPolygons()){for(let[g,[y,p]]of d.entries())t=Math.min(t,y),i=Math.max(i,y),r=Math.min(r,p),s=Math.max(s,p),f+=(g?"L":"M")+Wt(y)+" "+Wt(-p);f+="Z"}o.push('<path id="p-'+c.name+'" d="'+f+'"/>')}finally{h.delete()}}finally{u.delete()}}let a=Wt(i-t),l=Wt(s-r);return Zr(Math.max(110,a+16),l+26,'<g transform="translate('+Wt(8-t)+" "+Wt(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(l+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+l+" mm \xB7 1:1</text>")}var zu=Math.PI/180,Hn=(...n)=>new j(...n);function Af(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art"),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),engrave:n("marking")}}function Za(n,e,t){let{kind:i,r,arc:s,thick:o}=n;if(i==="off")return null;let a=i==="flat"||i==="axial",l=i==="sphere",c=i==="spiral",u=["orbit","sella","petal","double"].includes(i),h=u?n.profile:null,f=s*zu,d=h?.width||e.length+6,g=Math.min(2.6,d/r),[y,p,m]=i==="cylinder"||i==="flat"?[Hn(0,1,0),Hn(-1,0,0),Hn(0,0,1)]:[Hn(...t.forward([1,0,0])),Hn(...t.forward([0,1,0])),Hn(...t.forward([0,0,1]))];p.applyAxisAngle(y,n.tilt*zu),m.applyAxisAngle(y,n.tilt*zu);let w=Hn(n.x,n.y,n.z),b=s===360&&!a&&!c,E=l?32:i==="sella"?12:1,U=a?1:Math.max(8,Math.ceil(s/3)),T=l?r*g:d,R=a?d:r*f*(c?1.2:1);function F(q){let oe=h?.rows.length-1,pe=Math.floor(q*oe),Ie=q*oe-pe,[ke,Pe]=h?h.rows[pe].map((Xe,k)=>Xe*(1-Ie)+h.rows[Math.min(pe+1,oe)][k]*Ie):[0,d],Oe=i==="double"?1+.15*Math.sin(2*Math.PI*q)**2:i==="petal"?1+.12*Math.sin(Math.PI*q):1;return[ke,Pe*Oe]}function X(q,oe,pe=0){let Ie=(oe-.5)*f,ke=(q-.5)*g,Pe=r*(c?1+.4*oe:i==="sella"?1+.12*((2*q-1)**2-Math.sin(Math.PI*oe)**2):1)+pe,Oe=Pe*(l?Math.cos(ke):1),[Xe,k]=F(oe);return w.clone().addScaledVector(y,l?Pe*Math.sin(ke):Xe+(q-.5)*k).addScaledVector(p,a?-Pe:-Oe*Math.cos(Ie)).addScaledVector(m,a?(oe-.5)*d:Oe*Math.sin(Ie))}let _=[],S=[],Y=[],P=[],L=[];for(let q=0;q<2;q++)for(let oe=0;oe<=U;oe++)for(let pe=0;pe<=E;pe++)_.push(X(pe/E,oe/U,q*o).toArray()),Y.push(pe/E,1-oe/U);let B=(E+1)*(U+1);function H(q,oe,pe,Ie,ke){q.push([oe,pe,Ie],[oe,Ie,ke])}for(let q=0;q<U;q++)for(let oe=0;oe<E;oe++){let pe=q*(E+1)+oe,Ie=pe+1,ke=Ie+E+1,Pe=ke-1;H(P,pe,Pe,ke,Ie),H(L,pe+B,Ie+B,ke+B,Pe+B),oe===0&&H(L,pe,pe+B,Pe+B,Pe),oe===E-1&&H(L,Ie,ke,ke+B,Ie+B),!b&&q===0&&H(L,pe,Ie,Ie+B,pe+B),!b&&q===U-1&&H(L,Pe,Pe+B,ke+B,ke)}let re=new Map,ee=[],ye=_.map((q,oe)=>{let pe=b&&oe%B>=B-(E+1)?oe-U*(E+1):oe;return re.has(pe)||(re.set(pe,ee.length),ee.push(_[pe])),re.get(pe)});for(let q of[...P,...L])S.push(q.map(oe=>ye[oe]));let ue=new Pn;ue.setAttribute("position",new cn(_.flat(),3)),ue.setAttribute("uv",new cn(Y,2)),ue.setIndex([...P,...L].flat()),ue.addGroup(0,P.length*3,0),ue.addGroup(P.length*3,L.length*3,1),ue.computeVertexNormals();let Ce=new oi({side:Nn}),ie=new kt(ue,[Ce,Ce]),de=Math.min(..._.map(q=>q[1]));function W(q,oe){return new $r(q,oe,.001).intersectObject(ie,!1)[0]}return{point:X,section:F,width:T,height:R,minY:de,g:ue,trace:W,inner:P,vertices:_,mesh:{vertices:ee,faces:S},o:n,dispose(){ue.dispose(),Ce.dispose()}}}function W_(n,e,t,i,r){let s=Hn(...e).normalize(),o=Hn(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/i);let a=s.clone().cross(o),l=r/2-t.dot(o),c=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:h,indices:f}of n){let d=new Float32Array(h.length),g=Hn();for(let y=0;y<h.length;y+=3)g.fromArray(h,y),d[y]=g.dot(o)+l,d[y+1]=g.dot(a)+c,d[y+2]=g.dot(s);for(let y=0;y<f.length;y+=3){let p=3*f[y],m=3*f[y+1],w=3*f[y+2];d[p+1]>d[m+1]&&([p,m]=[m,p]),d[m+1]>d[w+1]&&([m,w]=[w,m]),d[p+1]>d[m+1]&&([p,m]=[m,p]);let b=d[p+1],E=d[m+1],U=d[w+1];for(let T=Math.max(0,Math.ceil(b-.5));T<Math.min(r,U-.5);T++){let R=T+.5,F=R<E?p:m,X=R<E?m:w,_=(R-b)/(U-b),S=(R-d[F+1])/(d[X+1]-d[F+1]),Y=d[p]+(d[w]-d[p])*_,P=d[F]+(d[X]-d[F])*S,L=d[p+2]+(d[w+2]-d[p+2])*_,B=d[F+2]+(d[X+2]-d[F+2])*S;Y>P&&([Y,P]=[P,Y],[L,B]=[B,L]);let H=(B-L)/(P-Y);for(let re=Math.max(0,Math.ceil(Y-.5));re<Math.min(r,P-.5);re++){let ee=T*r+re;u[ee]=Math.max(u[ee],L+(re+.5-Y)*H)}}}}return(h,f)=>{let d=Math.floor(h.dot(o)+l),g=Math.floor(h.dot(a)+c);return d>=0&&d<r&&g>=0&&g<r&&u[g*r+d]>h.dot(s)+f}}function Tf(n,e,t,i,r,s){let o=r.width,a=r.height,l=r.getContext("2d"),c=l.createImageData(o,a),u=c.data,h=2.1*Math.max(...n.vertices.map(m=>Hn(...m).length())),f=1024,d=Pr(t.world,s?1:7),g=new Uint8Array(o*a),y=Hn();if(!n.coords){let m=n.coords=new Float32Array(o*a*3);for(let w=0;w<a;w++)for(let b=0;b<o;b++)n.point((b+.5)/o,(w+.5)/a).toArray(m,3*(w*o+b))}if(t.alt>0)for(let m of d){if(m[1]<=0)continue;let w=W_(e,m,i,h,f);for(let b=0;b<g.length;b++)w(y.fromArray(n.coords,3*b).add(i),h/f*1.6)||g[b]++}let p={Cer\u00E1mica:[247,229,193],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230]}[n.o.material];for(let m=0;m<g.length;m++){let w=.17+.83*g[m]/d.length;for(let b=0;b<3;b++)u[4*m+b]=p[b]*w;u[4*m+3]=255}if(l.putImageData(c,0,0),n.o.art&&Eo(JSON.parse(n.o.art),l),n.o.engrave!=="Ninguno"){l.fillStyle="#765235";for(let m=0;m<=20;m++)l.fillRect(0,m*(a-2)/20,m%5?7:15,2);n.o.engrave==="Escala y nombre"&&(l.font="bold 14px Georgia",l.fillText("SunMagic",20,18))}}function zs(n,e,t,i=!1){let r=0,s=0,o=0,a=0,l=Hn(...t.world).normalize(),c=l.clone().negate();if(t.alt>0)for(let u of e.cells){if(!to(e,u,t.local).open)continue;r++;let h=Hn(...t.forward([u.x,0,u.z])),f=n.trace(h,c);if(!(!f||f.face.materialIndex!==0)){if(n.trace(h,l)){o++;continue}s++,a+=1-Math.abs(f.face.normal.dot(l))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let n={shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=d=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[d]+"</svg>",i=["digital","planar","shadow","ring"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=d=>d==="custom"?n[d]:"Sun"+n[d];function a(d){try{return localStorage.getItem("solar.nav."+d)}catch{}}function l(d,g){try{localStorage.setItem("solar.nav."+d,g)}catch{}}function c(d){let g=a(d);return r.includes(g)?g:"digital"}function u(d,g){return"#"+(d==="ring"?"ring":(d==="planar"?"planar/":"")+g)}function h(){let d=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||a("last")||"digital",[g,y]=d.split("/"),p=g==="planar"||g==="lab"?"planar":g==="ring"?"ring":"digital",m=p==="planar"||y&&g==="digital"?y:g;return{family:p,mode:r.includes(m)?m:c(p)}}function f(d,g=!1,y=!1){let p=L=>document.querySelector(L),m=g?"lab":d,w=document.createElement("style");w.textContent=`
header#bar,nav#tools{margin:auto;box-sizing:border-box;width:100%;max-width:1480px;background:#111719;color:#f4efe6;gap:4px;padding:7px 0;display:flex;align-items:center;justify-content:space-between;flex-wrap:nowrap;border:0;border-bottom:1px solid #354044;height:auto}
header#bar{position:sticky;top:0;z-index:25}
#bar #brand,#bar .actions,.instrument{display:flex;align-items:center;gap:6px;flex-wrap:nowrap;margin:0;padding:0}
#bar #brand,.instrument{font:normal clamp(19px,4vw,27px) Georgia,serif;color:#f4efe6;text-decoration:none}
#bar #brand svg,#tools svg,.instrument svg,#guide h2 svg{color:#edc489;vertical-align:middle;width:24px;height:24px;flex:none}
#bar .actions>*,.instrument a,#tools>*{display:flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:0;min-height:40px;padding:5px 9px;border-radius:10px;font:500 14px system-ui;color:#efeee9;background:#131a1c;border:1px solid #354044;text-decoration:none;cursor:pointer}
#bar #export{background:#edc489;color:#181917;font-weight:700}
nav#tools{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));position:static;overflow:visible}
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
`,document.head.append(w);let b=document.createElement("button"),E=matchMedia("(prefers-color-scheme: light)");b.id="tone",p("#help").before(b);let U="auto";try{U=localStorage.getItem("solar.theme")||U}catch{}function T(){document.documentElement.dataset.theme=U==="auto"?E.matches?"light":"dark":U;let L=H=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+H+"</svg>";b.innerHTML=L({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[U]);let B=p("button#reset[aria-label*=Restablecer]");B&&(B.innerHTML=L('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),b.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[U]+" \xB7 Cambiar",b.setAttribute("aria-label",b.title)}b.onclick=()=>{U={auto:"light",light:"dark",dark:"auto"}[U];try{localStorage.setItem("solar.theme",U)}catch{}T()},E.addListener(T),T(),document.addEventListener("DOMContentLoaded",T),addEventListener("storage",L=>{L.key==="solar.theme"&&(U=L.newValue||"auto",T())}),p("header").id="bar",p("#brand").href="/sunmagic/",p("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",p("#help").textContent=y?"Taller":"Manual";let R=p("nav");R.id="tools",R.setAttribute("aria-label","Instrumentos");let F=p("h1");F.className="instrument",w.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column}}
`;let X=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,_={};for(let L of i){let B=_[L]=document.createElement("a");B.innerHTML=t(L)+"<span>"+o(L)+"</span>",B.onclick=H=>{H.ctrlKey||H.metaKey||H.shiftKey||H.altKey||L==="shadow"&&d!=="shadow"||(X&&L!=="ring"?(H.preventDefault(),parent.postMessage({sunFamily:L},location.origin)):!y&&B.hasAttribute("aria-current")&&H.preventDefault())},R.append(B)}let S=p("link[rel=icon]")||document.createElement("link");S.rel="icon",document.head.append(S);function Y(L,B,H=""){let re=L==="ring";!y&&L!=="shadow"&&(l("last",u(L,B).slice(1)),re||l(L,B));for(let ye of i){let ue=_[ye];ue.removeAttribute("aria-current"),ye===L&&ue.setAttribute("aria-current","page"),ue.href=ye==="shadow"?"/sunmagic/shadow/":(y||re||d==="shadow"?"/sunmagic/":"")+u(ye,c(ye)),X&&(ue.target="_top")}F.innerHTML="";let ee=re?"ring":B;if(y)F.innerHTML=t(ee)+"Manual \xB7 "+(L==="planar"?"SunPlanar \xB7 ":"")+o(ee);else{let ye=document.createElement("label"),ue=document.createElement("select");ye.innerHTML=t(ee),ue.id="variant",ue.setAttribute("aria-label","Modo de "+o(L));for(let ie of re?Object.keys(s):r)ue.add(new Option(re?s[ie]:o(ie),ie));ue.value=B,ue.onchange=()=>{re?p('#forms [data-mode="'+ue.value+'"]')?.click():location.hash=u(L,ue.value)},ye.append(ue),F.append(ye);let Ce=document.createElement("span");Ce.className="caption",Ce.textContent=H,F.append(Ce)}S.href="data:image/svg+xml,"+encodeURIComponent(t(L).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=Y,Y(d==="shadow"?"shadow":d==="ring"?"ring":g?"planar":"digital",d==="ring"?"movil1":d),p("#brand").href="/sunmagic/changelog.html#magic",p("#brand").title="Versiones e historial de SunMagic",y&&X&&(p("#help").href="./")}globalThis.SunIdentity={mount:f,icon:t,route:h,last:c,hash:u,label:o}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["Dos luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Resolver restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
@media(min-width:961px){
body .adjust>.splitter{align-self:stretch!important;position:relative;display:flex;align-items:center;justify-content:center;min-height:100%;background:linear-gradient(90deg,transparent 45%,var(--line) 45% 55%,transparent 55%)}
body .adjust>.splitter button{position:sticky;top:48vh;align-self:flex-start;flex:none;margin:0;min-height:54px;border-radius:12px}
body .adjust>.splitter:is(:hover,:focus-within,:active){background:linear-gradient(90deg,transparent,#d5994844 35%,var(--gold) 48% 52%,#d5994844 65%,transparent)}
}
html body :is(button,select,a,input):is(:hover,:focus-visible),html body .infoBtn:hover{box-shadow:0 0 0 2px var(--gold,#dcad62),0 3px 12px #cd873944!important;z-index:2}
html body button:active,html body button[aria-pressed=true]{box-shadow:inset 0 0 0 2px #ad712c!important;filter:brightness(1.09)}
body .modeMenu,body #tipBox{width:min(440px,93vw);max-width:93vw;max-height:82dvh;overflow:auto;padding:16px;border:1px solid var(--line);border-radius:18px;background:var(--panel);color:var(--ink);box-sizing:border-box}
.modeMenu::backdrop,#tipBox::backdrop{background:#07171999}
.touchPending{box-shadow:inset 0 0 0 3px #efc477;outline:2px solid #efc47788;outline-offset:-3px}
body #tipBox form,body .modeMenu button:last-child{position:sticky;bottom:0;background:var(--panel);text-align:right;justify-content:center;box-shadow:0 6px 0 6px var(--panel)}
body .modeMenu::backdrop{touch-action:none}
body .modeMenu button{display:flex;gap:12px;width:100%;align-items:center;text-align:left;white-space:normal;margin:6px 0;padding:10px;font:14px/1.36 system-ui}
.modeMenu span{display:grid;gap:3px}.modeMenu strong{font-size:15px}
html[data-theme] body :is(.modeMenu button,.modeOpen,button.lock):not([aria-pressed=true]){
  color:var(--ink)!important;background:var(--panel)!important;border:1px solid var(--muted)!important;opacity:1!important}
html[data-theme] body :is(.modeMenu button,.modeOpen,button.lock,#tools [aria-current],button[aria-pressed=true]) :is(svg,strong,span,small){color:inherit!important;opacity:1!important}
html[data-theme] body :is(.modeMenu button,.modeOpen,button.lock):is(:hover,:focus-visible){outline:2px solid var(--gold);outline-offset:1px}
html[data-theme] body button.lock{display:inline-grid;place-items:center;min-width:31px;min-height:30px;padding:3px!important;opacity:1!important}
html[data-theme] body button.lock svg{width:20px;height:20px;stroke:currentColor!important;fill:none!important}
body .modeMenu svg,body .modeOpen svg{width:53px;height:40px;flex:none;color:var(--gold)}
body .modeOpen svg{width:21px;height:22px}
body .instrument .modeOpen{display:inline-flex;align-items:center;gap:4px;padding:5px 7px;font:14px system-ui;min-height:40px}
body .instrument select.enhanced{position:absolute!important;width:1px!important;height:1px!important;opacity:0;pointer-events:none;min-height:1px!important;padding:0}
.instrument label:has(.modeOpen)>svg,.instrument:has(#mode)>svg{display:none}
@media(max-width:540px){body .instrument{gap:4px;margin-block:6px}body .instrument :is(.modeOpen,#reference,#defaults){font-size:12px;padding:4px 6px}body .sizer{height:25px;line-height:24px}body .infoBtn{min-width:36px;min-height:36px}body #stage #scene{height:clamp(240px,45dvh,460px)}}
@media(prefers-reduced-motion:no-preference){button,select{transition:box-shadow .16s,filter .16s}.modeMenu button:is(:hover,:focus-visible) svg,#tipBox svg .moving{animation:solarPulse 2.4s ease-in-out infinite alternate;transform-origin:center;transform-box:fill-box}@keyframes solarPulse{to{transform:translateX(4px) rotate(9deg)}}}
`,document.head.append(e);function t(r){let s=document.createElement("button"),o=document.createElement("dialog");s.type="button",s.className="modeOpen",s.setAttribute("aria-haspopup","dialog"),o.className="modeMenu",o.setAttribute("aria-label","Elegir modalidad"),document.body.append(o),r.after(s),r.classList.add("enhanced"),r.tabIndex=-1,r.setAttribute("aria-hidden","true");let a=u=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="'+n[u.value][1]+'"/></svg>';function l(){let u=r.selectedOptions[0];!u||!n[u.value]||(s.innerHTML=a(u),s.append(u.text+" \u25BE"),s.setAttribute("aria-label","Modo \xB7 "+u.text))}r.addEventListener("change",()=>queueMicrotask(l)),r.syncMenu=l,l(),s.onclick=u=>{u.preventDefault(),o.replaceChildren();for(let f of r.options){let d=document.createElement("button"),g=document.createElement("span"),y=document.createElement("strong");d.innerHTML=a(f),y.textContent=f.text,g.append(y,n[f.value][0]),d.append(g),d.setAttribute("aria-pressed",f.selected),d.onclick=()=>{o.close(),r.value!==f.value&&(r.value=f.value,r.dispatchEvent(new Event("change",{bubbles:!0})))},o.append(d)}let h=document.createElement("button");h.textContent="Cerrar",h.onclick=()=>o.close(),o.append(h),o.showModal(),o.querySelector("[aria-pressed=true]")?.focus()},o.onclick=u=>{u.target===o&&o.close()};let c=new MutationObserver(()=>{r.isConnected||(o.remove(),c.disconnect())});c.observe(r.closest("h1")||r.parentNode,{childList:!0,subtree:!0})}function i(){for(let r of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))r.options.length&&[...r.options].every(s=>n[s.value])&&t(r)}addEventListener("DOMContentLoaded",()=>{i(),new MutationObserver(i).observe(document.body,{childList:!0,subtree:!0})})})();var rn=n=>document.getElementById(n),Vu=()=>Af(n=>rn(n).value);function Cf({receptor:n,height:e,check:t},i){rn("scene").hidden=i,rn("unfold").hidden=!i,rn("surfaceInfo").hidden=!n,rn("controls").hidden=rn("flat").hidden=rn("wallFormats").hidden=!n,rn("follow").hidden=!!n,rn("aperture").closest("label").hidden=["axial","flat"].includes(n?.o.kind),rn("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?" La elevaci\xF3n extra se suma a la holgura autom\xE1tica.":" Elige la geometr\xEDa del receptor."),n&&(rn("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",rn("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 "))}function Rf({refresh:n,save:e,viewer:t,get:i,stop:r}){rn("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),l=o.width,c=o.height,u=o.o.engrave==="Ninguno"?"":Array.from({length:21},(f,d)=>'<path d="M0 '+d*c/20+"h"+(d%5?7:15)*l/512+'"/>').join(""),h='<svg xmlns="http://www.w3.org/2000/svg" width="'+l+'mm" height="'+c+'mm" viewBox="0 0 '+l+" "+c+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+l+'" height="'+c+'"/>'+u+"</g>"+(o.o.engrave==="Escala y nombre"?'<text x="'+20*l/512+'" y="'+18*c/512+'" font-size="'+14*c/512+'">SunMagic</text>':"")+"</svg>";e(a,a==="svg"?h:a==="step"?Lr(o.mesh):bi(o.mesh),"receptor")},rn("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:l}=i();if(!s)return;r();let c,u=rn("searchResult");rn("searchWall").disabled=!0;try{let h=o.filter((f,d)=>d%Math.ceil(o.length/7)===0);for(let f of["coax","cylinder","sphere","spiral","flat"])for(let d of[1.6,2.1,2.7].map(g=>Math.ceil(g*s.radius))){let g={...Vu(),kind:f,r:d,arc:f==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(d<10||d>180)continue;let y=Za(g,s,a(o[0])),p=0,m=0,w=0;for(let b of h){let E=zs(y,s,a(b));m+=E.hits,w+=E.open,p+=(E.hits*(1-.35*E.stretch)-E.blocked)/(E.open||1)}if(p=p/h.length-8e-4*(2*d+Math.max(0,-y.minY)),y.dispose(),w&&m&&(!c||c.score<p)&&(c={o:g,score:p,hits:m,total:w}),u.textContent="Comparando "+f+" \xB7 "+d+" mm\u2026",await new Promise(b=>setTimeout(b,0)),l!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!c){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}rn("receiver").value=c.o.kind,rn("radius").value=c.o.r,rn("aperture").value=c.o.arc;for(let f of["rx","ry","rz","tilt"])rn(f).value=0;n(),u.textContent=c.hits+"/"+c.total+" rayos sobre "+h.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{rn("searchWall").disabled=!1}}}async function X_(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:v}=await import("node:module");var o=v(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function v(N,G,he=(we=>we)){if(G)for(let we of G)N.push_back(he(we));return N}function x(N=0){return typeof N!="object"&&(N={segments:N}),{...t._DefaultCircularQuality(),...N}}t.segmentsFor=function(N,G){return t._SegmentsFor(x(G),N)},t.forDivisions=function(N,G){return t._ForDivisions(N,G)};function A(N,G=(he=>he)){let he=[],we=N.size();for(let Ne=0;Ne<we;Ne++)he.push(G(N.get(Ne)));return he}function I(N,G,he){let we={failed:!1,failure:void 0},Ne=oh(N(we),G),st;try{st=he(Ne)}finally{ah(Ne)}if(we.failed)throw st.delete(),we.failure;return st}function z(N){return N._IsEmpty()?N.status():"NoError"}function J(N){let G=z(N);if(G!=="NoError")throw new t.ManifoldError(G)}function te(N){for(let G of N){let he=z(G);if(he!=="NoError"){for(let we of N)we.delete();throw new t.ManifoldError(he)}}return N}function K(N){return te([N])[0]}function fe(N){return typeof N?.[0]=="number"||typeof N?.x=="number"}function _e(N){let G=Array.isArray(N)?N:[...N];if(G.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};fe(G[0])&&(G=[G]);let he=G.length,we=0,Ne=G!==N;for(let tn=0;tn<he;tn++){let $n=G[tn];Array.isArray($n)||(Ne||(G=G.slice(),Ne=!0),$n=[...$n],G[tn]=$n),we+=$n.length}let st=new Float64Array(we*2),Ut=new Uint32Array(he+1),xt=0,Xt=0;for(let tn=0;tn<he;tn++){let $n=G[tn],$t=$n.length;for(let Ys=0;Ys<$t;Ys++){let $s=$n[Ys];Array.isArray($s)?(st[xt++]=$s[0],st[xt++]=$s[1]):(st[xt++]=$s.x,st[xt++]=$s.y)}Xt+=$t,Ut[tn+1]=Xt}return{points:st,offsets:Ut}}function Se(N){return N[0]instanceof Array?{x:N[0][0],y:N[0][1]}:typeof N[0]=="number"?{x:N[0],y:N[1]??0}:N[0]}function Re(N){return N[0]instanceof Array?{x:N[0][0],y:N[0][1],z:N[0][2]}:typeof N[0]=="number"?{x:N[0],y:N[1]??0,z:N[2]??0}:N[0]}function qe(N){if(N==="Square")return 0;if(N==="Round")return 1;if(N==="Miter")return 2;if(N==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ze(N,G){if(N.length!==G)throw new TypeError(`Expected matrix with ${G} elements`)}let tt=t.CrossSection;function at(N,G){if(N instanceof tt)return G(N);let he=new t.CrossSection(N);try{return G(he)}finally{he.delete()}}t.CrossSection.prototype.translate=function(...N){return this._Translate(Se(N))},t.CrossSection.prototype.scale=function(N){return typeof N=="number"?this._Scale({x:N,y:N}):this._Scale(Se([N]))},t.CrossSection.prototype.transform=function(N){return Ze(N,9),this._Transform(N)},t.CrossSection.prototype.mirror=function(N){return this._Mirror(Se([N]))},t.CrossSection.prototype.warp=function(N){return I(G=>function(he){if(!G.failed)try{let we=Ee(he,"double"),Ne=Ee(he+8,"double"),st=[we,Ne];N(st),D(he,st[0],"double"),D(he+8,st[1],"double")}catch(we){G.failed=!0,G.failure=we}},"vi",G=>this._Warp(G))},t.CrossSection.prototype.warpBatch=function(N){return I(G=>function(he,we){if(!G.failed)try{let Ne=t.HEAPF64??B;if(!Ne)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let st=new Float64Array(Ne.buffer,he,we*2).slice();N(st,we);let Ut=t.HEAPF64??B;new Float64Array(Ut.buffer,he,we*2).set(st)}catch(Ne){G.failed=!0,G.failure=Ne}},"vii",G=>this._WarpBatch(G))},t.CrossSection.prototype.decompose=function(){let N=this._Decompose(),G=A(N);return N.delete(),G},t.CrossSection.prototype.bounds=function(){let N=this._Bounds();return{min:["x","y"].map(G=>N.min[G]),max:["x","y"].map(G=>N.max[G])}},t.CrossSection.prototype.windingNumber=function(N){let G=new t.Vector_vec2;for(let Ne of N)G.push_back(Se([Ne]));let he=this._WindingNumber(G);G.delete();let we=A(he);return he.delete(),we},t.CrossSection.prototype.offset=function(N,G="Round",he=2,we=0){return this._Offset(N,qe(G),he,x(we))},t.CrossSection.prototype.simplify=function(N=0){return this._Simplify(N)},t.CrossSection.prototype.extrude=function(N,G=0,he=0,we=[1,1],Ne=!1){typeof we=="number"&&(we=[we,we]),we=Se([we]);let st=this._ToPolygons(),Ut=t._Extrude(st,N,G,he,we);st.delete();let xt=K(Ut);if(!Ne)return xt;let Xt=xt._Translate({x:0,y:0,z:-N/2});return xt.delete(),Xt},t.CrossSection.prototype.revolve=function(N=0,G=360){let he=this._ToPolygons(),we=t._Revolve(he,x(N),G);return he.delete(),K(we)},t.CrossSection.prototype.add=function(N){return at(N,G=>this._add(G))},t.CrossSection.prototype.subtract=function(N){return at(N,G=>this._subtract(G))},t.CrossSection.prototype.intersect=function(N){return at(N,G=>this._intersect(G))},t.CrossSection.prototype.toPolygons=function(){let{points:N,offsets:G}=this._ToPolygonsPacked(),he=G.length-1,we=new Array(he);for(let Ne=0;Ne<he;Ne++){let st=G[Ne],Ut=G[Ne+1],xt=new Array(Ut-st);for(let Xt=st,tn=0;Xt<Ut;Xt++,tn++)xt[tn]=[N[Xt*2],N[Xt*2+1]];we[Ne]=xt}return we},t.Manifold.prototype.warp=function(N){let G=I(he=>function(we){if(!he.failed)try{let Ne=Ee(we,"double"),st=Ee(we+8,"double"),Ut=Ee(we+16,"double"),xt=[Ne,st,Ut];N(xt),D(we,xt[0],"double"),D(we+8,xt[1],"double"),D(we+16,xt[2],"double")}catch(Ne){he.failed=!0,he.failure=Ne}},"vi",he=>this._Warp(he));return K(G)},t.Manifold.prototype.warpBatch=function(N){let G=I(he=>function(we,Ne){if(!he.failed)try{let st=t.HEAPF64??B;if(!st)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Ut=new Float64Array(st.buffer,we,Ne*3).slice();N(Ut,Ne);let xt=t.HEAPF64??B;new Float64Array(xt.buffer,we,Ne*3).set(Ut)}catch(st){he.failed=!0,he.failure=st}},"vii",he=>this._WarpBatch(he));return K(G)};for(let N of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let G=t.Manifold.prototype["_"+N[0].toUpperCase()+N.slice(1)];t.Manifold.prototype[N]=function(...he){return K(G.apply(this,he))}}t.Manifold.prototype.asOriginal=function(N=-1){return K(this._AsOriginal(N))};for(let N of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let G=t.Manifold.prototype["_"+N[0].toUpperCase()+N.slice(1)];t.Manifold.prototype[N]=function(...he){return J(this),G.apply(this,he)}}t.Manifold.prototype.getPrecision=function(){let N=this._GetPrecision();return J(this),N},t.Manifold.prototype.minGap=function(N,G){return J(this),J(N),this._MinGap(N,G)},t.Manifold.prototype.calculateNormals=function(N=52.5){return K(this._CalculateNormals(N))},t.Manifold.prototype.smoothByNormals=function(){return K(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(N,G){let he=this._NumProp(),we=I(Ne=>function(st,Ut,xt){if(!Ne.failed)try{let Xt=[];for(let $t=0;$t<N;++$t)Xt[$t]=Ee(st+8*$t,"double");let tn=[];for(let $t=0;$t<3;++$t)tn[$t]=Ee(Ut+8*$t,"double");let $n=[];for(let $t=0;$t<he;++$t)$n[$t]=Ee(xt+8*$t,"double");G(Xt,tn,$n);for(let $t=0;$t<N;++$t)D(st+8*$t,Xt[$t],"double")}catch(Xt){Ne.failed=!0,Ne.failure=Xt}},"viii",Ne=>this._SetProperties(N,Ne));return K(we)},t.Manifold.prototype.translate=function(...N){return this._Translate(Re(N))},t.Manifold.prototype.rotate=function(N,G,he){return Array.isArray(N)?this._Rotate(...N):this._Rotate(N,G??0,he??0)},t.Manifold.prototype.scale=function(N){return typeof N=="number"?this._Scale({x:N,y:N,z:N}):this._Scale(Re([N]))},t.Manifold.prototype.transform=function(N){return Ze(N,16),this._Transform(N)},t.Manifold.prototype.mirror=function(N){return this._Mirror(Re([N]))},t.Manifold.prototype.trimByPlane=function(N,G=0){return this._TrimByPlane(Re([N]),G)},t.Manifold.prototype.slice=function(N=0){J(this);let G=this._Slice(N),he=new tt(G);return G.delete(),he},t.Manifold.prototype.project=function(){J(this);let N=this._Project(),G=new tt(N);return N.delete(),G},t.Manifold.prototype.windingNumber=function(N){J(this);let G=new t.Vector_vec3;for(let Ne of N)G.push_back(Re([Ne]));let he=this._WindingNumber(G);G.delete();let we=A(he);return he.delete(),we},t.Manifold.prototype.rayCast=function(N,G){J(this);let he=this._RayCast(Re([N]),Re([G])),we=A(he,Ne=>({originalID:Ne.originalID,faceID:Ne.faceID,distance:Ne.distance,position:["x","y","z"].map(st=>Ne.position[st]),normal:["x","y","z"].map(st=>Ne.normal[st]),crossing:Ne.crossing}));return he.delete(),we},t.Manifold.prototype.split=function(N){let G=this._Split(N),he=A(G);return G.delete(),te(he)},t.Manifold.prototype.splitByPlane=function(N,G=0){let he=this._SplitByPlane(Re([N]),G),we=A(he);return he.delete(),te(we)},t.Manifold.prototype.decompose=function(){let N=this._Decompose(),G=A(N);return N.delete(),te(G)},t.Manifold.prototype.boundingBox=function(){J(this);let N=this._boundingBox();return{min:["x","y","z"].map(G=>N.min[G]),max:["x","y","z"].map(G=>N.max[G])}},t.Manifold.prototype.simplify=function(N=0){return K(this._Simplify(N))};class ut{constructor(G,{numProp:he=3,triVerts:we=new Uint32Array,vertProperties:Ne=new G,mergeFromVert:st=new Uint32Array,mergeToVert:Ut=new Uint32Array,runIndex:xt=new Uint32Array,runOriginalID:Xt=new Uint32Array,faceID:tn=new Uint32Array,halfedgeTangent:$n=new G,runTransform:$t=new G,runFlags:Ys=new Uint8Array}={}){this.numProp=he,this.triVerts=we,this.vertProperties=Ne,this.mergeFromVert=st,this.mergeToVert=Ut,this.runIndex=xt,this.runOriginalID=Xt,this.faceID=tn,this.halfedgeTangent=$n,this.runTransform=$t,this.runFlags=Ys}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(G){return this.triVerts.subarray(3*G,3*(G+1))}position(G){return this.vertProperties.subarray(this.numProp*G,this.numProp*G+3)}extras(G){return this.vertProperties.subarray(this.numProp*G+3,this.numProp*(G+1))}tangent(G){return this.halfedgeTangent.subarray(4*G,4*(G+1))}transform(G){let he=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(G>=0&&12*(G+1)<=(this.runTransform?.length??0)))return he;for(let we of[0,1,2,3])for(let Ne of[0,1,2])he[4*we+Ne]=this.runTransform[12*G+3*we+Ne];return he}backside(G){return this.runFlags!=null&&G<this.runFlags.length&&(this.runFlags[G]&1)!==0}hasNormals(G){return this.runFlags!=null&&G<this.runFlags.length&&(this.runFlags[G]&2)!==0}}class vt extends ut{constructor(G){super(Float32Array,G)}merge(G=0){return new vt(t._Merge(this,G))}}class Ft extends ut{constructor(G){super(Float64Array,G)}merge(G=0){return new Ft(t._Merge64(this,G))}}let Ot=Symbol.for("manifold-3d.Mesh64");Ft.prototype[Ot]=!0,t.Mesh=vt,t.Mesh64=Ft,t.Manifold.prototype.getMesh=function(){return J(this),new vt(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return J(this),new Ft(this._GetMesh64JS())},t.ManifoldError=function(G,...he){let we=t._ErrorMessage(t.status[G]?.value??-1),Ne=Error.apply(this,[we,...he]);Ne.name=this.name="ManifoldError",this.message=Ne.message,this.stack=Ne.stack,this.code=G},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(N){let{points:G,offsets:he}=_e(N);return t._OfPolygonsPacked(G,he)},t.CrossSection.evenOdd=function(N){let{points:G,offsets:he}=_e(N);return t._EvenOdd(G,he)},t.CrossSection.nonZero=function(N){let{points:G,offsets:he}=_e(N);return t._NonZero(G,he)},t.CrossSection.square=function(...N){let G;N.length==0?G={x:1,y:1}:typeof N[0]=="number"?G={x:N[0],y:N[0]}:G=Se(N);let he=N[1]||!1;return t._Square(G,he)},t.CrossSection.circle=function(N,G=0){return t._Circle(N,x(G))};function mn(N){return function(...G){G.length==1&&(G=G[0]);let he=new t.Vector_crossSection;for(let Ne of G)at(Ne,st=>he.push_back(st));let we=t["_crossSection"+N](he);return he.delete(),we}}t.CrossSection.union=mn("UnionN"),t.CrossSection.difference=mn("DifferenceN"),t.CrossSection.intersection=mn("IntersectionN");function dn(N,G){v(N,G,he=>he instanceof Array?{x:he[0],y:he[1]}:he)}t.CrossSection.hull=function(...N){N.length==1&&(N=N[0]);let G=new t.Vector_vec2;for(let we of N)if(we instanceof tt)t._crossSectionCollectVertices(G,we);else if(fe(we))dn(G,[we]);else{let Ne=fe(we[0])?[we]:we;for(let st of Ne)dn(G,st)}let he=t._crossSectionHullPoints(G);return G.delete(),he},t.CrossSection.prototype=Object.create(tt.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>N=>N instanceof tt});let yn=t.Manifold;t.Manifold=function(N){return K(N?.[Ot]?t._FromMesh64(N):t._FromMesh(N))},t.Manifold.tetrahedron=function(){return K(t._Tetrahedron())},t.Manifold.cube=function(...N){let G;N.length==0?G={x:1,y:1,z:1}:typeof N[0]=="number"?G={x:N[0],y:N[0],z:N[0]}:G=Re(N);let he=N[1]||!1;return K(t._Cube(G,he))},t.Manifold.cylinder=function(N,G,he=-1,we=0,Ne=!1){return K(t._Cylinder(N,G,he,x(we),Ne))},t.Manifold.sphere=function(N,G=0){return K(t._Sphere(N,x(G)))},t.Manifold.extrude=function(N,G,he=0,we=0,Ne=[1,1],st=!1){return at(N,Ut=>Ut.extrude(G,he,we,Ne,st))},t.Manifold.revolve=function(N,G=0,he=360){return at(N,we=>we.revolve(G,he))},t.Manifold.reserveIDs=function(N){return t._ReserveIDs(N)};function _n(N){return function(...G){G.length==1&&(G=G[0]);let he=new t.Vector_manifold;for(let Ne of G)he.push_back(Ne);let we=t["_manifold"+N+"N"](he);return he.delete(),we}}t.Manifold.union=_n("Union"),t.Manifold.difference=_n("Difference"),t.Manifold.intersection=_n("Intersection");function Bn(N,G,he){return I(we=>function(Ne){if(we.failed)return G-1;try{let st=Ee(Ne,"double"),Ut=Ee(Ne+8,"double"),xt=Ee(Ne+16,"double");return N([st,Ut,xt])}catch(st){return we.failed=!0,we.failure=st,G-1}},"di",he)}t.Manifold.levelSet=function(N,G,he,we=0,Ne=-1){let st={min:{x:G.min[0],y:G.min[1],z:G.min[2]},max:{x:G.max[0],y:G.max[1],z:G.max[2]}};return K(Bn(N,we,Ut=>t._LevelSet(Ut,st,he,we,Ne)))},t.ExecutionContext.prototype.fromMesh=function(N){return K(N?.[Ot]?this._FromMesh64(N):this._FromMesh(N))},t.ExecutionContext.prototype.levelSet=function(N,G,he,we=0,Ne=-1){let st={min:{x:G.min[0],y:G.min[1],z:G.min[2]},max:{x:G.max[0],y:G.max[1],z:G.max[2]}};return K(Bn(N,we,Ut=>this._LevelSet(Ut,st,he,we,Ne)))};function Yn(N,G){v(N,G,he=>he instanceof Array?{x:he[0],y:he[1],z:he[2]}:he)}t.Manifold.hull=function(...N){N.length==1&&(N=N[0]);let G=[],he=new t.Vector_vec3;for(let xt of N)xt instanceof yn?G.push(xt):fe(xt)?Yn(he,[xt]):Yn(he,xt);if(he.size()==0){let xt=new t.Vector_manifold;v(xt,G),he.delete();let Xt=t._manifoldHull(xt);return xt.delete(),K(Xt)}let we=1/0;for(let xt of G){let Xt=z(xt);if(Xt!=="NoError")throw he.delete(),new t.ManifoldError(Xt);t._manifoldCollectVertices(he,xt),xt._IsEmpty()||(we=Math.min(we,xt._GetPrecision()))}let Ne=t._manifoldHullPoints(he);if(he.delete(),!isFinite(we)||we==Ne._GetPrecision())return K(Ne);let st=Ne._WithPrecision(we);Ne.delete();let Ut=st._Hull();return st.delete(),K(Ut)},t.Manifold.prototype=Object.create(yn.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>N=>N instanceof yn}),t.triangulate=function(N,G=-1,he=!0){let{points:we,offsets:Ne}=_e(N),st=t._Triangulate(we,Ne,G,he),Ut=st.length/3,xt=new Array(Ut);for(let Xt=0,tn=0;Xt<Ut;Xt++,tn+=3)xt[Xt]=[st[tn],st[tn+1],st[tn+2]];return xt},t.version=function(){let N=t._Version();return[N[0],N[1],N[2]]}};var l=[],c="./this.program",u=(v,x)=>{throw x},h=document.currentScript.src,f="";function d(v){return t.locateFile?t.locateFile(v,f):f+v}var g,y;if(s){var p=o("node:fs");h.startsWith("file:")&&(f=o("node:path").dirname(o("node:url").fileURLToPath(h))+"/"),y=v=>{v=U(v)?new URL(v):v;var x=p.readFileSync(v);return x},g=async(v,x=!0)=>{v=U(v)?new URL(v):v;var A=p.readFileSync(v,x?void 0:"utf8");return A},process.argv.length>1&&(c=process.argv[1].replace(/\\/g,"/")),l=process.argv.slice(2),u=(v,x)=>{throw process.exitCode=v,x}}else if(i||r){try{f=new URL(".",h).href}catch{}r&&(y=v=>{var x=new XMLHttpRequest;return x.open("GET",v,!1),x.responseType="arraybuffer",x.send(null),new Uint8Array(x.response)}),g=async v=>{if(U(v))return new Promise((A,I)=>{var z=new XMLHttpRequest;z.open("GET",v,!0),z.responseType="arraybuffer",z.onload=()=>{if(z.status==200||z.status==0&&z.response){A(z.response);return}I(z.status)},z.onerror=I,z.send(null)});var x=await fetch(v,{credentials:"same-origin"});if(x.ok)return x.arrayBuffer();throw new Error(x.status+" : "+x.url)}}var m=console.log.bind(console),w=console.error.bind(console),b,E=!1,U=v=>v.startsWith("file://"),T,R,F,X,_,S,Y,P,L,B,H,re,ee=!1;function ye(){var v=No.buffer;F=new Int8Array(v),_=new Int16Array(v),X=new Uint8Array(v),S=new Uint16Array(v),Y=new Int32Array(v),P=new Uint32Array(v),L=new Float32Array(v),B=new Float64Array(v),H=new BigInt64Array(v),re=new BigUint64Array(v)}function ue(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Le(t.preRun.shift());k(Ge)}function Ce(){ee=!0,Tr.K()}function ie(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)be(t.postRun.shift());k(mt)}function de(v){t.onAbort?.(v),v="Aborted("+v+")",w(v),E=!0,v+=". Build with -sASSERTIONS for more info.";var x=new WebAssembly.RuntimeError(v);throw R?.(x),x}var W;function q(){return t.locateFile?d("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function oe(v){if(v==W&&b)return new Uint8Array(b);if(y)return y(v);throw"both async and sync fetching of the wasm failed"}async function pe(v){if(!b)try{var x=await g(v);return new Uint8Array(x)}catch{}return oe(v)}async function Ie(v,x){try{var A=await pe(v),I=await WebAssembly.instantiate(A,x);return I}catch(z){w(`failed to asynchronously prepare wasm: ${z}`),de(z)}}async function ke(v,x,A){if(!v&&!U(x)&&!s)try{var I=fetch(x,{credentials:"same-origin"}),z=await WebAssembly.instantiateStreaming(I,A);return z}catch(J){w(`wasm streaming compile failed: ${J}`),w("falling back to ArrayBuffer instantiation")}return Ie(x,A)}function Pe(){var v={a:qp};return v}async function Oe(){function v(J,te){return Tr=J.exports,Tr=Yp(Tr),Xp(Tr),ye(),Tr}function x(J){return v(J.instance)}var A=Pe();if(t.instantiateWasm)return new Promise((J,te)=>{t.instantiateWasm(A,(K,fe)=>{J(v(K,fe))})});W??(W=q());var I=await ke(b,W,A),z=x(I);return z}class Xe{constructor(x){uh(this,"name","ExitStatus");this.message=`Program terminated with exit(${x})`,this.status=x}}var k=v=>{for(;v.length>0;)v.shift()(t)},mt=[],be=v=>mt.push(v),Ge=[],Le=v=>Ge.push(v);function Ee(v,x="i8"){switch(x.endsWith("*")&&(x="*"),x){case"i1":return F[v>>>0];case"i8":return F[v>>>0];case"i16":return _[v>>>1>>>0];case"i32":return Y[v>>>2>>>0];case"i64":return H[v>>>3>>>0];case"float":return L[v>>>2>>>0];case"double":return B[v>>>3>>>0];case"*":return P[v>>>2>>>0];default:de(`invalid type for getValue: ${x}`)}}var Be=!0;function D(v,x,A="i8"){switch(A.endsWith("*")&&(A="*"),A){case"i1":F[v>>>0]=x;break;case"i8":F[v>>>0]=x;break;case"i16":_[v>>>1>>>0]=x;break;case"i32":Y[v>>>2>>>0]=x;break;case"i64":H[v>>>3>>>0]=BigInt(x);break;case"float":L[v>>>2>>>0]=x;break;case"double":B[v>>>3>>>0]=x;break;case"*":P[v>>>2>>>0]=x;break;default:de(`invalid type for setValue: ${A}`)}}class M{constructor(x){this.excPtr=x,this.ptr=x-24}set_type(x){P[this.ptr+4>>>2>>>0]=x}get_type(){return P[this.ptr+4>>>2>>>0]}set_destructor(x){P[this.ptr+8>>>2>>>0]=x}get_destructor(){return P[this.ptr+8>>>2>>>0]}set_caught(x){x=x?1:0,F[this.ptr+12>>>0]=x}get_caught(){return F[this.ptr+12>>>0]!=0}set_rethrown(x){x=x?1:0,F[this.ptr+13>>>0]=x}get_rethrown(){return F[this.ptr+13>>>0]!=0}init(x,A){this.set_adjusted_ptr(0),this.set_type(x),this.set_destructor(A)}set_adjusted_ptr(x){P[this.ptr+16>>>2>>>0]=x}get_adjusted_ptr(){return P[this.ptr+16>>>2>>>0]}}var ne=0,me=0;function ve(v,x,A){v>>>=0,x>>>=0,A>>>=0;var I=new M(v);throw I.init(x,A),ne=v,me++,ne}var ge=()=>de(""),Ye={},Ae=v=>{for(;v.length;){var x=v.pop(),A=v.pop();A(x)}};function ze(v){return this.fromWireType(P[v>>>2>>>0])}var pt={},xe={},Fe={},nt=class extends Error{constructor(x){super(x),this.name="InternalError"}},it=v=>{throw new nt(v)},Ve=(v,x,A)=>{v.forEach(K=>Fe[K]=x);function I(K){var fe=A(K);fe.length!==v.length&&it("Mismatched type converter count");for(var _e=0;_e<v.length;++_e)$(v[_e],fe[_e])}var z=new Array(x.length),J=[],te=0;for(let[K,fe]of x.entries())xe.hasOwnProperty(fe)?z[K]=xe[fe]:(J.push(fe),pt.hasOwnProperty(fe)||(pt[fe]=[]),pt[fe].push(()=>{z[K]=xe[fe],++te,te===J.length&&I(z)}));J.length===0&&I(z)},gt=function(v){v>>>=0;var x=Ye[v];delete Ye[v];var A=x.rawConstructor,I=x.rawDestructor,z=x.fields,J=z.map(te=>te.getterReturnType).concat(z.map(te=>te.setterArgumentType));Ve([v],J,te=>{var K={};for(var[fe,_e]of z.entries()){let Se=te[fe],Re=_e.getter,qe=_e.getterContext,Ze=te[fe+z.length],tt=_e.setter,at=_e.setterContext;K[_e.fieldName]={read:ut=>Se.fromWireType(Re(qe,ut)),write:(ut,vt)=>{var Ft=[];tt(at,ut,Ze.toWireType(Ft,vt)),Ae(Ft)},optional:Se.optional}}return[{name:x.name,fromWireType:Se=>{var Re={};for(var qe in K)Re[qe]=K[qe].read(Se);return I(Se),Re},toWireType:(Se,Re)=>{for(var qe in K)if(!(qe in Re)&&!K[qe].optional)throw new TypeError(`Missing field: "${qe}"`);var Ze=A();for(qe in K)K[qe].write(Ze,Re[qe]);return Se!==null&&Se.push(I,Ze),Ze},readValueFromPointer:ze,destructorFunction:I}]})},je=v=>{v>>>=0;for(var x="";;){var A=X[v++>>>0];if(!A)return x;x+=String.fromCharCode(A)}},Mt=class extends Error{constructor(x){super(x),this.name="BindingError"}},V=v=>{throw new Mt(v)};function ce(v,x,A={}){var I=x.name;if(v||V(`type "${I}" must have a positive integer typeid pointer`),xe.hasOwnProperty(v)){if(A.ignoreDuplicateRegistrations)return;V(`Cannot register type '${I}' twice`)}if(xe[v]=x,delete Fe[v],pt.hasOwnProperty(v)){var z=pt[v];delete pt[v],z.forEach(J=>J())}}function $(v,x,A={}){return ce(v,x,A)}var le=(v,x,A)=>{switch(x){case 1:return A?I=>F[I>>>0]:I=>X[I>>>0];case 2:return A?I=>_[I>>>1>>>0]:I=>S[I>>>1>>>0];case 4:return A?I=>Y[I>>>2>>>0]:I=>P[I>>>2>>>0];case 8:return A?I=>H[I>>>3>>>0]:I=>re[I>>>3>>>0];default:throw new TypeError(`invalid integer width (${x}): ${v}`)}},Me=function(v,x,A,I,z){v>>>=0,x>>>=0,A>>>=0,x=je(x);let J=I===0n,te=K=>K;if(J){let K=A*8;te=fe=>BigInt.asUintN(K,fe),z=te(z)}$(v,{name:x,fromWireType:te,toWireType:(K,fe)=>(typeof fe=="number"&&(fe=BigInt(fe)),fe),readValueFromPointer:le(x,A,!J),destructorFunction:null})};function Te(v,x,A,I){v>>>=0,x>>>=0,x=je(x),$(v,{name:x,fromWireType:function(z){return!!z},toWireType:function(z,J){return J?A:I},readValueFromPointer:function(z){return this.fromWireType(X[z>>>0])},destructorFunction:null})}var Je=v=>({count:v.count,deleteScheduled:v.deleteScheduled,preservePointerOnDelete:v.preservePointerOnDelete,ptr:v.ptr,ptrType:v.ptrType,smartPtr:v.smartPtr,smartPtrType:v.smartPtrType}),St=v=>{function x(A){return A.$$.ptrType.registeredClass.name}V(x(v)+" instance already deleted")},Nt=!1,ft=v=>{},nn=v=>{v.smartPtr?v.smartPtrType.rawDestructor(v.smartPtr):v.ptrType.registeredClass.rawDestructor(v.ptr)},sn=v=>{v.count.value-=1;var x=v.count.value===0;x&&nn(v)},Xn=v=>globalThis.FinalizationRegistry?(Nt=new FinalizationRegistry(x=>{sn(x.$$)}),Xn=x=>{var A=x.$$,I=!!A.smartPtr;if(I){var z={$$:A};Nt.register(x,z,x)}return x},ft=x=>Nt.unregister(x),Xn(v)):(Xn=x=>x,v),Fn=[],qn=()=>{for(;Fn.length;){var v=Fn.pop();v.$$.deleteScheduled=!1,v.delete()}},wn,Mr=()=>{let v=yi.prototype;Object.assign(v,{isAliasOf(A){if(!(this instanceof yi)||!(A instanceof yi))return!1;var I=this.$$.ptrType.registeredClass,z=this.$$.ptr;A.$$=A.$$;for(var J=A.$$.ptrType.registeredClass,te=A.$$.ptr;I.baseClass;)z=I.upcast(z),I=I.baseClass;for(;J.baseClass;)te=J.upcast(te),J=J.baseClass;return I===J&&z===te},clone(){if(this.$$.ptr||St(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var A=Xn(Object.create(Object.getPrototypeOf(this),{$$:{value:Je(this.$$)}}));return A.$$.count.value+=1,A.$$.deleteScheduled=!1,A},delete(){this.$$.ptr||St(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&V("Object already scheduled for deletion"),ft(this),sn(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||St(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&V("Object already scheduled for deletion"),Fn.push(this),Fn.length===1&&wn&&wn(qn),this.$$.deleteScheduled=!0,this}});let x=Symbol.dispose;x&&(v[x]=v.delete)};function yi(){}var Ii=(v,x)=>Object.defineProperty(x,"name",{value:v}),Ws={},Sr=(v,x,A)=>{if(v[x].overloadTable===void 0){var I=v[x];v[x]=function(...z){return v[x].overloadTable.hasOwnProperty(z.length)||V(`Function '${A}' called with an invalid number of arguments (${z.length}) - expects one of (${v[x].overloadTable})!`),v[x].overloadTable[z.length].apply(this,z)},v[x].overloadTable=[],v[x].overloadTable[I.argCount]=I}},Ki=(v,x,A)=>{t.hasOwnProperty(v)?((A===void 0||t[v].overloadTable!==void 0&&t[v].overloadTable[A]!==void 0)&&V(`Cannot register public name '${v}' twice`),Sr(t,v,v),t[v].overloadTable.hasOwnProperty(A)&&V(`Cannot register multiple overloads of a function with the same number of arguments (${A})!`),t[v].overloadTable[A]=x):(t[v]=x,t[v].argCount=A)},Do=48,ul=57,hl=v=>{v=v.replace(/[^a-zA-Z0-9_]/g,"$");var x=v.charCodeAt(0);return x>=Do&&x<=ul?`_${v}`:v};function dl(v,x,A,I,z,J,te,K){this.name=v,this.constructor=x,this.instancePrototype=A,this.rawDestructor=I,this.baseClass=z,this.getActualType=J,this.upcast=te,this.downcast=K,this.pureVirtualFunctions=[]}var C=(v,x,A)=>{for(;x!==A;)x.upcast||V(`Expected null or instance of ${A.name}, got an instance of ${x.name}`),v=x.upcast(v),x=x.baseClass;return v},Z=v=>{if(v===null)return"null";var x=typeof v;return x==="object"||x==="array"||x==="function"?v.toString():""+v};function se(v,x){if(x===null)return this.isReference&&V(`null is not a valid ${this.name}`),0;x.$$||V(`Cannot pass "${Z(x)}" as a ${this.name}`),x.$$.ptr||V(`Cannot pass deleted object as a pointer of type ${this.name}`);var A=x.$$.ptrType.registeredClass,I=C(x.$$.ptr,A,this.registeredClass);return I}function ae(v,x){var A;if(x===null)return this.isReference&&V(`null is not a valid ${this.name}`),this.isSmartPointer?(A=this.rawConstructor(),v!==null&&v.push(this.rawDestructor,A),A):0;(!x||!x.$$)&&V(`Cannot pass "${Z(x)}" as a ${this.name}`),x.$$.ptr||V(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&x.$$.ptrType.isConst&&V(`Cannot convert argument of type ${x.$$.smartPtrType?x.$$.smartPtrType.name:x.$$.ptrType.name} to parameter type ${this.name}`);var I=x.$$.ptrType.registeredClass;if(A=C(x.$$.ptr,I,this.registeredClass),this.isSmartPointer)switch(x.$$.smartPtr===void 0&&V("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:x.$$.smartPtrType===this?A=x.$$.smartPtr:V(`Cannot convert argument of type ${x.$$.smartPtrType?x.$$.smartPtrType.name:x.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:A=x.$$.smartPtr;break;case 2:if(x.$$.smartPtrType===this)A=x.$$.smartPtr;else{var z=x.clone();A=this.rawShare(A,on.toHandle(()=>z.delete())),v!==null&&v.push(this.rawDestructor,A)}break;default:V("Unsupported sharing policy")}return A}function Q(v,x){if(x===null)return this.isReference&&V(`null is not a valid ${this.name}`),0;x.$$||V(`Cannot pass "${Z(x)}" as a ${this.name}`),x.$$.ptr||V(`Cannot pass deleted object as a pointer of type ${this.name}`),x.$$.ptrType.isConst&&V(`Cannot convert argument of type ${x.$$.ptrType.name} to parameter type ${this.name}`);var A=x.$$.ptrType.registeredClass,I=C(x.$$.ptr,A,this.registeredClass);return I}var De=(v,x,A)=>{if(x===A)return v;if(A.baseClass===void 0)return null;var I=De(v,x,A.baseClass);return I===null?null:A.downcast(I)},$e={},et=(v,x)=>{for(x===void 0&&V("ptr should not be undefined");v.baseClass;)x=v.upcast(x),v=v.baseClass;return x},rt=(v,x)=>(x=et(v,x),$e[x]),lt=(v,x)=>{(!x.ptrType||!x.ptr)&&it("makeClassHandle requires ptr and ptrType");var A=!!x.smartPtrType,I=!!x.smartPtr;return A!==I&&it("Both smartPtrType and smartPtr must be specified"),x.count={value:1},Xn(Object.create(v,{$$:{value:x,writable:!0}}))};function ht(v){var x=this.getPointee(v);if(!x)return this.destructor(v),null;var A=rt(this.registeredClass,x);if(A!==void 0){if(A.$$.count.value===0)return A.$$.ptr=x,A.$$.smartPtr=v,A.clone();var I=A.clone();return this.destructor(v),I}function z(){return this.isSmartPointer?lt(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:x,smartPtrType:this,smartPtr:v}):lt(this.registeredClass.instancePrototype,{ptrType:this,ptr:v})}var J=this.registeredClass.getActualType(x),te=Ws[J];if(!te)return z.call(this);var K;this.isConst?K=te.constPointerType:K=te.pointerType;var fe=De(x,this.registeredClass,K.registeredClass);return fe===null?z.call(this):this.isSmartPointer?lt(K.registeredClass.instancePrototype,{ptrType:K,ptr:fe,smartPtrType:this,smartPtr:v}):lt(K.registeredClass.instancePrototype,{ptrType:K,ptr:fe})}var ot=()=>{Object.assign(Ct.prototype,{getPointee(v){return this.rawGetPointee&&(v=this.rawGetPointee(v)),v},destructor(v){this.rawDestructor?.(v)},readValueFromPointer:ze,fromWireType:ht})};function Ct(v,x,A,I,z,J,te,K,fe,_e,Se){this.name=v,this.registeredClass=x,this.isReference=A,this.isConst=I,this.isSmartPointer=z,this.pointeeType=J,this.sharingPolicy=te,this.rawGetPointee=K,this.rawConstructor=fe,this.rawShare=_e,this.rawDestructor=Se,!z&&x.baseClass===void 0?I?(this.toWireType=se,this.destructorFunction=null):(this.toWireType=Q,this.destructorFunction=null):this.toWireType=ae}var Vt=(v,x,A)=>{t.hasOwnProperty(v)||it("Replacing nonexistent public symbol"),t[v].overloadTable!==void 0&&A!==void 0?t[v].overloadTable[A]=x:(t[v]=x,t[v].argCount=A)},Gt=v=>qs.get(v),Dn=(v,x,A=[],I=!1)=>{var z=Gt(x),J=z(...A);function te(K){return v[0]=="p"?K>>>0:K}return te(J)},It=(v,x,A=!1)=>(...I)=>Dn(v,x,I,A),Ke=(v,x,A=!1)=>{v=je(v);function I(){if(v.includes("p"))return It(v,x,A);var J=Gt(x);return J}var z=I();return typeof z!="function"&&V(`unknown function pointer with signature ${v}: ${x}`),z};class hn extends Error{}var Pt=v=>{var x=lh(v),A=je(x);return Li(x),A},En=(v,x)=>{var A=[],I={};function z(J){if(!I[J]&&!xe[J]){if(Fe[J]){Fe[J].forEach(z);return}A.push(J),I[J]=!0}}throw x.forEach(z),new hn(`${v}: `+A.map(Pt).join([", "]))};function Qi(v,x,A,I,z,J,te,K,fe,_e,Se,Re,qe){v>>>=0,x>>>=0,A>>>=0,I>>>=0,z>>>=0,J>>>=0,te>>>=0,K>>>=0,fe>>>=0,_e>>>=0,Se>>>=0,Re>>>=0,qe>>>=0,Se=je(Se),J=Ke(z,J),K&&(K=Ke(te,K)),_e&&(_e=Ke(fe,_e)),qe=Ke(Re,qe);var Ze=hl(Se);Ki(Ze,function(){En(`Cannot construct ${Se} due to unbound types`,[I])}),Ve([v,x,A],I?[I]:[],tt=>{var _n;tt=tt[0];var at,ut;I?(at=tt.registeredClass,ut=at.instancePrototype):ut=yi.prototype;var vt=Ii(Se,function(...Bn){if(Object.getPrototypeOf(this)!==Ft)throw new Mt(`Use 'new' to construct ${Se}`);if(Ot.constructor_body===void 0)throw new Mt(`${Se} has no accessible constructor`);var Yn=Ot.constructor_body[Bn.length];if(Yn===void 0)throw new Mt(`Tried to invoke ctor of ${Se} with invalid number of parameters (${Bn.length}) - expected (${Object.keys(Ot.constructor_body).toString()}) parameters instead!`);return Yn.apply(this,Bn)}),Ft=Object.create(ut,{constructor:{value:vt}});vt.prototype=Ft;var Ot=new dl(Se,vt,Ft,qe,at,J,K,_e);Ot.baseClass&&((_n=Ot.baseClass).__derivedClasses??(_n.__derivedClasses=[]),Ot.baseClass.__derivedClasses.push(Ot));var mn=new Ct(Se,Ot,!0,!1,!1),dn=new Ct(Se+"*",Ot,!1,!1,!1),yn=new Ct(Se+" const*",Ot,!1,!0,!1);return Ws[v]={pointerType:dn,constPointerType:yn},Vt(Ze,vt),[mn,dn,yn]})}var xn=(v,x)=>{for(var A=[],I=0;I<v;I++)A.push(P[x+I*4>>>2>>>0]);return A};function Xs(v){for(var x=1;x<v.length;++x)if(v[x]!==null&&v[x].destructorFunction===void 0)return!0;return!1}var Jt={ftfn:function(x,A,I,z,J,te,K,fe){return function(_e){var Se=fe(null,_e),Re=I(z,Se),qe=te(Re);return qe}},ftf:function(x,A,I,z,J,te,K){return function(){var fe=I(z),_e=te(fe);return _e}},tffn:function(x,A,I,z,J,te,K){return function(){var fe=K(null,this);I(z,fe)}},ttfn:function(x,A,I,z,J,te,K){return function(){var fe=K(null,this),_e=I(z,fe),Se=te(_e);return Se}},ttfnn:function(x,A,I,z,J,te,K,fe){return function(_e){var Se=K(null,this),Re=fe(null,_e),qe=I(z,Se,Re),Ze=te(qe);return Ze}},ttfnntnnn:function(x,A,I,z,J,te,K,fe,_e,Se,Re,qe,Ze){return function(tt,at,ut,vt,Ft){var Ot=K(null,this),mn=fe(null,tt),dn=_e(null,at),yn=Se(null,ut),_n=Re(null,vt),Bn=qe(null,Ft),Yn=I(z,Ot,mn,dn,yn,_n,Bn);Ze(dn);var N=te(Yn);return N}},tffnt:function(x,A,I,z,J,te,K,fe,_e){return function(Se){var Re=K(null,this),qe=fe(null,Se);I(z,Re,qe),_e(qe)}},tffnnt:function(x,A,I,z,J,te,K,fe,_e,Se){return function(Re,qe){var Ze=K(null,this),tt=fe(null,Re),at=_e(null,qe);I(z,Ze,tt,at),Se(at)}},ttfnnt:function(x,A,I,z,J,te,K,fe,_e,Se){return function(Re,qe){var Ze=K(null,this),tt=fe(null,Re),at=_e(null,qe),ut=I(z,Ze,tt,at);Se(at);var vt=te(ut);return vt}},tffnn:function(x,A,I,z,J,te,K,fe){return function(_e){var Se=K(null,this),Re=fe(null,_e);I(z,Se,Re)}},tffnnn:function(x,A,I,z,J,te,K,fe,_e){return function(Se,Re){var qe=K(null,this),Ze=fe(null,Se),tt=_e(null,Re);I(z,qe,Ze,tt)}},ttfnnn:function(x,A,I,z,J,te,K,fe,_e){return function(Se,Re){var qe=K(null,this),Ze=fe(null,Se),tt=_e(null,Re),at=I(z,qe,Ze,tt),ut=te(at);return ut}},ttfnt:function(x,A,I,z,J,te,K,fe,_e){return function(Se){var Re=K(null,this),qe=fe(null,Se),Ze=I(z,Re,qe);_e(qe);var tt=te(Ze);return tt}},ttfnnnnt:function(x,A,I,z,J,te,K,fe,_e,Se,Re,qe){return function(Ze,tt,at,ut){var vt=K(null,this),Ft=fe(null,Ze),Ot=_e(null,tt),mn=Se(null,at),dn=Re(null,ut),yn=I(z,vt,Ft,Ot,mn,dn);qe(dn);var _n=te(yn);return _n}},ftfnn:function(x,A,I,z,J,te,K,fe,_e){return function(Se,Re){var qe=fe(null,Se),Ze=_e(null,Re),tt=I(z,qe,Ze),at=te(tt);return at}},ftftn:function(x,A,I,z,J,te,K,fe,_e,Se){return function(Re,qe){var Ze=fe(null,Re),tt=_e(null,qe),at=I(z,Ze,tt);Se(Ze);var ut=te(at);return ut}},ftfnt:function(x,A,I,z,J,te,K,fe,_e,Se){return function(Re,qe){var Ze=fe(null,Re),tt=_e(null,qe),at=I(z,Ze,tt);Se(tt);var ut=te(at);return ut}},fffnn:function(x,A,I,z,J,te,K,fe,_e){return function(Se,Re){var qe=fe(null,Se),Ze=_e(null,Re);I(z,qe,Ze)}},ttfntn:function(x,A,I,z,J,te,K,fe,_e,Se){return function(Re,qe){var Ze=K(null,this),tt=fe(null,Re),at=_e(null,qe),ut=I(z,Ze,tt,at);Se(tt);var vt=te(ut);return vt}},ttfnnnn:function(x,A,I,z,J,te,K,fe,_e,Se){return function(Re,qe,Ze){var tt=K(null,this),at=fe(null,Re),ut=_e(null,qe),vt=Se(null,Ze),Ft=I(z,tt,at,ut,vt),Ot=te(Ft);return Ot}},ttfntt:function(x,A,I,z,J,te,K,fe,_e,Se,Re){return function(qe,Ze){var tt=K(null,this),at=fe(null,qe),ut=_e(null,Ze),vt=I(z,tt,at,ut);Se(at),Re(ut);var Ft=te(vt);return Ft}},ftfnnntn:function(x,A,I,z,J,te,K,fe,_e,Se,Re,qe,Ze){return function(tt,at,ut,vt,Ft){var Ot=fe(null,tt),mn=_e(null,at),dn=Se(null,ut),yn=Re(null,vt),_n=qe(null,Ft),Bn=I(z,Ot,mn,dn,yn,_n);Ze(yn);var Yn=te(Bn);return Yn}},ftfnnnnt:function(x,A,I,z,J,te,K,fe,_e,Se,Re,qe,Ze){return function(tt,at,ut,vt,Ft){var Ot=fe(null,tt),mn=_e(null,at),dn=Se(null,ut),yn=Re(null,vt),_n=qe(null,Ft),Bn=I(z,Ot,mn,dn,yn,_n);Ze(_n);var Yn=te(Bn);return Yn}},ftfnnnn:function(x,A,I,z,J,te,K,fe,_e,Se,Re){return function(qe,Ze,tt,at){var ut=fe(null,qe),vt=_e(null,Ze),Ft=Se(null,tt),Ot=Re(null,at),mn=I(z,ut,vt,Ft,Ot),dn=te(mn);return dn}},ftfntn:function(x,A,I,z,J,te,K,fe,_e,Se,Re){return function(qe,Ze,tt){var at=fe(null,qe),ut=_e(null,Ze),vt=Se(null,tt),Ft=I(z,at,ut,vt);Re(ut);var Ot=te(Ft);return Ot}},ftfntnnn:function(x,A,I,z,J,te,K,fe,_e,Se,Re,qe,Ze){return function(tt,at,ut,vt,Ft){var Ot=fe(null,tt),mn=_e(null,at),dn=Se(null,ut),yn=Re(null,vt),_n=qe(null,Ft),Bn=I(z,Ot,mn,dn,yn,_n);Ze(mn);var Yn=te(Bn);return Yn}},fff:function(x,A,I,z,J,te,K){return function(){I(z)}}};function _i(v,x,A,I){let z=[x?"t":"f",A?"t":"f",I?"t":"f"];for(let J=x?1:2;J<v.length;++J){let te=v[J],K="";te.destructorFunction===void 0?K="u":te.destructorFunction===null?K="n":K="t",z.push(K)}return z.join("")}function wr(v,x,A,I,z,J){var te=x.length;te<2&&V("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var K=x[1]!==null&&A!==null,fe=Xs(x),_e=!x[0].isVoid,Se=x[0],Re=x[1],qe=[v,V,I,z,Ae,Se.fromWireType.bind(Se),Re?.toWireType.bind(Re)],Ze=2;Ze<te;++Ze){var tt=x[Ze];qe.push(tt.toWireType.bind(tt))}if(!fe)for(var Ze=K?1:2;Ze<x.length;++Ze)x[Ze].destructorFunction!==null&&qe.push(x[Ze].destructorFunction);var at=_i(x,K,_e,J),ut=Jt[at](...qe);return Ii(v,ut)}var On=function(v,x,A,I,z,J){v>>>=0,A>>>=0,I>>>=0,z>>>=0,J>>>=0;var te=xn(x,A);z=Ke(I,z),Ve([],[v],K=>{K=K[0];var fe=`constructor ${K.name}`;if(K.registeredClass.constructor_body===void 0&&(K.registeredClass.constructor_body=[]),K.registeredClass.constructor_body[x-1]!==void 0)throw new Mt(`Cannot register multiple constructors with identical number of parameters (${x-1}) for class '${K.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return K.registeredClass.constructor_body[x-1]=()=>{En(`Cannot construct ${K.name} due to unbound types`,te)},Ve([],te,_e=>(_e.splice(1,0,null),K.registeredClass.constructor_body[x-1]=wr(fe,_e,null,z,J),[])),[]})},ts=v=>{v=v.trim();let x=v.indexOf("(");return x===-1?v:v.slice(0,x)},fl=function(v,x,A,I,z,J,te,K,fe,_e){v>>>=0,x>>>=0,I>>>=0,z>>>=0,J>>>=0,te>>>=0;var Se=xn(A,I);x=je(x),x=ts(x),J=Ke(z,J,fe),Ve([],[v],Re=>{Re=Re[0];var qe=`${Re.name}.${x}`;x.startsWith("@@")&&(x=Symbol[x.substring(2)]),K&&Re.registeredClass.pureVirtualFunctions.push(x);function Ze(){En(`Cannot call ${qe} due to unbound types`,Se)}var tt=Re.registeredClass.instancePrototype,at=tt[x];return at===void 0||at.overloadTable===void 0&&at.className!==Re.name&&at.argCount===A-2?(Ze.argCount=A-2,Ze.className=Re.name,tt[x]=Ze):(Sr(tt,x,qe),tt[x].overloadTable[A-2]=Ze),Ve([],Se,ut=>{var vt=wr(qe,ut,Re,J,te,fe);return tt[x].overloadTable===void 0?(vt.argCount=A-2,tt[x]=vt):tt[x].overloadTable[A-2]=vt,[]}),[]})},Uo=function(v,x,A){v>>>=0,x>>>=0,v=je(v),Ve([],[x],I=>(I=I[0],t[v]=I.fromWireType(A),[]))},Ju=[],Er=[0,1,,1,null,1,!0,1,!1,1];function pl(v){v>>>=0,v>9&&--Er[v+1]===0&&(Er[v]=void 0,Ju.push(v))}var on={toValue:v=>(v||V(`Cannot use deleted val. handle = ${v}`),Er[v]),toHandle:v=>{switch(v){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let x=Ju.pop()||Er.length;return Er[x]=v,Er[x+1]=1,x}}}},Ku={name:"emscripten::val",fromWireType:v=>{var x=on.toValue(v);return pl(v),x},toWireType:(v,x)=>on.toHandle(x),readValueFromPointer:ze,destructorFunction:null};function Xf(v){return v>>>=0,$(v,Ku)}var ml=(v,x,A)=>{switch(x){case 1:return A?function(I){return this.fromWireType(F[I>>>0])}:function(I){return this.fromWireType(X[I>>>0])};case 2:return A?function(I){return this.fromWireType(_[I>>>1>>>0])}:function(I){return this.fromWireType(S[I>>>1>>>0])};case 4:return A?function(I){return this.fromWireType(Y[I>>>2>>>0])}:function(I){return this.fromWireType(P[I>>>2>>>0])};default:throw new TypeError(`invalid integer width (${x}): ${v}`)}};function qf(v){return v===0?"object":v===1?"number":"string"}function Yf(v,x,A,I,z){v>>>=0,x>>>=0,A>>>=0,x=je(x);let J=qf(z);switch(J){case"object":{let _e=function(){};_e.values={},$(v,{name:x,constructor:_e,valueType:J,fromWireType:function(Se){return this.constructor.values[Se]},toWireType:(Se,Re)=>Re.value,readValueFromPointer:ml(x,A,I),destructorFunction:null}),Ki(x,_e);break}case"number":{var te={};$(v,{name:x,keysMap:te,valueType:J,fromWireType:_e=>_e,toWireType:(_e,Se)=>Se,readValueFromPointer:ml(x,A,I),destructorFunction:null}),Ki(x,te),delete t[x].argCount;break}case"string":{var K={},fe={},te={};$(v,{name:x,valuesMap:K,reverseMap:fe,keysMap:te,valueType:J,fromWireType:function(Se){return this.reverseMap[Se]},toWireType:function(Se,Re){return this.valuesMap[Re]},readValueFromPointer:ml(x,A,I),destructorFunction:null}),Ki(x,te),delete t[x].argCount;break}}}var Qu=(v,x)=>{var A=xe[v];return A===void 0&&V(`${x} has unknown type ${Pt(v)}`),A};function $f(v,x,A){v>>>=0,x>>>=0;var I=Qu(v,"enum");switch(x=je(x),I.valueType){case"object":{var z=I.constructor,J=Object.create(I.constructor.prototype,{value:{value:A},constructor:{value:Ii(`${I.name}_${x}`,function(){})}});z.values[A]=J,z[x]=J;break}case"number":{I.keysMap[x]=A;break}case"string":{I.valuesMap[x]=A,I.reverseMap[A]=x,I.keysMap[x]=x;break}}}var jf=(v,x)=>{switch(x){case 4:return function(A){return this.fromWireType(L[A>>>2>>>0])};case 8:return function(A){return this.fromWireType(B[A>>>3>>>0])};default:throw new TypeError(`invalid float width (${x}): ${v}`)}},Zf=function(v,x,A){v>>>=0,x>>>=0,A>>>=0,x=je(x),$(v,{name:x,fromWireType:I=>I,toWireType:(I,z)=>z,readValueFromPointer:jf(x,A),destructorFunction:null})};function Jf(v,x,A,I,z,J,te,K){v>>>=0,A>>>=0,I>>>=0,z>>>=0,J>>>=0;var fe=xn(x,A);v=je(v),v=ts(v),z=Ke(I,z,te),Ki(v,function(){En(`Cannot call ${v} due to unbound types`,fe)},x-1),Ve([],fe,_e=>{var Se=[_e[0],null].concat(_e.slice(1));return Vt(v,wr(v,Se,null,z,J,te),x-1),[]})}var Kf=function(v,x,A,I,z){v>>>=0,x>>>=0,A>>>=0,x=je(x);let J=I===0,te=fe=>fe;if(J){var K=32-8*A;te=fe=>fe<<K>>>K,z=te(z)}$(v,{name:x,fromWireType:te,toWireType:(fe,_e)=>_e,readValueFromPointer:le(x,A,I!==0),destructorFunction:null})},Qf=(v,x,A)=>{let I=(z,J)=>{let te=0;return{next(){if(te>=z)return{done:!0};let K=te;return te++,{value:J(K),done:!1}},[Symbol.iterator](){return this}}};v[Symbol.iterator]||(v[Symbol.iterator]=function(){let z=this[x]();return I(z,J=>this[A](J))})},ep=function(v,x,A,I){v>>>=0,x>>>=0,A>>>=0,I>>>=0,A=je(A),I=je(I),Ve([],[v,x],z=>{let J=z[0];return Qf(J.registeredClass.instancePrototype,A,I),[]})};function tp(v,x,A){v>>>=0,A>>>=0;var I=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],z=I[x];function J(te){var K=P[te>>>2>>>0],fe=P[te+4>>>2>>>0];return new z(F.buffer,fe,K)}A=je(A),$(v,{name:A,fromWireType:J,readValueFromPointer:J},{ignoreDuplicateRegistrations:!0})}var np=Object.assign({optional:!0},Ku);function ip(v,x){v>>>=0,x>>>=0,$(v,np)}var rp=(v,x,A,I)=>{if(A>>>=0,!(I>0))return 0;for(var z=A,J=A+I-1,te=0;te<v.length;++te){var K=v.codePointAt(te);if(K<=127){if(A>=J)break;x[A++>>>0]=K}else if(K<=2047){if(A+1>=J)break;x[A++>>>0]=192|K>>6,x[A++>>>0]=128|K&63}else if(K<=65535){if(A+2>=J)break;x[A++>>>0]=224|K>>12,x[A++>>>0]=128|K>>6&63,x[A++>>>0]=128|K&63}else{if(A+3>=J)break;x[A++>>>0]=240|K>>18,x[A++>>>0]=128|K>>12&63,x[A++>>>0]=128|K>>6&63,x[A++>>>0]=128|K&63,te++}}return x[A>>>0]=0,A-z},sp=(v,x,A)=>rp(v,X,x,A),op=v=>{for(var x=0,A=0;A<v.length;++A){var I=v.charCodeAt(A);I<=127?x++:I<=2047?x+=2:I>=55296&&I<=57343?(x+=4,++A):x+=3}return x},eh=globalThis.TextDecoder&&new TextDecoder,th=(v,x,A,I)=>{var z=x+A;if(I)return z;for(;v[x]&&!(x>=z);)++x;return x},ap=(v,x=0,A,I)=>{x>>>=0;var z=th(v,x,A,I);if(z-x>16&&v.buffer&&eh)return eh.decode(v.subarray(x,z));for(var J="";x<z;){var te=v[x++];if(!(te&128)){J+=String.fromCharCode(te);continue}var K=v[x++]&63;if((te&224)==192){J+=String.fromCharCode((te&31)<<6|K);continue}var fe=v[x++]&63;if((te&240)==224?te=(te&15)<<12|K<<6|fe:te=(te&7)<<18|K<<12|fe<<6|v[x++]&63,te<65536)J+=String.fromCharCode(te);else{var _e=te-65536;J+=String.fromCharCode(55296|_e>>10,56320|_e&1023)}}return J},lp=(v,x,A)=>(v>>>=0,v?ap(X,v,x,A):"");function cp(v,x){v>>>=0,x>>>=0,x=je(x);var A=!0;$(v,{name:x,fromWireType(I){var z=P[I>>>2>>>0],J=I+4,te;if(A)te=lp(J,z,!0);else{te="";for(var K=0;K<z;++K)te+=String.fromCharCode(X[J+K>>>0])}return Li(I),te},toWireType(I,z){z instanceof ArrayBuffer&&(z=new Uint8Array(z));var J,te=typeof z=="string";te||ArrayBuffer.isView(z)&&z.BYTES_PER_ELEMENT==1||V("Cannot pass non-string to std::string"),A&&te?J=op(z):J=z.length;var K=yl(4+J+1),fe=K+4;if(P[K>>>2>>>0]=J,te)if(A)sp(z,fe,J+1);else for(var _e=0;_e<J;++_e){var Se=z.charCodeAt(_e);Se>255&&(Li(K),V("String has UTF-16 code units that do not fit in 8 bits")),X[fe+_e>>>0]=Se}else X.set(z,fe>>>0);return I!==null&&I.push(Li,K),K},readValueFromPointer:ze,destructorFunction(I){Li(I)}})}var nh=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,up=(v,x,A)=>{var I=v>>>1,z=th(S,I,x/2,A);if(z-I>16&&nh)return nh.decode(S.subarray(I>>>0,z>>>0));for(var J="",te=I;te<z;++te){var K=S[te>>>0];J+=String.fromCharCode(K)}return J},hp=(v,x,A)=>{if(A??(A=2147483647),A<2)return 0;A-=2;for(var I=x,z=A<v.length*2?A/2:v.length,J=0;J<z;++J){var te=v.charCodeAt(J);_[x>>>1>>>0]=te,x+=2}return _[x>>>1>>>0]=0,x-I},dp=v=>v.length*2,fp=(v,x,A)=>{for(var I="",z=v>>>2,J=0;!(J>=x/4);J++){var te=P[z+J>>>0];if(!te&&!A)break;I+=String.fromCodePoint(te)}return I},pp=(v,x,A)=>{if(x>>>=0,A??(A=2147483647),A<4)return 0;for(var I=x,z=I+A-4,J=0;J<v.length;++J){var te=v.codePointAt(J);if(te>65535&&J++,Y[x>>>2>>>0]=te,x+=4,x+4>z)break}return Y[x>>>2>>>0]=0,x-I},mp=v=>{for(var x=0,A=0;A<v.length;++A){var I=v.codePointAt(A);I>65535&&A++,x+=4}return x};function gp(v,x,A){v>>>=0,x>>>=0,A>>>=0,A=je(A);var I,z,J;x===2?(I=up,z=hp,J=dp):(I=fp,z=pp,J=mp),$(v,{name:A,fromWireType:te=>{var K=P[te>>>2>>>0],fe=I(te+4,K*x,!0);return Li(te),fe},toWireType:(te,K)=>{typeof K!="string"&&V(`Cannot pass non-string to C++ string type ${A}`);var fe=J(K),_e=yl(4+fe+x);return P[_e>>>2>>>0]=fe/x,z(K,_e+4,fe+x),te!==null&&te.push(Li,_e),_e},readValueFromPointer:ze,destructorFunction(te){Li(te)}})}function vp(v,x,A,I,z,J){v>>>=0,x>>>=0,A>>>=0,I>>>=0,z>>>=0,J>>>=0,Ye[v]={name:je(x),rawConstructor:Ke(A,I),rawDestructor:Ke(z,J),fields:[]}}function xp(v,x,A,I,z,J,te,K,fe,_e){v>>>=0,x>>>=0,A>>>=0,I>>>=0,z>>>=0,J>>>=0,te>>>=0,K>>>=0,fe>>>=0,_e>>>=0,Ye[v].fields.push({fieldName:je(x),getterReturnType:A,getter:Ke(I,z),getterContext:J,setterArgumentType:te,setter:Ke(K,fe),setterContext:_e})}var yp=function(v,x){v>>>=0,x>>>=0,x=je(x),$(v,{isVoid:!0,name:x,fromWireType:()=>{},toWireType:(A,I)=>{}})};function _p(v,x){v>>>=0,x>>>=0,v=on.toValue(v),x=on.toValue(x),v.set(x)}var gl=[],bp=v=>{var x=gl.length;return gl.push(v),x},Mp=(v,x)=>{for(var A=new Array(v),I=0;I<v;++I)A[I]=Qu(P[x+I*4>>>2>>>0],`parameter ${I}`);return A},Sp=(v,x,A)=>{var I=[],z=v(I,A);return I.length&&(P[x>>>2>>>0]=on.toHandle(I)),z},wp={},ih=v=>{var x=wp[v];return x===void 0?je(v):x},Ep=function(v,x,A){x>>>=0;var I=8,[z,...J]=Mp(v,x),te=z.toWireType.bind(z),K=J.map(Re=>Re.readValueFromPointer.bind(Re));v--;var fe=new Array(v),_e=(Re,qe,Ze,tt)=>{for(var at=0,ut=0;ut<v;++ut)fe[ut]=K[ut](tt+at),at+=I;var vt;switch(A){case 0:vt=on.toValue(Re).apply(null,fe);break;case 2:vt=Reflect.construct(on.toValue(Re),fe);break;case 3:vt=fe[0];break;case 1:vt=on.toValue(Re)[ih(qe)](...fe);break}return Sp(te,Ze,vt)},Se=`methodCaller<(${J.map(Re=>Re.name)}) => ${z.name}>`;return bp(Ii(Se,_e))};function Ap(v,x){return v>>>=0,x>>>=0,v=on.toValue(v),x=on.toValue(x),v==x}function Tp(v,x){return v>>>=0,x>>>=0,v=on.toValue(v),x=on.toValue(x),on.toHandle(v[x])}function Cp(v){v>>>=0,v>9&&(Er[v+1]+=1)}function Rp(v,x,A,I,z){return v>>>=0,x>>>=0,A>>>=0,I>>>=0,z>>>=0,gl[v](x,A,I,z)}function Pp(v){return v>>>=0,on.toHandle(ih(v))}function Ip(){return on.toHandle({})}function Lp(v){v>>>=0;var x=on.toValue(v);Ae(x),pl(v)}function Dp(v,x,A){v>>>=0,x>>>=0,A>>>=0,v=on.toValue(v),x=on.toValue(x),A=on.toValue(A),v[x]=A}var Up=()=>4294901760,Np=(v,x)=>Math.ceil(v/x)*x,Fp=v=>{var x=No.buffer.byteLength,A=(v-x+65535)/65536|0;try{return No.grow(A),ye(),1}catch{}};function Op(v){v>>>=0;var x=X.length,A=Up();if(v>A)return!1;for(var I=1;I<=4;I*=2){var z=x*(1+.2/I);z=Math.min(z,v+100663296);var J=Math.min(A,Np(Math.max(v,z),65536)),te=Fp(J);if(te)return!0}return!1}var Bp=(v,x)=>{if(Ar)for(var A=v;A<v+x;A++){var I=Gt(A);I&&Ar.set(I,A)}},Ar,kp=v=>(Ar||(Ar=new WeakMap,Bp(0,qs.length)),Ar.get(v)||0),vl=[],zp=()=>vl.length?vl.pop():qs.grow(1),xl=(v,x)=>qs.set(v,x),rh=v=>{let x=v.length;return[x%128|128,x>>7,...v]},Vp={i:127,p:127,j:126,f:125,d:124,e:111},sh=v=>rh(Array.from(v,x=>{var A=Vp[x];return A})),Hp=(v,x)=>{var A=Uint8Array.of(0,97,115,109,1,0,0,0,1,...rh([1,96,...sh(x.slice(1)),...sh(x[0]==="v"?"":x[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),I=new WebAssembly.Module(A),z=new WebAssembly.Instance(I,{e:{f:v}}),J=z.exports.f;return J},oh=(v,x)=>{var A=kp(v);if(A)return A;var I=zp();try{xl(I,v)}catch(J){if(!(J instanceof TypeError))throw J;var z=Hp(v,x);xl(I,z)}return Ar.set(v,I),I},ah=v=>{Ar.delete(Gt(v)),xl(v,null),vl.push(v)};if(Mr(),ot(),t.noExitRuntime&&(Be=t.noExitRuntime),t.print&&(m=t.print),t.printErr&&(w=t.printErr),t.wasmBinary&&(b=t.wasmBinary),t.arguments&&(l=t.arguments),t.thisProgram&&(c=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=oh,t.removeFunction=ah;var lh,yl,Li,Gp,Wp,No,qs;function Xp(v){lh=v.L,yl=v.N,Li=v.O,Gp=No=v.J,Wp=qs=v.M}var qp={q:ve,C:ge,l:gt,x:Me,F:Te,i:Qi,k:On,a:fl,I:Uo,D:Xf,A:Yf,z:$f,w:Zf,c:Jf,j:Kf,n:ep,d:tp,o:ip,E:cp,s:gp,m:vp,h:xp,G:yp,r:_p,g:Ep,b:pl,p:Ap,H:Tp,y:Cp,f:Rp,t:Pp,u:Ip,e:Lp,v:Dp,B:Op};function Yp(v){v=Object.assign({},v);var x=I=>z=>I(z)>>>0,A=I=>()=>I()>>>0;return v.L=x(v.L),v.N=x(v.N),v._emscripten_stack_alloc=x(v._emscripten_stack_alloc),v.emscripten_stack_get_current=A(v.emscripten_stack_get_current),v}function $p(){ue();function v(){t.calledRun=!0,!E&&(Ce(),T?.(t),t.onRuntimeInitialized?.(),ie())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),v()},1)):v()}var Tr;return Tr=await Oe(),$p(),ee?e=t:e=new Promise((v,x)=>{T=v,R=x}),e}var Pf=X_;var Ja=class extends Us{constructor(){super();let e=new Wr;e.deleteAttribute("uv");let t=new Xr({side:Cn}),i=new Xr,r=new Wa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new kt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new kt(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new kt(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new kt(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new kt(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new kt(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new kt(e,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let f=new kt(e,Vs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new kt(e,Vs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new kt(e,Vs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let y=new kt(e,Vs(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let p=new kt(e,Vs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new kt(e,Vs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Vs(n){let e=new oi;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function o(c,u){n.dispatchEvent(new PointerEvent(c,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:c==="pointerdown"?1:0,bubbles:!0}))}function a(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let c of e.values())c.sent||(c.sent=!0,o("pointerdown",c.start))}}function l(c){if(c.pointerType!=="touch"||!c.isTrusted)return;let u=c.pointerId,h=e.get(u);if(c.type==="pointerdown"){c.stopImmediatePropagation(),e.set(u,{start:c}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(a,350)):e.size===2&&a();return}if((!h||!h.sent)&&c.stopImmediatePropagation(),!!h){if(c.type==="pointermove"){!i&&Math.hypot(c.clientX-h.start.clientX,c.clientY-h.start.clientY)>7&&(clearTimeout(t),n.classList.remove("touchPending"),r=!0);return}clearTimeout(t),!i&&!r&&c.type==="pointerup"&&(o("pointerdown",h.start),o("pointerup",c)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let c of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(c,l,!0);n.addEventListener("touchmove",c=>{i&&c.cancelable&&c.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",c=>c.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let c of e.values())c.sent&&o("pointercancel",c.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarCamera=function(n,e,t,{min:i=.4,max:r=4,low:s=-1.42,high:o=1.42,joint:a,pan:l,home:c}={}){let u=(T,R,F)=>Math.max(R,Math.min(T,F)),h=e.active,f=!1,d=null,g=null,y=0,p=1,m;function w(T,R,F){let X=n.getBoundingClientRect(),_=T/e.magnify;l&&(e.panX+=(R-X.left-X.width/2-e.panX)*(1-_),e.panY+=(F-X.top-X.height/2-e.panY)*(1-_)),e.magnify=T}let b=()=>{let[T,R]=h.values();return T&&R?Math.hypot(T.x-R.x,T.y-R.y):0},E=()=>{f=!1,h.clear(),d=g=null,n.style.cursor="grab",t()};globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",T=>{T.button===2||h.size>=2||(T.pointerType!=="touch"&&n.setPointerCapture(T.pointerId),h.set(T.pointerId,{x:T.clientX,y:T.clientY}),n.style.cursor="grabbing",h.size===2?(f=!0,g=d=null,y=b(),p=e.magnify):g={x:T.clientX,y:T.clientY,t:T.timeStamp})}),n.addEventListener("pointermove",T=>{let R=h.get(T.pointerId);if(!R)return;let F=T.clientX,X=T.clientY,_=F-R.x,S=X-R.y;if(h.set(T.pointerId,{x:F,y:X}),f){if(h.size<2)return;if(l&&(n.dispatchEvent(new Event("panning")),e.panX=u(e.panX+_/2,-n.clientWidth*.75,n.clientWidth*.75),e.panY=u(e.panY+S/2,-n.clientHeight*.75,n.clientHeight*.75)),y<12){y=b(),p=e.magnify;return}let[Y,P]=h.values();w(u(p*b()/y,i,r),(Y.x+P.x)/2,(Y.y+P.y)/2)}else{g&&Math.hypot(F-g.x,X-g.y)>6&&(g=d=null);let Y=document.getElementById("pan")?.getAttribute("aria-pressed")==="true",P=Y||T.buttons===4?null:a?.();if(P&&P!=="camera"){let L=document.querySelector('[data-joint="'+P+'"]');L&&(L.value=String(+L.value+(_-S)*.5),L.dispatchEvent(new Event("input",{bubbles:!0})))}else if(l&&(Y||T.buttons===4||T.shiftKey||e.fixed))e.panX=u(e.panX+_,-n.clientWidth*.75,n.clientWidth*.75),e.panY=u(e.panY+S,-n.clientHeight*.75,n.clientHeight*.75);else{let L=u(2.6/Math.max(1,n.clientWidth),.003,.007);e.yaw-=u(_,-60,60)*L,e.pitch=u(e.pitch+u(S,-60,60)*L,s,o)}}t()});function U(T){h.delete(T.pointerId)&&(T.type==="pointerup"&&g&&!f&&T.timeStamp-g.t<230&&Math.hypot(T.clientX-g.x,T.clientY-g.y)<7?d&&T.timeStamp-d.t<300&&Math.hypot(g.x-d.x,g.y-d.y)<24?(c?.(),d=null):d=g:d=null,g=null,h.size||(f=!1,n.style.cursor="grab"),t())}for(let T of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(T,U);return window.addEventListener("blur",E),n.addEventListener("wheel",T=>{T.preventDefault(),e.wheeling=!0,clearTimeout(m),m=setTimeout(()=>{e.wheeling=!1,t()},140),w(u(e.magnify*Math.exp(-u(T.deltaY,-240,240)*.0012),i,r),T.clientX,T.clientY),t()},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(()=>t()),e.observer.observe(n)):window.addEventListener("resize",t),e};function If(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{Object.assign(t,{yaw:-.77,pitch:.92,magnify:1,panX:0,panY:0}),i()},t.home(),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}var ai=n=>new j(...n),AM=new j(0,1,0),TM=2*Math.PI,Lf=(n,e,t)=>Math.max(e,Math.min(n,t));function q_(n,e,t,i,r,s,o){let a=Pr(e,o),l=new Uint8Array(t*t),c=new Uint8Array(t*t),u=t/i;for(let[h,f,d]of a){if(f<=0){for(let g=0;g<l.length;g++)l[g]++;continue}c.fill(0);for(let{points:g,indices:y}of n){let p=new Float32Array(g.length);for(let m=0;m<g.length;m+=3)p[m]=(g[m]-g[m+1]*h/f-r)*u+t/2,p[m+1]=(g[m+2]-g[m+1]*d/f-s)*u+t/2;for(let m=0;m<y.length;m+=3){let w=3*y[m],b=3*y[m+1],E=3*y[m+2];p[w+1]>p[b+1]&&([w,b]=[b,w]),p[b+1]>p[E+1]&&([b,E]=[E,b]),p[w+1]>p[b+1]&&([w,b]=[b,w]);let U=p[w+1],T=p[b+1],R=p[E+1];if(!(R<=0||U>=t||U===R))for(let F=Math.max(0,Math.ceil(U-.5));F<Math.min(t,R-.5);F++){let X=F+.5,_=X<T?w:b,S=X<T?b:E,Y=p[w]+(X-U)*(p[E]-p[w])/(R-U),P=p[_]+(X-p[_+1])*(p[S]-p[_])/(p[S+1]-p[_+1]),L=Math.max(0,Math.ceil(Math.min(Y,P)-.5)),B=Math.min(t,Math.ceil(Math.max(Y,P)-.5));L<B&&c.fill(1,F*t+L,F*t+B)}}}for(let g=0;g<l.length;g++)l[g]+=c[g]}return l}function Hu(n,e=.34,t=.76){return new Xr({color:n,roughness:e,metalness:t,side:Nn})}function Gu(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function Ka(n,e,t,i){let r=new kt(e,t);return r.position.copy(ai(i)),n.add(r),r}function Y_(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}function Df(n){let e=new Us,t=new Ls(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new Oa({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let be=new Ja,Ge=new Ds(i);e.environment=Ge.fromScene(be,.04).texture,be.dispose(),Ge.dispose(),e.environmentIntensity=.75,i.toneMapping=Au,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new Ha(16775404,9008482,.9),o=new Mo(16770747,3),a=new Mo(13891327,2.4);a.position.set(-1,1,-2);let l=new wi,c=new wi,u=new wi;e.add(l,c,u,s,o,a);let h=document.createElement("canvas");h.width=h.height=512;let f=new _o(h);f.colorSpace=Kn;let d=new oi({map:f,side:Nn,toneMapped:!1}),g=Hu(8873025),y,p,m,w=!1,b=document.createElement("canvas"),E=b.getContext("2d"),U=n.clientWidth<500?1152:1536,T=U;b.width=b.height=T;let R=new _o(b);R.colorSpace=Kn,R.anisotropy=4;let F=Ka(e,new Is(1,1),new oi({map:R,toneMapped:!1,side:Nn}),[0,0,0]);F.rotation.x=-Math.PI/2,e.background=new Et(1449504);let X=If(n,mt),_=new Xa(l,14920258);_.visible=!1,e.add(_);let S=-1,Y=-1;function P(be){if(be===Y)return;Y=be;let Ge=[l,p,c][be];_.visible=!!Ge,Ge&&_.setFromObject(Ge),mt()}n.addEventListener("part",be=>P(be.detail<0?S:be.detail)),n.addEventListener("pick",be=>{S=be.detail,P(S)}),n.addEventListener("pointerleave",()=>P(S)),n.addEventListener("pointermove",be=>{if(be.buttons||be.pointerType!=="mouse")return;let Ge=n.getBoundingClientRect(),Le=new $r;Le.setFromCamera(new Rt(2*(be.clientX-Ge.left)/Ge.width-1,1-2*(be.clientY-Ge.top)/Ge.height),t);let Ee=Le.intersectObjects([l,p,c].filter(Be=>Be?.visible),!0)[0]?.object;for(;Ee&&![l,p,c].includes(Ee);)Ee=Ee.parent;P(Ee?[l,p,c].indexOf(Ee):S)});let L;n.addEventListener("pointerdown",be=>L=[be.clientX,be.clientY]),n.addEventListener("pointerup",be=>{if(!L||Math.hypot(be.clientX-L[0],be.clientY-L[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let Ge=n.getBoundingClientRect(),Le=new $r;Le.setFromCamera(new Rt(2*(be.clientX-Ge.left)/Ge.width-1,1-2*(be.clientY-Ge.top)/Ge.height),t);let Ee=Le.intersectObjects([l,p,c].filter(Be=>Be?.visible),!0)[0];Ee&&n.dispatchEvent(new CustomEvent("pick",{detail:Ee.object===p?1:Ee.object.parent===l?0:2}))});let B,H,re,ee,ye,ue="scene",Ce=[],ie=new j,de=150,W,q,oe,pe,Ie=!1,ke,Pe=12683846,Oe=1516327;function Xe(be,Ge,Le){re=be,ee=Ge,ke=Le,Gu(l);let Ee=new Pn;Ee.setAttribute("position",new bn(Ge.points,3)),Ee.setIndex(new bn(Ge.indices,1));let Be=Ee.toNonIndexed();Be.computeVertexNormals(),Ee.dispose();let D=new Et(Le),M=[],ne=Be.attributes.position;for(let ve=0;ve<ne.count;ve+=3){let ge=be.planar||[ve,ve+1,ve+2].every(Ae=>Math.hypot(ne.getY(Ae),ne.getZ(Ae))>be.radius*.998)||[ve,ve+1,ve+2].every(Ae=>Math.abs(ne.getX(Ae))>be.length/2-.001)||[ve,ve+1,ve+2].every(Ae=>ne.getY(Ae)<.001),Ye=D.clone().multiplyScalar(ge?1.38:.055);for(let Ae=0;Ae<3;Ae++)M.push(Ye.r,Ye.g,Ye.b)}Be.setAttribute("color",new cn(M,3));let me=Hu(16777215,.34,.54);me.vertexColors=!0,me.envMapIntensity=.48,Ka(l,Be,me,[0,0,0]),be.planar&&(Be.userData.assembled=ne.array.slice())}function k(be,Ge,Le,Ee){(Ge!==ee||ke!==Ee.finish)&&Xe(be,Ge,Ee.finish),ye=Le,ye.references=Ee.references,ue=Ee.view,X.fixed=ue==="shadow"||ue==="sun",Ie=Ee.explode,Gu(u);let Be=be.radius,D=be.length,M=[[1,0,0],[0,1,0],[0,0,1]].map(ce=>ai(Le.forward(ce)));l.quaternion.setFromRotationMatrix(new qt().makeBasis(...M));let ne=M[0].y>=0?-1:1,me=Math.min(...[0,1].map(ce=>ce*M[1].y))-Math.abs(M[2].y),ve=JSON.stringify([Ee.receiver,M,D]);if(w=Ee.follow,m!==ve&&(p&&e.remove(p),y?.dispose(),p=null,y=Za(Ee.receiver,be,Le),m=ve,y)){let ce=le=>Le.inverse(le);(y.vertices.some(le=>{let[Me,Te,Je]=ce(le);return Math.abs(Me)<D/2&&Te>=0&&Math.hypot(Te,Je)<Be})||Ee.receiver.r<=Be&&["coax","spiral"].includes(Ee.receiver.kind))&&(y.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),p=new kt(y.g,[d,g]),e.add(p),g.color.set({Cer\u00E1mica:15851448,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388}[Ee.receiver.material]),g.transparent=d.transparent=Ee.receiver.finish==="Transl\xFAcido",g.opacity=d.opacity=g.transparent?.65:1,g.roughness=Ee.receiver.finish==="Mate"?.84:.32,g.metalness=Ee.receiver.material==="Cer\xE1mica"?.05:.52}let ge=JSON.stringify([be.planar,be.separation,M,D,Be,Ee.post,Ee.gap,Ee.lift,Ee.lat,Ee.polar.forward([1,0,0]),Ee.receiver,Ee.mounts,Ee.indexAngle,Ie]);if(ge!==H){if(Gu(c),B=be.planar?{H:Math.hypot(Be,D/2,be.separation+be.thickness)+Ee.lift,center:[0,0,0],parts:[]}:Mf(ku(Ee.lib,be,Ee.gap,Ee.post+Ee.lift,0,Ee.lat,!1,Ee.indexAngle),be,Le,Ee.polar,Ee.lat),!be.planar&&y&&Ee.mounts){try{Sf(Ee.lib,B,y)}catch(ce){B.mountError=ce.message}B.mounts?.length!==2&&(y.warning="Apoyos incompletos. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.")}for(let ce of B.parts){let $=new Pn;$.setAttribute("position",new cn(ce.mesh.vertices.flat(),3)),$.setIndex(ce.mesh.faces.flat());let le=$.toNonIndexed();le.computeVertexNormals(),$.dispose();let Me={Lat\u00F3n:Pe,Aluminio:2372408,"Resina opaca":2372408,Bronce:11959875,Acero:11188412}[ce.material]||Oe;Ka(c,le,Hu(Me),ce.dir.map(Te=>Ie?Te*9:0))}H=ge}let Ye=ai([0,B.H+8,0]);c.position.copy(Ye),q=Ye.clone().add(ai(B.center));let Ae=q.y;if(l.position.copy(q),p&&(p.position.copy(q),Ie&&(p.position.z+=Be*2)),be.planar){let ce=l.children[0].geometry,$=ce.attributes.position;if(ce.userData.expanded!==Ie){let le=ce.userData.assembled;for(let Me=1;Me<le.length;Me+=3)$.array[Me]=le[Me]+(Ie&&le[Me]>be.separation/2+be.thickness/2?Be*.7:0);$.needsUpdate=!0,ce.computeBoundingSphere(),ce.userData.expanded=Ie}}else Ie&&l.position.addScaledVector(M[0],10);if(o.position.copy(ai(Le.world)).multiplyScalar(200),o.intensity=Le.alt>0?3.5:0,e.updateMatrixWorld(!0),Ce=[...l.children,...c.children].map(Y_),p){let ce=p.geometry.attributes.position.clone().applyMatrix4(p.matrixWorld).array;Ce.push({points:ce,indices:p.geometry.index.array,color:g.color,wall:!0}),Tf(y,Ce,Le,q,h,Ee.fast),f.needsUpdate=!0}let ze=ai(Le.world),pt=ce=>ce.clone().addScaledVector(ze,-ce.y/ze.y);W=Le.alt>.5?pt(q):new j;let xe=new si;for(let ce of[q,W,new j,Ye])xe.expandByPoint(ce);let Fe=new si;for(let ce of[-D/2,D/2])for(let $ of[-Be,Be]){let le=q.clone().addScaledVector(M[0],ce).addScaledVector(M[2],$);xe.expandByPoint(le),xe.expandByPoint(le.clone().addScaledVector(M[1],Be)),Le.alt>2&&Fe.expandByPoint(pt(le))}Le.alt>2&&xe.union(Fe),ie=xe.getCenter(new j);let nt=xe.getSize(new j);if(de=Math.max(nt.x,nt.z,nt.y,D)*1.09,ue==="detail"&&(ie=q.clone().addScaledVector(M[1],Be*.4),de=D*1.1),ue==="shadow"&&Le.alt>2){ie=W.clone();let ce=Fe.getSize(new j);de=Math.max(ce.x,ce.z,Be*2)*1.12}if(pe=ie.clone(),pe.y=0,oe=de*2.45,ue==="scene"&&(ie=q.clone().multiplyScalar(.5),de=Math.max(D*2,Ae*2),pe=ie.clone(),pe.y=0,oe=Math.max(de*3.2,...Le.references.filter(ce=>ce.alt>=12).map(ce=>2.35*(Ae+D/2+Be)/ce.world[1]))),ue==="scene"&&w&&!p&&Le.alt>0&&(pe.copy(W).multiplyScalar(.5),pe.y=0,oe=Math.max(oe,2.4*W.length()+D*2),de=Math.max(de,W.length())),ue==="scene"&&p&&(oe=Math.max(oe,Math.max(...y.vertices.map(ce=>ai(ce).length()))*3)),Ee.rays&&Le.alt>0&&!Ie){let ce=0,$=0;for(let le of be.cells){let Me=is(be,le,Le.local);if(Me.open?ce>=16:$>=5)continue;Me.open?ce++:$++;let Te=q.clone().add(ai(Le.forward([le.x,0,le.z]))),Je=Me.open&&y?.trace(Te.clone().sub(q),ze.clone().negate()),St=Je?Je.point.clone().add(q):Me.open?pt(Te):Te,Nt=Te.clone().addScaledVector(ze,Me.open?Be*2.35:Me.end/Math.max(.001,Le.local[1])),ft=new yo(new Pn().setFromPoints([Nt,St]),new Ns({color:Me.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));ft.renderOrder=5,u.add(ft),Me.open&&Ka(u,new za(.31,8,6),new oi({color:16757557}),St)}}let it=Ee.fast;T=it?Math.round(U*2/3):U,b.width!==T&&(R.dispose(),b.width=b.height=T);let Ve=it?1:7,gt=Le.alt>0?q_(Ce,Le.world,T,oe,pe.x,pe.z,Ve):null,je=E.createImageData(T,T),Mt=je.data,V=327;for(let ce=0;ce<T*T;ce++){let $=ce%T/T-.5,le=Math.floor(ce/T)/T-.5;V=V*16807%2147483647;let Me=(V/2147483647*7-3.5)*Lf((.5-Math.max(Math.abs($),Math.abs(le)))*22,0,1),Te=gt?1-gt[ce]/Ve:0,Je=(gt?1:0)+Lf((.5-Math.max(Math.abs($),Math.abs(le)))*22,0,1)*(Te-(gt?1:0)+.012*Math.sin(75*$+12*le));Mt[4*ce]=38+190*Je+Me,Mt[4*ce+1]=42+171*Je+Me,Mt[4*ce+2]=41+143*Je+Me,Mt[4*ce+3]=255}return E.putImageData(je,0,0),R.wrapS=R.wrapT=Gi,F.position.copy(pe),F.scale.set(oe,oe,1),e.background.set(Le.alt>0?14996920:2501161),R.needsUpdate=!0,mt(),{receptor:y,height:Ae,check:y&&!Ee.fast?zs(y,be,Le):null}}function mt(){if(_.visible&&[l,p,c][Y]&&_.setFromObject([l,p,c][Y]),!re||!n.clientWidth||!n.clientHeight)return;if(ue==="flat"&&y){let xe=document.getElementById("unfold");xe.width=h.width,xe.height=h.height,xe.getContext("2d").drawImage(h,0,0),xe.style.aspectRatio=y.width+"/"+y.height;return}let be=n.clientWidth,Ge=n.clientHeight,Le=be/Ge,{yaw:Ee,pitch:Be}=X,D=new j(Math.sin(Ee)*Math.cos(Be),Math.sin(Be),Math.cos(Ee)*Math.cos(Be));ue==="shadow"&&D.set(0,1,1e-5),ue==="sun"&&(D=ai(ye.world)),F.visible=ue!=="sun",t.up.set(0,1,0),ue==="shadow"&&t.up.set(...re.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(ie).addScaledVector(D,de*3),t.lookAt(ie),t.updateMatrixWorld();let M=new si,ne=new j,me=ai(ye.world),ve=xe=>M.expandByPoint(xe.clone().applyMatrix4(t.matrixWorldInverse));for(let xe of Ce.slice(0,ue==="detail"||ue==="shadow"?1:Ce.length)){let Fe=xe.points;for(let nt=0;nt<Fe.length;nt+=3)ne.fromArray(Fe,nt),ue!=="shadow"&&ve(ne),ue==="scene"&&w&&!p&&ye.alt>2&&ve(ne.clone().addScaledVector(me,-ne.y/me.y)),ue==="shadow"&&ye.alt>2&&ve(ne.addScaledVector(me,-ne.y/me.y))}if(ue==="scene"&&!p)for(let xe of w?[ye]:ye.references.slice(0,1)){if(xe.alt<=(w?0:12))continue;let Fe=ai(xe.world),nt=Ce[0].points;for(let it=0;it<nt.length;it+=3)ne.fromArray(nt,it),ve(ne.addScaledVector(Fe,-ne.y/Math.max(Fe.y,.045)))}M.isEmpty()&&ve(ie);let ge=M.getSize(new j),Ye=M.getCenter(new j),Ae=Math.max(re.radius*1.6,ge.x/Le,ge.y)*1.09/X.magnify,ze=Ye.x-X.panX*Ae/Ge,pt=Ye.y+X.panY*Ae/Ge;if(Object.assign(t,{left:ze-Ae*Le/2,right:ze+Ae*Le/2,top:pt+Ae/2,bottom:pt-Ae/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),p&&(p.visible=ue!=="shadow"),l.visible=c.visible=ue!=="shadow",u.visible=ue==="scene",i)i.setPixelRatio(X.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(be,Ge,!1),i.render(e,t);else{n.width=be,n.height=Ge;let xe=ce=>{let $=ce.project(t);return[(1+$.x)*be/2,(1-$.y)*Ge/2,$.z]},Fe=(ce,$)=>xe(pe.clone().add(new j(ce,0,$))),[nt,it]=Fe(-oe/2,-oe/2),[Ve,gt]=Fe(oe/2,-oe/2),[je,Mt]=Fe(-oe/2,oe/2);if(r.fillStyle=ye.alt>0?"#e4d5b8":"#262a29",r.fillRect(0,0,be,Ge),r.save(),r.setTransform(Ve-nt,gt-it,je-nt,Mt-it,nt,it),F.visible&&r.drawImage(b,0,0,1,1),r.restore(),ue==="shadow")return;let V=[];for(let{points:ce,indices:$,color:le,wall:Me}of Ce){let Te=[];for(let Je=0;Je<ce.length;Je+=3)Te.push(xe(new j().fromArray(ce,Je)));for(let Je=0;Je<$.length;Je+=3){let[St,Nt,ft]=[Te[$[Je]],Te[$[Je+1]],Te[$[Je+2]]];if((Nt[0]-St[0])*(ft[1]-St[1])>(ft[0]-St[0])*(Nt[1]-St[1]))continue;let nn=new Hi(...[0,1,2].map(sn=>new j().fromArray(ce,$[Je+sn]*3))).getNormal(new j);if(Me&&Je<y.inner.length*3){let sn=y.g.attributes.uv,Xn=[$[Je],$[Je+1],$[Je+2]].map(Fn=>[sn.getX(Fn)*512,(1-sn.getY(Fn))*512]);V.push([St,Nt,ft,St[2]+Nt[2]+ft[2],Xn]);continue}V.push([St,Nt,ft,St[2]+Nt[2]+ft[2],(ce===Ce[0].points?new Et(ke):le.clone()).multiplyScalar(.45+Math.max(0,nn.dot(ai(ye.world)))).getStyle()])}}for(let[ce,$,le,,Me]of V.sort((Te,Je)=>Je[3]-Te[3])){if(Array.isArray(Me)){let Xn=function(wn){let Mr=(($[wn]-ce[wn])*(nn-Je)-(le[wn]-ce[wn])*(Nt-Je))/sn,yi=((le[wn]-ce[wn])*(St-Te)-($[wn]-ce[wn])*(ft-Te))/sn;return[Mr,yi,ce[wn]-Mr*Te-yi*Je]},[[Te,Je],[St,Nt],[ft,nn]]=Me,sn=(St-Te)*(nn-Je)-(ft-Te)*(Nt-Je),Fn=Xn(0),qn=Xn(1);r.save(),r.beginPath(),r.moveTo(ce[0],ce[1]),r.lineTo($[0],$[1]),r.lineTo(le[0],le[1]),r.closePath(),r.clip(),r.setTransform(Fn[0],qn[0],Fn[1],qn[1],Fn[2],qn[2]),r.drawImage(h,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=Me,r.lineWidth=.55,r.beginPath(),r.moveTo(...ce.slice(0,2)),r.lineTo(...$.slice(0,2)),r.lineTo(...le.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let ce of u.children.filter($=>$.isLine)){let $=ce.geometry.attributes.position;r.strokeStyle=ce.material.color.getStyle(),r.beginPath();for(let le=0;le<2;le++)r.lineTo(...xe(new j().fromBufferAttribute($,le)).slice(0,2));r.stroke()}}}return{update:k,state:X,draw:mt,webgl:!!i,get kit(){return B},get receiver(){return y},surface:h}}var Qa,Uf,O=n=>document.getElementById(n),Of=n=>document.querySelector(n),Gn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Nf=n=>Math.round(n*100)+" %",$_=[[41.65,-.89,"Europe/Madrid"],[40.42,-3.7,"Europe/Madrid"],[-.18,-78.47,"America/Guayaquil"],[-34.6,-58.38,"America/Argentina/Buenos_Aires"],[-33.87,151.21,"Australia/Sydney"]],j_=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function Z_(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=j_[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function J_(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function el(n,e,t,i){if(i?.startsWith("Micro"))return bl(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,l)=>Array.from({length:e},(c,u)=>+(o[4*(l*e+u)+3]>85)))}var Yu=n=>n.map(e=>O("font").value==="Digital"?Z_(Gn(e)):O("font").value==="Typewriter"?J_(Gn(e)):el(Gn(e),31,13,O("font").value)),Ri=SunIdentity,tl=Ri.route(),Tt=tl.family==="ring"?Ri.last("digital"):tl.mode,At=tl.family==="planar",To=!1,ct=n=>Number(O(n).value),cl=new URL(".",document.currentScript.src);Ri.mount(Tt,At);O("date").value=new Date().toISOString().slice(0,10);Mh();pf();wf();Oh(O);dh(O);O("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="40" value="4" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="3" value=".1" required></label><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');O("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var nl=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),es=()=>Object.fromEntries(nl.map(n=>[n.id,n.value])),Ff=es(),il,rl;function vi(n){for(let e of nl)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var K_=["lat","lon","city","zone","date","locality","elev"],Bf=()=>(At?"planar.":"")+Tt;function kf(){il=(At?"sunmagic.planar.3.":"sunmagic.3.")+Tt;let n=Tt==="digital";vi(Ff),O("font").value=Tt==="poem"?"MicroPlus":At||Tt==="custom"?"Micro":"Digital",O("count").value=n?19:Tt==="video"?7:3,O("center").value=n?"13:00":"12:00",O("width").value=At?.24:n?.66:Tt==="calendar"?.64:.52,O("webMin").value=n&&!At?Ff.webMin:.4,O("program").value="custom",rl=es();try{vi(JSON.parse(localStorage.getItem(il))),vi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}document.body.dataset.family=At?"planar":"digital";let e={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},t=O("defaults");Ri.refresh(document.body.dataset.family,Tt,e[Tt]),t.textContent="Restaurar modelo",O("variant").parentElement.after(t),document.title=(At?"SunPlanar \xB7 ":"")+Ri.label(Tt)+" \xB7 Taller solar"}kf();function zf(){try{let n=JSON.parse(localStorage.getItem(il))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var Mn=Df(O("scene"));O("render").textContent=Mn.webgl?"WebGL 2":"Canvas 3D";var Dt,Co=0,$u=[],Ro,Qe,ci,$i,xi,zt,Ci,Sn,sl,ol,un=!1,Qt=zf(),Ji="scene",en=0,Wu="",In,Po,Kr=n=>O(n).getAttribute("aria-pressed")==="true",ti=(n,e)=>O(n).setAttribute("aria-pressed",String(e));function Ln(){clearTimeout(sl),sl=null,O("play").textContent="\u25B6 Simular"}function Gs(){cancelAnimationFrame(ol),ol=null,ti("spin",!1)}function Io(n){un=!1,Co++,Ln(),O("status").hidden=!1,O("status").textContent=n,O("scene").hidden=!ci,ci&&(O("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),O("fit").disabled=!0,O("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])O(e).disabled=!0}var Pi=()=>O("program")?.value==="dual",_r=()=>({m:Qe,mesh:ci,frames:$i,times:Pi()&&zt?[...zt.slice(0,-1),...zt.map(n=>n+360)]:zt,position:ui,target:Hs,lib:Ro,sun:In,viewer:Mn,valid:un,minute:Sn,mode:Tt,center:xi,step:Ci});mf(_r,vn,Zi,zs);var Q_=Ef(_r,Zi),eb=Sh(_r,vn),Lt,ji,Qr;function Jr(){if(O("sequenceData").value)return JSON.parse(O("sequenceData").value);let n=O("date").value,e=n.slice(0,4),t=ct("count"),i=parseInt(O("interval").value),r=Array.from({length:t},(o,a)=>O("center").valueAsNumber/6e4+(a-(t-1)/2)*i),s=Tt==="digital"?Yu(r):Tt==="poem"?Oo[0].split(`
`).map(o=>el(o,48,14,"MicroPlus")):Tt==="calendar"?["-23","0","+23"].map(o=>el(o,17,5,"Micro")):Tt==="custom"?[bl("SOL",!1)]:r.map((o,a)=>Bo(Tt,0,a/Math.max(1,t-1)));return{date:n,n:t,step:i,center:O("center").value,kind:Tt==="calendar"?"point":"series",type:Tt==="digital"?"clock":"custom",preset:O("program").value,font:O("font").value,base:s,art:{},points:Tt==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:n,hour:O("center").value,duration:0}]}}function Xu(n,e=0){let t=Ui(n),i=O("font").value;O("font").value=n.font;let r=n.type==="clock"?Yu(t.map(u=>u.t+e)):n.base;O("font").value=i;let s=t.map((u,h)=>!e&&n.art[h]||r[h%r.length]),o=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,a=O("resolution").value==="native",l=a?Math.max(...s.map(u=>u[0].length)):ct("mx"),c=a?Math.max(...s.map(u=>u.length)):ct("my");if(!(l>=2&&l<=256&&c>=2&&c<=64))throw Error("Revisa la resoluci\xF3n");if(o&&s.some((u,h)=>n.texts[h]!=null&&(u.length>c||u[0].length>l)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,h)=>a||o&&n.texts[h]!=null?hh(u,l,c):Ih(u,l,c))}function ju(n){let e=qo(n,ct("lat"));O("sequenceData").value=JSON.stringify(n),O("program").value=e.point?"custom":n.preset,O("font").value=n.font,O("center").value=Gn(e.center),O("count").value=e.slots.length,O("interval").value=n.step+" min",O("designDelta").value=e.slots[0].delta.toFixed(3)}function Vf(n){un&&(Ln(),n.date!==O("date").value?(O("date").value=n.date,Sn=n.t,vn(!1)):Wn(n.t))}var yr=Uh(Bf(),Xu,async n=>{let e=es(),t=Qt;ju(n),O("date").value=Ui(n)[0].date,Qt=-1;let i=en+1;if(await vn(),en!==i)return!1;if(!un){let r=O("status").textContent;throw vi(e),Qt=t,await vn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},Vf,Jr,(n,e)=>el(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function Lo(n=!1){let e=Jr();ju(e),yr.recover(e,n)}Lo(!0);function Zu(){ji?.terminate(),ji=null,Qr?.(Error("C\xE1lculo cancelado")),Qr=null}var ei=Ml(Tt,cl,()=>{++en,Zu(),vn(!1,!0)},()=>{un&&Wn(Sn)});function tb(n){return new Promise((e,t)=>{ji??(ji=new Worker(new URL("worker.js?v=070",cl))),Qr=t,ji.onmessage=({data:i})=>{Qr=null,i.error?t(Error(i.error)):e(i.mesh)},ji.onerror=i=>{Qr=null,ji.terminate(),ji=null,t(Error(i.message||"Motor no disponible"))},ji.postMessage(n)})}async function vn(n=!0,e=!1){if(!Ro)return;O("fit").disabled=!1;let t=++en;if(Qr&&Zu(),ei.idle(),e){if(!Qa){Io("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),O("generate").disabled=!1;return}vi(Qa),Qt=Uf}Ln(),clearTimeout(Po),O("report").textContent="";try{for(let u of nl)u.removeAttribute("aria-invalid");let i=nl.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=Jr();Lt=qo(r,ct("lat")),xi=Lt.center,To=Lt.calendar,Ci=+r.step,zt=Lt.slots.map(u=>u.t);let s=zt.length;if(!Lt.point&&(s-1)*Ci>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(Lt.point&&Lt.slots.some((u,h)=>Lt.slots.slice(0,h).some(f=>Math.hypot(u.delta-f.delta,(u.t-f.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(O("tracking").value==="auto"&&(O("trim").value=(Lt.point?Lt.tilt:Ir(jt(O("date").value),(s-1)*Ci/2)).toFixed(2)),Js(O("date").value,xi,ct("lon"),O("zone").value),$i=Xu(r),Pi()){let u=Xu(r,360);$i=$i.map((h,f)=>h.map((d,g)=>[...d,0,0,...u[f][g]]))}ei.dimensions($i[0]);let o=ct("webMin"),a=O("lockD").value==="yes",l=At?{d:ct("diam"),w:ct("width")}:Nh($i[0].length,ct("diam"),ct("width"),ct("ratio"),o,a,O("lockW").value==="yes");if(a&&l.d>ct("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(l.d*100)/100+" mm o reduce filas.");a||(O("diam").value=Math.ceil(l.d*1e4)/1e4),O("width").value=Math.max(.05,l.w),ei.dimensions($i[0]);let c=JSON.stringify([o,$i,Lt.slots,Lt.point,At,ct("separation"),ct("foil"),ct("diam"),ct("width"),Ci,Qt,ct("ratio"),ct("designDelta")]);if(c!==Wu){let u=wl($i,ct("diam")/2,ct("width"),Ci,To,Qt);if(At)_h(u,Lt,ct("separation"),ct("foil"),o);else{Lt.point?Dh(u,Lt):El(u,Lt.slots[0].delta,Ci),u.seasonal=To;let f=ct("ratio")/100;u.axial*=f,u.slot=Math.min(u.slot*f,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let d of u.columns)d.x*=f;for(let d of u.cells)d.x*=f;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((f,d)=>f+d.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");un=!1;for(let f of["play","save","export","generate","fit","auto","audit","minute"])O(f).disabled=!0;ei.busy(At?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((f,d)=>f+d.cuts.length,0)+" conductos");let h=await tb(u);if(t!==en)return;ci=h,Qe=u,Wu=c}for(let[u,h]of[["col",Qe.cols],["row",Qe.rows]])O(u).max=h,O(u).value=Math.max(1,Math.min(h,Math.round(ct(u))||1));Dt=yh(ct("lat"),jt(O("date").value)),O("minute").min=Dt.start,O("minute").max=Dt.end,O("rise").textContent=Dt.kind==="normal"?"\u2191 "+Gn(Dt.start):Dt.kind==="day"?"D\xEDa polar":"Noche polar",O("set").textContent=(Dt.kind==="normal"?"\u2193 ":"")+Gn(Dt.end),O("minute").disabled=O("play").disabled=!1,O("strip").replaceChildren();for(let[u,h]of _r().times.entries()){let f=document.createElement("button");f.textContent=(Lt.point?Lt.slots[u].date.slice(5)+" \xB7 ":"")+Gn(h),f.disabled=!Lt.point&&(h<Dt.start||h>Dt.end||Dt.kind==="night"),f.onclick=()=>{Ln(),Lt.point?Vf(Lt.slots[u]):Wn(h)},O("strip").append(f)}O("span").textContent=Qe.cols+" \xD7 "+Qe.rows+" celdas \xB7 "+Gn(zt[0])+" \u2013 "+Gn(zt[s-1]+(Pi()?360:0)),O("size").textContent=O("dimensions").textContent=Qe.length.toFixed(1)+" \xD7 "+(2*Qe.radius).toFixed(1)+" \xD7 "+(At?Qe.separation+Qe.thickness:Qe.radius).toFixed(2)+" mm \xB7 Tabique "+(At?Qe.web:Qe.axial-Qe.slot).toFixed(2)+" mm \xB7 "+(ci.volume/1e3).toFixed(1)+" cm\xB3",O("status").textContent="",O("status").hidden=!0,O("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])O(u).disabled=!1;if(un=!0,eb(),yr.refresh(),ei.sync(Qe),At){let u=[Qe.web<ct("wallLimit")?"tabique fino":"",Qe.width<ct("detailLimit")?"abertura peque\xF1a":"",Qe.merged?Qe.merged+" ventanas unidas":""].filter(Boolean);O("risk").textContent=u.length?"\u26A0 Revisar \xB7 "+u.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",O("buildAdvice").textContent=O("exportAdvice").textContent="Dos l\xE1minas de "+Qe.thickness+" mm. Hueco libre "+(Qe.separation-Qe.thickness).toFixed(3)+" mm. Abertura "+Qe.width+" mm. Tabique m\xEDnimo de dise\xF1o "+Qe.web.toFixed(3)+" mm. Comprueba el ancho de corte y las fugas antes de fabricar."}else fh(O,Qe);Q_(),$u=[],rb(++Co),Wn(n?zt[Lt.point?0:Math.floor(s/2)]:Sn??xi),Qa=es(),Uf=Qt;try{localStorage.setItem(il,JSON.stringify({...es(),blocked:Qt})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(K_.map(u=>[u,O(u).value]))))}catch{}}catch(i){if(t!==en)return;Io(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===en&&(ei.idle(),O("generate").disabled=!1,O("fit").disabled=!un)}}var ui=(n,e)=>Rr(ct("lat"),e,n,xi+(Pi()&&n>=720?360:0),ct("trim"),To,ct("offset")),Hs=(n,e)=>Lt.point?Lh(Lt,n,e):To?e<-11.72?0:e>11.72?2:1:Math.round((n-(Pi()&&n>=720?360:0)-zt[0])/Ci);function nb(n=!1){if(un){Ji==="flat"&&O("receiver").value==="off"&&(Ji="scene",ti("flat",!1),ti("sceneView",!0)),O("scene").hidden=!1;let e=Mn.update(Qe,ci,In,{receiver:Vu(),indexAngle:-(xi-720)/4+ct("offset"),mounts:O("mounts").value==="yes",lib:Ro,lat:ct("lat"),post:ct("post"),gap:ct("clearance"),polar:Rr(ct("lat"),0,720,xi+(Pi()&&Sn>=720?360:0),0,!1,ct("offset")),follow:Kr("follow"),view:Ji,references:[720,xi].map(t=>ui(t,jt(O("date").value))),fast:n,rays:Kr("rays"),explode:Kr("explode"),lift:ct("lift"),finish:O("finish").value});Cf(e,Ji==="flat")}}function Wn(n,e=!1){if(!un)return;Sn=n=Math.min(Dt.end,Math.max(Dt.start,Math.round(n))),O("minute").value=n;let t=O("date").value,i=jt(t);In=ui(n,i);let r=Hf(n,i),s=jn(Qe,In,r,!e);Fh(Qe,r,s,qu),O("state").textContent=ib[tr(In,s,r>=0)],ll(),Of("output").textContent=Gn(n),Pi()&&(O("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),O("civil").textContent=Js(t,n,ct("lon"),O("zone").value),O("metrics").innerHTML=["Altura "+In.alt.toFixed(1)+"\xB0","Se\xF1al "+Nf(s.signal),"Fuga "+Nf(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),O("notice").textContent=[Mn.kit&&Mn.receiver&&Mn.kit.center[1]+Mn.kit.H+8+Mn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",In.alt<=0?"Sol bajo el horizonte":In.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Qe.axial-Qe.slot<.35?"Tabiques menores de 0,35 mm":"",Kr("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",Qt>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(O("strip").children).forEach((a,l)=>a.setAttribute("aria-pressed",String(_r().times[l]===n&&(!Lt.point||l===r))));let o=O("strip").querySelector('[aria-pressed="true"]');if(o){let a=O("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}nb(e),qu()}var al=()=>Qe.cells[(ct("row")-1)*Qe.cols+ct("col")-1];function qu(){if(!un||!al())return;let n=O("cut").getContext("2d"),e=al(),t=Qe.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),At){let s=is(Qe,e,In.local);n.fillStyle="#223535";let o=560/Qe.pitch;for(let[a,l]of[[265,Qe.front],[60,Qe.back]]){n.fillRect(20,a,560,12),n.save(),n.fillStyle="#efe5cd";for(let c of l)e.x+Qe.length/2>=c.x&&e.x+Qe.length/2<=c.x+c.w&&Math.abs(c.y+c.h/2-Qe.height/2-e.z)<Qe.pitch/2&&n.fillRect(300+o*(c.y-Qe.height/2-e.z),a,c.h*o,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+o*s.end*In.local[2]/Math.max(1e-4,In.local[1]),277-217*s.end/Qe.separation),n.lineWidth=4,n.strokeStyle=s.open?"#168459":"#b65229",n.stroke(),O("probe").textContent=(In.alt<=0?"Noche":s.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+Qe.separation+" mm",O("block").textContent=Qt>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";for(let{z:s,slope:o}of Qe.columns[e.col].cuts)n.beginPath(),n.moveTo(s-Qe.width/2,0),n.lineTo(s+Qe.width/2,0),n.lineTo(s+Qe.width/2+o*t,t),n.lineTo(s-Qe.width/2+o*t,t),n.fill();n.restore();let r=is(Qe,e,In.local);n.lineWidth=3/i,n.strokeStyle=r.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+r.end*In.local[2]/Math.max(In.local[1],1e-8),r.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),O("probe").textContent=In.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",O("block").textContent=Qt>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}O("block").onclick=()=>{al()&&(Qt=Qt>=0?-1:al().id,vn(!1))};O("city").onchange=()=>{let n=$_[O("city").selectedIndex];n&&["lat","lon","zone"].forEach((e,t)=>O(e).value=n[t])};O("date").onchange=()=>vn(!1);Of("aside").onchange=n=>{if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&Tt==="digital"){let e=(ct("count")-1)*Ci/2;O("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(O("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(O("city").value="Personalizada"),["row","col"].includes(n.target.id))return qu();["count","center","interval","font"].includes(n.target.id)&&(Qt=-1),vn(["count","center","interval","program"].includes(n.target.id))}};O("align").onclick=()=>{O("tracking").value="auto",vn(!1)};O("auto").onclick=async()=>{if(Ln(),O("lockW").value==="yes"){O("notice").textContent="Libera la ranura para optimizar.";return}let n=++en,e=jt(O("date").value),t=Math.min(6,Qe.pitch*.89,Qe.pitch-ct("webMin"),Qe.radius*Math.tan(Ci*Math.PI/720)*1.32),i=-1/0,r=Qe.width;O("auto").disabled=!0,O("audit").disabled=!0,O("fit").disabled=!0;let s=Math.max(1,Math.ceil((zt[zt.length-1]-zt[0])*Qe.cells.length*zt.length/18e4));for(let o=4;o<=13;o++){if(O("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(h=>setTimeout(h,0)),n!==en)return;let a={...Qe,width:Math.max(.05,o*t/13)},l=0,c=new Set(_r().times);for(let h=zt[0];h<=zt[zt.length-1];h+=s)c.add(h);let u=Lt.point?Lt.slots:[...c].map(h=>({t:h,delta:e}));for(let{t:h,delta:f}of u){let d=jn(a,ui(h,f),Hs(h,f),!0);l+=(zt.includes(h)?3:1)*((rs(d)?1:0)+d.signal*.1-d.leak*.25)}l>i&&(i=l,r=a.width)}O("width").value=r.toFixed(3),await vn(!1),!(!un||en!==n+1)&&(O("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};O("minute").oninput=n=>{Ln(),Wn(+n.target.value,!0),clearTimeout(Po),Po=setTimeout(()=>Wn(Sn),160)};O("play").onclick=()=>{if(ti("explode",!1),clearTimeout(Po),sl){Ln(),Wn(Sn);return}Sn>=Dt.end&&Wn(Dt.start,!0),O("play").textContent="\u2161 Pausa";let n=performance.now(),e=Sn>=Dt.end?Dt.start:Sn;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*ct("speed"),n=i,e>=Dt.end){Ln(),Wn(Dt.end);return}Math.floor(e)!==Sn&&Wn(Math.floor(e),!0),sl=setTimeout(t,32)}t()};O("scene").addEventListener("pointerdown",Gs);document.addEventListener("visibilitychange",()=>{document.hidden&&(Ln(),Gs())});function br(n){Ji=n;for(let e of["sceneView","shadow","sun","detail","flat"])ti(e,(e==="sceneView"?"scene":e)===Ji);n!=="scene"&&(Gs(),ti("explode",!1),ti("rays",!1)),Mn.state.home(),Wn(Sn)}O("flat").onclick=()=>br("flat");O("follow").onclick=()=>{ti("follow",!Kr("follow")),Wn(Sn)};O("sceneView").onclick=()=>br("scene");O("detail").onclick=()=>br("detail");O("shadow").onclick=()=>br("shadow");O("sun").onclick=()=>br("sun");for(let n of["rays","explode"])O(n).onclick=()=>{Ln();let e=Kr(n);Ji!=="scene"&&br("scene"),ti(n,!e),ti(n==="rays"?"explode":"rays",!1),Wn(Sn)};O("spin").onclick=()=>{if(ol)return Gs();Ji!=="scene"&&br("scene"),ti("spin",!0);function n(){Mn.state.yaw+=.009,Mn.draw(),ol=requestAnimationFrame(n)}n()};O("reset").onclick=()=>{Gs(),ti("explode",!1),ti("rays",!1),br("scene")};for(let n of["minus","plus"])O(n).onclick=()=>{Mn.state.magnify=Math.max(.32,Math.min(8,Mn.state.magnify*(n==="plus"?1.25:.8))),Mn.draw()};O("audit").onclick=async()=>{if(Lt.point){let h=0,f=++en;for(let[d,g]of Lt.slots.entries()){if(await new Promise(p=>setTimeout(p,0)),en!==f)return;let y=ui(g.t,g.delta);y.alt>0&&rs(jn(Qe,y,d,!0))&&h++}O("report").textContent=h+" de "+Lt.slots.length+" fechas con lectura clara";return}let n=++en,e=+O("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=rs,r=_r().times,s=[],o=0,a=0,l=0;O("audit").disabled=!0,O("auto").disabled=!0,O("fit").disabled=!0;let c=()=>new Promise(h=>setTimeout(h,0));for(let h=0;h<t;h++){if(h%8===0&&(O("report").textContent="D\xEDa "+(h+1)+" de "+t,await c(),n!==en))return;let f=jt(new Date(Date.UTC(e,0,h+1)).toISOString().slice(0,10));i(jn(Qe,ui(xi,f),Hs(xi,f),!1))&&o++}let u=jt(O("date").value);for(let h=r[0];h<=r[r.length-1];h++){if(h%5===0&&(O("report").textContent="Comprobando "+Gn(h),await c(),n!==en))return;let f=i(jn(Qe,ui(h,u),Hs(h,u),!0));f||a++,r.includes(h)&&(f?l++:s.push(Gn(h)))}O("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+l+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",O("audit").disabled=!1,O("auto").disabled=!1,O("fit").disabled=!1};function Zi(n,e,t="gnomon"){if(!un)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:Tt,planar:At,releases:Di})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(At?"sunplanar-":"sun")+Tt+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}O("help").onclick=()=>{Ln(),location.href=new URL("guia.html?instrument="+Tt+(At?"&family=planar":""),cl)};O("export").onclick=()=>O("files").showModal();O("save").onclick=()=>Zi("json",JSON.stringify({mode:Tt,planar:At,version:3,releases:Di,values:es(),blocked:Qt}));O("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!un)return;let e=n.target.textContent.toLowerCase();if(e==="json")return O("save").click();if(e==="png")return Mn.draw(),(Ji==="flat"?Mn.surface:O("scene")).toBlob(r=>Zi(e,r));if(At&&["stl","step","svg"].includes(e)){let r=O("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return Zi(e,bh(Qe,r),s);let o=Al(Qe,r,Qe.thickness);return e==="step"&&o.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):Zi(e,(e==="step"?Lr:bi)(o),s)}if(e==="step"&&ci.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<ci.points.length;r+=3)t.push(Array.from(ci.points.subarray(r,r+3)));for(let r=0;r<ci.indices.length;r+=3)i.push(Array.from(ci.indices.subarray(r,r+3)));if(e==="openscad")return Zi("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");Zi(e,(e==="step"?Lr:bi)({vertices:t,faces:i}))};O("load").onchange=async n=>{let e=es(),t=Qt;try{let i=n.target.files[0];if(!i||i.size>3e6)throw Error();let r=JSON.parse(await i.text());if(r.mode!==Tt||r.version!==2&&!!r.planar!==At||![2,3].includes(r.version)||typeof r.values!="object"||(vi(rl),r.version===2&&(At?(r.values.gap&&(r.values.separation=r.values.gap),r.values.slit&&(r.values.width=r.values.slit),r.values.thickness&&(r.values.foil=r.values.thickness)):delete r.values.width,vi(rl)),r.values.designDelta||(O("designDelta").value=0),vi(r.values),Qt=Number.isInteger(r.blocked)?r.blocked:-1,Lo(),await vn(),!un))throw Error();r.version===2&&alert("Se recuperaron los par\xE1metros comunes. Conserva el archivo original para repetir un corte de la versi\xF3n 2.")}catch{vi(e),Qt=t,Lo(),await vn(),alert("Proyecto incompatible. Se conserva el dise\xF1o anterior.")}n.target.value=""};O("defaults").onclick=()=>{Ln(),yr.pause(),ei.profile(Tt,At);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(e=>O(e)).map(e=>[e,O(e).value]));vi(rl),vi(n),Kr("pan")&&O("pan").click(),Qt=-1,Lo(),vn(),O("reset").click()};O("tone").addEventListener("click",()=>{un&&ll()});var ib={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},Hf=(n,e)=>Lt.point?Hs(n,e):n<zt[0]||n>zt[zt.length-1]+(Pi()?360:0)?-1:Hs(n,e);function ll(){let n=O("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=l=>i*(l-Dt.start)/Math.max(1,Dt.end-Dt.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(zt[0]),0,s(zt[zt.length-1]+(Pi()?360:0))-s(zt[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[l,c,u,h,f]of $u)t.fillStyle=a[h],t.fillRect(s(l),109,Math.ceil(s(l+f)-s(l)),10),t.fillStyle="#81d6bc",t.fillRect(s(l),104-c*96,Math.ceil(s(l+f)-s(l)),c*96),t.fillStyle="#ff857c",u&&t.fillRect(s(l),104-u*96,Math.ceil(s(l+f)-s(l)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let l=0;l<1440;l+=120)s(l)>29&&s(l)<i-29&&t.fillText(Gn(l),s(l),145);Number.isFinite(Sn)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(Sn)),0,3,118))}async function rb(n){let e=jt(O("date").value),t=Math.max(1,Math.ceil((Dt.end-Dt.start)/350));O("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([..._r().times.filter(a=>a>=Dt.start&&a<=Dt.end),Dt.end])];for(let a=Dt.start;a<Dt.end;a+=t)i.push(a);let r=[...new Set(i)].sort((a,l)=>a-l),s=0,o=performance.now();for(let[a,l]of r.entries()){if(n!==Co)return;let c=ui(l,e),u=Hf(l,e),h=jn(Qe,c,u,!1),f=tr(c,h,u>=0);$u.push([l,h.signal,h.leak,f,(r[a+1]??l+1)-l]),f==="clear"&&s++,performance.now()-o>14&&(ll(),await new Promise(d=>setTimeout(d,10)),o=performance.now())}n===Co&&(ll(),O("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}O("curve").onclick=n=>{if(!un)return;Ln();let e=n.target.getBoundingClientRect();Wn(Dt.start+(Dt.end-Dt.start)*(n.clientX-e.left)/e.width)};O("six").hidden=Tt!=="digital";O("six").onclick=()=>{O("program").value="custom",O("center").value="13:00",O("count").value=1+360/parseInt(O("interval").value),Qt=-1,O("lockW").value!=="yes"&&(O("width").value=(.66*ct("diam")/30).toFixed(3)),O("designDelta").value=jt(O("date").value).toFixed(2),O("align").click()};O("fit").onclick=async()=>{if(!un)return;if(Lt.point||Jr().type!=="clock"||Object.keys(Jr().art).length||O("lockW").value==="yes"){O("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Pi()||O("resolution").value!=="native"||ct("webMin")){O("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Ln();let n=++en,e=jt(O("date").value),t=(zt[zt.length-1]-zt[0])/2,i=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];O("fit").disabled=!0,O("auto").disabled=O("audit").disabled=!0;try{for(let o of i){let a=Array.from({length:1+2*t/o},(c,u)=>xi-t+u*o),l=Yu(a);if(!(l.flat(2).reduce((c,u)=>c+u,0)>8500))for(let c of[...new Set(O("lockD").value==="yes"?[ct("diam")]:[18,24,30,40,ct("diam")])]){let u=wl(l,c/2,.5,o,!1,Qt);El(u,ct("designDelta"),o);let h=ct("ratio")/100;if(u.slot*=h,u.axial*=h,!(u.axial-u.slot<.35)){for(let f of O("lockW").value==="yes"?[ct("width")]:[.32,.48,.66,.72,1.05]){if(f>=u.pitch*.9)continue;u.width=f;let d=0,g=0,y=Math.ceil(a.length/13),p=0;for(let m=0;m<a.length;m+=y){let w=jn(u,ui(a[m],e),m,!1),b=rs(w);if(b&&g++,d+=Number(b)+w.signal*.3-w.leak*.45,p++,m+1<a.length){let E=jn(u,ui(a[m]+o*.35,e),m,!1);d+=.2*E.signal-.15*E.leak}}d=d/p-.003*c-.003*o,s.push({score:d,diameter:c,width:f,interval:o,count:a.length,clear:g,n:p,base:{...u},seq:a})}if(O("notice").textContent="Comparando \xD8 "+c+" mm \xB7 "+o+" min\u2026",await new Promise(f=>setTimeout(f,0)),n!==en)return}}}for(let o of s.sort((a,l)=>l.score-a.score).slice(0,4)){let a=0;for(let[c,u]of o.seq.entries()){let h=jn(o.base,ui(u,e),c,!0);if(rs(h)&&a++,c%3===0&&(O("notice").textContent="Validando finalistas \xB7 "+Gn(u),await new Promise(f=>setTimeout(f,0)),n!==en))return}let l=o.score+2*a/o.count;(!r||l>r.score)&&(r={...o,score:l,clear:a,n:o.count})}if(!r){O("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}O("diam").value=r.diameter,O("width").value=r.width,O("count").value=r.count,O("interval").value=r.interval+" min",ju({...Jr(),n:r.count,step:r.interval,preset:"custom"}),yr.recover(Jr()),await vn(!1),O("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{un&&(O("fit").disabled=O("audit").disabled=O("auto").disabled=!1)}};Rf({refresh:()=>vn(!1),save:Zi,viewer:Mn,get:()=>({m:Qe,times:zt,position:n=>ui(n,jt(O("date").value)),token:en}),stop:Ln});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=O(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=en;ei.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===en&&await t(i)}finally{r===en&&ei.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=O(n).onclick;e&&(O(n).onclick=async t=>{ei.busy(O(n).title||O(n).textContent);try{await e(t)}finally{Qr||ei.idle()}})}O("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');O("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');O("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');function Gf(){ei.profile(Tt,At),O("sheetLabel").hidden=O("laser").hidden=!At,O("files").querySelector("h2").textContent=At?"Exportar SunPlanar":"Exportar gnomon",O("sheetLabel").previousElementSibling.textContent=At?"L\xE1minas independientes":"Gnomon",O("formats").nextElementSibling.hidden=At,O("transfer").textContent="Copiar a "+(At?"SunDigital":"SunPlanar"),O("generate").textContent=At?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",O("width").closest("label").firstChild.textContent=At?"Abertura \xB7 mm":"Ranura \xB7 mm",O("six").hidden=At||Tt!=="digital",O("mounts").closest("label").hidden=At,At&&(O("mounts").value="no")}var Ao,li;O("transfer").onclick=()=>{try{let n=At?"digital":"planar",e=(At?"":"planar.")+Tt,t=yr.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;Ao={dest:n,mode:Tt,draft:t},location.hash=Ri.hash(n,Tt)}catch(n){O("pending").textContent=n.message}};function Wf(){let n=Ri.route();++en,++Co,Ln(),Gs(),yr.pause(),clearTimeout(Po),Zu(),ei.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(li)return;li=document.createElement("iframe"),li.title="SunRing",li.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",li.src="/sunring-design/?v=080",document.body.append(li);return}if(li){li.remove(),li=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(Tt=n.mode,At=n.family==="planar",Qt=-1,Qa=null,Wu="",ci=null,Qe=null,un=!1,kf(),Qt=zf(),Gf(),yr.profile(Bf()),Lo(!0),Ao?.dest===n.family&&Ao.mode===Tt)try{yr.loadDraft(Ao.draft),O("sequence").open=!0,O("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){O("pending").textContent=e.message}Ao=null,O("reset").click(),Io("Preparando "+Ri.label(n.family)+"\u2026"),vn()}addEventListener("message",n=>{if(n.origin!==location.origin||!li||n.source!==li.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=Ri.hash(e,Ri.last(e)))});addEventListener("hashchange",Wf);Gf();tl.family==="ring"&&(history.replaceState(null,"","#ring"),Wf());Io("Preparando geometr\xEDa\u2026");Pf({locateFile:()=>new URL("geometry.wasm",cl).href}).then(n=>{Ro=n,Ro.setup(),li||vn()}).catch(n=>{Io("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
