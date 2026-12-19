(()=>{var jp=Object.create;var _l=Object.defineProperty;var Zp=Object.getOwnPropertyDescriptor;var Jp=Object.getOwnPropertyNames;var Kp=Object.getPrototypeOf,Qp=Object.prototype.hasOwnProperty;var em=(n,e,t)=>e in n?_l(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var tm=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var es=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var nm=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Jp(e))!Qp.call(n,r)&&r!==t&&_l(n,r,{get:()=>e[r],enumerable:!(i=Zp(e,r))||i.enumerable});return n};var ch=(n,e,t)=>(t=n!=null?jp(Kp(n)):{},nm(e||!n||!n.__esModule?_l(t,"default",{value:n,enumerable:!0}):t,n));var uh=(n,e,t)=>em(n,typeof e!="symbol"?e+"":e,t);var Tl=es(er=>{"use strict";Object.defineProperty(er,"__esModule",{value:!0});er.loop=er.conditional=er.parse=void 0;var pm=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(o){return n(e,o,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};er.parse=pm;var mm=function(e,t){return function(i,r,s,o){t(i,r,s)&&o(i,e,r,s)}};er.conditional=mm;var gm=function(e,t){return function(i,r,s,o){for(var a=[],l=i.pos;t(i,r,s);){var c={};if(o(i,e,r,c),i.pos===l)break;l=i.pos,a.push(c)}return a}};er.loop=gm});var Cl=es(on=>{"use strict";Object.defineProperty(on,"__esModule",{value:!0});on.readBits=on.readArray=on.readUnsigned=on.readString=on.peekBytes=on.readBytes=on.peekByte=on.readByte=on.buildStream=void 0;var vm=function(e){return{data:e,pos:0}};on.buildStream=vm;var wh=function(){return function(e){return e.data[e.pos++]}};on.readByte=wh;var ym=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};on.peekByte=ym;var ko=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};on.readBytes=ko;var xm=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};on.peekBytes=xm;var _m=function(e){return function(t){return Array.from(ko(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};on.readString=_m;var bm=function(e){return function(t){var i=ko(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};on.readUnsigned=bm;var Mm=function(e,t){return function(i,r,s){for(var o=typeof t=="function"?t(i,r,s):t,a=ko(e),l=new Array(o),c=0;c<o;c++)l[c]=a(i);return l}};on.readArray=Mm;var Sm=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},wm=function(e){return function(t){for(var i=wh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(o,a){var l=e[a];return l.length?o[a]=Sm(r,l.index,l.length):o[a]=r[l.index],o},{})}};on.readBits=wm});var Eh=es(Vo=>{"use strict";Object.defineProperty(Vo,"__esModule",{value:!0});Vo.default=void 0;var tr=Tl(),St=Cl(),zo={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,o=(0,St.readByte)()(e);o!==t&&o;o=(0,St.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;i.push((0,St.readBytes)(a)(e)),s+=a;break}i.push((0,St.readBytes)(o)(e)),s+=o}for(var l=new Uint8Array(s),c=0,u=0;u<i.length;u++)l.set(i[u],c),c+=i[u].length;return l}},Em=(0,tr.conditional)({gce:[{codes:(0,St.readBytes)(2)},{byteSize:(0,St.readByte)()},{extras:(0,St.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,St.readUnsigned)(!0)},{transparentColorIndex:(0,St.readByte)()},{terminator:(0,St.readByte)()}]},function(n){var e=(0,St.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),Am=(0,tr.conditional)({image:[{code:(0,St.readByte)()},{descriptor:[{left:(0,St.readUnsigned)(!0)},{top:(0,St.readUnsigned)(!0)},{width:(0,St.readUnsigned)(!0)},{height:(0,St.readUnsigned)(!0)},{lct:(0,St.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,tr.conditional)({lct:(0,St.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,St.readByte)()},zo]}]},function(n){return(0,St.peekByte)()(n)===44}),Tm=(0,tr.conditional)({text:[{codes:(0,St.readBytes)(2)},{blockSize:(0,St.readByte)()},{preData:function(e,t,i){return(0,St.readBytes)(i.text.blockSize)(e)}},zo]},function(n){var e=(0,St.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),Cm=(0,tr.conditional)({application:[{codes:(0,St.readBytes)(2)},{blockSize:(0,St.readByte)()},{id:function(e,t,i){return(0,St.readString)(i.blockSize)(e)}},zo]},function(n){var e=(0,St.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),Rm=(0,tr.conditional)({comment:[{codes:(0,St.readBytes)(2)},zo]},function(n){var e=(0,St.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),Pm=[{header:[{signature:(0,St.readString)(3)},{version:(0,St.readString)(3)}]},{lsd:[{width:(0,St.readUnsigned)(!0)},{height:(0,St.readUnsigned)(!0)},{gct:(0,St.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,St.readByte)()},{pixelAspectRatio:(0,St.readByte)()}]},(0,tr.conditional)({gct:(0,St.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,tr.loop)([Em,Cm,Rm,Am,Tm],function(n){var e=(0,St.peekByte)()(n);return e===33||e===44})}],Im=Pm;Vo.default=Im});var Ah=es(Ho=>{"use strict";Object.defineProperty(Ho,"__esModule",{value:!0});Ho.deinterlace=void 0;var Lm=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(f,d){var g=e.slice(d*t,(d+1)*t);i.splice.apply(i,[f*t,t].concat(g))},o=[0,4,2,1],a=[8,8,4,2],l=0,c=0;c<4;c++)for(var u=o[c];u<r;u+=a[c])s(u,l),l++;return i};Ho.deinterlace=Lm});var Th=es(Go=>{"use strict";Object.defineProperty(Go,"__esModule",{value:!0});Go.lzw=void 0;var Dm=function(e,t,i){var r=4096,s=-1,o=i,a,l,c,u,h,f,d,T,g,x,L,p,O,q,b,_,m=new Array(i),w=new Array(r),M=new Array(r),E=new Array(r+1);for(p=e,l=1<<p,h=l+1,a=l+2,d=s,u=p+1,c=(1<<u)-1,g=0;g<l;g++)w[g]=0,M[g]=g;var L,T,R,O,q,_,b;for(L=T=R=O=q=_=b=0,x=0;x<o;){if(q===0){if(T<u){L+=t[b]<<T,T+=8,b++;continue}if(g=L&c,L>>=u,T-=u,g>a||g==h)break;if(g==l){u=p+1,c=(1<<u)-1,a=l+2,d=s;continue}if(d==s){E[q++]=M[g],d=g,O=g;continue}for(f=g,g==a&&(E[q++]=O,g=d);g>l;)E[q++]=M[g],g=w[g];O=M[g]&255,E[q++]=O,a<r&&(w[a]=d,M[a]=O,a++,(a&c)===0&&a<r&&(u++,c+=a)),d=f}q--,m[_++]=E[q],x++}for(x=_;x<o;x++)m[x]=0;return m};Go.lzw=Dm});var Rh=es(nr=>{"use strict";Object.defineProperty(nr,"__esModule",{value:!0});nr.decompressFrames=nr.decompressFrame=nr.parseGIF=void 0;var Um=km(Eh()),Nm=Tl(),Fm=Cl(),Om=Ah(),Bm=Th();function km(n){return n&&n.__esModule?n:{default:n}}var zm=function(e){var t=new Uint8Array(e);return(0,Nm.parse)((0,Fm.buildStream)(t),Um.default)};nr.parseGIF=zm;var Vm=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];i[s]=a[0],i[s+1]=a[1],i[s+2]=a[2],i[s+3]=o!==e.transparentIndex?255:0}return i},Ch=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,Bm.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,Om.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),i&&(a.patch=Vm(a)),a};nr.decompressFrame=Ch;var Hm=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return Ch(i,e.gct,t)})};nr.decompressFrames=Hm});var im={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},rm={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function bl(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&rm[r],o=s?5:3,a=s||im[r];if(!a)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(a,l=>Array.from({length:o},(c,u)=>+l>>o-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(o=>[...o[s],0]).slice(0,-1))}function hh(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,o)=>Array.from({length:e},(a,l)=>n[o-r]?.[l-i]||0))}function sm(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),o=[],a=u=>u.toFixed(3)+" mm";i<e-1e-8&&o.push("Tabique axial "+a(i)),r<e-1e-8&&o.push("Tabique transversal "+a(r)),s<t-1e-8&&o.push("Abertura peque\xF1a "+a(s));let l=0,c=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let h=1;h<=16;h++){let f=n.radius*h/17,d=Math.sqrt(n.radius**2-f**2),g=u.cuts.filter(x=>Math.abs((x.axialSlope||0)*f)<=n.slot/2).map(x=>x.z+f*x.slope).filter(x=>Math.abs(x)<d+n.width/2).sort((x,p)=>x-p);for(let x=1;x<g.length;x++){let p=g[x]-g[x-1]-n.width;p>1e-6&&(c++,p<e-1e-8&&l++)}}return l&&o.push("Secciones interiores bajo el l\xEDmite en "+l+" de "+c+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&o.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||o.push("Matriz sin perforaciones"),{messages:o,thin:l,axial:i,transverse:r,detail:s}}function dh(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";let e=document.createElement("details");e.id="inspection",e.innerHTML="<summary>Inspecci\xF3n de fabricaci\xF3n 3D</summary>",n("machine").before(e),e.insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function fh(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:o}=sm(e,t,i),a=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("inspection").querySelector("summary").firstChild.nodeValue="Inspecci\xF3n 3D \xB7 "+(r.length?r.length+" avisos":"sin avisos"),n("risk").textContent=a,n("buildReport").classList.toggle("warning",!!r.length);let l=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+o.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=l,n("exportAdvice").textContent=a+". "+l}var Ii={magic:"0.8.0",digital:"0.7.0",video:"0.7.0",picture:"0.7.0",poem:"0.7.0",calendar:"0.7.0",ring:"0.7.0",engine:"0.5.0",custom:"0.7.0",planar:"0.7.0",shadow:"0.1.0"};var am={planar:"Dos m\xE1scaras independientes con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},qe=n=>document.getElementById(n),lm={custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},ph=n=>lm[n]||"Sun"+n[0].toUpperCase()+n.slice(1),mh=[[/matriz|medidas/i,"El di\xE1metro fija el paso entre filas. M\xE1s filas reducen el espacio disponible. El tabique m\xEDnimo limita la abertura y puede exigir mayor di\xE1metro."],[/evaluar|diagnóstico/i,"Compara el objetivo y la luz que alcanza cada celda. El rojo identifica luz par\xE1sita y el naranja, se\xF1al insuficiente."],[/receptor/i,"El radio y la altura cambian d\xF3nde se recoge la proyecci\xF3n. Comprueba los rayos perdidos y la luz bloqueada antes de grabar."],[/mecánica/i,"Elige piezas y holguras para el montaje. Comprueba los ajustes en despiece y contrasta las medidas con una probeta."],[/secuenciador/i,"Secuencia reparte los estados alrededor de la hora central. Puntual asigna una fecha y una hora solar a cada dibujo. Aplica para perforar la matriz."],[/biblioteca|archivo/i,"Guarda los par\xE1metros antes de experimentar. Importar recupera el dise\xF1o y los dibujos. Un JSON de secuencia solo contiene el programa."],[/lugar|ubicación|sol y ubicación/i,"La latitud cambia la trayectoria. Longitud, fecha y huso horario determinan la diferencia entre hora civil y solar."],[/canal/i,"Selecciona fila y columna para examinar los t\xFAneles. Cegar una salida permite localizar su contribuci\xF3n a la imagen."],[/inscrip|trazado|grabado/i,"Ajusta l\xEDneas, textos y marcas sobre la superficie de lectura. Revisa la escala y las interferencias en el desarrollo plano."],[/óptica|aro/i,"El orificio define el haz. Una abertura grande facilita encontrarlo y ensancha el punto. La posici\xF3n estacional desplaza la lectura."]],cm=`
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
#matrix .pair,#sequence .pair{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px}#seriesFields .pair label:first-child{grid-column:span 2}#sequence :is(input,textarea,select,label){min-width:0;max-width:100%;width:100%}#matrix .pair:empty{display:none}#matrix .lock[aria-pressed=true]{background:#e8bc78!important;color:#163037!important}#pending{color:var(--gold)}#frameLabel,#rangeInfo{display:block;margin:10px 0}#matrix .actions button{font-size:21px;min-width:50px}#sequence #generate{width:100%;margin-bottom:6px}#sequence summary{cursor:pointer}
#matrix label{min-width:0}#matrix button.lock{padding:2px;min-width:31px;min-height:28px;float:right;color:var(--gold)}
#history{display:flex;flex-wrap:wrap;align-items:center}#history button{font-size:12px;min-height:34px;padding:5px;border:0;background:transparent}
`;function um(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector("aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let l=()=>r?n.querySelector("aside").offsetWidth:t.offsetHeight;function c(h,f=!0){let d=Math.round(Math.max(r?310:240,Math.min(h,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",d+"px"):t.style.setProperty("height",d+"px","important"),s.setAttribute("aria-valuenow",d),f&&localStorage.setItem(a,d)}let u=()=>{+localStorage.getItem(a)&&c(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=h=>{if(h.target!==s)return;h.preventDefault(),s.setPointerCapture(h.pointerId);let f=l(),d=r?h.clientX:h.clientY;s.onpointermove=g=>c(f+(r?d-g.clientX:g.clientY-d)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=h=>{h.key.startsWith("Arrow")&&(h.preventDefault(),c(l()+(/Left|Down/.test(h.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function Ml(n,e,t,i){let r=n==="ring",s=qe(r?"stage":"viewport"),o=qe(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:cm})),um(document.querySelector(r?".workspace":"main"),s,r?s:o),qe("reset").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 12V5a1.5 1.5 0 013 0v6-8a1.5 1.5 0 013 0v8-6a1.5 1.5 0 013 0v7-4a1.5 1.5 0 013 0v8q0 6-7 6-4 0-6-4l-4-7q1-3 5 1Z"/></svg></button>');function a(){qe("follow")?.getAttribute("aria-pressed")==="true"&&qe("follow").click()}qe("pan").onclick=()=>{let b=qe("pan").getAttribute("aria-pressed")!=="true";qe("pan").setAttribute("aria-pressed",b),o.style.cursor=b?"move":"grab",b&&a()},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let l=qe("infobox"),c=qe("working");c.querySelector("button").onclick=t;function u(b,B){l.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+B,l.querySelector("h2").textContent=b,l.querySelector("button").onclick=()=>l.close(),l.showModal()}let h=r?"guia.html":new URL("guia.html?instrument="+n,e).href;function f(){for(let b of document.querySelectorAll("aside summary,#orn summary")){if(b.querySelector(".infoBtn"))continue;let B=b.textContent.trim(),D=document.createElement("button");D.className="infoBtn",D.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v2"/></svg>',D.setAttribute("aria-label","Informaci\xF3n \xB7 "+B),D.onclick=k=>{k.preventDefault(),k.stopPropagation();let X=[...b.parentNode.querySelectorAll("label")].filter(J=>!J.closest("[hidden]")).map(J=>J.firstChild?.textContent.trim()).filter(Boolean).slice(0,6),H=mh.findIndex(([J])=>J.test(B));u(B,'<svg viewBox="0 0 300 108" fill="none" stroke="currentColor" stroke-width="2"><path d="'+(H===2?"M85 34Q150 134 215 34":H===9?"M100 48a50 43 0 1 1 100 0a50 43 0 1 1-100 0":"M100 21h100v42H100z M120 21v42M140 21v42M160 21v42M180 21v42")+'"/><path stroke-dasharray="4 4" d="M40 95H260"/><path d="M100 1L190 95" stroke-width="4"><animateTransform attributeName="transform" type="rotate" values="-20 150 51;25 150 51;-20 150 51" dur="5s" repeatCount="indefinite"/></path></svg><p></p><small></small><p><a href="'+h+'">Manual \xB7 '+ph(n)+"</a></p>"),l.querySelector("p").textContent=H===0&&document.body.dataset.family==="planar"?"Separar las l\xE1minas distancia las ventanas. Un espesor alto bloquea los rayos oblicuos. Comprueba las fugas en Diagn\xF3stico de lectura.":mh[H]?.[1]||"Ajusta los par\xE1metros y comprueba su efecto en el modelo antes de exportar.",l.querySelector("small").textContent=X.join(" \xB7 ")},b.append(D)}}f(),new MutationObserver(f).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",b=>b.target.classList.add("modified"));let d=document.createElement("div");d.id="history",(r?document.querySelector(".left"):qe("render").parentElement).append(d);function g(b){d.replaceChildren();for(let B of["magic",...b?["planar"]:[],n,...r?[]:["engine"]]){let D=document.createElement("button"),k="read."+B,X=ph(B)+" "+Ii[B];D.textContent=X+(localStorage.getItem(k)===Ii[B]?"":" \u2022"),D.onclick=()=>{localStorage.setItem(k,Ii[B]),D.textContent=X,u(X,"<p>"+(Ii[B]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+am[B]+"</p><a href='"+new URL("changelog.html#"+B,e)+"'>Historial completo</a>")},d.append(D)}}g(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(b=>b.json()).then(b=>{if(b[n]!==Ii[n]){let B=document.createElement("button");B.textContent="Actualizar a "+b[n],B.onclick=()=>location.reload(),d.append(B)}}).catch(()=>{});let x=document.createElement("a");if(x.textContent="Cuaderno de uso \xB7 PDF",x.href=h+"#pdf",r?qe("outputs").before(x):qe("files").append(x),r)return;let p=b=>qe(b).closest("label");for(let b of["finish","lockD","lockW","tracking","trim","offset","lift"])p(b).hidden=!0;qe("dial").hidden=!0;let m=document.createElement("div");m.className="pair",qe("matrix").querySelector("summary").after(m),m.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(p)),m.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let w=!1,M=!1,E=1;function L(b,B){let D=document.createElement("button");D.className="lock",D.type="button";function k(){let X=B?qe(B).value==="yes":b==="lengthMm"?w:M;D.title=(X?"Desbloquear ":"Bloquear ")+(b==="mx"?"proporciones":p(b).firstChild.textContent),D.setAttribute("aria-label",D.title),D.setAttribute("aria-pressed",X),D.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="'+(b==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3M8 16l8-8":"M5 10H19V21H5ZM8 10V7a4 4 0 018 0"+(X?"v3":"")+"M12 14v4")+'"/></svg>'}return D.onclick=X=>{X.preventDefault(),B?qe(B).value=qe(B).value==="yes"?"no":"yes":b==="lengthMm"?w=!w:(M=!M,E=+qe("mx").value/+qe("my").value),k(),B&&qe(B).dispatchEvent(new Event("change",{bubbles:!0}))},qe(b).before(D),k(),k}let T=[L("diam","lockD"),L("width","lockW"),L("lengthMm"),L("mx")];for(let b of["mx","my"])qe(b).addEventListener("change",()=>{M&&(b==="mx"?qe("my").value=Math.round(qe("mx").value/E):qe("mx").value=Math.round(qe("my").value*E))},!0);qe("lengthMm").onchange=()=>{w=!0,T[2]()},qe("ratio").step="any",qe("trim").disabled=!1;let R=qe("align").parentElement;qe("matrix").append(R);for(let[b,B]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let D=qe(b);D.hidden=!1,D.title=D.textContent,D.setAttribute("aria-label",D.title),D.textContent=B}s.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Posici\xF3n del instrumento</summary><button id="axisReset">Restaurar posici\xF3n</button><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');function O(){qe("needle").setAttribute("transform","rotate("+qe("trim").value+" 85 42)"),qe("tiltAuto").setAttribute("aria-pressed",qe("tracking").value==="auto");for(let b of["trim","offset","lift"]){let B=qe(b).value;qe(b+"Range").value=B,qe(b+"Num").textContent=B+(b==="lift"?" mm":"\xB0")+(b==="offset"?" \xB7 "+(+B*4).toFixed(1)+" min":"")}}for(let[b,B]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let D=qe(b);qe("axes").insertAdjacentHTML("beforeend","<label>"+B+' <b id="'+b+'Num"></b><input type="range" min="'+D.min+'" max="'+D.max+'" step="'+(b==="lift"?1:.1)+'" id="'+b+'Range"></label>');let k=qe(b+"Range");k.oninput=()=>{D.value=k.value,b==="trim"&&(qe("tracking").value="manual"),O(),i()},k.onchange=()=>D.dispatchEvent(new Event("change",{bubbles:!0}))}qe("axisReset").onclick=()=>{for(let b of["trim","offset","lift"])qe(b).value=qe(b).defaultValue;qe("tracking").value="auto",O(),qe("reset").click(),qe("align").click()},qe("tiltAuto").title="Ajustar la inclinaci\xF3n a la fecha",qe("tiltAuto").onclick=()=>qe("align").click(),document.querySelector("aside").prepend(qe("matrix"),qe("sequence"));let q=[qe("matrix"),qe("panel"),document.querySelector("#matrix")];q[2]=[...document.querySelectorAll("aside details")].find(b=>/Mecánica/.test(b.querySelector("summary")?.textContent))||q[0],q.forEach((b,B)=>{for(let D of["pointerenter","pointerleave"])b.addEventListener(D,()=>o.dispatchEvent(new CustomEvent("part",{detail:D==="pointerenter"?B:-1})))}),o.addEventListener("pick",b=>{let B=q[b.detail];B.open=!0,B.scrollIntoView({block:"nearest"}),B.classList.add("lit"),setTimeout(()=>B.classList.remove("lit"),1300)});let _;return{profile(b,B){n=b,h=new URL("guia.html?instrument="+n+(B?"&family=planar":""),e).href,x.href=h+"#pdf",g(B),M=w=!1;for(let D of["diam","ratio","lengthMm"])p(D).hidden=B;p("width").querySelector("button").hidden=B;for(let D of["inspection","machine","exportKit","fit","auto","reviewLimits"])qe(D).hidden=B;qe("plates").hidden=!B},dimensions(b){if(w){let B=+qe("diam").value,D=(qe("lengthMm").value-.22*B)*100*b.length/(b[0].length*B*.68*.96);if(D<45||D>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");qe("ratio").value=D}},sync(b){T.forEach(B=>B()),O(),qe("resolution").value==="native"&&(qe("mx").value=b.cols,qe("my").value=b.rows),qe("lengthMm").value=b.length.toFixed(5),qe("dims").textContent=(b.planar?b.height.toFixed(1):" \xD8 "+b.radius*2)+" \xD7 "+b.length.toFixed(1)+" mm",qe("dimensions").textContent+=" \xB7 Paso "+b.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(b.pitch-b.width).toFixed(3)+" mm"},busy(b,B=!0){c.querySelector("button").hidden=!B,clearInterval(_);let D=performance.now();c.hidden=!1;function k(){c.firstChild.textContent=b+" \xB7 "+((performance.now()-D)/1e3).toFixed(1)+" s"}k(),_=setInterval(k,200)},idle(){clearInterval(_),c.hidden=!0}}}qe("stage")&&qe("canvas")&&Ml("ring",new URL("/sunmagic/",location.href));var hm=Math.PI/180,{sin:$s,cos:js,tan:hb,atan2:db,asin:fb,max:pb,min:mb,abs:gb}=Math;function jt(n){let e=Date.parse(n+"T12:00Z"),t=new Date(e).getUTCFullYear(),i=Date.UTC(t,0,1,12),r=2*Math.PI*(e-i)/(Date.UTC(t+1,0,1,12)-i);return(.006918-.399912*js(r)+.070257*$s(r)-.006758*js(2*r)+907e-6*$s(2*r)-.002697*js(3*r)+.00148*$s(3*r))/hm}function Zs(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(n+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),l=229.18*(75e-6+.001868*js(a)-.032077*$s(a)-.014615*js(2*a)-.040849*$s(2*a)),c=new Date(o+Math.round(e-4*t-l)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(c)}var Ki=Math.PI/180,{sin:Js,cos:Ks,tan:dm,sqrt:gh,abs:Sl,min:Qs,max:Ar}=Math;function Fo(n,e,t){let i=t*Ki,r=Ks(i),s=Js(i),o=(e+1)%3,a=(e+2)%3,l=[...n];return l[o]=r*n[o]-s*n[a],l[a]=s*n[o]+r*n[a],l}function Tr(n,e,t,i,r,s=!1,o=0){let a=(t-720)/4,l=e*Ki,c=Fo(Fo([Js(l),Ks(l),0],0,-a),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+o],[2,n]],h=d=>u.reduce((g,[x,p])=>Fo(g,x,p),d),f=d=>u.reduceRight((g,[x,p])=>Fo(g,x,-p),d);return{world:c,forward:h,inverse:f,local:f(c),alt:Math.asin(Qs(1,Ar(-1,c[1])))/Ki}}function wl(n,e,t,i,r=!1,s=-1){let o=n[0].length,a=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(g=>g.length!==o||g.some(x=>x.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let l=e*1.36/o,c=l*.96,u=c*.85,h=a*c+e*.44,f=Array.from({length:a},(g,x)=>({x:(x-(a-1)/2)*c,cuts:[]})),d=[];for(let g=0;g<o;g++)for(let x=0;x<a;x++){let p=f[x],m=(g-(o-1)/2)*l,w=g*a+x;d.push({id:w,x:p.x,z:m,col:x}),w!==s&&n.forEach((M,E)=>{M[g][x]&&p.cuts.push({z:m,slope:dm((E-(n.length-1)/2)*(r?23.44:-i/4)*Ki),id:w,k:E})})}return{rows:o,cols:a,columns:f,cells:d,radius:e,width:t,slot:u,length:h,pitch:l,axial:c,frames:n,block:s}}function eo(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,l=(gh((1+o*o)*n.radius*n.radius-a*a)-o*a)/(1+o*o);if(n.directions)return fm(n,e.x+i,a,s,o,l);let c=Sl(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/Sl(s),u=0,h=[];for(let d of n.columns[e.col].cuts){let g=o-d.slope,x=d.z-a-n.width/2,p=x+n.width;if(Sl(g)<1e-10){x<=0&&p>=0&&h.push([0,l]);continue}let m=Qs(x/g,p/g),w=Ar(x/g,p/g);w>=0&&m<=l&&h.push([m,w])}h.sort((d,g)=>d[0]-g[0]);for(let[d,g]of h)if(d>u+1e-8||(u=Ar(u,g),u>=l))break;let f=Qs(l,c,u);return{open:f>=l-1e-8,end:f}}function fm(n,e,t,i,r,s){let o=[];for(let l of n.columns)for(let c of l.cuts){let u=0,h=s,f=i-c.axialSlope,d=r-c.slope,g=l.x-e,x=c.z-t;if(Math.abs(f)<1e-10){if(Math.abs(g)>n.slot/2)continue}else{let p=g/f,m=n.slot/2/Math.abs(f);if(u=Ar(u,p-m),h=Qs(h,p+m),u>h)continue}if(Math.abs(d)<1e-10){if(Math.abs(x)>n.width/2)continue}else{let p=x/d,m=n.width/2/Math.abs(d);if(u=Ar(u,p-m),h=Qs(h,p+m),u>h)continue}if(u===0&&h>=s)return{open:!0,end:s};o.push([u,h])}o.sort((l,c)=>l[0]-c[0]);let a=0;for(let[l,c]of o){if(l>a+1e-8)break;a=Ar(a,c)}return{open:a>=s-1e-8,end:a}}function vh(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,o]=e[i.k];i.slope=o/s,i.axialSlope=r/s}return n.directions=e,n}function Cr(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,o=[0,r/s,-i/s],a=[-s,t*i/s,t*r/s];return Array.from({length:e},(l,c)=>{let u=2.39996323*c,h=Math.tan(.266*Ki)*gh(c/e);return n.map((f,d)=>f+h*(o[d]*Ks(u)+a[d]*Js(u)))})}function yh(n,e,t,i=!0){let r=Cr(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,l=0,c=0,u=0,h=n.frames[t]?.flat()??[];return{flux:n.cells.map(d=>{let g=0;if(e.alt>0)for(let p of r)for(let[m,w]of s)eo(n,d,p,m*n.slot,w*n.width).open&&g++;let x=g/(r.length*s.length);return h[d.id]?(o++,a+=x,x<.25&&c++):(l=Ar(l,x),x>=.25&&u++),x}),signal:a/(o||1),leak:l,ghosts:u,lost:c}}function xh(n,e){let t=n*Ki,i=e*Ki,r=Js(t)*Js(i),s=Ks(t)*Ks(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/Ki*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function Qi(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}function Rr(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function El(n,e,t){let i=(n.frames.length-1)/2,r=Rr(e,i*t),s=n.frames.map((o,a)=>{let[l,c,u]=Tr(0,e,720+(a-i)*t,720,r).local;return u/c});for(let o of n.columns)for(let a of o.cuts)a.slope=s[a.k];return n}function Al(n,e,t){let i=[],r=[],s=new Map,o=new Map;function a(f,d){let g=f+","+d;return s.has(g)||(s.set(g,i.length),i.push([f,d,0],[f,d,t])),s.get(g)}let l=n[e],c=(f,d)=>f-d,u=[...new Set([0,n.height,...l.flatMap(f=>[f.y,f.y+f.h])])].sort(c),h=u.map(f=>[0,...l.filter(d=>d.y===f||d.y+d.h===f).flatMap(d=>[d.x,d.x+d.w]),n.length].sort(c));for(let f=1;f<u.length;f++){let d=u[f-1],g=u[f],x=[0,...l.filter(p=>p.y<=d&&p.y+p.h>=g).flatMap(p=>[p.x,p.x+p.w]),n.length].sort(c);for(let p=0;p<x.length;p+=2){let m=x[p],w=x[p+1],M=T=>h[T].filter(R=>R>=m&&R<=w).map(R=>a(R,u[T])),E=[...M(f-1),...M(f).reverse()],L=a((m+w)/2,(d+g)/2);E.forEach((T,R)=>{let O=E[(R+1)%E.length];r.push([O,T,L],[T+1,O+1,L+1]),o.delete(O+","+T)||o.set(T+","+O,[T,O])})}}for(let[f,d]of o.values())r.push([f,d,d+1],[f,d+1,f+1]);return{vertices:i,faces:r}}function xi({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,l]=s.map(d=>n[d]),c=a.map((d,g)=>d-o[g]),u=l.map((d,g)=>d-o[g]),h=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],f=Math.hypot(...h);if(!f)throw Error("Tri\xE1ngulo degenerado");for(let d of[...h.map(g=>g/f),...o,...a,...l])i.setFloat32(r,d,!0),r+=4;r+=2}return t}function Pr({vertices:n,faces:e}){let t=[];function i(E){let L="#"+(t.length+1);return t.push(L+"="+E+";"),L}let r=n.map(E=>i("CARTESIAN_POINT('',("+E.map(L=>L.toFixed(8)).join(",")+"))")),s=e.map(E=>{let L=i("POLY_LOOP('',("+E.map(H=>r[H]).join(",")+"))"),T=i("FACE_OUTER_BOUND('',"+L+",.T.)"),[R,O,q]=E.map(H=>n[H]),_=O.map((H,ne)=>H-R[ne]),b=q.map((H,ne)=>H-R[ne]),B=[_[1]*b[2]-_[2]*b[1],_[2]*b[0]-_[0]*b[2],_[0]*b[1]-_[1]*b[0]],D=H=>i("DIRECTION('',("+H.map(ne=>(ne/Math.hypot(...H)).toFixed(10)).join(",")+"))"),k=i("AXIS2_PLACEMENT_3D('',"+r[E[0]]+","+D(B)+","+D(_)+")"),X=i("PLANE('',"+k+")");return i("FACE_SURFACE('',("+T+"),"+X+",.T.)")}),o=i("CLOSED_SHELL('',("+s.join(",")+"))"),a=i("FACETED_BREP('SunMagic',"+o+")"),l=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),h=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[l,c,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),f=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+h+")"),d=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+d+")");let g=i("PRODUCT_CONTEXT('',"+d+",'mechanical')"),x=i("PRODUCT('Mask','Mask','',("+g+"))"),p=i("PRODUCT_DEFINITION_FORMATION('','',"+x+")"),m=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+d+",'design')"),w=i("PRODUCT_DEFINITION('','',"+p+","+m+")"),M=i("PRODUCT_DEFINITION_SHAPE('','',"+w+")");return i("SHAPE_DEFINITION_REPRESENTATION("+M+","+f+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}function _h(n,e,t,i,r){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");let s=e.vectors.map(({local:[p,m,w]},M)=>{if(m<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[M].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[p/m,w/m]}),o=n.width/2,a=Math.max(.4,r),l=p=>2*(o+Math.max(...s.map(m=>Math.abs(m[p])))*(t+i))+a,c=l(0),u=l(1),h=n.rows*u+4,f=n.cols*c+4;if(Math.max(f,h)>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz o intervalo.");let d=[],g=[];Object.assign(n,{planar:!0,axial:c,pitch:u,length:f,height:h,radius:h/2,slot:n.width,separation:t,thickness:i,front:d,back:g,merged:0,web:a});let x=(p,m,w,M)=>({x:p+f/2,y:m+h/2,w,h:M});for(let p of n.cells){let m=p.x=(p.col-(n.cols-1)/2)*c,w=p.z=(Math.floor(p.id/n.cols)-(n.rows-1)/2)*u;if(n.columns[p.col].x=m,p.windows=[],n.block===p.id)continue;let M=Math.floor(p.id/n.cols);for(let[E,[L,T]]of s.entries()){if(!n.frames[E][M][p.col])continue;let R=t+i/2,O=m+R*L-o-Math.abs(L)*i/2,q=m+R*L+o+Math.abs(L)*i/2,_=w+R*T-o-Math.abs(T)*i/2,b=w+R*T+o+Math.abs(T)*i/2;for(let B=0;B<p.windows.length;){let D=p.windows[B];if(D.l>q+1e-6||O>D.r+1e-6||D.lo>b+1e-6||_>D.hi+1e-6){B++;continue}O=Math.min(O,D.l),q=Math.max(q,D.r),_=Math.min(_,D.lo),b=Math.max(b,D.hi),p.windows.splice(B,1),n.merged++,B=0}p.windows.push({l:O,r:q,lo:_,hi:b})}if(p.windows.length){d.push(x(m-o,w-o,n.width,n.width));for(let E of p.windows){g.push(x(E.l,E.lo,E.r-E.l,E.hi-E.lo));for(let L of p.windows)E!==L&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,E.l-L.r,L.l-E.r),Math.max(0,E.lo-L.hi,L.lo-E.hi))))}}}if(!d.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(g.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function ts(n,e,t,i=0,r=0){if(!n.planar)return eo(n,e,t,i,r);let[s,o,a]=t,l=n.thickness,c=n.separation;if(o<=0||!e.windows.length)return{open:!1,end:0};let u=s/o,h=a/o;if(Math.max(Math.abs(i),Math.abs(r),Math.abs(i+u*l),Math.abs(r+h*l))>n.width/2)return{open:!1,end:0};let f=e.x+i+u*c,d=e.z+r+h*c,g=Math.round(f/n.axial+(n.cols-1)/2),x=Math.round(d/n.pitch+(n.rows-1)/2),p=g<0||g>=n.cols?[]:n.cells[x*n.cols+g]?.windows||[];for(let m of p)if(f>=m.l&&f<=m.r&&d>=m.lo&&d<=m.hi&&f+l*u>=m.l&&f+l*u<=m.r&&d+l*h>=m.lo&&d+l*h<=m.hi)return{open:!0,end:c+l};return{open:!1,end:c}}function qn(n,e,t,i=!0){if(!n.planar)return yh(n,e,t,i);let r=Cr(e.local,i?7:1),s=n.width*.32,o=i?[[0,0],[s,s],[-s,s],[s,-s],[-s,-s]]:[[0,0]],a=n.frames[t]?.flat()||[],l=0,c=0,u=0,h=0,f=0;return{flux:n.cells.map(g=>{let x=0;if(e.alt>0)for(let m of r)for(let[w,M]of o)ts(n,g,m,w,M).open&&x++;let p=x/(r.length*o.length);return a[g.id]?(l++,c+=p,p<.25&&f++):(u=Math.max(u,p),p>=.25&&h++),p}),signal:c/(l||1),leak:u,ghosts:h,lost:f}}function bh(n,e){return'<svg xmlns="http://www.w3.org/2000/svg" width="'+n.length+'mm" height="'+n.height+'mm" viewBox="0 0 '+n.length+" "+n.height+'"><g fill="none" stroke="black" stroke-width=".01"><rect width="'+n.length+'" height="'+n.height+'"/>'+n[e].map(t=>'<rect x="'+t.x+'" y="'+(n.height-t.y-t.h)+'" width="'+t.w+'" height="'+t.h+'"/>').join("")+"</g></svg>"}var Ie=n=>document.getElementById(n),xt=n=>Ie(n).value,Qt=n=>+xt(n),to=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",ei=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',Oo=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function Bo(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let l=(a-11.5)/8,c=(7.5-s)/8,u=Math.hypot(l,c),h=l+.85-1.7*t;return n==="video"?+[Math.abs(c-Math.abs(h)*Math.cos(i))<.13&&Math.abs(h)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(c,l))),(l*l+c*c-.26-.09*Math.sin(i))**3<l*l*c*c*c,u<.75&&Math.hypot(h,c)>.62,u<.23||Math.hypot(l-Math.cos(i),c-.7*Math.sin(i))<.19][e]:+[Math.abs(c-(.67-Math.min(Math.abs(l-.42),Math.abs(l+.6))*1.6-.2*t))<.14||Math.hypot(h,c-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([f,d])=>Math.hypot(l-f,c-d)<.1+.05*t),(u<.61||Math.abs(l)>.28&&Math.abs(l)<.57&&c<.85&&c>0&&c<Math.abs(l)*1.6)&&Math.hypot(Math.abs(l)-.27,c-.12)>.12,u<.74&&Math.hypot(l-1.8*t,c)>.65,Math.abs(l)<(.9-c)*(.35+.1*t)&&c>-.5||Math.abs(l)<.1&&c<0][e]}))}function Mh(){let n=(e,t)=>Ie(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+ei("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+to("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+ei("mx","Columnas",24,2,128,1)+ei("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",to("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),Ie("trim").closest("label").insertAdjacentHTML("afterend",to("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function Sh(n,e){Ie("resolution").onchange=()=>{xt("resolution").includes("\xD7")&&([Ie("mx").value,Ie("my").value]=xt("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||xt("lockW")==="yes"||xt("resolution")!=="native"&&(Ie("width").value=Math.max(.05,Math.min(Qt("width"),Qt("diam")*.42/Qt("my"))).toFixed(3))}for(let r of["mx","my"])Ie(r).onchange=()=>{Ie("resolution").value="Personalizada",t()};Ie("trim").onchange=()=>Ie("tracking").value="manual",Ie("scan").onclick=async()=>{let{m:r,times:s,position:o,target:a}=n(),l=Ie("yearMap").getContext("2d"),c=xt("date").slice(0,4);if(!r)return;let u=r.seasonal?[720]:s;l.fillStyle="#132422",l.fillRect(0,0,540,300),l.font="15px system-ui";for(let h=0;h<12;h++){if(n().m!==r)return;let f=jt(c+"-"+String(h+1).padStart(2,"0")+"-15");l.fillStyle="#ecd5ae",l.fillText(h+1,3,18+h*25),u.forEach((d,g)=>{let x=o(d,f),p=a(d,f),m=Qi(x,qn(r,x,p,!1),!0);l.fillStyle=x.alt<=0?"#445255":m==="clear"?"#56be94":m==="weak"?"#e8b769":"#d66954",l.fillRect(32+505*g/u.length,h*25,505/u.length-1,23)}),await new Promise(requestAnimationFrame)}},Ie("compare").onclick=()=>{let{m:r,mesh:s,position:o,times:a,target:l}=n();if(!r)return;let c=0,u=0,h=jt(xt("date")),f=r.seasonal?[720]:a;for(let g of f){let x=o(g,h),p=qn(r,x,l(g,h),!1);u+=p.signal-p.leak,c+=Qi(x,p,!0)==="clear"}let d=document.createElement("p");d.textContent=xt("date")+(r.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*r.radius+" \xD7 "+r.length.toFixed(1)+" mm \xB7 "+(s.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+c+"/"+f.length+" claras \xB7 contraste medio "+Math.round(u*100/f.length)+" %",Ie("compareRows").prepend(d),Ie("compareRows").children.length>2&&Ie("compareRows").lastChild.remove()};let i=document.createElement("script");return i.src="/sunring-design/atlas.js",i.onload=()=>{Ie("atlas").innerHTML='<svg viewBox="0 0 360 180"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64"/></svg>';let r=Ie("atlas").firstChild;function s(){r.lastChild.setAttribute("transform","translate("+(180+Qt("lon"))+" "+(90-Qt("lat"))+")")}function o(l,c,u,h){Ie("locality").value=l,Ie("lat").value=c,Ie("lon").value=u,Ie("city").value="Personalizada",Ie("elev").value=0,Ie("matches").replaceChildren();let f={ES:u<-13?"Atlantic/Canary":"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires"}[h];f&&(Ie("zone").value=f),s(),e(!1)}r.onclick=l=>{let c=new DOMPoint(l.clientX,l.clientY).matrixTransform(r.getScreenCTM().inverse());o("",(90-c.y).toFixed(4),(c.x-180).toFixed(4))};let a=l=>l.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");Ie("locality").oninput=()=>{let l=a(xt("locality").trim());if(Ie("matches").replaceChildren(),!(l.length<2))for(let[c,u,h,f]of cities.filter(d=>a(d[0]).startsWith(l)||{London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york"}[d[0]]?.startsWith(l)).slice(0,6)){let d=document.createElement("button");d.textContent=c+" \xB7 "+u,d.onclick=()=>o(c,h,f,u),Ie("matches").append(d)}},Ie("city").addEventListener("change",()=>{Ie("locality").value=xt("city"),s()});for(let l of["lat","lon"])Ie(l).addEventListener("input",s);s()},document.head.append(i),()=>{Ie("lat").dispatchEvent(new Event("input")),Ie("programHint").textContent=xt("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var Xo=ch(Rh(),1),mt=n=>document.getElementById(n),_i=n=>JSON.parse(JSON.stringify(n)),no=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Wo=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},Ih=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,o)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((o+.5)*n[0].length/e)]));function Li(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:Wo(r.hour),delta:jt(r.date)}})}let e=+n.n,t=Wo(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:jt(n.date)}))}function qo(n,e){let t=Li(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(l=>l.t))+Math.max(...t.map(l=>l.t)))/2):Wo(n.center),s=i&&t.length>1&&t.every(l=>l.t===r),o=s?0:i?t.reduce((l,c)=>l+c.delta,0)/t.length:Rr(t[0].delta,(n.n-1)*n.step/2),a=t.map(({t:l,delta:c})=>Tr(e,c,l,r,o,s));return{slots:t,point:i,calendar:s,center:r,tilt:o,vectors:a}}function Lh(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,i=a)}),r}function Dh(n,e){vh(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var Ph=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function Uh(n,e,t,i,r,s){let o=mt("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${Ph([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${Ph([5,10,15,20,30,60].map(te=>[te,te+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label>Tipograf\xEDa<select id="seqFont">${mt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map((te,le)=>'<button data-pen="'+le+'">'+te+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map((te,le)=>'<option value="'+le+'">'+te+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json"><div id="stored"></div></details>`;let l={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},c,u=0,h,f=[],d=new Set,g=60,x,p=[],m=[],w=1,M=!1,E="sunmagic.sequences",L=0,T="sunmagic.draft."+n;function R(te){mt("pending").textContent=te}function O(){M=!0;try{sessionStorage.setItem(T,JSON.stringify(c))}catch{}R("Cambios pendientes de aplicar")}function q(){for(let[le,W]of Object.entries(l))mt(le).value=c[W];let te=c.kind==="point";mt("seriesFields").hidden=te,mt("points").hidden=mt("addPoint").hidden=!te,mt("contentKind").closest("label").hidden=te,mt("preset").closest("label").hidden=c.type!=="clock",mt("points").replaceChildren(),te&&c.points.forEach((le,W)=>{let Y=document.createElement("div");Y.className="eventRow",Y.innerHTML='<button title="Seleccionar">'+(W+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[ce,ge,Fe]=Y.querySelectorAll("button");ce.onclick=()=>B(W),Y.querySelectorAll("input").forEach((Ce,Ne)=>{let ye=["date","hour","duration"][Ne];Ce.value=le[ye],Ce.onchange=()=>{le[ye]=Ne===2?+Ce.value:Ce.value,u=W,O(),D()}});function ke(Ce){if(!Ce&&c.points.length===1||Ce===2&&c.points.length>=97)return;let Ne=c.points.map((U,Ge)=>c.texts?.[Ge]);Ne.splice(W,1,...Array(Ce).fill(Ne[W])),c.texts=Object.fromEntries(Ne.map((U,Ge)=>[Ge,U]).filter(U=>U[1]));let ye=c.points.map((U,Ge)=>c.art[Ge]||f[Ge]);ye.splice(W,1,...Array(Ce).fill(ye[W])),c.points.splice(W,1,...Array.from({length:Ce},()=>_i(le))),c.art=Object.fromEntries(ye.map((U,Ge)=>[Ge,U]).filter(U=>U[1])),O(),q(),D()}ge.onclick=()=>ke(2),Fe.onclick=()=>ke(0),mt("points").append(Y)}),te&&mt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function _(te,le){let W=te.getContext("2d");W.fillStyle="#101b20",W.fillRect(0,0,te.width,te.height),W.fillStyle="#f1c783";let Y=te.width/le[0].length,ce=te.height/le.length;le.forEach((ge,Fe)=>ge.forEach((ke,Ce)=>{W.fillStyle=ke?"#f1c783":"#213537",W.fillRect(Y*Ce,ce*Fe,Y*.92,ce*.92)}))}function b(){if(!f.length)return;let te=f[u],le=Li(c)[u];_(mt("frame"),te),mt("frameLabel").textContent=u+1+" / "+f.length+" \xB7 "+le.date+" \xB7 "+no(le.t)+" \xB7 "+te[0].length+" \xD7 "+te.length+" \xB7 Declinaci\xF3n de dise\xF1o "+le.delta.toFixed(2)+"\xB0",[...mt("timeline").children].forEach((W,Y)=>{if(W.setAttribute("aria-pressed",Y===u||d.has(Y)),Y===u){_(W.firstChild,te);let ce=mt("timeline");ce.scrollLeft+=W.getBoundingClientRect().left-ce.getBoundingClientRect().left-(ce.clientWidth-W.offsetWidth)/2}})}function B(te,le=!0){f.length&&(u=(te+f.length)%f.length,b(),le&&i(Li(c)[u]))}function D(){try{let{slots:te,vectors:le}=qo(c,+mt("lat").value);f=e(c),u=Math.min(u,f.length-1),mt("rangeInfo").textContent=no(te[0].t)+" \u2013 "+no(te[te.length-1].t)+" \xB7 "+te.length+" estados"+(c.kind==="series"?" \xB7 "+c.step/4+"\xB0 entre lecturas":""),le.some(W=>W.alt<=0)&&(mt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),c.kind==="point"&&te.some((W,Y)=>te.slice(0,Y).some(ce=>Math.hypot(W.delta-ce.delta,(W.t-ce.t)/4)<.53))&&(mt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),mt("timeline").replaceChildren(),f.forEach((W,Y)=>{let ce=document.createElement("button"),ge=document.createElement("canvas");ge.width=100,ge.height=64,_(ge,W),ce.append(ge,no(te[Y].t)),ce.onclick=Fe=>{Fe.ctrlKey||Fe.shiftKey||Fe.metaKey?d.has(Y)?d.delete(Y):d.add(Y):d.clear(),B(Y)},mt("timeline").append(ce)}),b()}catch(te){f=[],R(te.message)}}function k(te,le=!1){if(X(),c=_i(te),M=!1,p=[],m=[],d.clear(),u=0,le||sessionStorage.removeItem(T),le)try{let W=sessionStorage.getItem(T);W&&(c=JSON.parse(W),M=!0)}catch{}q(),R(M?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),D()}a.addEventListener("change",te=>te.stopPropagation());for(let[te,le]of Object.entries(l))mt(te).onchange=()=>{if(c[le]=["step","n"].includes(le)?+mt(te).value:mt(te).value,le==="font")try{let W={...c.art};for(let[Y,ce]of Object.entries(c.texts||{}))W[Y]=s(ce,c.font);c.art=W}catch(W){R(W.message);return}["step","center","n","kind","type"].includes(le)&&(c.preset="custom"),le==="preset"&&c.preset!=="custom"&&(c.center=["am","dual"].includes(c.preset)?"09:00":c.preset==="pm"?"15:00":"12:00",c.step=20,c.n=c.preset==="full"?35:19),le==="kind"&&c.kind==="point"&&(c.type==="clock"&&(c.base=_i(f)),c.type="custom"),O(),q(),D()};mt("addPoint").onclick=()=>{if(c.points.length>=97)return;let te=c.points[c.points.length-1];c.points.push({...te,hour:no((Wo(te.hour)+20)%1440)}),u=c.points.length-1,O(),q(),D()},mt("prev").onclick=()=>B(u-1),mt("next").onclick=()=>B(u+1);function X(){clearInterval(h),h=null,mt("previewPlay").textContent="\u25B6 Vista previa"}mt("previewPlay").onclick=()=>{if(h)return X();h=setInterval(()=>B(u+1,!1),420),mt("previewPlay").textContent="\u2161 Pausa"};for(let te of["grow","shrink"])mt(te).onclick=()=>{mt("timeline").style.setProperty("--thumb",(g=Math.min(150,Math.max(46,g+(te==="grow"?14:-14))))+"px")};function H(){p.push(_i([c.art,c.texts||{}])),p.length>24&&p.shift(),m=[]}let ne=mt("frame"),J=mt("paintTools");ne.onkeydown=te=>{te.key==="Enter"&&(J.hidden=!1)},ne.onpointerdown=te=>{if(!f.length)return;if(X(),J.hidden){J.hidden=!1;return}ne.setPointerCapture(te.pointerId),H(),c.texts&&delete c.texts[u];let le=c.art[u]=_i(f[u]);f[u]=le;let W=Y=>{let ce=ne.getBoundingClientRect(),ge=Math.floor(le[0].length*(Y.clientX-ce.left)/ce.width),Fe=Math.floor(le.length*(Y.clientY-ce.top)/ce.height);le[Fe]?.[ge]!=null&&(le[Fe][ge]=w,b(),O())};ne.onpointermove=W,ne.onlostpointercapture=()=>ne.onpointermove=null,W(te)},J.onclick=te=>{if(!te.target.dataset.pen||!f.length)return;let le=+te.target.dataset.pen;if(le<2){w=1-le;for(let W of J.children)W.setAttribute("aria-pressed",W===te.target);return}if(le===8){J.hidden=!0;return}if(le===4){x=_i(f[u]);return}if(le===6||le===7){let W=le===6?p:m,Y=le===6?m:p;if(!W.length)return;Y.push(_i([c.art,c.texts||{}])),[c.art,c.texts]=W.pop()}else{H();for(let W of new Set([u,...d]))f[W]&&(c.texts&&delete c.texts[W],c.art[W]=le===5&&x?_i(x):f[W].map(Y=>Y.map(ce=>le===2?1-ce:le===3?0:ce)))}O(),D()};function xe(te,le){!f.length||!te.length||(H(),te.slice(0,f.length-u).forEach((W,Y)=>{c.art[u+Y]=W,c.texts??(c.texts={}),le?c.texts[u+Y]=le[Y]:delete c.texts[u+Y]}),O(),D(),te.length>f.length-u&&R("Se insertaron "+(f.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}mt("putText").onclick=()=>{try{let te=mt("caption").value.split(`
`);xe(te.map(le=>s(le,c.font)),te)}catch(te){R(te.message)}},mt("examples").onchange=te=>{if(!te.target.value)return;let le=+te.target.value;le>=10?(mt("caption").value=Oo[le-10],mt("putText").click()):xe(Array.from({length:le<5?f.length-u:1},(W,Y)=>Bo(le<5?"video":"picture",le%5,Y/Math.max(1,f.length-u-1)))),te.target.value=""},mt("importMedia").onchange=async te=>{let le=L,W=[...te.target.files];te.target.value="";let Y=document.createElement("canvas"),ce=Y.getContext("2d",{willReadFrequently:!0}),ge=[];if(!f.length)return;Y.width=f[0][0].length,Y.height=f[0].length;function Fe(Ce){if(le!==L)throw Error();ce.fillStyle="#000",ce.fillRect(0,0,Y.width,Y.height),ce.drawImage(Ce,0,0,Y.width,Y.height);let Ne=ce.getImageData(0,0,Y.width,Y.height).data;ge.push(f[0].map((ye,U)=>ye.map((Ge,Ae)=>{let Ye=4*(Ae+U*Y.width);return+(Ne[Ye]*.3+Ne[Ye+1]*.59+Ne[Ye+2]*.11>127)})))}let ke=f.length-u;try{R("Leyendo archivos\u2026");for(let Ce of W){if(ge.length>=ke)break;if(Ce.type==="image/gif"){let Ne=(0,Xo.parseGIF)(await Ce.arrayBuffer()),ye=document.createElement("canvas"),U=ye.getContext("2d");if(ye.width=Ne.lsd.width,ye.height=Ne.lsd.height,ye.width*ye.height*Ne.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let Ge of(0,Xo.decompressFrames)(Ne,!0)){let{left:Ae,top:Ye,width:$e,height:nt}=Ge.dims,je=document.createElement("canvas");je.width=$e,je.height=nt,je.getContext("2d").putImageData(new ImageData(Ge.patch,$e,nt),0,0);let I=Ge.disposalType===3?U.getImageData(0,0,ye.width,ye.height):null;if(U.drawImage(je,Ae,Ye),Fe(ye),ge.length>=ke)break;Ge.disposalType===2&&U.clearRect(Ae,Ye,$e,nt),I&&U.putImageData(I,0,0)}}else if(Ce.type.startsWith("video")){let Ne=document.createElement("video"),ye=URL.createObjectURL(Ce);try{await new Promise((Ge,Ae)=>{Ne.onloadeddata=Ge,Ne.onerror=Ae,Ne.src=ye});let U=ke-ge.length;for(let Ge=0;Ge<U;Ge++)await new Promise((Ae,Ye)=>{Ne.onseeked=Ae,Ne.onerror=Ye,Ne.currentTime=Ne.duration*(Ge+.5)/U}),Fe(Ne)}finally{URL.revokeObjectURL(ye)}}else{let Ne=await createImageBitmap(Ce);Fe(Ne),Ne.close()}}le===L&&xe(ge)}catch(Ce){le===L&&R(Ce.message||"No se pudo leer el archivo.")}};function me(te){if(Li(te),!["series","point"].includes(te.kind)||!["clock","custom"].includes(te.type)||!Array.isArray(te.points)||!te.points.length||te.points.length>97)throw Error();if(e(te),!Array.isArray(te.points)||!te.art||!Array.isArray(te.base)||!te.base.length)throw Error("Formato incompatible");k(te),O()}function Re(){let te=JSON.parse(localStorage.getItem(E)||"[]");return mt("stored").replaceChildren(),te.forEach((le,W)=>{let Y=document.createElement("button");Y.textContent=le.name,Y.onclick=()=>me(le.data),mt("stored").append(Y)}),te}mt("storeSeq").onclick=()=>{let te=prompt("Nombre de la secuencia");if(te)try{localStorage.setItem(E,JSON.stringify([{name:te,data:c},...Re().filter(le=>le.name!==te)])),Re()}catch{R("Sin espacio. Exporta el JSON.")}},mt("downloadSeq").onclick=()=>{let te=document.createElement("a");te.href=URL.createObjectURL(new Blob([JSON.stringify(c)],{type:"application/json"})),te.download="secuencia-solar.json",te.click(),setTimeout(()=>URL.revokeObjectURL(te.href),3e3)},mt("loadSeq").onchange=async te=>{try{me(JSON.parse(await te.target.files[0].text()))}catch{R("Secuencia incompatible.")}te.target.value=""};try{Re()}catch{}return mt("discard").onclick=()=>{X(),sessionStorage.removeItem(T),k(r())},mt("generate").onclick=async()=>{X();let te=L;try{Li(c);let le=JSON.stringify(c);R("Calculando geometr\xEDa\u2026");let W=await t(_i(c));if(te!==L)return;W&&JSON.stringify(c)===le?(M=!1,sessionStorage.removeItem(T),R("Modelo actualizado.")):R("Revisa los cambios pendientes.")}catch(le){R(le.message)}},{recover:k,refresh:D,pause:X,loadDraft:me,snapshot(){return Li(c),e(c),_i(c)},profile(te){L++,X(),T="sunmagic.draft."+te,x=null,J.hidden=!0}}}var ns=n=>Qi({alt:1},n,!0)==="clear";function Nh(n,e,t,i,r,s,o){let a=.68/n,l=a*.96*i/100;if(r>0){let c=Math.max((r+.05)/a,(r+.05)/l);if(e=Math.max(e,o?(t+r)/a:0,c),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function Fh(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let o=294/n.cols,a=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let l=n.frames[e]?.flat()||[];t.flux.forEach((c,u)=>{let h=10+u%n.cols*o,f=40+Math.floor(u/n.cols)*a;s.fillStyle=l[u]?"#f5da99":"#283537",s.fillRect(h,f,o*.92,a*.92),s.fillStyle=l[u]?c<.25?"#eb995e":"#72d9c3":c>=.25?"#ff6576":"#283537",s.fillRect(h+309,f,o*.92,a*.92)}),r.onclick=c=>{let u=r.getBoundingClientRect(),h=Math.floor(((c.clientX-u.left)*620/u.width%309-10)/o),f=Math.floor(((c.clientY-u.top)*r.height/u.height-40)/a);if(h<0||f<0||h>=n.cols||f>=n.rows)return;let d=document.getElementById("col");d.value=h+1,document.getElementById("row").value=f+1,d.closest("details").open=!0,i(),d.scrollIntoView({block:"center"})}}function Oh(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div><div id="motion"></div></div>'),n("viewport").prepend(n("scene"));for(let o of["plus","minus","reset"])n("lens").append(n(o));for(let o of["spin","rays","explode"])n("motion").append(n(o));n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=n("receiver").value==="flat"};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var Gm=0,Bh=1,Wm=2;var Gd=1,Xm=2,Bi=3,dr=0,Cn=1,Nn=2,ur=0,ys=1,kh=2,zh=3,Vh=4,qm=5,Br=100,Ym=101,$m=102,jm=103,Zm=104,Jm=200,Km=201,Qm=202,eg=203,cc=204,uc=205,tg=206,ng=207,ig=208,rg=209,sg=210,og=211,ag=212,lg=213,cg=214,hc=0,dc=1,fc=2,Ms=3,pc=4,mc=5,gc=6,vc=7,Wd=0,ug=1,hg=2,hr=0,dg=1,fg=2,pg=3,Au=4,mg=5,gg=6,vg=7;var Xd=300,Ss=301,ws=302,yc=303,xc=304,qa=306,_c=1e3,Vi=1001,bc=1002,ni=1003,yg=1004;var Yo=1005;var di=1006,Rl=1007;var zr=1008;var Wi=1009,qd=1010,Yd=1011,po=1012,Tu=1013,Vr=1014,Hi=1015,Mo=1016,Cu=1017,Ru=1018,Es=1020,$d=35902,jd=1021,Zd=1022,fi=1023,Jd=1024,Kd=1025,xs=1026,As=1027,Qd=1028,Pu=1029,ef=1030,Iu=1031;var Lu=1033,ya=33776,xa=33777,_a=33778,ba=33779,Mc=35840,Sc=35841,wc=35842,Ec=35843,Ac=36196,Tc=37492,Cc=37496,Rc=37808,Pc=37809,Ic=37810,Lc=37811,Dc=37812,Uc=37813,Nc=37814,Fc=37815,Oc=37816,Bc=37817,kc=37818,zc=37819,Vc=37820,Hc=37821,Ma=36492,Gc=36494,Wc=36495,tf=36283,Xc=36284,qc=36285,Yc=36286;var wa=2300,$c=2301,Pl=2302,Hh=2400,Gh=2401,Wh=2402;var xg=3200,_g=3201;var nf=0,bg=1,cr="",jn="srgb",gr="srgb-linear",Du="display-p3",Ya="display-p3-linear",Ea="linear",Yt="srgb",Aa="rec709",Ta="p3";var is=7680;var Xh=519,Mg=512,Sg=513,wg=514,rf=515,Eg=516,Ag=517,Tg=518,Cg=519,qh=35044;var Yh="300 es",Gi=2e3,Ca=2001,fr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,jc=180/Math.PI;function So(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function kn(n,e,t){return Math.max(e,Math.min(t,n))}function Rg(n,e){return(n%e+e)%e}function Ll(n,e,t){return(1-t)*n+t*e}function io(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Bn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Rt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=r[0],p=r[3],m=r[6],w=r[1],M=r[4],E=r[7],L=r[2],T=r[5],R=r[8];return s[0]=o*x+a*w+l*L,s[3]=o*p+a*M+l*T,s[6]=o*m+a*E+l*R,s[1]=c*x+u*w+h*L,s[4]=c*p+u*M+h*T,s[7]=c*m+u*E+h*R,s[2]=f*x+d*w+g*L,s[5]=f*p+d*M+g*T,s[8]=f*m+d*E+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new bt;function sf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pg(){let n=Ra("canvas");return n.style.display="block",n}var $h={};function Sa(n){n in $h||($h[n]=!0,console.warn(n))}function Ig(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Lg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var jh=new bt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Zh=new bt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ro={[gr]:{transfer:Ea,primaries:Aa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[jn]:{transfer:Yt,primaries:Aa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ya]:{transfer:Ea,primaries:Ta,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Zh),fromReference:n=>n.applyMatrix3(jh)},[Du]:{transfer:Yt,primaries:Ta,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Zh),fromReference:n=>n.applyMatrix3(jh).convertLinearToSRGB()}},Ug=new Set([gr,Ya]),Ft={enabled:!0,_workingColorSpace:gr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Ug.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=ro[e].toReference,r=ro[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return ro[n].primaries},getTransfer:function(n){return n===cr?Ea:ro[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(ro[e].luminanceCoefficients)}};function _s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ul(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rs,Zc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{rs===void 0&&(rs=Ra("canvas")),rs.width=e.width,rs.height=e.height;let i=rs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=rs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_s(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_s(t[i]/255)*255):t[i]=_s(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ng=0,Pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Nl(r[o].image)):s.push(Nl(r[o]))}else s=Nl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fg=0,Zn=class n extends fr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Vi,r=Vi,s=di,o=zr,a=fi,l=Wi,c=n.DEFAULT_ANISOTROPY,u=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=So(),this.name="",this.source=new Pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _c:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _c:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=Xd;Zn.DEFAULT_ANISOTROPY=1;var Vt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,E=(d+1)/2,L=(m+1)/2,T=(u+f)/4,R=(h+x)/4,O=(g+p)/4;return M>E&&M>L?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=T/i,s=R/i):E>L?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=T/r,s=O/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=R/s,r=O/s),this.set(i,r,s,t),this}let w=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(h-x)/w,this.z=(f-u)/w,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends fr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Zn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Pa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class extends Jc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ia=class extends Zn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends Zn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let p=1-a,m=l*f+c*d+u*g+h*x,w=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let L=Math.sqrt(M),T=Math.atan2(L,m*w);p=Math.sin(p*T)/L,a=Math.sin(a*T)/L}let E=a*w;if(l=l*p+f*E,c=c*p+d*E,u=u*p+g*E,h=h*p+x*E,p===1-a){let L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new $,Jh=new pr,ii=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ci):ci.fromBufferAttribute(s,o),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$o.copy(i.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(so),jo.subVectors(this.max,so),ss.subVectors(e.a,so),os.subVectors(e.b,so),as.subVectors(e.c,so),ir.subVectors(os,ss),rr.subVectors(as,os),Ir.subVectors(ss,as);let t=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-Ir.z,Ir.y,ir.z,0,-ir.x,rr.z,0,-rr.x,Ir.z,0,-Ir.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-Ir.y,Ir.x,0];return!Ol(t,ss,os,as,jo)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,ss,os,as,jo))?!1:(Zo.crossVectors(ir,rr),t=[Zo.x,Zo.y,Zo.z],Ol(t,ss,os,as,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Di=[new $,new $,new $,new $,new $,new $,new $,new $],ci=new $,$o=new ii,ss=new $,os=new $,as=new $,ir=new $,rr=new $,Ir=new $,so=new $,jo=new $,Zo=new $,Lr=new $;function Ol(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Lr.fromArray(n,s);let a=r.x*Math.abs(Lr.x)+r.y*Math.abs(Lr.y)+r.z*Math.abs(Lr.z),l=e.dot(Lr),c=t.dot(Lr),u=i.dot(Lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Og=new ii,oo=new $,Bl=new $,Ts=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Og.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(oo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(Bl)),this.expandByPoint(oo.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ui=new $,kl=new $,Jo=new $,sr=new $,zl=new $,Ko=new $,Vl=new $,mo=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){kl.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),sr.copy(this.origin).sub(kl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Jo),a=sr.dot(this.direction),l=-sr.dot(Jo),c=sr.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(kl).addScaledVector(Jo,f),d}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let i=Ui.dot(this.direction),r=Ui.dot(Ui)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,r,s){zl.subVectors(t,e),Ko.subVectors(i,e),Vl.crossVectors(zl,Ko);let o=this.direction.dot(Vl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;sr.subVectors(this.origin,e);let l=a*this.direction.dot(Ko.crossVectors(sr,Ko));if(l<0)return null;let c=a*this.direction.dot(zl.cross(sr));if(c<0||l+c>o)return null;let u=-a*sr.dot(Vl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class n{constructor(e,t,i,r,s,o,a,l,c,u,h,f,d,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,d,g,x,p)}set(e,t,i,r,s,o,a,l,c,u,h,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/ls.setFromMatrixColumn(e,0).length(),s=1/ls.setFromMatrixColumn(e,1).length(),o=1/ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bg,e,kg)}lookAt(e,t,i){let r=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),or.crossVectors(i,Yn),or.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),or.crossVectors(i,Yn)),or.normalize(),Qo.crossVectors(Yn,or),r[0]=or.x,r[4]=Qo.x,r[8]=Yn.x,r[1]=or.y,r[5]=Qo.y,r[9]=Yn.y,r[2]=or.z,r[6]=Qo.z,r[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],w=i[3],M=i[7],E=i[11],L=i[15],T=r[0],R=r[4],O=r[8],q=r[12],_=r[1],b=r[5],B=r[9],D=r[13],k=r[2],X=r[6],H=r[10],ne=r[14],J=r[3],xe=r[7],me=r[11],Re=r[15];return s[0]=o*T+a*_+l*k+c*J,s[4]=o*R+a*b+l*X+c*xe,s[8]=o*O+a*B+l*H+c*me,s[12]=o*q+a*D+l*ne+c*Re,s[1]=u*T+h*_+f*k+d*J,s[5]=u*R+h*b+f*X+d*xe,s[9]=u*O+h*B+f*H+d*me,s[13]=u*q+h*D+f*ne+d*Re,s[2]=g*T+x*_+p*k+m*J,s[6]=g*R+x*b+p*X+m*xe,s[10]=g*O+x*B+p*H+m*me,s[14]=g*q+x*D+p*ne+m*Re,s[3]=w*T+M*_+E*k+L*J,s[7]=w*R+M*b+E*X+L*xe,s[11]=w*O+M*B+E*H+L*me,s[15]=w*q+M*D+E*ne+L*Re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+s*l*h-r*c*h-s*a*f+i*c*f+r*a*d-i*l*d)+x*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+p*(+t*c*h-t*a*d-s*o*h+i*o*d+s*a*u-i*c*u)+m*(-r*a*u-t*l*h+t*a*f+r*o*h-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],w=h*p*c-x*f*c+x*l*d-a*p*d-h*l*m+a*f*m,M=g*f*c-u*p*c-g*l*d+o*p*d+u*l*m-o*f*m,E=u*x*c-g*h*c+g*a*d-o*x*d-u*a*m+o*h*m,L=g*h*l-u*x*l-g*a*f+o*x*f+u*a*p-o*h*p,T=t*w+i*M+r*E+s*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=w*R,e[1]=(x*f*s-h*p*s-x*r*d+i*p*d+h*r*m-i*f*m)*R,e[2]=(a*p*s-x*l*s+x*r*c-i*p*c-a*r*m+i*l*m)*R,e[3]=(h*l*s-a*f*s-h*r*c+i*f*c+a*r*d-i*l*d)*R,e[4]=M*R,e[5]=(u*p*s-g*f*s+g*r*d-t*p*d-u*r*m+t*f*m)*R,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*m-t*l*m)*R,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*d+t*l*d)*R,e[8]=E*R,e[9]=(g*h*s-u*x*s-g*i*d+t*x*d+u*i*m-t*h*m)*R,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*m+t*a*m)*R,e[11]=(u*a*s-o*h*s-u*i*c+t*h*c+o*i*d-t*a*d)*R,e[12]=L*R,e[13]=(u*x*r-g*h*r+g*i*f-t*x*f-u*i*p+t*h*p)*R,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*p-t*a*p)*R,e[15]=(o*h*r-u*a*r+u*i*l-t*h*l-o*i*f+t*a*f)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,x=o*u,p=o*h,m=a*h,w=l*c,M=l*u,E=l*h,L=i.x,T=i.y,R=i.z;return r[0]=(1-(x+m))*L,r[1]=(d+E)*L,r[2]=(g-M)*L,r[3]=0,r[4]=(d-E)*T,r[5]=(1-(f+m))*T,r[6]=(p+w)*T,r[7]=0,r[8]=(g+M)*R,r[9]=(p-w)*R,r[10]=(1-(f+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=ls.set(r[0],r[1],r[2]).length(),o=ls.set(r[4],r[5],r[6]).length(),a=ls.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ui.copy(this);let c=1/s,u=1/o,h=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,t.setFromRotationMatrix(ui),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Gi){let l=this.elements,c=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),d,g;if(a===Gi)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ca)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Gi){let l=this.elements,c=1/(t-e),u=1/(i-r),h=1/(o-s),f=(t+e)*c,d=(i+r)*u,g,x;if(a===Gi)g=(o+s)*h,x=-2*h;else if(a===Ca)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ls=new $,ui=new qt,Bg=new $(0,0,0),kg=new $(1,1,1),or=new $,Qo=new $,Yn=new $,Kh=new qt,Qh=new pr,Si=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(kn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(kn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-kn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(kn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-kn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zg=0,ed=new $,cs=new pr,Ni=new qt,ea=new $,ao=new $,Vg=new $,Hg=new pr,td=new $(1,0,0),nd=new $(0,1,0),id=new $(0,0,1),rd={type:"added"},Gg={type:"removed"},us={type:"childadded",child:null},Hl={type:"childremoved",child:null},Rn=class n extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new $,t=new Si,i=new pr,r=new $(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qt},normalMatrix:{value:new bt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(td,e)}rotateY(e){return this.rotateOnAxis(nd,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,t){return ed.copy(e).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(td,e)}translateY(e){return this.translateOnAxis(nd,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ea.copy(e):ea.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ao,ea,this.up):Ni.lookAt(ea,ao,this.up),this.quaternion.setFromRotationMatrix(Ni),r&&(Ni.extractRotation(r.matrixWorld),cs.setFromRotationMatrix(Ni),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rd),us.child=e,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rd),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,Vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,Hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Rn.DEFAULT_UP=new $(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new $,Fi=new $,Gl=new $,Oi=new $,hs=new $,ds=new $,sd=new $,Wl=new $,Xl=new $,ql=new $,Yl=new Vt,$l=new Vt,jl=new Vt,zi=class n{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),hi.subVectors(e,t),r.cross(hi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){hi.subVectors(r,t),Fi.subVectors(i,t),Gl.subVectors(e,t);let o=hi.dot(hi),a=hi.dot(Fi),l=hi.dot(Gl),c=Fi.dot(Fi),u=Fi.dot(Gl),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Yl.setScalar(0),$l.setScalar(0),jl.setScalar(0),Yl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,i),jl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Yl,s.x),o.addScaledVector($l,s.y),o.addScaledVector(jl,s.z),o}static isFrontFacing(e,t,i,r){return hi.subVectors(i,t),Fi.subVectors(e,t),hi.cross(Fi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),hi.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;hs.subVectors(r,i),ds.subVectors(s,i),Wl.subVectors(e,i);let l=hs.dot(Wl),c=ds.dot(Wl);if(l<=0&&c<=0)return t.copy(i);Xl.subVectors(e,r);let u=hs.dot(Xl),h=ds.dot(Xl);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(hs,o);ql.subVectors(e,s);let d=hs.dot(ql),g=ds.dot(ql);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(ds,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return sd.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(sd,a);let m=1/(p+x+f);return o=x*m,a=f*m,t.copy(i).addScaledVector(hs,o).addScaledVector(ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},ta={h:0,s:0,l:0};function Zl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var wt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ft.workingColorSpace){if(e=Rg(e,1),t=kn(t,0,1),i=kn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Zl(o,s,e+1/3),this.g=Zl(o,s,e),this.b=Zl(o,s,e-1/3)}return Ft.toWorkingColorSpace(this,r),this}setStyle(e,t=jn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jn){let i=of[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=Ul(e.r),this.g=Ul(e.g),this.b=Ul(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return Ft.fromWorkingColorSpace(Tn.copy(this),e),Math.round(kn(Tn.r*255,0,255))*65536+Math.round(kn(Tn.g*255,0,255))*256+Math.round(kn(Tn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(Tn.copy(this),t);let i=Tn.r,r=Tn.g,s=Tn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=jn){Ft.fromWorkingColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,r=Tn.b;return e!==jn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ar),this.setHSL(ar.h+e,ar.s+t,ar.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ar),e.getHSL(ta);let i=Ll(ar.h,ta.h,t),r=Ll(ar.s,ta.s,t),s=Ll(ar.l,ta.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new wt;wt.NAMES=of;var Wg=0,mr=class extends fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=So(),this.name="",this.type="Material",this.blending=ys,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=uc,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==dr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==cc&&(i.blendSrc=this.blendSrc),this.blendDst!==uc&&(i.blendDst=this.blendDst),this.blendEquation!==Br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ri=class extends mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var an=new $,na=new Rt,bn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qh,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=io(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=io(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=io(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=io(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=io(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),i=Bn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),i=Bn(i,this.array),r=Bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),i=Bn(i,this.array),r=Bn(r,this.array),s=Bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qh&&(e.usage=this.usage),e}};var La=class extends bn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Da=class extends bn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ln=class extends bn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Xg=0,ti=new qt,Jl=new Rn,fs=new $,$n=new ii,lo=new ii,gn=new $,Pn=class n extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sf(e)?Da:La)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new bt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ln(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];$n.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let i=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors($n.min,lo.min),$n.expandByPoint(gn),gn.addVectors($n.max,lo.max),$n.expandByPoint(gn)):($n.expandByPoint(lo.min),$n.expandByPoint(lo.max))}$n.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)gn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(gn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)gn.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(e,c),gn.add(fs)),r=Math.max(r,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let O=0;O<i.count;O++)a[O]=new $,l[O]=new $;let c=new $,u=new $,h=new $,f=new Rt,d=new Rt,g=new Rt,x=new $,p=new $;function m(O,q,_){c.fromBufferAttribute(i,O),u.fromBufferAttribute(i,q),h.fromBufferAttribute(i,_),f.fromBufferAttribute(s,O),d.fromBufferAttribute(s,q),g.fromBufferAttribute(s,_),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let b=1/(d.x*g.y-g.x*d.y);isFinite(b)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(b),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(b),a[O].add(x),a[q].add(x),a[_].add(x),l[O].add(p),l[q].add(p),l[_].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let O=0,q=w.length;O<q;++O){let _=w[O],b=_.start,B=_.count;for(let D=b,k=b+B;D<k;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new $,E=new $,L=new $,T=new $;function R(O){L.fromBufferAttribute(r,O),T.copy(L);let q=a[O];M.copy(q),M.sub(L.multiplyScalar(L.dot(q))).normalize(),E.crossVectors(T,q);let b=E.dot(l[O])<0?-1:1;o.setXYZW(O,M.x,M.y,M.z,b)}for(let O=0,q=w.length;O<q;++O){let _=w[O],b=_.start,B=_.count;for(let D=b,k=b+B;D<k;D+=3)R(e.getX(D+0)),R(e.getX(D+1)),R(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new $,s=new $,o=new $,a=new $,l=new $,c=new $,u=new $,h=new $;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new bn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=new qt,Dr=new mo,ia=new Ts,ad=new $,ra=new $,sa=new $,oa=new $,Kl=new $,aa=new $,ld=new $,la=new $,Ot=class extends Rn{constructor(e=new Pn,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){aa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Kl.fromBufferAttribute(h,e),o?aa.addScaledVector(Kl,u):aa.addScaledVector(Kl.sub(t),u))}t.add(aa)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(s),Dr.copy(e.ray).recast(e.near),!(ia.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(ia,ad)===null||Dr.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(od.copy(s).invert(),Dr.copy(e.ray).applyMatrix4(od),!(i.boundingBox!==null&&Dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Dr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],w=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let E=w,L=M;E<L;E+=3){let T=a.getX(E),R=a.getX(E+1),O=a.getX(E+2);r=ca(this,m,e,i,c,u,h,T,R,O),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let w=a.getX(p),M=a.getX(p+1),E=a.getX(p+2);r=ca(this,o,e,i,c,u,h,w,M,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],w=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let E=w,L=M;E<L;E+=3){let T=E,R=E+1,O=E+2;r=ca(this,m,e,i,c,u,h,T,R,O),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let w=p,M=p+1,E=p+2;r=ca(this,o,e,i,c,u,h,w,M,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function qg(n,e,t,i,r,s,o,a){let l;if(e.side===Cn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===dr,a),l===null)return null;la.copy(a),la.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(la);return c<t.near||c>t.far?null:{distance:c,point:la.clone(),object:n}}function ca(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,ra),n.getVertexPosition(l,sa),n.getVertexPosition(c,oa);let u=qg(n,e,t,i,ra,sa,oa,ld);if(u){let h=new $;zi.getBarycoord(ld,ra,sa,oa,h),r&&(u.uv=zi.getInterpolatedAttribute(r,a,l,c,h,new Rt)),s&&(u.uv1=zi.getInterpolatedAttribute(s,a,l,c,h,new Rt)),o&&(u.normal=zi.getInterpolatedAttribute(o,a,l,c,h,new $),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new $,materialIndex:0};zi.getNormal(ra,sa,oa,f.normal),u.face=f,u.barycoord=h}return u}var Hr=class n extends Pn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(u,3)),this.setAttribute("uv",new ln(h,2));function g(x,p,m,w,M,E,L,T,R,O,q){let _=E/R,b=L/O,B=E/2,D=L/2,k=T/2,X=R+1,H=O+1,ne=0,J=0,xe=new $;for(let me=0;me<H;me++){let Re=me*b-D;for(let te=0;te<X;te++){let le=te*_-B;xe[x]=le*w,xe[p]=Re*M,xe[m]=k,c.push(xe.x,xe.y,xe.z),xe[x]=0,xe[p]=0,xe[m]=T>0?1:-1,u.push(xe.x,xe.y,xe.z),h.push(te/R),h.push(1-me/O),ne+=1}}for(let me=0;me<O;me++)for(let Re=0;Re<R;Re++){let te=f+Re+X*me,le=f+Re+X*(me+1),W=f+(Re+1)+X*(me+1),Y=f+(Re+1)+X*me;l.push(te,le,Y),l.push(le,W,Y),J+=6}a.addGroup(d,J,q),d+=J,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Un(n){let e={};for(let t=0;t<n.length;t++){let i=Cs(n[t]);for(let r in i)e[r]=i[r]}return e}function Yg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function af(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var $g={clone:Cs,merge:Un},jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wi=class extends mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jg,this.fragmentShader=Zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ua=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},lr=new $,cd=new Rt,ud=new Rt,zn=class extends Ua{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=jc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jc*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,cd,ud),t.subVectors(ud,cd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Il*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ps=-90,ms=1,Qc=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zn(ps,ms,e,t);r.layers=this.layers,this.add(r);let s=new zn(ps,ms,e,t);s.layers=this.layers,this.add(s);let o=new zn(ps,ms,e,t);o.layers=this.layers,this.add(o);let a=new zn(ps,ms,e,t);a.layers=this.layers,this.add(a);let l=new zn(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new zn(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Na=class extends Zn{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ss,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eu=class extends Xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Na(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:di}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hr(5,5,5),s=new wi({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:ur});s.uniforms.tEquirect.value=t;let o=new Ot(r,s),a=t.minFilter;return t.minFilter===zr&&(t.minFilter=di),new Qc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ql=new $,Jg=new $,Kg=new bt,ki=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ql.subVectors(i,t).cross(Jg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ql),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Kg.getNormalMatrix(e),r=this.coplanarPoint(Ql).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ur=new Ts,ua=new $,vo=class{constructor(e=new ki,t=new ki,i=new ki,r=new ki,s=new ki,o=new ki){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gi){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],x=r[10],p=r[11],m=r[12],w=r[13],M=r[14],E=r[15];if(i[0].setComponents(l-s,f-c,p-d,E-m).normalize(),i[1].setComponents(l+s,f+c,p+d,E+m).normalize(),i[2].setComponents(l+o,f+u,p+g,E+w).normalize(),i[3].setComponents(l-o,f-u,p-g,E-w).normalize(),i[4].setComponents(l-a,f-h,p-x,E-M).normalize(),t===Gi)i[5].setComponents(l+a,f+h,p+x,E+M).normalize();else if(t===Ca)i[5].setComponents(a,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){return Ur.center.set(0,0,0),Ur.radius=.7071067811865476,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ua.x=r.normal.x>0?e.max.x:e.min.x,ua.y=r.normal.y>0?e.max.y:e.min.y,ua.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lf(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Qg(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Rs=class n extends Pn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let w=m*f-o;for(let M=0;M<c;M++){let E=M*h-s;g.push(E,-w,0),x.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let M=w+c*m,E=w+c*(m+1),L=w+1+c*(m+1),T=w+1+c*m;d.push(M,E,T),d.push(E,L,T)}this.setIndex(d),this.setAttribute("position",new ln(g,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},e0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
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
vec3 nonPerturbedNormal = normal;`,yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xv=`#ifndef FLAT_SHADED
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
}`,ey=`uniform sampler2D t2D;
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`#ifdef ENVMAP_TYPE_CUBE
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`#include <common>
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
}`,oy=`#if DEPTH_PACKING == 3200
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
}`,ay=`#define DISTANCE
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
}`,ly=`#define DISTANCE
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`uniform float scale;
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
}`,dy=`uniform vec3 diffuse;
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
}`,fy=`#include <common>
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#define LAMBERT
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
}`,gy=`#define LAMBERT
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
}`,vy=`#define MATCAP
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
}`,yy=`#define MATCAP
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
}`,xy=`#define NORMAL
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
}`,_y=`#define NORMAL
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
}`,by=`#define PHONG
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
}`,My=`#define PHONG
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
}`,Sy=`#define STANDARD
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
}`,wy=`#define STANDARD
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
}`,Ey=`#define TOON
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
}`,Ay=`#define TOON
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
}`,Ty=`uniform float size;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Py=`uniform vec3 color;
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
}`,Iy=`uniform float rotation;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:e0,alphahash_pars_fragment:t0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:r0,alphatest_pars_fragment:s0,aomap_fragment:o0,aomap_pars_fragment:a0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:u0,beginnormal_vertex:h0,bsdfs:d0,iridescence_fragment:f0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:y0,color_fragment:x0,color_pars_fragment:_0,color_pars_vertex:b0,color_vertex:M0,common:S0,cube_uv_reflection_fragment:w0,defaultnormal_vertex:E0,displacementmap_pars_vertex:A0,displacementmap_vertex:T0,emissivemap_fragment:C0,emissivemap_pars_fragment:R0,colorspace_fragment:P0,colorspace_pars_fragment:I0,envmap_fragment:L0,envmap_common_pars_fragment:D0,envmap_pars_fragment:U0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:q0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:k0,fog_pars_fragment:z0,gradientmap_pars_fragment:V0,lightmap_pars_fragment:H0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:W0,lights_pars_begin:X0,lights_toon_fragment:Y0,lights_toon_pars_fragment:$0,lights_phong_fragment:j0,lights_phong_pars_fragment:Z0,lights_physical_fragment:J0,lights_physical_pars_fragment:K0,lights_fragment_begin:Q0,lights_fragment_maps:ev,lights_fragment_end:tv,logdepthbuf_fragment:nv,logdepthbuf_pars_fragment:iv,logdepthbuf_pars_vertex:rv,logdepthbuf_vertex:sv,map_fragment:ov,map_pars_fragment:av,map_particle_fragment:lv,map_particle_pars_fragment:cv,metalnessmap_fragment:uv,metalnessmap_pars_fragment:hv,morphinstance_vertex:dv,morphcolor_vertex:fv,morphnormal_vertex:pv,morphtarget_pars_vertex:mv,morphtarget_vertex:gv,normal_fragment_begin:vv,normal_fragment_maps:yv,normal_pars_fragment:xv,normal_pars_vertex:_v,normal_vertex:bv,normalmap_pars_fragment:Mv,clearcoat_normal_fragment_begin:Sv,clearcoat_normal_fragment_maps:wv,clearcoat_pars_fragment:Ev,iridescence_pars_fragment:Av,opaque_fragment:Tv,packing:Cv,premultiplied_alpha_fragment:Rv,project_vertex:Pv,dithering_fragment:Iv,dithering_pars_fragment:Lv,roughnessmap_fragment:Dv,roughnessmap_pars_fragment:Uv,shadowmap_pars_fragment:Nv,shadowmap_pars_vertex:Fv,shadowmap_vertex:Ov,shadowmask_pars_fragment:Bv,skinbase_vertex:kv,skinning_pars_vertex:zv,skinning_vertex:Vv,skinnormal_vertex:Hv,specularmap_fragment:Gv,specularmap_pars_fragment:Wv,tonemapping_fragment:Xv,tonemapping_pars_fragment:qv,transmission_fragment:Yv,transmission_pars_fragment:$v,uv_pars_fragment:jv,uv_pars_vertex:Zv,uv_vertex:Jv,worldpos_vertex:Kv,background_vert:Qv,background_frag:ey,backgroundCube_vert:ty,backgroundCube_frag:ny,cube_vert:iy,cube_frag:ry,depth_vert:sy,depth_frag:oy,distanceRGBA_vert:ay,distanceRGBA_frag:ly,equirect_vert:cy,equirect_frag:uy,linedashed_vert:hy,linedashed_frag:dy,meshbasic_vert:fy,meshbasic_frag:py,meshlambert_vert:my,meshlambert_frag:gy,meshmatcap_vert:vy,meshmatcap_frag:yy,meshnormal_vert:xy,meshnormal_frag:_y,meshphong_vert:by,meshphong_frag:My,meshphysical_vert:Sy,meshphysical_frag:wy,meshtoon_vert:Ey,meshtoon_frag:Ay,points_vert:Ty,points_frag:Cy,shadow_vert:Ry,shadow_frag:Py,sprite_vert:Iy,sprite_frag:Ly},Ve={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},bi={basic:{uniforms:Un([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Un([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new wt(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Un([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Un([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Un([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new wt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Un([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Un([Ve.points,Ve.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Un([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Un([Ve.common,Ve.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Un([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Un([Ve.sprite,Ve.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Un([Ve.common,Ve.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Un([Ve.lights,Ve.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};bi.physical={uniforms:Un([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var ha={r:0,b:0,g:0},Nr=new Si,Dy=new qt;function Uy(n,e,t,i,r,s,o){let a=new wt(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function x(w){let M=!1,E=g(w);E===null?m(a,l):E&&E.isColor&&(m(E,1),M=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(w,M){let E=g(M);E&&(E.isCubeTexture||E.mapping===qa)?(u===void 0&&(u=new Ot(new Hr(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:Cs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Nr.copy(M.backgroundRotation),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(Nr)),u.material.toneMapped=Ft.getTransfer(E.colorSpace)!==Yt,(h!==E||f!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ot(new Rs(2,2),new wi({name:"BackgroundMaterial",uniforms:Cs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(E.colorSpace)!==Yt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,M){w.getRGB(ha,af(n)),i.buffers.color.setClear(ha.r,ha.g,ha.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:x,addToRenderList:p}}function Ny(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(_,b,B,D,k){let X=!1,H=h(D,B,b);s!==H&&(s=H,c(s.object)),X=d(_,D,B,k),X&&g(_,D,B,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,E(_,b,B,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function h(_,b,B){let D=B.wireframe===!0,k=i[_.id];k===void 0&&(k={},i[_.id]=k);let X=k[b.id];X===void 0&&(X={},k[b.id]=X);let H=X[D];return H===void 0&&(H=f(l()),X[D]=H),H}function f(_){let b=[],B=[],D=[];for(let k=0;k<t;k++)b[k]=0,B[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:B,attributeDivisors:D,object:_,attributes:{},index:null}}function d(_,b,B,D){let k=s.attributes,X=b.attributes,H=0,ne=B.getAttributes();for(let J in ne)if(ne[J].location>=0){let me=k[J],Re=X[J];if(Re===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(Re=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(Re=_.instanceColor)),me===void 0||me.attribute!==Re||Re&&me.data!==Re.data)return!0;H++}return s.attributesNum!==H||s.index!==D}function g(_,b,B,D){let k={},X=b.attributes,H=0,ne=B.getAttributes();for(let J in ne)if(ne[J].location>=0){let me=X[J];me===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(me=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(me=_.instanceColor));let Re={};Re.attribute=me,me&&me.data&&(Re.data=me.data),k[J]=Re,H++}s.attributes=k,s.attributesNum=H,s.index=D}function x(){let _=s.newAttributes;for(let b=0,B=_.length;b<B;b++)_[b]=0}function p(_){m(_,0)}function m(_,b){let B=s.newAttributes,D=s.enabledAttributes,k=s.attributeDivisors;B[_]=1,D[_]===0&&(n.enableVertexAttribArray(_),D[_]=1),k[_]!==b&&(n.vertexAttribDivisor(_,b),k[_]=b)}function w(){let _=s.newAttributes,b=s.enabledAttributes;for(let B=0,D=b.length;B<D;B++)b[B]!==_[B]&&(n.disableVertexAttribArray(B),b[B]=0)}function M(_,b,B,D,k,X,H){H===!0?n.vertexAttribIPointer(_,b,B,k,X):n.vertexAttribPointer(_,b,B,D,k,X)}function E(_,b,B,D){x();let k=D.attributes,X=B.getAttributes(),H=b.defaultAttributeValues;for(let ne in X){let J=X[ne];if(J.location>=0){let xe=k[ne];if(xe===void 0&&(ne==="instanceMatrix"&&_.instanceMatrix&&(xe=_.instanceMatrix),ne==="instanceColor"&&_.instanceColor&&(xe=_.instanceColor)),xe!==void 0){let me=xe.normalized,Re=xe.itemSize,te=e.get(xe);if(te===void 0)continue;let le=te.buffer,W=te.type,Y=te.bytesPerElement,ce=W===n.INT||W===n.UNSIGNED_INT||xe.gpuType===Tu;if(xe.isInterleavedBufferAttribute){let ge=xe.data,Fe=ge.stride,ke=xe.offset;if(ge.isInstancedInterleavedBuffer){for(let Ce=0;Ce<J.locationSize;Ce++)m(J.location+Ce,ge.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ce=0;Ce<J.locationSize;Ce++)p(J.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,le);for(let Ce=0;Ce<J.locationSize;Ce++)M(J.location+Ce,Re/J.locationSize,W,me,Fe*Y,(ke+Re/J.locationSize*Ce)*Y,ce)}else{if(xe.isInstancedBufferAttribute){for(let ge=0;ge<J.locationSize;ge++)m(J.location+ge,xe.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let ge=0;ge<J.locationSize;ge++)p(J.location+ge);n.bindBuffer(n.ARRAY_BUFFER,le);for(let ge=0;ge<J.locationSize;ge++)M(J.location+ge,Re/J.locationSize,W,me,Re*Y,Re/J.locationSize*ge*Y,ce)}}else if(H!==void 0){let me=H[ne];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(J.location,me);break;case 3:n.vertexAttrib3fv(J.location,me);break;case 4:n.vertexAttrib4fv(J.location,me);break;default:n.vertexAttrib1fv(J.location,me)}}}}w()}function L(){O();for(let _ in i){let b=i[_];for(let B in b){let D=b[B];for(let k in D)u(D[k].object),delete D[k];delete b[B]}delete i[_]}}function T(_){if(i[_.id]===void 0)return;let b=i[_.id];for(let B in b){let D=b[B];for(let k in D)u(D[k].object),delete D[k];delete b[B]}delete i[_.id]}function R(_){for(let b in i){let B=i[b];if(B[_.id]===void 0)continue;let D=B[_.id];for(let k in D)u(D[k].object),delete D[k];delete B[_.id]}}function O(){q(),o=!0,s!==r&&(s=r,c(s.object))}function q(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:O,resetDefaultState:q,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function Fy(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x];for(let x=0;x<f.length;x++)t.update(g,i,f[x])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Oy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==fi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let O=R===Mo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Wi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Hi&&!O)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){let R=e.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:E,vertexTextures:L,maxSamples:T}}function By(n){let e=this,t=null,i=0,r=!1,s=!1,o=new ki,a=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let w=s?0:i,M=w*4,E=m.clippingState||null;l.value=E,E=u(g,f,M,d);for(let L=0;L!==M;++L)E[L]=t[L];m.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,E=d;M!==x;++M,E+=4)o.copy(h[M]).applyMatrix4(w,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function ky(n){let e=new WeakMap;function t(o,a){return a===yc?o.mapping=Ss:a===xc&&(o.mapping=ws),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===yc||a===xc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new eu(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ps=class extends Ua{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vs=4,hd=[.125,.215,.35,.446,.526,.582],kr=20,ec=new Ps,dd=new wt,tc=null,nc=0,ic=0,rc=!1,Or=(1+Math.sqrt(5))/2,gs=1/Or,fd=[new $(-Or,gs,0),new $(Or,gs,0),new $(-gs,0,Or),new $(gs,0,Or),new $(0,Or,-gs),new $(0,Or,gs),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],Is=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=rc,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:Mo,format:fi,colorSpace:gr,depthBuffer:!1},r=pd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zy(s)),this._blurMaterial=Vy(s,e,t)}return r}_compileMaterial(e){let t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,i,r){let a=new zn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(dd),u.toneMapping=hr,u.autoClear=!1;let d=new ri({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),g=new Ot(new Hr,d),x=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(dd),x=!0);for(let m=0;m<6;m++){let w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;da(r,w*M,m>2?M:0,M,M),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ss||e.mapping===ws;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;da(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ec)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=fd[(r-s-1)%fd.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ot(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*kr-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):kr;p>kr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${kr}`);let m=[],w=0;for(let R=0;R<kr;++R){let O=R/x,q=Math.exp(-O*O/2);m.push(q),R===0?w+=q:R<p&&(w+=2*q)}for(let R=0;R<m.length;R++)m[R]=m[R]/w;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let E=this._sizeLods[r],L=3*E*(r>M-vs?r-M+vs:0),T=4*(this._cubeSize-E);da(t,L,T,3*E,2*E),l.setRenderTarget(t),l.render(h,ec)}};function zy(n){let e=[],t=[],i=[],r=n,s=n-vs+1+hd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-vs?l=hd[o-n+vs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,p=2,m=1,w=new Float32Array(x*g*d),M=new Float32Array(p*g*d),E=new Float32Array(m*g*d);for(let T=0;T<d;T++){let R=T%3*2/3-1,O=T>2?0:-1,q=[R,O,0,R+2/3,O,0,R+2/3,O+1,0,R,O,0,R+2/3,O+1,0,R,O+1,0];w.set(q,x*g*T),M.set(f,p*g*T);let _=[T,T,T,T,T,T];E.set(_,m*g*T)}let L=new Pn;L.setAttribute("position",new bn(w,x)),L.setAttribute("uv",new bn(M,p)),L.setAttribute("faceIndex",new bn(E,m)),e.push(L),r>vs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function pd(n,e,t){let i=new Xi(n,e,t);return i.texture.mapping=qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function da(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Vy(n,e,t){let i=new Float32Array(kr),r=new $(0,1,0);return new wi({name:"SphericalGaussianBlur",defines:{n:kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function md(){return new wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function gd(){return new wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Uu(){return`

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
	`}function Hy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===yc||l===xc,u=l===Ss||l===ws;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Is(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Is(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Gy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Sa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Wy(n,e,t,i){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],n.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let w=d.array;x=d.version;for(let M=0,E=w.length;M<E;M+=3){let L=w[M+0],T=w[M+1],R=w[M+2];f.push(L,T,T,R,R,L)}}else if(g!==void 0){let w=g.array;x=g.version;for(let M=0,E=w.length/3-1;M<E;M+=3){let L=M+0,T=M+1,R=M+2;f.push(L,T,T,R,R,L)}}else return;let p=new(sf(f)?Da:La)(f,1);p.version=x;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Xy(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,i,1)}function h(f,d,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,g);let m=0;for(let w=0;w<g;w++)m+=d[w];for(let w=0;w<x.length;w++)t.update(m,i,x[w])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function qy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Yy(n,e,t){let i=new WeakMap,r=new Vt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let q=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",q)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let E=a.attributes.position.count*M,L=1;E>e.maxTextureSize&&(L=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let T=new Float32Array(E*L*4*h),R=new Ia(T,E,L,h);R.type=Hi,R.needsUpdate=!0;let O=M*4;for(let _=0;_<h;_++){let b=p[_],B=m[_],D=w[_],k=E*L*4*_;for(let X=0;X<b.count;X++){let H=X*O;d===!0&&(r.fromBufferAttribute(b,X),T[k+H+0]=r.x,T[k+H+1]=r.y,T[k+H+2]=r.z,T[k+H+3]=0),g===!0&&(r.fromBufferAttribute(B,X),T[k+H+4]=r.x,T[k+H+5]=r.y,T[k+H+6]=r.z,T[k+H+7]=0),x===!0&&(r.fromBufferAttribute(D,X),T[k+H+8]=r.x,T[k+H+9]=r.y,T[k+H+10]=r.z,T[k+H+11]=D.itemSize===4?r.w:1)}}f={count:h,texture:R,size:new Rt(E,L)},i.set(a,f),a.addEventListener("dispose",q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function $y(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Fa=class extends Zn{constructor(e,t,i,r,s,o,a,l,c,u=xs){if(u!==xs&&u!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===xs&&(i=Vr),i===void 0&&u===As&&(i=Es),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ni,this.minFilter=l!==void 0?l:ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cf=new Zn,vd=new Fa(1,1),uf=new Ia,hf=new Kc,df=new Na,yd=[],xd=[],_d=new Float32Array(16),bd=new Float32Array(9),Md=new Float32Array(4);function Fs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=yd[r];if(s===void 0&&(s=new Float32Array(r),yd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $a(n,e){let t=xd[e];t===void 0&&(t=new Int32Array(e),xd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function Qy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;Md.set(i),n.uniformMatrix2fv(this.addr,!1,Md),fn(t,i)}}function ex(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;bd.set(i),n.uniformMatrix3fv(this.addr,!1,bd),fn(t,i)}}function tx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;_d.set(i),n.uniformMatrix4fv(this.addr,!1,_d),fn(t,i)}}function nx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function ox(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function ux(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(vd.compareFunction=rf,s=vd):s=cf,t.setTexture2D(e||s,r)}function hx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||hf,r)}function dx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||df,r)}function fx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||uf,r)}function px(n){switch(n){case 5126:return jy;case 35664:return Zy;case 35665:return Jy;case 35666:return Ky;case 35674:return Qy;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return rx;case 35669:case 35673:return sx;case 5125:return ox;case 36294:return ax;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return fx}}function mx(n,e){n.uniform1fv(this.addr,e)}function gx(n,e){let t=Fs(e,this.size,2);n.uniform2fv(this.addr,t)}function vx(n,e){let t=Fs(e,this.size,3);n.uniform3fv(this.addr,t)}function yx(n,e){let t=Fs(e,this.size,4);n.uniform4fv(this.addr,t)}function xx(n,e){let t=Fs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _x(n,e){let t=Fs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function bx(n,e){let t=Fs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Mx(n,e){n.uniform1iv(this.addr,e)}function Sx(n,e){n.uniform2iv(this.addr,e)}function wx(n,e){n.uniform3iv(this.addr,e)}function Ex(n,e){n.uniform4iv(this.addr,e)}function Ax(n,e){n.uniform1uiv(this.addr,e)}function Tx(n,e){n.uniform2uiv(this.addr,e)}function Cx(n,e){n.uniform3uiv(this.addr,e)}function Rx(n,e){n.uniform4uiv(this.addr,e)}function Px(n,e,t){let i=this.cache,r=e.length,s=$a(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||cf,s[o])}function Ix(n,e,t){let i=this.cache,r=e.length,s=$a(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||hf,s[o])}function Lx(n,e,t){let i=this.cache,r=e.length,s=$a(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||df,s[o])}function Dx(n,e,t){let i=this.cache,r=e.length,s=$a(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||uf,s[o])}function Ux(n){switch(n){case 5126:return mx;case 35664:return gx;case 35665:return vx;case 35666:return yx;case 35674:return xx;case 35675:return _x;case 35676:return bx;case 5124:case 35670:return Mx;case 35667:case 35671:return Sx;case 35668:case 35672:return wx;case 35669:case 35673:return Ex;case 5125:return Ax;case 36294:return Tx;case 36295:return Cx;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}var tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=px(t.type)}},nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ux(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},sc=/(\w+)(\])?(\[|\.)?/g;function Sd(n,e){n.seq.push(e),n.map[e.id]=e}function Nx(n,e,t){let i=n.name,r=i.length;for(sc.lastIndex=0;;){let s=sc.exec(i),o=sc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Sd(t,c===void 0?new tu(a,n,e):new nu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new iu(a),Sd(t,h)),t=h}}}var bs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Nx(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function wd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Fx=37297,Ox=0;function Bx(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function kx(n){let e=Ft.getPrimaries(Ft.workingColorSpace),t=Ft.getPrimaries(n),i;switch(e===t?i="":e===Ta&&t===Aa?i="LinearDisplayP3ToLinearSRGB":e===Aa&&t===Ta&&(i="LinearSRGBToLinearDisplayP3"),n){case gr:case Ya:return[i,"LinearTransferOETF"];case jn:case Du:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ed(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Bx(n.getShaderSource(e),o)}else return r}function zx(n,e){let t=kx(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Vx(n,e){let t;switch(e){case dg:t="Linear";break;case fg:t="Reinhard";break;case pg:t="Cineon";break;case Au:t="ACESFilmic";break;case gg:t="AgX";break;case vg:t="Neutral";break;case mg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fa=new $;function Hx(){Ft.getLuminanceCoefficients(fa);let n=fa.x.toFixed(4),e=fa.y.toFixed(4),t=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function Wx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ho(n){return n!==""}function Ad(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Td(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(qx,$x)}var Yx=new Map;function $x(n,e){let t=_t[e];if(t===void 0){let i=Yx.get(e);if(i!==void 0)t=_t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ru(t)}var jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(n){return n.replace(jx,Zx)}function Zx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Rd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Jx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function Kx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ss:case ws:e="ENVMAP_TYPE_CUBE";break;case qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ws&&(e="ENVMAP_MODE_REFRACTION"),e}function e_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wd:e="ENVMAP_BLENDING_MULTIPLY";break;case ug:e="ENVMAP_BLENDING_MIX";break;case hg:e="ENVMAP_BLENDING_ADD";break}return e}function t_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function n_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Jx(t),c=Kx(t),u=Qx(t),h=e_(t),f=t_(t),d=Gx(t),g=Wx(s),x=r.createProgram(),p,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ho).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(p=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hr?"#define TONE_MAPPING":"",t.toneMapping!==hr?_t.tonemapping_pars_fragment:"",t.toneMapping!==hr?Vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,zx("linearToOutputTexel",t.outputColorSpace),Hx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),o=ru(o),o=Ad(o,t),o=Td(o,t),a=ru(a),a=Ad(a,t),a=Td(a,t),o=Cd(o),a=Cd(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=w+p+o,E=w+m+a,L=wd(r,r.VERTEX_SHADER,M),T=wd(r,r.FRAGMENT_SHADER,E);r.attachShader(x,L),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(b){if(n.debug.checkShaderErrors){let B=r.getProgramInfoLog(x).trim(),D=r.getShaderInfoLog(L).trim(),k=r.getShaderInfoLog(T).trim(),X=!0,H=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,L,T);else{let ne=Ed(r,L,"vertex"),J=Ed(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+B+`
`+ne+`
`+J)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(D===""||k==="")&&(H=!1);H&&(b.diagnostics={runnable:X,programLog:B,vertexShader:{log:D,prefix:p},fragmentShader:{log:k,prefix:m}})}r.deleteShader(L),r.deleteShader(T),O=new bs(r,x),q=Xx(r,x)}let O;this.getUniforms=function(){return O===void 0&&R(this),O};let q;this.getAttributes=function(){return q===void 0&&R(this),q};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,Fx)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ox++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=T,this}var i_=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ou(e),t.set(e,i)),i}},ou=class{constructor(e){this.id=i_++,this.code=e,this.usedTimes=0}};function r_(n,e,t,i,r,s,o){let a=new go,l=new su,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.reverseDepthBuffer,d=r.vertexTextures,g=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,b,B,D,k){let X=D.fog,H=k.geometry,ne=_.isMeshStandardMaterial?D.environment:null,J=(_.isMeshStandardMaterial?t:e).get(_.envMap||ne),xe=J&&J.mapping===qa?J.image.height:null,me=x[_.type];_.precision!==null&&(g=r.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let Re=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,te=Re!==void 0?Re.length:0,le=0;H.morphAttributes.position!==void 0&&(le=1),H.morphAttributes.normal!==void 0&&(le=2),H.morphAttributes.color!==void 0&&(le=3);let W,Y,ce,ge;if(me){let Jt=bi[me];W=Jt.vertexShader,Y=Jt.fragmentShader}else W=_.vertexShader,Y=_.fragmentShader,l.update(_),ce=l.getVertexShaderID(_),ge=l.getFragmentShaderID(_);let Fe=n.getRenderTarget(),ke=k.isInstancedMesh===!0,Ce=k.isBatchedMesh===!0,Ne=!!_.map,ye=!!_.matcap,U=!!J,Ge=!!_.aoMap,Ae=!!_.lightMap,Ye=!!_.bumpMap,$e=!!_.normalMap,nt=!!_.displacementMap,je=!!_.emissiveMap,I=!!_.metalnessMap,S=!!_.roughnessMap,re=_.anisotropy>0,fe=_.clearcoat>0,ve=_.dispersion>0,pe=_.iridescence>0,Ze=_.sheen>0,we=_.transmission>0,De=re&&!!_.anisotropyMap,lt=fe&&!!_.clearcoatMap,be=fe&&!!_.clearcoatNormalMap,We=fe&&!!_.clearcoatRoughnessMap,ct=pe&&!!_.iridescenceMap,at=pe&&!!_.iridescenceThicknessMap,Be=Ze&&!!_.sheenColorMap,gt=Ze&&!!_.sheenRoughnessMap,ue=!!_.specularMap,ze=!!_.specularColorMap,N=!!_.specularIntensityMap,Ee=we&&!!_.transmissionMap,ie=we&&!!_.thicknessMap,ae=!!_.gradientMap,Le=!!_.alphaMap,Oe=_.alphaTest>0,ft=!!_.alphaHash,Bt=!!_.extensions,Wt=hr;_.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Wt=n.toneMapping);let Mt={shaderID:me,shaderType:_.type,shaderName:_.name,vertexShader:W,fragmentShader:Y,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:ge,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:Ce,batchingColor:Ce&&k._colorsTexture!==null,instancing:ke,instancingColor:ke&&k.instanceColor!==null,instancingMorph:ke&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:gr,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:ye,envMap:U,envMapMode:U&&J.mapping,envMapCubeUVHeight:xe,aoMap:Ge,lightMap:Ae,bumpMap:Ye,normalMap:$e,displacementMap:d&&nt,emissiveMap:je,normalMapObjectSpace:$e&&_.normalMapType===bg,normalMapTangentSpace:$e&&_.normalMapType===nf,metalnessMap:I,roughnessMap:S,anisotropy:re,anisotropyMap:De,clearcoat:fe,clearcoatMap:lt,clearcoatNormalMap:be,clearcoatRoughnessMap:We,dispersion:ve,iridescence:pe,iridescenceMap:ct,iridescenceThicknessMap:at,sheen:Ze,sheenColorMap:Be,sheenRoughnessMap:gt,specularMap:ue,specularColorMap:ze,specularIntensityMap:N,transmission:we,transmissionMap:Ee,thicknessMap:ie,gradientMap:ae,opaque:_.transparent===!1&&_.blending===ys&&_.alphaToCoverage===!1,alphaMap:Le,alphaTest:Oe,alphaHash:ft,combine:_.combine,mapUv:Ne&&p(_.map.channel),aoMapUv:Ge&&p(_.aoMap.channel),lightMapUv:Ae&&p(_.lightMap.channel),bumpMapUv:Ye&&p(_.bumpMap.channel),normalMapUv:$e&&p(_.normalMap.channel),displacementMapUv:nt&&p(_.displacementMap.channel),emissiveMapUv:je&&p(_.emissiveMap.channel),metalnessMapUv:I&&p(_.metalnessMap.channel),roughnessMapUv:S&&p(_.roughnessMap.channel),anisotropyMapUv:De&&p(_.anisotropyMap.channel),clearcoatMapUv:lt&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:gt&&p(_.sheenRoughnessMap.channel),specularMapUv:ue&&p(_.specularMap.channel),specularColorMapUv:ze&&p(_.specularColorMap.channel),specularIntensityMapUv:N&&p(_.specularIntensityMap.channel),transmissionMapUv:Ee&&p(_.transmissionMap.channel),thicknessMapUv:ie&&p(_.thicknessMap.channel),alphaMapUv:Le&&p(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&($e||re),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(Ne||Le),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:f,skinning:k.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:le,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&Ft.getTransfer(_.map.colorSpace)===Yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nn,flipSided:_.side===Cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Bt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&_.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function w(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let B in _.defines)b.push(B),b.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(M(b,_),E(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function M(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function E(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),_.push(a.mask)}function L(_){let b=x[_.type],B;if(b){let D=bi[b];B=$g.clone(D.uniforms)}else B=_.uniforms;return B}function T(_,b){let B;for(let D=0,k=u.length;D<k;D++){let X=u[D];if(X.cacheKey===b){B=X,++B.usedTimes;break}}return B===void 0&&(B=new n_(n,b,_,s),u.push(B)),B}function R(_){if(--_.usedTimes===0){let b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),_.destroy()}}function O(_){l.remove(_)}function q(){l.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:L,acquireProgram:T,releaseProgram:R,releaseShaderCache:O,programs:u,dispose:q}}function s_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function o_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Pd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Id(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,f,d,g,x,p){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},n[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),e++,m}function a(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?i.push(m):d.transparent===!0?r.push(m):t.push(m)}function l(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?i.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||o_),i.length>1&&i.sort(f||Pd),r.length>1&&r.sort(f||Pd)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function a_(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Id,n.set(i,[o])):r>=s.length?(o=new Id,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function l_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new wt};break;case"SpotLight":t={position:new $,direction:new $,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":t={color:new wt,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function c_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var u_=0;function h_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function d_(n){let e=new l_,t=c_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);let r=new $,s=new qt,o=new qt;function a(c){let u=0,h=0,f=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,w=0,M=0,E=0,L=0,T=0,R=0;c.sort(h_);for(let q=0,_=c.length;q<_;q++){let b=c[q],B=b.color,D=b.intensity,k=b.distance,X=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=B.r*D,h+=B.g*D,f+=B.b*D;else if(b.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(b.sh.coefficients[H],D);R++}else if(b.isDirectionalLight){let H=e.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let ne=b.shadow,J=t.get(b);J.shadowIntensity=ne.intensity,J.shadowBias=ne.bias,J.shadowNormalBias=ne.normalBias,J.shadowRadius=ne.radius,J.shadowMapSize=ne.mapSize,i.directionalShadow[d]=J,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=b.shadow.matrix,w++}i.directional[d]=H,d++}else if(b.isSpotLight){let H=e.get(b);H.position.setFromMatrixPosition(b.matrixWorld),H.color.copy(B).multiplyScalar(D),H.distance=k,H.coneCos=Math.cos(b.angle),H.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),H.decay=b.decay,i.spot[x]=H;let ne=b.shadow;if(b.map&&(i.spotLightMap[L]=b.map,L++,ne.updateMatrices(b),b.castShadow&&T++),i.spotLightMatrix[x]=ne.matrix,b.castShadow){let J=t.get(b);J.shadowIntensity=ne.intensity,J.shadowBias=ne.bias,J.shadowNormalBias=ne.normalBias,J.shadowRadius=ne.radius,J.shadowMapSize=ne.mapSize,i.spotShadow[x]=J,i.spotShadowMap[x]=X,E++}x++}else if(b.isRectAreaLight){let H=e.get(b);H.color.copy(B).multiplyScalar(D),H.halfWidth.set(b.width*.5,0,0),H.halfHeight.set(0,b.height*.5,0),i.rectArea[p]=H,p++}else if(b.isPointLight){let H=e.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),H.distance=b.distance,H.decay=b.decay,b.castShadow){let ne=b.shadow,J=t.get(b);J.shadowIntensity=ne.intensity,J.shadowBias=ne.bias,J.shadowNormalBias=ne.normalBias,J.shadowRadius=ne.radius,J.shadowMapSize=ne.mapSize,J.shadowCameraNear=ne.camera.near,J.shadowCameraFar=ne.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=b.shadow.matrix,M++}i.point[g]=H,g++}else if(b.isHemisphereLight){let H=e.get(b);H.skyColor.copy(b.color).multiplyScalar(D),H.groundColor.copy(b.groundColor).multiplyScalar(D),i.hemi[m]=H,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let O=i.hash;(O.directionalLength!==d||O.pointLength!==g||O.spotLength!==x||O.rectAreaLength!==p||O.hemiLength!==m||O.numDirectionalShadows!==w||O.numPointShadows!==M||O.numSpotShadows!==E||O.numSpotMaps!==L||O.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=E+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,O.directionalLength=d,O.pointLength=g,O.spotLength=x,O.rectAreaLength=p,O.hemiLength=m,O.numDirectionalShadows=w,O.numPointShadows=M,O.numSpotShadows=E,O.numSpotMaps=L,O.numLightProbes=R,i.version=u_++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let M=c[m];if(M.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),h++}else if(M.isSpotLight){let E=i.spot[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(M.isRectAreaLight){let E=i.rectArea[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let E=i.hemi[x];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Ld(n){let e=new d_(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function f_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Ld(n),e.set(r,[a])):s>=o.length?(a=new Ld(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var au=class extends mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lu=class extends mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},p_=`void main() {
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
}`;function g_(n,e,t){let i=new vo,r=new Rt,s=new Rt,o=new Vt,a=new au({depthPacking:_g}),l=new lu,c={},u=t.maxTextureSize,h={[dr]:Cn,[Cn]:dr,[Nn]:Nn},f=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Pn;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ot(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gd;let m=this.type;this.render=function(T,R,O){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let q=n.getRenderTarget(),_=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ur),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=m!==Bi&&this.type===Bi,k=m===Bi&&this.type!==Bi;for(let X=0,H=T.length;X<H;X++){let ne=T[X],J=ne.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);let xe=J.getFrameExtents();if(r.multiply(xe),s.copy(J.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/xe.x),r.x=s.x*xe.x,J.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/xe.y),r.y=s.y*xe.y,J.mapSize.y=s.y)),J.map===null||D===!0||k===!0){let Re=this.type!==Bi?{minFilter:ni,magFilter:ni}:{};J.map!==null&&J.map.dispose(),J.map=new Xi(r.x,r.y,Re),J.map.texture.name=ne.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let me=J.getViewportCount();for(let Re=0;Re<me;Re++){let te=J.getViewport(Re);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),B.viewport(o),J.updateMatrices(ne,Re),i=J.getFrustum(),E(R,O,J.camera,ne,this.type)}J.isPointLightShadow!==!0&&this.type===Bi&&w(J,O),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(q,_,b)};function w(T,R){let O=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Xi(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,O,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,O,d,x,null)}function M(T,R,O,q){let _=null,b=O.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(b!==void 0)_=b;else if(_=O.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let B=_.uuid,D=R.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let X=k[D];X===void 0&&(X=_.clone(),k[D]=X,R.addEventListener("dispose",L)),_=X}if(_.visible=R.visible,_.wireframe=R.wireframe,q===Bi?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:h[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,O.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let B=n.properties.get(_);B.light=O}return _}function E(T,R,O,q,_){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Bi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,T.matrixWorld);let D=e.update(T),k=T.material;if(Array.isArray(k)){let X=D.groups;for(let H=0,ne=X.length;H<ne;H++){let J=X[H],xe=k[J.materialIndex];if(xe&&xe.visible){let me=M(T,xe,q,_);T.onBeforeShadow(n,T,R,O,D,me,J),n.renderBufferDirect(O,null,D,me,T,J),T.onAfterShadow(n,T,R,O,D,me,J)}}}else if(k.visible){let X=M(T,k,q,_);T.onBeforeShadow(n,T,R,O,D,X,null),n.renderBufferDirect(O,null,D,X,T,null),T.onAfterShadow(n,T,R,O,D,X,null)}}let B=T.children;for(let D=0,k=B.length;D<k;D++)E(B[D],R,O,q,_)}function L(T){T.target.removeEventListener("dispose",L);for(let O in c){let q=c[O],_=T.target.uuid;_ in q&&(q[_].dispose(),delete q[_])}}}var v_={[hc]:dc,[fc]:gc,[pc]:vc,[Ms]:mc,[dc]:hc,[gc]:fc,[vc]:pc,[mc]:Ms};function y_(n){function e(){let N=!1,Ee=new Vt,ie=null,ae=new Vt(0,0,0,0);return{setMask:function(Le){ie!==Le&&!N&&(n.colorMask(Le,Le,Le,Le),ie=Le)},setLocked:function(Le){N=Le},setClear:function(Le,Oe,ft,Bt,Wt){Wt===!0&&(Le*=Bt,Oe*=Bt,ft*=Bt),Ee.set(Le,Oe,ft,Bt),ae.equals(Ee)===!1&&(n.clearColor(Le,Oe,ft,Bt),ae.copy(Ee))},reset:function(){N=!1,ie=null,ae.set(-1,0,0,0)}}}function t(){let N=!1,Ee=!1,ie=null,ae=null,Le=null;return{setReversed:function(Oe){Ee=Oe},setTest:function(Oe){Oe?ce(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(Oe){ie!==Oe&&!N&&(n.depthMask(Oe),ie=Oe)},setFunc:function(Oe){if(Ee&&(Oe=v_[Oe]),ae!==Oe){switch(Oe){case hc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case fc:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case pc:n.depthFunc(n.EQUAL);break;case mc:n.depthFunc(n.GEQUAL);break;case gc:n.depthFunc(n.GREATER);break;case vc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=Oe}},setLocked:function(Oe){N=Oe},setClear:function(Oe){Le!==Oe&&(n.clearDepth(Oe),Le=Oe)},reset:function(){N=!1,ie=null,ae=null,Le=null}}}function i(){let N=!1,Ee=null,ie=null,ae=null,Le=null,Oe=null,ft=null,Bt=null,Wt=null;return{setTest:function(Mt){N||(Mt?ce(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(Mt){Ee!==Mt&&!N&&(n.stencilMask(Mt),Ee=Mt)},setFunc:function(Mt,Jt,wn){(ie!==Mt||ae!==Jt||Le!==wn)&&(n.stencilFunc(Mt,Jt,wn),ie=Mt,ae=Jt,Le=wn)},setOp:function(Mt,Jt,wn){(Oe!==Mt||ft!==Jt||Bt!==wn)&&(n.stencilOp(Mt,Jt,wn),Oe=Mt,ft=Jt,Bt=wn)},setLocked:function(Mt){N=Mt},setClear:function(Mt){Wt!==Mt&&(n.clearStencil(Mt),Wt=Mt)},reset:function(){N=!1,Ee=null,ie=null,ae=null,Le=null,Oe=null,ft=null,Bt=null,Wt=null}}}let r=new e,s=new t,o=new i,a=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,f=[],d=null,g=!1,x=null,p=null,m=null,w=null,M=null,E=null,L=null,T=new wt(0,0,0),R=0,O=!1,q=null,_=null,b=null,B=null,D=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,H=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(ne)[1]),X=H>=1):ne.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),X=H>=2);let J=null,xe={},me=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),te=new Vt().fromArray(me),le=new Vt().fromArray(Re);function W(N,Ee,ie,ae){let Le=new Uint8Array(4),Oe=n.createTexture();n.bindTexture(N,Oe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ft=0;ft<ie;ft++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(Ee,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(Ee+ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Oe}let Y={};Y[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),s.setFunc(Ms),Ae(!1),Ye(Bh),ce(n.CULL_FACE),U(ur);function ce(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function ge(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function Fe(N,Ee){return u[N]!==Ee?(n.bindFramebuffer(N,Ee),u[N]=Ee,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ee),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ee),!0):!1}function ke(N,Ee){let ie=f,ae=!1;if(N){ie=h.get(Ee),ie===void 0&&(ie=[],h.set(Ee,ie));let Le=N.textures;if(ie.length!==Le.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Oe=0,ft=Le.length;Oe<ft;Oe++)ie[Oe]=n.COLOR_ATTACHMENT0+Oe;ie.length=Le.length,ae=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ie)}function Ce(N){return d!==N?(n.useProgram(N),d=N,!0):!1}let Ne={[Br]:n.FUNC_ADD,[Ym]:n.FUNC_SUBTRACT,[$m]:n.FUNC_REVERSE_SUBTRACT};Ne[jm]=n.MIN,Ne[Zm]=n.MAX;let ye={[Jm]:n.ZERO,[Km]:n.ONE,[Qm]:n.SRC_COLOR,[cc]:n.SRC_ALPHA,[sg]:n.SRC_ALPHA_SATURATE,[ig]:n.DST_COLOR,[tg]:n.DST_ALPHA,[eg]:n.ONE_MINUS_SRC_COLOR,[uc]:n.ONE_MINUS_SRC_ALPHA,[rg]:n.ONE_MINUS_DST_COLOR,[ng]:n.ONE_MINUS_DST_ALPHA,[og]:n.CONSTANT_COLOR,[ag]:n.ONE_MINUS_CONSTANT_COLOR,[lg]:n.CONSTANT_ALPHA,[cg]:n.ONE_MINUS_CONSTANT_ALPHA};function U(N,Ee,ie,ae,Le,Oe,ft,Bt,Wt,Mt){if(N===ur){g===!0&&(ge(n.BLEND),g=!1);return}if(g===!1&&(ce(n.BLEND),g=!0),N!==qm){if(N!==x||Mt!==O){if((p!==Br||M!==Br)&&(n.blendEquation(n.FUNC_ADD),p=Br,M=Br),Mt)switch(N){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFunc(n.ONE,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}m=null,w=null,E=null,L=null,T.set(0,0,0),R=0,x=N,O=Mt}return}Le=Le||Ee,Oe=Oe||ie,ft=ft||ae,(Ee!==p||Le!==M)&&(n.blendEquationSeparate(Ne[Ee],Ne[Le]),p=Ee,M=Le),(ie!==m||ae!==w||Oe!==E||ft!==L)&&(n.blendFuncSeparate(ye[ie],ye[ae],ye[Oe],ye[ft]),m=ie,w=ae,E=Oe,L=ft),(Bt.equals(T)===!1||Wt!==R)&&(n.blendColor(Bt.r,Bt.g,Bt.b,Wt),T.copy(Bt),R=Wt),x=N,O=!1}function Ge(N,Ee){N.side===Nn?ge(n.CULL_FACE):ce(n.CULL_FACE);let ie=N.side===Cn;Ee&&(ie=!ie),Ae(ie),N.blending===ys&&N.transparent===!1?U(ur):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),r.setMask(N.colorWrite);let ae=N.stencilWrite;o.setTest(ae),ae&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(N){q!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),q=N)}function Ye(N){N!==Gm?(ce(n.CULL_FACE),N!==_&&(N===Bh?n.cullFace(n.BACK):N===Wm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),_=N}function $e(N){N!==b&&(X&&n.lineWidth(N),b=N)}function nt(N,Ee,ie){N?(ce(n.POLYGON_OFFSET_FILL),(B!==Ee||D!==ie)&&(n.polygonOffset(Ee,ie),B=Ee,D=ie)):ge(n.POLYGON_OFFSET_FILL)}function je(N){N?ce(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function I(N){N===void 0&&(N=n.TEXTURE0+k-1),J!==N&&(n.activeTexture(N),J=N)}function S(N,Ee,ie){ie===void 0&&(J===null?ie=n.TEXTURE0+k-1:ie=J);let ae=xe[ie];ae===void 0&&(ae={type:void 0,texture:void 0},xe[ie]=ae),(ae.type!==N||ae.texture!==Ee)&&(J!==ie&&(n.activeTexture(ie),J=ie),n.bindTexture(N,Ee||Y[N]),ae.type=N,ae.texture=Ee)}function re(){let N=xe[J];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function fe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ze(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function be(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function We(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(N){te.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),te.copy(N))}function Be(N){le.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),le.copy(N))}function gt(N,Ee){let ie=l.get(Ee);ie===void 0&&(ie=new WeakMap,l.set(Ee,ie));let ae=ie.get(N);ae===void 0&&(ae=n.getUniformBlockIndex(Ee,N.name),ie.set(N,ae))}function ue(N,Ee){let ae=l.get(Ee).get(N);a.get(Ee)!==ae&&(n.uniformBlockBinding(Ee,ae,N.__bindingPointIndex),a.set(Ee,ae))}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},J=null,xe={},u={},h=new WeakMap,f=[],d=null,g=!1,x=null,p=null,m=null,w=null,M=null,E=null,L=null,T=new wt(0,0,0),R=0,O=!1,q=null,_=null,b=null,B=null,D=null,te.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ce,disable:ge,bindFramebuffer:Fe,drawBuffers:ke,useProgram:Ce,setBlending:U,setMaterial:Ge,setFlipSided:Ae,setCullFace:Ye,setLineWidth:$e,setPolygonOffset:nt,setScissorTest:je,activeTexture:I,bindTexture:S,unbindTexture:re,compressedTexImage2D:fe,compressedTexImage3D:ve,texImage2D:We,texImage3D:ct,updateUBOMapping:gt,uniformBlockBinding:ue,texStorage2D:lt,texStorage3D:be,texSubImage2D:pe,texSubImage3D:Ze,compressedTexSubImage2D:we,compressedTexSubImage3D:De,scissor:at,viewport:Be,reset:ze}}function Dd(n,e,t,i){let r=x_(i);switch(t){case jd:return n*e;case Jd:return n*e;case Kd:return n*e*2;case Qd:return n*e/r.components*r.byteLength;case Pu:return n*e/r.components*r.byteLength;case ef:return n*e*2/r.components*r.byteLength;case Iu:return n*e*2/r.components*r.byteLength;case Zd:return n*e*3/r.components*r.byteLength;case fi:return n*e*4/r.components*r.byteLength;case Lu:return n*e*4/r.components*r.byteLength;case ya:case xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _a:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:case Ec:return Math.max(n,16)*Math.max(e,8)/4;case Mc:case wc:return Math.max(n,8)*Math.max(e,8)/2;case Ac:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ma:case Gc:case Wc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tf:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qc:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x_(n){switch(n){case Wi:case qd:return{byteLength:1,components:1};case po:case Yd:case Mo:return{byteLength:2,components:1};case Cu:case Ru:return{byteLength:2,components:4};case Vr:case Tu:case Hi:return{byteLength:4,components:1};case $d:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function __(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return d?new OffscreenCanvas(I,S):Ra("canvas")}function x(I,S,re){let fe=1,ve=je(I);if((ve.width>re||ve.height>re)&&(fe=re/Math.max(ve.width,ve.height)),fe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pe=Math.floor(fe*ve.width),Ze=Math.floor(fe*ve.height);h===void 0&&(h=g(pe,Ze));let we=S?g(pe,Ze):h;return we.width=pe,we.height=Ze,we.getContext("2d").drawImage(I,0,0,pe,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+pe+"x"+Ze+")."),we}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),I;return I}function p(I){return I.generateMipmaps&&I.minFilter!==ni&&I.minFilter!==di}function m(I){n.generateMipmap(I)}function w(I,S,re,fe,ve=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pe=S;if(S===n.RED&&(re===n.FLOAT&&(pe=n.R32F),re===n.HALF_FLOAT&&(pe=n.R16F),re===n.UNSIGNED_BYTE&&(pe=n.R8)),S===n.RED_INTEGER&&(re===n.UNSIGNED_BYTE&&(pe=n.R8UI),re===n.UNSIGNED_SHORT&&(pe=n.R16UI),re===n.UNSIGNED_INT&&(pe=n.R32UI),re===n.BYTE&&(pe=n.R8I),re===n.SHORT&&(pe=n.R16I),re===n.INT&&(pe=n.R32I)),S===n.RG&&(re===n.FLOAT&&(pe=n.RG32F),re===n.HALF_FLOAT&&(pe=n.RG16F),re===n.UNSIGNED_BYTE&&(pe=n.RG8)),S===n.RG_INTEGER&&(re===n.UNSIGNED_BYTE&&(pe=n.RG8UI),re===n.UNSIGNED_SHORT&&(pe=n.RG16UI),re===n.UNSIGNED_INT&&(pe=n.RG32UI),re===n.BYTE&&(pe=n.RG8I),re===n.SHORT&&(pe=n.RG16I),re===n.INT&&(pe=n.RG32I)),S===n.RGB_INTEGER&&(re===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),re===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),re===n.UNSIGNED_INT&&(pe=n.RGB32UI),re===n.BYTE&&(pe=n.RGB8I),re===n.SHORT&&(pe=n.RGB16I),re===n.INT&&(pe=n.RGB32I)),S===n.RGBA_INTEGER&&(re===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),re===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),re===n.UNSIGNED_INT&&(pe=n.RGBA32UI),re===n.BYTE&&(pe=n.RGBA8I),re===n.SHORT&&(pe=n.RGBA16I),re===n.INT&&(pe=n.RGBA32I)),S===n.RGB&&re===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),S===n.RGBA){let Ze=ve?Ea:Ft.getTransfer(fe);re===n.FLOAT&&(pe=n.RGBA32F),re===n.HALF_FLOAT&&(pe=n.RGBA16F),re===n.UNSIGNED_BYTE&&(pe=Ze===Yt?n.SRGB8_ALPHA8:n.RGBA8),re===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),re===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function M(I,S){let re;return I?S===null||S===Vr||S===Es?re=n.DEPTH24_STENCIL8:S===Hi?re=n.DEPTH32F_STENCIL8:S===po&&(re=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Vr||S===Es?re=n.DEPTH_COMPONENT24:S===Hi?re=n.DEPTH_COMPONENT32F:S===po&&(re=n.DEPTH_COMPONENT16),re}function E(I,S){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==ni&&I.minFilter!==di?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function L(I){let S=I.target;S.removeEventListener("dispose",L),R(S),S.isVideoTexture&&u.delete(S)}function T(I){let S=I.target;S.removeEventListener("dispose",T),q(S)}function R(I){let S=i.get(I);if(S.__webglInit===void 0)return;let re=I.source,fe=f.get(re);if(fe){let ve=fe[S.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&O(I),Object.keys(fe).length===0&&f.delete(re)}i.remove(I)}function O(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let re=I.source,fe=f.get(re);delete fe[S.__cacheKey],o.memory.textures--}function q(I){let S=i.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(S.__webglFramebuffer[fe]))for(let ve=0;ve<S.__webglFramebuffer[fe].length;ve++)n.deleteFramebuffer(S.__webglFramebuffer[fe][ve]);else n.deleteFramebuffer(S.__webglFramebuffer[fe]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[fe])}else{if(Array.isArray(S.__webglFramebuffer))for(let fe=0;fe<S.__webglFramebuffer.length;fe++)n.deleteFramebuffer(S.__webglFramebuffer[fe]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let fe=0;fe<S.__webglColorRenderbuffer.length;fe++)S.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[fe]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=I.textures;for(let fe=0,ve=re.length;fe<ve;fe++){let pe=i.get(re[fe]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(re[fe])}i.remove(I)}let _=0;function b(){_=0}function B(){let I=_;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),_+=1,I}function D(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function k(I,S){let re=i.get(I);if(I.isVideoTexture&&$e(I),I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){let fe=I.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(re,I,S);return}}t.bindTexture(n.TEXTURE_2D,re.__webglTexture,n.TEXTURE0+S)}function X(I,S){let re=i.get(I);if(I.version>0&&re.__version!==I.version){le(re,I,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,re.__webglTexture,n.TEXTURE0+S)}function H(I,S){let re=i.get(I);if(I.version>0&&re.__version!==I.version){le(re,I,S);return}t.bindTexture(n.TEXTURE_3D,re.__webglTexture,n.TEXTURE0+S)}function ne(I,S){let re=i.get(I);if(I.version>0&&re.__version!==I.version){W(re,I,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture,n.TEXTURE0+S)}let J={[_c]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[bc]:n.MIRRORED_REPEAT},xe={[ni]:n.NEAREST,[yg]:n.NEAREST_MIPMAP_NEAREST,[Yo]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[Rl]:n.LINEAR_MIPMAP_NEAREST,[zr]:n.LINEAR_MIPMAP_LINEAR},me={[Mg]:n.NEVER,[Cg]:n.ALWAYS,[Sg]:n.LESS,[rf]:n.LEQUAL,[wg]:n.EQUAL,[Tg]:n.GEQUAL,[Eg]:n.GREATER,[Ag]:n.NOTEQUAL};function Re(I,S){if(S.type===Hi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===di||S.magFilter===Rl||S.magFilter===Yo||S.magFilter===zr||S.minFilter===di||S.minFilter===Rl||S.minFilter===Yo||S.minFilter===zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,J[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,J[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,J[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,xe[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,xe[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,me[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ni||S.minFilter!==Yo&&S.minFilter!==zr||S.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function te(I,S){let re=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",L));let fe=S.source,ve=f.get(fe);ve===void 0&&(ve={},f.set(fe,ve));let pe=D(S);if(pe!==I.__cacheKey){ve[pe]===void 0&&(ve[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,re=!0),ve[pe].usedTimes++;let Ze=ve[I.__cacheKey];Ze!==void 0&&(ve[I.__cacheKey].usedTimes--,Ze.usedTimes===0&&O(S)),I.__cacheKey=pe,I.__webglTexture=ve[pe].texture}return re}function le(I,S,re){let fe=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(fe=n.TEXTURE_3D);let ve=te(I,S),pe=S.source;t.bindTexture(fe,I.__webglTexture,n.TEXTURE0+re);let Ze=i.get(pe);if(pe.version!==Ze.__version||ve===!0){t.activeTexture(n.TEXTURE0+re);let we=Ft.getPrimaries(Ft.workingColorSpace),De=S.colorSpace===cr?null:Ft.getPrimaries(S.colorSpace),lt=S.colorSpace===cr||we===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let be=x(S.image,!1,r.maxTextureSize);be=nt(S,be);let We=s.convert(S.format,S.colorSpace),ct=s.convert(S.type),at=w(S.internalFormat,We,ct,S.colorSpace,S.isVideoTexture);Re(fe,S);let Be,gt=S.mipmaps,ue=S.isVideoTexture!==!0,ze=Ze.__version===void 0||ve===!0,N=pe.dataReady,Ee=E(S,be);if(S.isDepthTexture)at=M(S.format===As,S.type),ze&&(ue?t.texStorage2D(n.TEXTURE_2D,1,at,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,at,be.width,be.height,0,We,ct,null));else if(S.isDataTexture)if(gt.length>0){ue&&ze&&t.texStorage2D(n.TEXTURE_2D,Ee,at,gt[0].width,gt[0].height);for(let ie=0,ae=gt.length;ie<ae;ie++)Be=gt[ie],ue?N&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Be.width,Be.height,We,ct,Be.data):t.texImage2D(n.TEXTURE_2D,ie,at,Be.width,Be.height,0,We,ct,Be.data);S.generateMipmaps=!1}else ue?(ze&&t.texStorage2D(n.TEXTURE_2D,Ee,at,be.width,be.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,We,ct,be.data)):t.texImage2D(n.TEXTURE_2D,0,at,be.width,be.height,0,We,ct,be.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ue&&ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,at,gt[0].width,gt[0].height,be.depth);for(let ie=0,ae=gt.length;ie<ae;ie++)if(Be=gt[ie],S.format!==fi)if(We!==null)if(ue){if(N)if(S.layerUpdates.size>0){let Le=Dd(Be.width,Be.height,S.format,S.type);for(let Oe of S.layerUpdates){let ft=Be.data.subarray(Oe*Le/Be.data.BYTES_PER_ELEMENT,(Oe+1)*Le/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Oe,Be.width,Be.height,1,We,ft,0,0)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Be.width,Be.height,be.depth,We,Be.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,at,Be.width,Be.height,be.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Be.width,Be.height,be.depth,We,ct,Be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,at,Be.width,Be.height,be.depth,0,We,ct,Be.data)}else{ue&&ze&&t.texStorage2D(n.TEXTURE_2D,Ee,at,gt[0].width,gt[0].height);for(let ie=0,ae=gt.length;ie<ae;ie++)Be=gt[ie],S.format!==fi?We!==null?ue?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Be.width,Be.height,We,Be.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,at,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?N&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Be.width,Be.height,We,ct,Be.data):t.texImage2D(n.TEXTURE_2D,ie,at,Be.width,Be.height,0,We,ct,Be.data)}else if(S.isDataArrayTexture)if(ue){if(ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,at,be.width,be.height,be.depth),N)if(S.layerUpdates.size>0){let ie=Dd(be.width,be.height,S.format,S.type);for(let ae of S.layerUpdates){let Le=be.data.subarray(ae*ie/be.data.BYTES_PER_ELEMENT,(ae+1)*ie/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,be.width,be.height,1,We,ct,Le)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,We,ct,be.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,at,be.width,be.height,be.depth,0,We,ct,be.data);else if(S.isData3DTexture)ue?(ze&&t.texStorage3D(n.TEXTURE_3D,Ee,at,be.width,be.height,be.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,We,ct,be.data)):t.texImage3D(n.TEXTURE_3D,0,at,be.width,be.height,be.depth,0,We,ct,be.data);else if(S.isFramebufferTexture){if(ze)if(ue)t.texStorage2D(n.TEXTURE_2D,Ee,at,be.width,be.height);else{let ie=be.width,ae=be.height;for(let Le=0;Le<Ee;Le++)t.texImage2D(n.TEXTURE_2D,Le,at,ie,ae,0,We,ct,null),ie>>=1,ae>>=1}}else if(gt.length>0){if(ue&&ze){let ie=je(gt[0]);t.texStorage2D(n.TEXTURE_2D,Ee,at,ie.width,ie.height)}for(let ie=0,ae=gt.length;ie<ae;ie++)Be=gt[ie],ue?N&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,We,ct,Be):t.texImage2D(n.TEXTURE_2D,ie,at,We,ct,Be);S.generateMipmaps=!1}else if(ue){if(ze){let ie=je(be);t.texStorage2D(n.TEXTURE_2D,Ee,at,ie.width,ie.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,We,ct,be)}else t.texImage2D(n.TEXTURE_2D,0,at,We,ct,be);p(S)&&m(fe),Ze.__version=pe.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function W(I,S,re){if(S.image.length!==6)return;let fe=te(I,S),ve=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+re);let pe=i.get(ve);if(ve.version!==pe.__version||fe===!0){t.activeTexture(n.TEXTURE0+re);let Ze=Ft.getPrimaries(Ft.workingColorSpace),we=S.colorSpace===cr?null:Ft.getPrimaries(S.colorSpace),De=S.colorSpace===cr||Ze===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let lt=S.isCompressedTexture||S.image[0].isCompressedTexture,be=S.image[0]&&S.image[0].isDataTexture,We=[];for(let ae=0;ae<6;ae++)!lt&&!be?We[ae]=x(S.image[ae],!0,r.maxCubemapSize):We[ae]=be?S.image[ae].image:S.image[ae],We[ae]=nt(S,We[ae]);let ct=We[0],at=s.convert(S.format,S.colorSpace),Be=s.convert(S.type),gt=w(S.internalFormat,at,Be,S.colorSpace),ue=S.isVideoTexture!==!0,ze=pe.__version===void 0||fe===!0,N=ve.dataReady,Ee=E(S,ct);Re(n.TEXTURE_CUBE_MAP,S);let ie;if(lt){ue&&ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,gt,ct.width,ct.height);for(let ae=0;ae<6;ae++){ie=We[ae].mipmaps;for(let Le=0;Le<ie.length;Le++){let Oe=ie[Le];S.format!==fi?at!==null?ue?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le,0,0,Oe.width,Oe.height,at,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le,gt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le,0,0,Oe.width,Oe.height,at,Be,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le,gt,Oe.width,Oe.height,0,at,Be,Oe.data)}}}else{if(ie=S.mipmaps,ue&&ze){ie.length>0&&Ee++;let ae=je(We[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,gt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(be){ue?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,We[ae].width,We[ae].height,at,Be,We[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,gt,We[ae].width,We[ae].height,0,at,Be,We[ae].data);for(let Le=0;Le<ie.length;Le++){let ft=ie[Le].image[ae].image;ue?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le+1,0,0,ft.width,ft.height,at,Be,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le+1,gt,ft.width,ft.height,0,at,Be,ft.data)}}else{ue?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,at,Be,We[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,gt,at,Be,We[ae]);for(let Le=0;Le<ie.length;Le++){let Oe=ie[Le];ue?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le+1,0,0,at,Be,Oe.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le+1,gt,at,Be,Oe.image[ae])}}}p(S)&&m(n.TEXTURE_CUBE_MAP),pe.__version=ve.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Y(I,S,re,fe,ve,pe){let Ze=s.convert(re.format,re.colorSpace),we=s.convert(re.type),De=w(re.internalFormat,Ze,we,re.colorSpace);if(!i.get(S).__hasExternalTextures){let be=Math.max(1,S.width>>pe),We=Math.max(1,S.height>>pe);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,pe,De,be,We,S.depth,0,Ze,we,null):t.texImage2D(ve,pe,De,be,We,0,Ze,we,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ye(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ve,i.get(re).__webglTexture,0,Ae(S)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,ve,i.get(re).__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(I,S,re){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let fe=S.depthTexture,ve=fe&&fe.isDepthTexture?fe.type:null,pe=M(S.stencilBuffer,ve),Ze=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=Ae(S);Ye(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,pe,S.width,S.height):re?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,pe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pe,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ze,n.RENDERBUFFER,I)}else{let fe=S.textures;for(let ve=0;ve<fe.length;ve++){let pe=fe[ve],Ze=s.convert(pe.format,pe.colorSpace),we=s.convert(pe.type),De=w(pe.internalFormat,Ze,we,pe.colorSpace),lt=Ae(S);re&&Ye(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,De,S.width,S.height):Ye(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,De,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,De,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);let fe=i.get(S.depthTexture).__webglTexture,ve=Ae(S);if(S.depthTexture.format===xs)Ye(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0);else if(S.depthTexture.format===As)Ye(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function Fe(I){let S=i.get(I),re=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let fe=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),fe){let ve=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,fe.removeEventListener("dispose",ve)};fe.addEventListener("dispose",ve),S.__depthDisposeCallback=ve}S.__boundDepthTexture=fe}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");ge(S.__webglFramebuffer,I)}else if(re){S.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[fe]),S.__webglDepthbuffer[fe]===void 0)S.__webglDepthbuffer[fe]=n.createRenderbuffer(),ce(S.__webglDepthbuffer[fe],I,!1);else{let ve=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ce(S.__webglDepthbuffer,I,!1);else{let fe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(I,S,re){let fe=i.get(I);S!==void 0&&Y(fe.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),re!==void 0&&Fe(I)}function Ce(I){let S=I.texture,re=i.get(I),fe=i.get(S);I.addEventListener("dispose",T);let ve=I.textures,pe=I.isWebGLCubeRenderTarget===!0,Ze=ve.length>1;if(Ze||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=S.version,o.memory.textures++),pe){re.__webglFramebuffer=[];for(let we=0;we<6;we++)if(S.mipmaps&&S.mipmaps.length>0){re.__webglFramebuffer[we]=[];for(let De=0;De<S.mipmaps.length;De++)re.__webglFramebuffer[we][De]=n.createFramebuffer()}else re.__webglFramebuffer[we]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){re.__webglFramebuffer=[];for(let we=0;we<S.mipmaps.length;we++)re.__webglFramebuffer[we]=n.createFramebuffer()}else re.__webglFramebuffer=n.createFramebuffer();if(Ze)for(let we=0,De=ve.length;we<De;we++){let lt=i.get(ve[we]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Ye(I)===!1){re.__webglMultisampledFramebuffer=n.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let we=0;we<ve.length;we++){let De=ve[we];re.__webglColorRenderbuffer[we]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,re.__webglColorRenderbuffer[we]);let lt=s.convert(De.format,De.colorSpace),be=s.convert(De.type),We=w(De.internalFormat,lt,be,De.colorSpace,I.isXRRenderTarget===!0),ct=Ae(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,We,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,re.__webglColorRenderbuffer[we])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(re.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(re.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),Re(n.TEXTURE_CUBE_MAP,S);for(let we=0;we<6;we++)if(S.mipmaps&&S.mipmaps.length>0)for(let De=0;De<S.mipmaps.length;De++)Y(re.__webglFramebuffer[we][De],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,De);else Y(re.__webglFramebuffer[we],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);p(S)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ze){for(let we=0,De=ve.length;we<De;we++){let lt=ve[we],be=i.get(lt);t.bindTexture(n.TEXTURE_2D,be.__webglTexture),Re(n.TEXTURE_2D,lt),Y(re.__webglFramebuffer,I,lt,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,0),p(lt)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let we=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,fe.__webglTexture),Re(we,S),S.mipmaps&&S.mipmaps.length>0)for(let De=0;De<S.mipmaps.length;De++)Y(re.__webglFramebuffer[De],I,S,n.COLOR_ATTACHMENT0,we,De);else Y(re.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,we,0);p(S)&&m(we),t.unbindTexture()}I.depthBuffer&&Fe(I)}function Ne(I){let S=I.textures;for(let re=0,fe=S.length;re<fe;re++){let ve=S[re];if(p(ve)){let pe=I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ze=i.get(ve).__webglTexture;t.bindTexture(pe,Ze),m(pe),t.unbindTexture()}}}let ye=[],U=[];function Ge(I){if(I.samples>0){if(Ye(I)===!1){let S=I.textures,re=I.width,fe=I.height,ve=n.COLOR_BUFFER_BIT,pe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ze=i.get(I),we=S.length>1;if(we)for(let De=0;De<S.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let De=0;De<S.length;De++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),we){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ze.__webglColorRenderbuffer[De]);let lt=i.get(S[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,re,fe,0,0,re,fe,ve,n.NEAREST),l===!0&&(ye.length=0,U.length=0,ye.push(n.COLOR_ATTACHMENT0+De),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ye.push(pe),U.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),we)for(let De=0;De<S.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Ze.__webglColorRenderbuffer[De]);let lt=i.get(S[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,lt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ae(I){return Math.min(r.maxSamples,I.samples)}function Ye(I){let S=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $e(I){let S=o.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function nt(I,S){let re=I.colorSpace,fe=I.format,ve=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||re!==gr&&re!==cr&&(Ft.getTransfer(re)===Yt?(fe!==fi||ve!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),S}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=b,this.setTexture2D=k,this.setTexture2DArray=X,this.setTexture3D=H,this.setTextureCube=ne,this.rebindTextures=ke,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Ye}function b_(n,e){function t(i,r=cr){let s,o=Ft.getTransfer(r);if(i===Wi)return n.UNSIGNED_BYTE;if(i===Cu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$d)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qd)return n.BYTE;if(i===Yd)return n.SHORT;if(i===po)return n.UNSIGNED_SHORT;if(i===Tu)return n.INT;if(i===Vr)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===Mo)return n.HALF_FLOAT;if(i===jd)return n.ALPHA;if(i===Zd)return n.RGB;if(i===fi)return n.RGBA;if(i===Jd)return n.LUMINANCE;if(i===Kd)return n.LUMINANCE_ALPHA;if(i===xs)return n.DEPTH_COMPONENT;if(i===As)return n.DEPTH_STENCIL;if(i===Qd)return n.RED;if(i===Pu)return n.RED_INTEGER;if(i===ef)return n.RG;if(i===Iu)return n.RG_INTEGER;if(i===Lu)return n.RGBA_INTEGER;if(i===ya||i===xa||i===_a||i===ba)if(o===Yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===Sc||i===wc||i===Ec)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Tc||i===Cc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ac||i===Tc)return o===Yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Cc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===kc||i===zc||i===Vc||i===Hc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Rc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ic)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ma||i===Gc||i===Wc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ma)return o===Yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tf||i===Xc||i===qc||i===Yc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ma)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var cu=class extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Mi=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},M_={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(M_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Mi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},S_=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Zn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new wi({vertexShader:S_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Rs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends fr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=new uu,p=t.getContextAttributes(),m=null,w=null,M=[],E=[],L=new Rt,T=null,R=new zn;R.layers.enable(1),R.viewport=new Vt;let O=new zn;O.layers.enable(2),O.viewport=new Vt;let q=[R,O],_=new cu;_.layers.enable(1),_.layers.enable(2);let b=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Y=M[W];return Y===void 0&&(Y=new fo,M[W]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(W){let Y=M[W];return Y===void 0&&(Y=new fo,M[W]=Y),Y.getGripSpace()},this.getHand=function(W){let Y=M[W];return Y===void 0&&(Y=new fo,M[W]=Y),Y.getHandSpace()};function D(W){let Y=E.indexOf(W.inputSource);if(Y===-1)return;let ce=M[Y];ce!==void 0&&(ce.update(W.inputSource,W.frame,c||o),ce.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",X);for(let W=0;W<M.length;W++){let Y=E[W];Y!==null&&(E[W]=null,M[W].disconnect(Y))}b=null,B=null,x.reset(),e.setRenderTarget(m),d=null,f=null,h=null,r=null,w=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",k),r.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){let Y={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Y),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Xi(d.framebufferWidth,d.framebufferHeight,{format:fi,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let Y=null,ce=null,ge=null;p.depth&&(ge=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=p.stencil?As:xs,ce=p.stencil?Es:Vr);let Fe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Fe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Xi(f.textureWidth,f.textureHeight,{format:fi,type:Wi,depthTexture:new Fa(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(W){for(let Y=0;Y<W.removed.length;Y++){let ce=W.removed[Y],ge=E.indexOf(ce);ge>=0&&(E[ge]=null,M[ge].disconnect(ce))}for(let Y=0;Y<W.added.length;Y++){let ce=W.added[Y],ge=E.indexOf(ce);if(ge===-1){for(let ke=0;ke<M.length;ke++)if(ke>=E.length){E.push(ce),ge=ke;break}else if(E[ke]===null){E[ke]=ce,ge=ke;break}if(ge===-1)break}let Fe=M[ge];Fe&&Fe.connect(ce)}}let H=new $,ne=new $;function J(W,Y,ce){H.setFromMatrixPosition(Y.matrixWorld),ne.setFromMatrixPosition(ce.matrixWorld);let ge=H.distanceTo(ne),Fe=Y.projectionMatrix.elements,ke=ce.projectionMatrix.elements,Ce=Fe[14]/(Fe[10]-1),Ne=Fe[14]/(Fe[10]+1),ye=(Fe[9]+1)/Fe[5],U=(Fe[9]-1)/Fe[5],Ge=(Fe[8]-1)/Fe[0],Ae=(ke[8]+1)/ke[0],Ye=Ce*Ge,$e=Ce*Ae,nt=ge/(-Ge+Ae),je=nt*-Ge;if(Y.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(je),W.translateZ(nt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Fe[10]===-1)W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let I=Ce+nt,S=Ne+nt,re=Ye-je,fe=$e+(ge-je),ve=ye*Ne/S*I,pe=U*Ne/S*I;W.projectionMatrix.makePerspective(re,fe,ve,pe,I,S),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function xe(W,Y){Y===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Y.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let Y=W.near,ce=W.far;x.texture!==null&&(x.depthNear>0&&(Y=x.depthNear),x.depthFar>0&&(ce=x.depthFar)),_.near=O.near=R.near=Y,_.far=O.far=R.far=ce,(b!==_.near||B!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,B=_.far);let ge=W.parent,Fe=_.cameras;xe(_,ge);for(let ke=0;ke<Fe.length;ke++)xe(Fe[ke],ge);Fe.length===2?J(_,R,O):_.projectionMatrix.copy(R.projectionMatrix),me(W,_,ge)};function me(W,Y,ce){ce===null?W.matrix.copy(Y.matrixWorld):(W.matrix.copy(ce.matrixWorld),W.matrix.invert(),W.matrix.multiply(Y.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=jc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let Re=null;function te(W,Y){if(u=Y.getViewerPose(c||o),g=Y,u!==null){let ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let ge=!1;ce.length!==_.cameras.length&&(_.cameras.length=0,ge=!0);for(let ke=0;ke<ce.length;ke++){let Ce=ce[ke],Ne=null;if(d!==null)Ne=d.getViewport(Ce);else{let U=h.getViewSubImage(f,Ce);Ne=U.viewport,ke===0&&(e.setRenderTargetTextures(w,U.colorTexture,f.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(w))}let ye=q[ke];ye===void 0&&(ye=new zn,ye.layers.enable(ke),ye.viewport=new Vt,q[ke]=ye),ye.matrix.fromArray(Ce.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Ce.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),ke===0&&(_.matrix.copy(ye.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ge===!0&&_.cameras.push(ye)}let Fe=r.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){let ke=h.getDepthInformation(ce[0]);ke&&ke.isValid&&ke.texture&&x.init(e,ke,r.renderState)}}for(let ce=0;ce<M.length;ce++){let ge=E[ce],Fe=M[ce];ge!==null&&Fe!==void 0&&Fe.update(ge,Y,c||o)}Re&&Re(W,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let le=new lf;le.setAnimationLoop(te),this.setAnimationLoop=function(W){Re=W},this.dispose=function(){}}},Fr=new Si,E_=new qt;function A_(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,af(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,w,M,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,E)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,w,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=e.get(m),M=w.envMap,E=w.envMapRotation;M&&(p.envMap.value=M,Fr.copy(E),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),p.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(Fr)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let w=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function T_(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let E=M.program;i.uniformBlockBinding(w,E)}function c(w,M){let E=r[w.id];E===void 0&&(g(w),E=u(w),r[w.id]=E,w.addEventListener("dispose",p));let L=M.program;i.updateUBOMapping(w,L);let T=e.render.frame;s[w.id]!==T&&(f(w),s[w.id]=T)}function u(w){let M=h();w.__bindingPointIndex=M;let E=n.createBuffer(),L=w.__size,T=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,L,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,E),E}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let M=r[w.id],E=w.uniforms,L=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,R=E.length;T<R;T++){let O=Array.isArray(E[T])?E[T]:[E[T]];for(let q=0,_=O.length;q<_;q++){let b=O[q];if(d(b,T,q,L)===!0){let B=b.__offset,D=Array.isArray(b.value)?b.value:[b.value],k=0;for(let X=0;X<D.length;X++){let H=D[X],ne=x(H);typeof H=="number"||typeof H=="boolean"?(b.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,B+k,b.__data)):H.isMatrix3?(b.__data[0]=H.elements[0],b.__data[1]=H.elements[1],b.__data[2]=H.elements[2],b.__data[3]=0,b.__data[4]=H.elements[3],b.__data[5]=H.elements[4],b.__data[6]=H.elements[5],b.__data[7]=0,b.__data[8]=H.elements[6],b.__data[9]=H.elements[7],b.__data[10]=H.elements[8],b.__data[11]=0):(H.toArray(b.__data,k),k+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,M,E,L){let T=w.value,R=M+"_"+E;if(L[R]===void 0)return typeof T=="number"||typeof T=="boolean"?L[R]=T:L[R]=T.clone(),!0;{let O=L[R];if(typeof T=="number"||typeof T=="boolean"){if(O!==T)return L[R]=T,!0}else if(O.equals(T)===!1)return O.copy(T),!0}return!1}function g(w){let M=w.uniforms,E=0,L=16;for(let R=0,O=M.length;R<O;R++){let q=Array.isArray(M[R])?M[R]:[M[R]];for(let _=0,b=q.length;_<b;_++){let B=q[_],D=Array.isArray(B.value)?B.value:[B.value];for(let k=0,X=D.length;k<X;k++){let H=D[k],ne=x(H),J=E%L,xe=J%ne.boundary,me=J+xe;E+=xe,me!==0&&L-me<ne.storage&&(E+=L-me),B.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=E,E+=ne.storage}}}let T=E%L;return T>0&&(E+=L-T),w.__size=E,w.__cache={},this}function x(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function p(w){let M=w.target;M.removeEventListener("dispose",p);let E=o.indexOf(M.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function m(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Oa=class{constructor(e={}){let{canvas:t=Pg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jn,this.toneMapping=hr,this.toneMappingExposure=1;let M=this,E=!1,L=0,T=0,R=null,O=-1,q=null,_=new Vt,b=new Vt,B=null,D=new wt(0),k=0,X=t.width,H=t.height,ne=1,J=null,xe=null,me=new Vt(0,0,X,H),Re=new Vt(0,0,X,H),te=!1,le=new vo,W=!1,Y=!1,ce=new qt,ge=new qt,Fe=new $,ke=new Vt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function ye(){return R===null?ne:1}let U=i;function Ge(C,j){return t.getContext(C,j)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),U===null){let j="webgl2";if(U=Ge(j,C),U===null)throw Ge(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ae,Ye,$e,nt,je,I,S,re,fe,ve,pe,Ze,we,De,lt,be,We,ct,at,Be,gt,ue,ze,N;function Ee(){Ae=new Gy(U),Ae.init(),ue=new b_(U,Ae),Ye=new Oy(U,Ae,e,ue),$e=new y_(U),Ye.reverseDepthBuffer&&$e.buffers.depth.setReversed(!0),nt=new qy(U),je=new s_,I=new __(U,Ae,$e,je,Ye,ue,nt),S=new ky(M),re=new Hy(M),fe=new Qg(U),ze=new Ny(U,fe),ve=new Wy(U,fe,nt,ze),pe=new $y(U,ve,fe,nt),at=new Yy(U,Ye,I),be=new By(je),Ze=new r_(M,S,re,Ae,Ye,ze,be),we=new A_(M,je),De=new a_,lt=new f_(Ae),ct=new Uy(M,S,re,$e,pe,f,l),We=new g_(M,pe,Ye),N=new T_(U,nt,Ye,$e),Be=new Fy(U,Ae,nt),gt=new Xy(U,Ae,nt),nt.programs=Ze.programs,M.capabilities=Ye,M.extensions=Ae,M.properties=je,M.renderLists=De,M.shadowMap=We,M.state=$e,M.info=nt}Ee();let ie=new hu(M,U);this.xr=ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=Ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(C){C!==void 0&&(ne=C,this.setSize(X,H,!1))},this.getSize=function(C){return C.set(X,H)},this.setSize=function(C,j,se=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=C,H=j,t.width=Math.floor(C*ne),t.height=Math.floor(j*ne),se===!0&&(t.style.width=C+"px",t.style.height=j+"px"),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(X*ne,H*ne).floor()},this.setDrawingBufferSize=function(C,j,se){X=C,H=j,ne=se,t.width=Math.floor(C*se),t.height=Math.floor(j*se),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(_)},this.getViewport=function(C){return C.copy(me)},this.setViewport=function(C,j,se,oe){C.isVector4?me.set(C.x,C.y,C.z,C.w):me.set(C,j,se,oe),$e.viewport(_.copy(me).multiplyScalar(ne).round())},this.getScissor=function(C){return C.copy(Re)},this.setScissor=function(C,j,se,oe){C.isVector4?Re.set(C.x,C.y,C.z,C.w):Re.set(C,j,se,oe),$e.scissor(b.copy(Re).multiplyScalar(ne).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){$e.setScissorTest(te=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){xe=C},this.getClearColor=function(C){return C.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(C=!0,j=!0,se=!0){let oe=0;if(C){let Q=!1;if(R!==null){let Pe=R.texture.format;Q=Pe===Lu||Pe===Iu||Pe===Pu}if(Q){let Pe=R.texture.type,Xe=Pe===Wi||Pe===Vr||Pe===po||Pe===Es||Pe===Cu||Pe===Ru,et=ct.getClearColor(),it=ct.getClearAlpha(),ut=et.r,pt=et.g,st=et.b;Xe?(d[0]=ut,d[1]=pt,d[2]=st,d[3]=it,U.clearBufferuiv(U.COLOR,0,d)):(g[0]=ut,g[1]=pt,g[2]=st,g[3]=it,U.clearBufferiv(U.COLOR,0,g))}else oe|=U.COLOR_BUFFER_BIT}j&&(oe|=U.DEPTH_BUFFER_BIT,U.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),se&&(oe|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),De.dispose(),lt.dispose(),je.dispose(),S.dispose(),re.dispose(),pe.dispose(),ze.dispose(),N.dispose(),Ze.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",pn),ie.removeEventListener("sessionend",vi),Qn.stop()};function ae(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=nt.autoReset,j=We.enabled,se=We.autoUpdate,oe=We.needsUpdate,Q=We.type;Ee(),nt.autoReset=C,We.enabled=j,We.autoUpdate=se,We.needsUpdate=oe,We.type=Q}function Oe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ft(C){let j=C.target;j.removeEventListener("dispose",ft),Bt(j)}function Bt(C){Wt(C),je.remove(C)}function Wt(C){let j=je.get(C).programs;j!==void 0&&(j.forEach(function(se){Ze.releaseProgram(se)}),C.isShaderMaterial&&Ze.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,se,oe,Q,Pe){j===null&&(j=Ce);let Xe=Q.isMesh&&Q.matrixWorld.determinant()<0,et=ul(C,j,se,oe,Q);$e.setMaterial(oe,Xe);let it=se.index,ut=1;if(oe.wireframe===!0){if(it=ve.getWireframeAttribute(se),it===void 0)return;ut=2}let pt=se.drawRange,st=se.attributes.position,Tt=pt.start*ut,zt=(pt.start+pt.count)*ut;Pe!==null&&(Tt=Math.max(Tt,Pe.start*ut),zt=Math.min(zt,(Pe.start+Pe.count)*ut)),it!==null?(Tt=Math.max(Tt,0),zt=Math.min(zt,it.count)):st!=null&&(Tt=Math.max(Tt,0),zt=Math.min(zt,st.count));let Ht=zt-Tt;if(Ht<0||Ht===1/0)return;ze.setup(Q,oe,et,se,it);let Dn,Pt=Be;if(it!==null&&(Dn=fe.get(it),Pt=gt,Pt.setIndex(Dn)),Q.isMesh)oe.wireframe===!0?($e.setLineWidth(oe.wireframeLinewidth*ye()),Pt.setMode(U.LINES)):Pt.setMode(U.TRIANGLES);else if(Q.isLine){let Ke=oe.linewidth;Ke===void 0&&(Ke=1),$e.setLineWidth(Ke*ye()),Q.isLineSegments?Pt.setMode(U.LINES):Q.isLineLoop?Pt.setMode(U.LINE_LOOP):Pt.setMode(U.LINE_STRIP)}else Q.isPoints?Pt.setMode(U.POINTS):Q.isSprite&&Pt.setMode(U.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Pt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))Pt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ke=Q._multiDrawStarts,un=Q._multiDrawCounts,Ct=Q._multiDrawCount,En=it?fe.get(it).bytesPerElement:1,Ji=je.get(oe).currentProgram.getUniforms();for(let yn=0;yn<Ct;yn++)Ji.setValue(U,"_gl_DrawID",yn),Pt.render(Ke[yn]/En,un[yn])}else if(Q.isInstancedMesh)Pt.renderInstances(Tt,Ht,Q.count);else if(se.isInstancedBufferGeometry){let Ke=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,un=Math.min(se.instanceCount,Ke);Pt.renderInstances(Tt,Ht,un)}else Pt.render(Tt,Ht)};function Mt(C,j,se){C.transparent===!0&&C.side===Nn&&C.forceSinglePass===!1?(C.side=Cn,C.needsUpdate=!0,br(C,j,se),C.side=dr,C.needsUpdate=!0,br(C,j,se),C.side=Nn):br(C,j,se)}this.compile=function(C,j,se=null){se===null&&(se=C),p=lt.get(se),p.init(j),w.push(p),se.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),C!==se&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights();let oe=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Pe=Q.material;if(Pe)if(Array.isArray(Pe))for(let Xe=0;Xe<Pe.length;Xe++){let et=Pe[Xe];Mt(et,se,Q),oe.add(et)}else Mt(Pe,se,Q),oe.add(Pe)}),w.pop(),p=null,oe},this.compileAsync=function(C,j,se=null){let oe=this.compile(C,j,se);return new Promise(Q=>{function Pe(){if(oe.forEach(function(Xe){je.get(Xe).currentProgram.isReady()&&oe.delete(Xe)}),oe.size===0){Q(C);return}setTimeout(Pe,10)}Ae.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Jt=null;function wn(C){Jt&&Jt(C)}function pn(){Qn.stop()}function vi(){Qn.start()}let Qn=new lf;Qn.setAnimationLoop(wn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(C){Jt=C,ie.setAnimationLoop(C),C===null?Qn.stop():Qn.start()},ie.addEventListener("sessionstart",pn),ie.addEventListener("sessionend",vi),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(j),j=ie.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,j,R),p=lt.get(C,w.length),p.init(j),w.push(p),ge.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),le.setFromProjectionMatrix(ge),Y=this.localClippingEnabled,W=be.init(this.clippingPlanes,Y),x=De.get(C,m.length),x.init(),m.push(x),ie.enabled===!0&&ie.isPresenting===!0){let Pe=M.xr.getDepthSensingMesh();Pe!==null&&Kr(Pe,j,-1/0,M.sortObjects)}Kr(C,j,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(J,xe),Ne=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ne&&ct.addToRenderList(x,C),this.info.render.frame++,W===!0&&be.beginShadows();let se=p.state.shadowsArray;We.render(se,C,j),W===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=x.opaque,Q=x.transmissive;if(p.setupLights(),j.isArrayCamera){let Pe=j.cameras;if(Q.length>0)for(let Xe=0,et=Pe.length;Xe<et;Xe++){let it=Pe[Xe];_r(oe,Q,C,it)}Ne&&ct.render(C);for(let Xe=0,et=Pe.length;Xe<et;Xe++){let it=Pe[Xe];Lo(x,C,it,it.viewport)}}else Q.length>0&&_r(oe,Q,C,j),Ne&&ct.render(C),Lo(x,C,j);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(M,C,j),ze.resetDefaultState(),O=-1,q=null,w.pop(),w.length>0?(p=w[w.length-1],W===!0&&be.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Kr(C,j,se,oe){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||le.intersectsSprite(C)){oe&&ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ge);let Xe=pe.update(C),et=C.material;et.visible&&x.push(C,Xe,et,se,ke.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||le.intersectsObject(C))){let Xe=pe.update(C),et=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ke.copy(C.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),ke.copy(Xe.boundingSphere.center)),ke.applyMatrix4(C.matrixWorld).applyMatrix4(ge)),Array.isArray(et)){let it=Xe.groups;for(let ut=0,pt=it.length;ut<pt;ut++){let st=it[ut],Tt=et[st.materialIndex];Tt&&Tt.visible&&x.push(C,Xe,Tt,se,ke.z,st)}}else et.visible&&x.push(C,Xe,et,se,ke.z,null)}}let Pe=C.children;for(let Xe=0,et=Pe.length;Xe<et;Xe++)Kr(Pe[Xe],j,se,oe)}function Lo(C,j,se,oe){let Q=C.opaque,Pe=C.transmissive,Xe=C.transparent;p.setupLightsView(se),W===!0&&be.setGlobalState(M.clippingPlanes,se),oe&&$e.viewport(_.copy(oe)),Q.length>0&&Ri(Q,j,se),Pe.length>0&&Ri(Pe,j,se),Xe.length>0&&Ri(Xe,j,se),$e.buffers.depth.setTest(!0),$e.buffers.depth.setMask(!0),$e.buffers.color.setMask(!0),$e.setPolygonOffset(!1)}function _r(C,j,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new Xi(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?Mo:Wi,minFilter:zr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));let Pe=p.state.transmissionRenderTarget[oe.id],Xe=oe.viewport||_;Pe.setSize(Xe.z,Xe.w);let et=M.getRenderTarget();M.setRenderTarget(Pe),M.getClearColor(D),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),Ne&&ct.render(se);let it=M.toneMapping;M.toneMapping=hr;let ut=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),W===!0&&be.setGlobalState(M.clippingPlanes,oe),Ri(C,se,oe),I.updateMultisampleRenderTarget(Pe),I.updateRenderTargetMipmap(Pe),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let st=0,Tt=j.length;st<Tt;st++){let zt=j[st],Ht=zt.object,Dn=zt.geometry,Pt=zt.material,Ke=zt.group;if(Pt.side===Nn&&Ht.layers.test(oe.layers)){let un=Pt.side;Pt.side=Cn,Pt.needsUpdate=!0,Gs(Ht,se,oe,Dn,Pt,Ke),Pt.side=un,Pt.needsUpdate=!0,pt=!0}}pt===!0&&(I.updateMultisampleRenderTarget(Pe),I.updateRenderTargetMipmap(Pe))}M.setRenderTarget(et),M.setClearColor(D,k),ut!==void 0&&(oe.viewport=ut),M.toneMapping=it}function Ri(C,j,se){let oe=j.isScene===!0?j.overrideMaterial:null;for(let Q=0,Pe=C.length;Q<Pe;Q++){let Xe=C[Q],et=Xe.object,it=Xe.geometry,ut=oe===null?Xe.material:oe,pt=Xe.group;et.layers.test(se.layers)&&Gs(et,j,se,it,ut,pt)}}function Gs(C,j,se,oe,Q,Pe){C.onBeforeRender(M,j,se,oe,Q,Pe),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(M,j,se,oe,C,Pe),Q.transparent===!0&&Q.side===Nn&&Q.forceSinglePass===!1?(Q.side=Cn,Q.needsUpdate=!0,M.renderBufferDirect(se,j,oe,Q,C,Pe),Q.side=dr,Q.needsUpdate=!0,M.renderBufferDirect(se,j,oe,Q,C,Pe),Q.side=Nn):M.renderBufferDirect(se,j,oe,Q,C,Pe),C.onAfterRender(M,j,se,oe,Q,Pe)}function br(C,j,se){j.isScene!==!0&&(j=Ce);let oe=je.get(C),Q=p.state.lights,Pe=p.state.shadowsArray,Xe=Q.state.version,et=Ze.getParameters(C,Q.state,Pe,j,se),it=Ze.getProgramCacheKey(et),ut=oe.programs;oe.environment=C.isMeshStandardMaterial?j.environment:null,oe.fog=j.fog,oe.envMap=(C.isMeshStandardMaterial?re:S).get(C.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,ut===void 0&&(C.addEventListener("dispose",ft),ut=new Map,oe.programs=ut);let pt=ut.get(it);if(pt!==void 0){if(oe.currentProgram===pt&&oe.lightsStateVersion===Xe)return Do(C,et),pt}else et.uniforms=Ze.getUniforms(C),C.onBeforeCompile(et,M),pt=Ze.acquireProgram(et,it),ut.set(it,pt),oe.uniforms=et.uniforms;let st=oe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(st.clippingPlanes=be.uniform),Do(C,et),oe.needsLights=dl(C),oe.lightsStateVersion=Xe,oe.needsLights&&(st.ambientLightColor.value=Q.state.ambient,st.lightProbe.value=Q.state.probe,st.directionalLights.value=Q.state.directional,st.directionalLightShadows.value=Q.state.directionalShadow,st.spotLights.value=Q.state.spot,st.spotLightShadows.value=Q.state.spotShadow,st.rectAreaLights.value=Q.state.rectArea,st.ltc_1.value=Q.state.rectAreaLTC1,st.ltc_2.value=Q.state.rectAreaLTC2,st.pointLights.value=Q.state.point,st.pointLightShadows.value=Q.state.pointShadow,st.hemisphereLights.value=Q.state.hemi,st.directionalShadowMap.value=Q.state.directionalShadowMap,st.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,st.spotShadowMap.value=Q.state.spotShadowMap,st.spotLightMatrix.value=Q.state.spotLightMatrix,st.spotLightMap.value=Q.state.spotLightMap,st.pointShadowMap.value=Q.state.pointShadowMap,st.pointShadowMatrix.value=Q.state.pointShadowMatrix),oe.currentProgram=pt,oe.uniformsList=null,pt}function Zi(C){if(C.uniformsList===null){let j=C.currentProgram.getUniforms();C.uniformsList=bs.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function Do(C,j){let se=je.get(C);se.outputColorSpace=j.outputColorSpace,se.batching=j.batching,se.batchingColor=j.batchingColor,se.instancing=j.instancing,se.instancingColor=j.instancingColor,se.instancingMorph=j.instancingMorph,se.skinning=j.skinning,se.morphTargets=j.morphTargets,se.morphNormals=j.morphNormals,se.morphColors=j.morphColors,se.morphTargetsCount=j.morphTargetsCount,se.numClippingPlanes=j.numClippingPlanes,se.numIntersection=j.numClipIntersection,se.vertexAlphas=j.vertexAlphas,se.vertexTangents=j.vertexTangents,se.toneMapping=j.toneMapping}function ul(C,j,se,oe,Q){j.isScene!==!0&&(j=Ce),I.resetTextureUnits();let Pe=j.fog,Xe=oe.isMeshStandardMaterial?j.environment:null,et=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:gr,it=(oe.isMeshStandardMaterial?re:S).get(oe.envMap||Xe),ut=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pt=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),st=!!se.morphAttributes.position,Tt=!!se.morphAttributes.normal,zt=!!se.morphAttributes.color,Ht=hr;oe.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ht=M.toneMapping);let Dn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Pt=Dn!==void 0?Dn.length:0,Ke=je.get(oe),un=p.state.lights;if(W===!0&&(Y===!0||C!==q)){let Fn=C===q&&oe.id===O;be.setState(oe,C,Fn)}let Ct=!1;oe.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==un.state.version||Ke.outputColorSpace!==et||Q.isBatchedMesh&&Ke.batching===!1||!Q.isBatchedMesh&&Ke.batching===!0||Q.isBatchedMesh&&Ke.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Ke.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Ke.instancing===!1||!Q.isInstancedMesh&&Ke.instancing===!0||Q.isSkinnedMesh&&Ke.skinning===!1||!Q.isSkinnedMesh&&Ke.skinning===!0||Q.isInstancedMesh&&Ke.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ke.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ke.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ke.instancingMorph===!1&&Q.morphTexture!==null||Ke.envMap!==it||oe.fog===!0&&Ke.fog!==Pe||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==be.numPlanes||Ke.numIntersection!==be.numIntersection)||Ke.vertexAlphas!==ut||Ke.vertexTangents!==pt||Ke.morphTargets!==st||Ke.morphNormals!==Tt||Ke.morphColors!==zt||Ke.toneMapping!==Ht||Ke.morphTargetsCount!==Pt)&&(Ct=!0):(Ct=!0,Ke.__version=oe.version);let En=Ke.currentProgram;Ct===!0&&(En=br(oe,j,Q));let Ji=!1,yn=!1,Ws=!1,Kt=En.getUniforms(),yi=Ke.uniforms;if($e.useProgram(En.program)&&(Ji=!0,yn=!0,Ws=!0),oe.id!==O&&(O=oe.id,yn=!0),Ji||q!==C){Ye.reverseDepthBuffer?(ce.copy(C.projectionMatrix),Lg(ce),Dg(ce),Kt.setValue(U,"projectionMatrix",ce)):Kt.setValue(U,"projectionMatrix",C.projectionMatrix),Kt.setValue(U,"viewMatrix",C.matrixWorldInverse);let Fn=Kt.map.cameraPosition;Fn!==void 0&&Fn.setValue(U,Fe.setFromMatrixPosition(C.matrixWorld)),Ye.logarithmicDepthBuffer&&Kt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Kt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),q!==C&&(q=C,yn=!0,Ws=!0)}if(Q.isSkinnedMesh){Kt.setOptional(U,Q,"bindMatrix"),Kt.setOptional(U,Q,"bindMatrixInverse");let Fn=Q.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),Kt.setValue(U,"boneTexture",Fn.boneTexture,I))}Q.isBatchedMesh&&(Kt.setOptional(U,Q,"batchingTexture"),Kt.setValue(U,"batchingTexture",Q._matricesTexture,I),Kt.setOptional(U,Q,"batchingIdTexture"),Kt.setValue(U,"batchingIdTexture",Q._indirectTexture,I),Kt.setOptional(U,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Kt.setValue(U,"batchingColorTexture",Q._colorsTexture,I));let Mr=se.morphAttributes;if((Mr.position!==void 0||Mr.normal!==void 0||Mr.color!==void 0)&&at.update(Q,se,En),(yn||Ke.receiveShadow!==Q.receiveShadow)&&(Ke.receiveShadow=Q.receiveShadow,Kt.setValue(U,"receiveShadow",Q.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(yi.envMap.value=it,yi.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&j.environment!==null&&(yi.envMapIntensity.value=j.environmentIntensity),yn&&(Kt.setValue(U,"toneMappingExposure",M.toneMappingExposure),Ke.needsLights&&hl(yi,Ws),Pe&&oe.fog===!0&&we.refreshFogUniforms(yi,Pe),we.refreshMaterialUniforms(yi,oe,ne,H,p.state.transmissionRenderTarget[C.id]),bs.upload(U,Zi(Ke),yi,I)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(bs.upload(U,Zi(Ke),yi,I),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Kt.setValue(U,"center",Q.center),Kt.setValue(U,"modelViewMatrix",Q.modelViewMatrix),Kt.setValue(U,"normalMatrix",Q.normalMatrix),Kt.setValue(U,"modelMatrix",Q.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let Fn=oe.uniformsGroups;for(let Qr=0,fl=Fn.length;Qr<fl;Qr++){let Uo=Fn[Qr];N.update(Uo,En),N.bind(Uo,En)}}return En}function hl(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function dl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,j,se){je.get(C.texture).__webglTexture=j,je.get(C.depthTexture).__webglTexture=se;let oe=je.get(C);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||Ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,j){let se=je.get(C);se.__webglFramebuffer=j,se.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,se=0){R=C,L=j,T=se;let oe=!0,Q=null,Pe=!1,Xe=!1;if(C){let it=je.get(C);if(it.__useDefaultFramebuffer!==void 0)$e.bindFramebuffer(U.FRAMEBUFFER,null),oe=!1;else if(it.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(it.__hasExternalTextures)I.rebindTextures(C,je.get(C.texture).__webglTexture,je.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let st=C.depthTexture;if(it.__boundDepthTexture!==st){if(st!==null&&je.has(st)&&(C.width!==st.image.width||C.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let ut=C.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Xe=!0);let pt=je.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(pt[j])?Q=pt[j][se]:Q=pt[j],Pe=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?Q=je.get(C).__webglMultisampledFramebuffer:Array.isArray(pt)?Q=pt[se]:Q=pt,_.copy(C.viewport),b.copy(C.scissor),B=C.scissorTest}else _.copy(me).multiplyScalar(ne).floor(),b.copy(Re).multiplyScalar(ne).floor(),B=te;if($e.bindFramebuffer(U.FRAMEBUFFER,Q)&&oe&&$e.drawBuffers(C,Q),$e.viewport(_),$e.scissor(b),$e.setScissorTest(B),Pe){let it=je.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+j,it.__webglTexture,se)}else if(Xe){let it=je.get(C.texture),ut=j||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,it.__webglTexture,se||0,ut)}O=-1},this.readRenderTargetPixels=function(C,j,se,oe,Q,Pe,Xe){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=je.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(et=et[Xe]),et){$e.bindFramebuffer(U.FRAMEBUFFER,et);try{let it=C.texture,ut=it.format,pt=it.type;if(!Ye.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-oe&&se>=0&&se<=C.height-Q&&U.readPixels(j,se,oe,Q,ue.convert(ut),ue.convert(pt),Pe)}finally{let it=R!==null?je.get(R).__webglFramebuffer:null;$e.bindFramebuffer(U.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(C,j,se,oe,Q,Pe,Xe){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=je.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(et=et[Xe]),et){let it=C.texture,ut=it.format,pt=it.type;if(!Ye.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=C.width-oe&&se>=0&&se<=C.height-Q){$e.bindFramebuffer(U.FRAMEBUFFER,et);let st=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,st),U.bufferData(U.PIXEL_PACK_BUFFER,Pe.byteLength,U.STREAM_READ),U.readPixels(j,se,oe,Q,ue.convert(ut),ue.convert(pt),0);let Tt=R!==null?je.get(R).__webglFramebuffer:null;$e.bindFramebuffer(U.FRAMEBUFFER,Tt);let zt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ig(U,zt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,st),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Pe),U.deleteBuffer(st),U.deleteSync(zt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,j=null,se=0){C.isTexture!==!0&&(Sa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,C=arguments[1]);let oe=Math.pow(2,-se),Q=Math.floor(C.image.width*oe),Pe=Math.floor(C.image.height*oe),Xe=j!==null?j.x:0,et=j!==null?j.y:0;I.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,se,0,0,Xe,et,Q,Pe),$e.unbindTexture()},this.copyTextureToTexture=function(C,j,se=null,oe=null,Q=0){C.isTexture!==!0&&(Sa("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,C=arguments[1],j=arguments[2],Q=arguments[3]||0,se=null);let Pe,Xe,et,it,ut,pt;se!==null?(Pe=se.max.x-se.min.x,Xe=se.max.y-se.min.y,et=se.min.x,it=se.min.y):(Pe=C.image.width,Xe=C.image.height,et=0,it=0),oe!==null?(ut=oe.x,pt=oe.y):(ut=0,pt=0);let st=ue.convert(j.format),Tt=ue.convert(j.type);I.setTexture2D(j,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,j.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,j.unpackAlignment);let zt=U.getParameter(U.UNPACK_ROW_LENGTH),Ht=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Dn=U.getParameter(U.UNPACK_SKIP_PIXELS),Pt=U.getParameter(U.UNPACK_SKIP_ROWS),Ke=U.getParameter(U.UNPACK_SKIP_IMAGES),un=C.isCompressedTexture?C.mipmaps[Q]:C.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,un.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,un.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,et),U.pixelStorei(U.UNPACK_SKIP_ROWS,it),C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Q,ut,pt,Pe,Xe,st,Tt,un.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Q,ut,pt,un.width,un.height,st,un.data):U.texSubImage2D(U.TEXTURE_2D,Q,ut,pt,Pe,Xe,st,Tt,un),U.pixelStorei(U.UNPACK_ROW_LENGTH,zt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ht),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Dn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Pt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ke),Q===0&&j.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),$e.unbindTexture()},this.copyTextureToTexture3D=function(C,j,se=null,oe=null,Q=0){C.isTexture!==!0&&(Sa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,oe=arguments[1]||null,C=arguments[2],j=arguments[3],Q=arguments[4]||0);let Pe,Xe,et,it,ut,pt,st,Tt,zt,Ht=C.isCompressedTexture?C.mipmaps[Q]:C.image;se!==null?(Pe=se.max.x-se.min.x,Xe=se.max.y-se.min.y,et=se.max.z-se.min.z,it=se.min.x,ut=se.min.y,pt=se.min.z):(Pe=Ht.width,Xe=Ht.height,et=Ht.depth,it=0,ut=0,pt=0),oe!==null?(st=oe.x,Tt=oe.y,zt=oe.z):(st=0,Tt=0,zt=0);let Dn=ue.convert(j.format),Pt=ue.convert(j.type),Ke;if(j.isData3DTexture)I.setTexture3D(j,0),Ke=U.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)I.setTexture2DArray(j,0),Ke=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,j.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,j.unpackAlignment);let un=U.getParameter(U.UNPACK_ROW_LENGTH),Ct=U.getParameter(U.UNPACK_IMAGE_HEIGHT),En=U.getParameter(U.UNPACK_SKIP_PIXELS),Ji=U.getParameter(U.UNPACK_SKIP_ROWS),yn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ht.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ht.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,it),U.pixelStorei(U.UNPACK_SKIP_ROWS,ut),U.pixelStorei(U.UNPACK_SKIP_IMAGES,pt),C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Ke,Q,st,Tt,zt,Pe,Xe,et,Dn,Pt,Ht.data):j.isCompressedArrayTexture?U.compressedTexSubImage3D(Ke,Q,st,Tt,zt,Pe,Xe,et,Dn,Ht.data):U.texSubImage3D(Ke,Q,st,Tt,zt,Pe,Xe,et,Dn,Pt,Ht),U.pixelStorei(U.UNPACK_ROW_LENGTH,un),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct),U.pixelStorei(U.UNPACK_SKIP_PIXELS,En),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ji),U.pixelStorei(U.UNPACK_SKIP_IMAGES,yn),Q===0&&j.generateMipmaps&&U.generateMipmap(Ke),$e.unbindTexture()},this.initRenderTarget=function(C){je.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),$e.unbindTexture()},this.resetState=function(){L=0,T=0,R=null,$e.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Du?"display-p3":"srgb",t.unpackColorSpace=Ft.workingColorSpace===Ya?"display-p3":"srgb"}};var Ls=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ds=class extends mr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ba=new $,ka=new $,Ud=new qt,co=new mo,pa=new Ts,oc=new $,Nd=new $,yo=class extends Rn{constructor(e=new Pn,t=new Ds){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ba.fromBufferAttribute(t,r-1),ka.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ba.distanceTo(ka);e.setAttribute("lineDistance",new ln(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),pa.radius+=s,e.ray.intersectsSphere(pa)===!1)return;Ud.copy(r).invert(),co.copy(e.ray).applyMatrix4(Ud);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=u.getX(x),w=u.getX(x+1),M=ma(this,e,co,l,m,w);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(g-1),p=u.getX(d),m=ma(this,e,co,l,x,p);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=ma(this,e,co,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=ma(this,e,co,l,g-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ma(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(Ba.fromBufferAttribute(o,r),ka.fromBufferAttribute(o,s),t.distanceSqToSegment(Ba,ka,oc,Nd)>i)return;oc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(oc);if(!(l<e.near||l>e.far))return{distance:l,point:Nd.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Fd=new $,Od=new $,du=class extends yo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Fd.fromBufferAttribute(t,r),Od.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Fd.distanceTo(Od);e.setAttribute("lineDistance",new ln(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xo=class extends Zn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var za=class n extends Pn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new $,f=new $,d=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let w=[],M=m/i,E=0;m===0&&o===0?E=.5/t:m===i&&l===Math.PI&&(E=-.5/t);for(let L=0;L<=t;L++){let T=L/t;h.x=-e*Math.cos(r+T*s)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(r+T*s)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),p.push(T+E,1-M),w.push(c++)}u.push(w)}for(let m=0;m<i;m++)for(let w=0;w<t;w++){let M=u[m][w+1],E=u[m][w],L=u[m+1][w],T=u[m+1][w+1];(m!==0||o>0)&&d.push(M,E,T),(m!==i-1||l<Math.PI)&&d.push(E,L,T)}this.setIndex(d),this.setAttribute("position",new ln(g,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gr=class extends mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nf,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ga(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function C_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Us=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fu=class extends Us{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gh:s=e,a=2*t-i;break;case Wh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:o=e,l=2*i-t;break;case Wh:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,w=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*p+(1.5+d)*x+.5*g,E=d*p-d*x;for(let L=0;L!==a;++L)s[L]=m*o[u+L]+w*o[c+L]+M*o[l+L]+E*o[h+L];return s}},pu=class extends Us{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},mu=class extends Us{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ga(t,this.TimeBufferType),this.values=ga(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ga(e.times,Array),values:ga(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case $c:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&C_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Pl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=$c;var Wr=class extends pi{constructor(e,t,i){super(e,t,i)}};Wr.prototype.ValueTypeName="bool";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=wa;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends pi{};gu.prototype.ValueTypeName="color";var vu=class extends pi{};vu.prototype.ValueTypeName="number";var yu=class extends Us{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)pr.slerpFlat(s,0,o,c-a,o,c,l);return s}},Va=class extends pi{InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends pi{constructor(e,t,i){super(e,t,i)}};Xr.prototype.ValueTypeName="string";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=wa;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var xu=class extends pi{};xu.prototype.ValueTypeName="vector";var _u=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},R_=new _u,bu=class{constructor(e){this.manager=e!==void 0?e:R_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bu.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=class extends Rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ha=class extends _o{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ac=new qt,Bd=new $,kd=new $,Ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bd),kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kd),t.updateMatrixWorld(),ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zd=new qt,uo=new $,lc=new $,Mu=class extends Ga{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Vt(2,1,1,1),new Vt(0,1,1,1),new Vt(3,1,1,1),new Vt(1,1,1,1),new Vt(3,0,1,1),new Vt(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),uo.setFromMatrixPosition(e.matrixWorld),i.position.copy(uo),lc.copy(i.position),lc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(lc),i.updateMatrixWorld(),r.makeTranslation(-uo.x,-uo.y,-uo.z),zd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd)}},Wa=class extends _o{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Su=class extends Ga{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bo=class extends _o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new Su}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Nu="\\[\\]\\.:\\/",P_=new RegExp("["+Nu+"]","g"),Fu="[^"+Nu+"]",I_="[^"+Nu.replace("\\.","")+"]",L_=/((?:WC+[\/:])*)/.source.replace("WC",Fu),D_=/(WCOD+)?/.source.replace("WCOD",I_),U_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),N_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),F_=new RegExp("^"+L_+D_+U_+N_+"$"),O_=["material","materials","bones","map"],wu=class{constructor(e,t,i){let r=i||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(P_,"")}static parseTrackName(e){let t=F_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);O_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=wu;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hb=new Float32Array(1);var Vd=new qt,Ns=class{constructor(e,t,i=0,r=1/0){this.ray=new mo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(e,t=!0,i=[]){return Eu(e,this,i,t),i.sort(Hd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Eu(e[r],this,i,t);return i.sort(Hd),i}};function Hd(n,e){return n.distance-e.distance}function Eu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Eu(s[o],e,t,!0)}}var va=new ii,Xa=class extends du{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Pn;s.setIndex(new bn(i,1)),s.setAttribute("position",new bn(r,3)),super(s,new Ds({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&va.setFromObject(this.object),va.isEmpty())return;let t=va.min,i=va.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Os=(n,e,t)=>to(n,e,Object.entries(t)),qr=Math.PI/180,Bs=n=>+n.toFixed(3),B_=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),Yr=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function Ou(){let n=xt("date"),e=Date.parse(xt("fromDay")),t=Date.parse(xt("toDay"));if(xt("period")==="day")return[n];if(xt("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function k_(n,e,t,i){let[r,s,o]=n.local,a=s*s+o*o;if(a<1e-8||n.alt<=0||s<=0)return null;let l=(i*o+Math.sqrt(Math.max(0,i*i*o*o+a*(e*e-i*i))))/a;return[t-r*l,Math.atan2(i-o*l,s*l)/qr]}function z_({m:n,times:e,position:t,mode:i}){let r=Math.max(Qt("radius"),Math.ceil(n.radius+3)),s=Qt("margin"),o=[],a=i==="calendar"?[720]:e;for(let h of Ou())for(let f of a){let d=t(f,jt(h));for(let g of[-1,1])for(let x=-6;x<=6;x++){let p=k_(d,r,g*(n.cols*n.axial/2),x/6*n.rows*n.pitch/2);p&&o.push(p)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let l=Math.min(354,Math.ceil(o.reduce((h,f)=>Math.max(h,Math.abs(f[1])*2),15)+2*s/r/qr)),c=Array.from({length:41},(h,f)=>{let d=(f/40-.5)*l,g=o.filter(m=>Math.abs(d-m[1])<l/40+8+s/r/qr);g.length||(g=[o.reduce((m,w)=>Math.abs(m[1]-d)<Math.abs(w[1]-d)?m:w)]);let x=g.reduce((m,w)=>Math.min(m,w[0]),1/0)-s,p=g.reduce((m,w)=>Math.max(m,w[0]),-1/0)+s;return[Bs((x+p)/2),Bs(Math.max(n.length*.55,p-x))]}),u=Math.max(...c.map(([h,f])=>2*Math.abs(h)+f));if(u>Qt("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");Ie("radius").value=r,Ie("aperture").value=l;for(let h of["rx","ry","rz","tilt"])Ie(h).value=0;return["orbit","sella","petal","double"].includes(xt("receiver"))||(Ie("receiver").value="orbit"),Ie("envelope").value=JSON.stringify({rows:c,width:u}),o.length+" puntos \xB7 "+Ou().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function Bu(n,{position:e}){let t=n.width,i=n.height,r=xt("date").slice(0,4),s=xt("date"),o={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},a=(g,x,p)=>o.signature.push({x:g,y:x,t:p}),l=(g,x)=>{x.length>1&&o[g].push(x)};function c(g,x){let p=e(g,jt(x));if(p.alt<=0)return null;let m=n.trace(new $,new $(...p.world).negate());return m?.face.materialIndex===0?[Bs(m.uv.x*t),Bs((1-m.uv.y)*i)]:null}function u(g,x){let p=[];for(let m of x)(!m||p.length&&Math.abs(p.at(-1)[1]-m[1])>i*.55)&&(l(g,p),p=[]),m&&p.push(m);l(g,p)}let h=Math.max(1,Qt("spacing"));if(xt("grid")==="polar"){for(let g=0;g<360;g+=30)l("grid",[[t/2,i/2],[t/2+Math.min(t,i)*.47*Math.cos(g*qr),i/2+Math.min(t,i)*.47*Math.sin(g*qr)]]);for(let g=h;g<Math.min(t,i)/2;g+=h)l("grid",Array.from({length:73},(x,p)=>[t/2+g*Math.cos(p*5*qr),i/2+g*Math.sin(p*5*qr)]))}else if(xt("grid")!=="off"){for(let g=h;g<t;g+=h)l("grid",[[g,0],[g,i]]);for(let g=h;g<i;g+=h)l("grid",[[0,g],[t,g]])}let f=Array.from({length:12},(g,x)=>r+"-"+String(x+1).padStart(2,"0")+"-21"),d=[r+"-12-21",r+"-03-20",r+"-06-21"];if(xt("lines")!=="off"){for(let g of xt("lines")==="monthly"?f:[s,...d])u("tracks",Array.from({length:73},(x,p)=>c(360+p*10,g)));for(let g=360;g<=1080;g+=Math.max(1,Qt("hourStep")))u("hours",Array.from({length:13},(x,p)=>c(g,new Date(Date.UTC(+r,5,21+p*15)).toISOString().slice(0,10)))),g%60===0&&xt("lines")==="monthly"&&u("analemmas",[...f,f[0]].map(x=>{let p=Zs(x,g,Qt("lon"),xt("zone")).match(/(\d\d):(\d\d)/);if(!p)return null;let m=60*+p[1]+ +p[2]-g;return m-=1440*Math.round(m/1440),c(g-m,x)}))}if(xt("border")!=="off")for(let g of xt("border")==="two"?[.6,1.2]:[.6])l("frame",[[g,g],[t-g,g],[t-g,i-g],[g,i-g],[g,g]]);return xt("importArt")&&(o.external=JSON.parse(xt("importArt")).map(g=>g.map(([x,p])=>[x*t,p*i]))),xt("legendText")&&a(Qt("tx"),Qt("ty"),xt("legendText")),xt("coords")==="yes"&&a(2,i-2,xt("lat")+"\xB0  "+xt("lon")+"\xB0  "+xt("elev")+" m"),{layers:o,w:t,h:i,stroke:Qt("stroke"),font:Qt("letterSize"),exclusion:Qt("reserve"),color:xt("inkColor")}}function wo(n,e,t){let{w:i,h:r,layers:s,color:o,font:a,stroke:l,exclusion:c}=n;if(!/^#[a-f0-9]{6}$/i.test(o)||![i,r,l,a,c].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-c)/2+" 0h"+c+"v"+r+"h-"+c+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-c)/2,0,c,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=l,e.font=a+"px Georgia");for(let[h,f]of Object.entries(s))if(!(!/^[a-z]+$/.test(h)||t&&t!==h)){u+='<g id="'+h+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+l+'" fill="none">';for(let d of f){if(d.t!=null){if(![d.x,d.y].every(Number.isFinite))continue;e?.fillText(d.t,d.x,d.y),u+='<text x="'+d.x+'" y="'+d.y+'" font-size="'+a+'" font-family="Georgia" stroke="none" fill="'+o+'">'+B_(d.t)+"</text>";continue}let g="M"+d.map(x=>x.map(Bs).join(" ")).join("L");e&&e.stroke(new Path2D(g)),u+='<path d="'+g+'"/>'}u+="</g>"}return e&&e.restore(),Yr(i,r,u)}function pf(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))Ie("receiver").add(new Option(e,n));Ie("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art">'+Os("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+ei("margin","Margen \xB7 mm",3,0,25)+ei("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),Ie("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+Os("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+Os("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+Os("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+Os("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+Os("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+ei("spacing","Paso \xB7 mm",5,1,50)+ei("stroke","Trazo \xB7 mm",.12,.02,1)+ei("letterSize","Texto \xB7 mm",2,.5,8)+ei("reserve","Franja libre \xB7 mm",0,0,100)+ei("tx","X \xB7 mm",2,0,600)+ei("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function mf(n,e,t,i){Ie("emptyLines").onclick=()=>{Ie("importArt").value="",Ie("applyArt").click()},Ie("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),l=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!l||l.length!==4||!l.every(Number.isFinite)||l[2]<=0||l[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let c=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let h=u.localName==="line"?["x1","y1","x2","y2"].map(f=>u.getAttribute(f)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!h||/[^0-9ML., +\s-]/.test(h))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let f of h.split("M").filter(Boolean)){let d=f.trim().split(/[ ,L\s]+/).map(Number);if(d.length<4||d.length%2||!d.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");c.push(Array.from({length:d.length/2},(g,x)=>[(d[2*x]-l[0])/l[2],(d[2*x+1]-l[1])/l[3]]))}}if(!c.length)throw Error("No hay trayectorias lineales.");Ie("importArt").value=JSON.stringify(c),Ie("applyArt").click()}catch(o){Ie("artInfo").textContent=o.message}finally{s.target.value=""}},Ie("adapt").onclick=async()=>{let s=Ie("adaptInfo");try{let o=z_(n());Ie("art").value="",e(!1);let{m:a,viewer:l,times:c,position:u,mode:h}=n(),f=l.receiver,d=h==="calendar"?[720]:c,g=Ou(),x=Ie("cover"),p=x.getContext("2d");x.hidden=!1,p.clearRect(0,0,480,180);let m=0,w=0;for(let[M,E]of g.entries()){if(l.receiver!==f)return;for(let[L,T]of d.entries()){let R=i(f,a,u(T,jt(E)));p.fillStyle=R.open?R.hits===R.open?"#479f83":R.hits?"#d19a41":"#c55043":"#566465",p.fillRect(480*L/d.length,180*M/g.length,480/d.length-1,180/g.length-1),m+=R.open,w+=R.hits}s.textContent=o+" "+w+"/"+m+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=n().viewer.receiver;if(!s){Ie("artInfo").textContent="Activa primero un receptor.";return}return Bu(s,n())}Ie("applyArt").onclick=()=>{let s=r();s&&(Ie("art").value=JSON.stringify(s),e(!1),Ie("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},Ie("clearArt").onclick=()=>{Ie("art").value="",e(!1)},Ie("svgArt").onclick=()=>{let s=r();s&&t("svg",wo(s),"inscripciones")}}function gf(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,o=t.H+i.radius+55,a=t.foot+15,l=i.radius+25,c=Bs,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',h=(k,X,H,ne)=>u+='<rect x="'+k+'" y="'+X+'" width="'+H+'" height="'+ne+'"/>';h(a+t.B,l-i.radius*.58,i.length,i.radius),h(a-5,l+18,10,r),h(a-t.foot,l+t.H,2*t.foot,7),h(a-6,l-6,12,24),h(a+4,l-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+l+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(l+t.H+12)+"M6 "+l+"H"+(s-6)+'"/></g>';let f=(k,X,H)=>'<text x="'+k+'" y="'+X+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+H+"</text>";u+=f(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+f(a+t.B,l-i.radius*.58-3,"L "+c(i.length)+" \xD7 R "+i.radius)+f(a+8,l+18,"Eje \xD84 \xB7 Z")+f(a+8,l+20+r/2,"\xD810 \xD7 "+r)+f(a-t.foot,l+t.H+13,"\xD8"+c(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let d={"planos/alzado.svg":Yr(s,o,u)};if(!n)return d;d["receptor/completo.svg"]=wo(e);for(let k of Object.keys(e.layers))d["receptor/"+k+".svg"]=wo(e,null,k);let{o:g,width:x,height:p}=n,m=["orbit","petal","double"].includes(g.kind),w=Array.from({length:121},(k,X)=>m?n.section(X/120):[0,x]),M=Math.min(...w.map(([k,X])=>k-X/2)),E=Math.max(...w.map(([k,X])=>k+X/2));function L([k,X]){let[H,ne]=m?n.section(Math.max(0,Math.min(1,X/p))):[0,x];return[c(H-M+(k/x-.5)*ne),c(X)]}let T=[...w.map((k,X)=>L([0,p*X/120])),...w.map((k,X)=>L([x,p*X/120])).reverse()],R=["sphere","sella","spiral"].includes(g.kind),O=R?"receptor/mapa-uv":"receptor/desarrollo-interior";T.push(T[0]);let q=[[R?"UV":"CUT",T]];for(let[k,X]of Object.entries(e.layers))for(let H of X)if(Array.isArray(H)){let ne=[];for(let J=1;J<H.length;J++){let[xe,me]=H[J-1],[Re,te]=H[J],le=Math.min(240,Math.max(1,Math.ceil(Math.hypot(Re-xe,te-me))));for(let W=0;W<=le;W++){let Y=[xe+(Re-xe)*W/le,me+(te-me)*W/le];e.exclusion>0&&Math.abs(Y[0]-x/2)<e.exclusion/2?(ne.length>1&&q.push([k,ne]),ne=[]):ne.push(L(Y))}}ne.length>1&&q.push([k,ne])}let _=q.map(([k,X])=>'<polyline data-layer="'+k+'" stroke="'+(k==="CUT"?"#d02824":"#175791")+'" points="'+X.map(H=>H.join(",")).join(" ")+'"/>'),b=k=>Yr(c(E-M),c(p),'<g fill="none" stroke-width="'+e.stroke+'">'+k+"</g>");d[O+".svg"]=b(_.join("")),d[O+"-contorno.svg"]=b(_[0]);let B=["0","SECTION","2","ENTITIES"];for(let[k,X]of q)for(let H=1;H<X.length;H++){let[ne,J]=X[H-1],[xe,me]=X[H];(ne!==xe||J!==me)&&B.push(0,"LINE",8,k,10,c(ne),20,c(p-J),30,0,11,c(xe),21,c(p-me),31,0)}d[O+".dxf"]=B.concat(0,"ENDSEC",0,"EOF","").join(`
`);let D=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let k=0;k<=12;k++){let X=0;for(let ne=0;ne<80;ne++)X+=n.point(ne/80,k/12).distanceTo(n.point((ne+1)/80,k/12));let H=w[k*10][1];D.push([c(k/12),c(H),c(X),c(X-H)].join(";"))}return d["receptor/deformacion.csv"]=D.join(`
`),d}var vf={magic:"0.8.0",digital:"0.7.0",video:"0.7.0",picture:"0.7.0",poem:"0.7.0",calendar:"0.7.0",ring:"0.7.0",engine:"0.5.0",custom:"0.7.0",planar:"0.7.0",shadow:"0.1.0"};function yf(n){let e=new TextEncoder,t=[],i=[],r=(...a)=>{let l=new Uint8Array(a.reduce((h,f)=>h+(Array.isArray(f)?4:2),0)),c=new DataView(l.buffer),u=0;for(let h of a)Array.isArray(h)?(c.setUint32(u,h[0],!0),u+=4):(c.setUint16(u,h,!0),u+=2);return l},s=0,o=0;for(let[a,l]of Object.entries(n)){let c=e.encode(a),u=typeof l=="string"?e.encode(l):new Uint8Array(l),h=-1;for(let x of u){h^=x;for(let p=0;p<8;p++)h=h>>>1^(h&1?3988292384:0)}let f=[20,2048,0,0,33,[~h],[u.length],[u.length],c.length,0],d=r([67324752],...f),g=r([33639248],20,...f,0,0,0,[0],[s]);t.push(d,c,u),i.push(g,c),s+=d.length+c.length+u.length,o+=g.length+c.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[o],[s],0)],{type:"application/zip"})}var Gt=n=>+n.toFixed(3),xf=Math.PI/180;function Ei(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function ku(n,e,t,i,r,s=0,o=!0,a=0){let l=n.Manifold,c=[],u=q=>(c.push(q),q),h=(q,_,b,B)=>u(q.translate([_,b,B])),f=(q,_,b,B,D,k)=>h(u(l.cube([B,D,k],!0)),q,_,b),d=(q,_,b=0,B=0,D=0,k=2,X=72)=>{let H=u(l.cylinder(_,q,q,X,!0));return k!==2&&(H=u(H.rotate(k===0?[0,90,0]:[-90,0,0]))),h(H,b,B,D)},g=(...q)=>u(l.difference(q)),x=(...q)=>u(l.union(q)),p=e.radius,m=e.length,w=19+p*.67,M=i+18,E=Math.max(32,p*1.54+6),L=Math.min(3.2,p*.185),T=[],R=[];function O(q,_,b,B,D,k=!1){if(b.status()!=="NoError"||b.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+q);let X=k?u(b.rotate([0,0,r])):b,H=X.getMesh(),ne={vertices:Ei(H.vertProperties),faces:Ei(H.triVerts)};return T.push({name:q,material:_,mesh:ne,note:B,dir:D,volume:Gt(X.volume())}),b}try{let _=function(Ce,Ne){let ye=Ce+Ne*(L-2)/2,U=g(d(p+t+1,L+2,ye,q,0,0),f(ye,q-p-2,0,L+4,2*p+2,2*p+8)),Ge=d(p+t,L+1,Ce+Ne*(L+1)/2,q,0,0);return g(U,Ge,f(Ce+Ne*(L+1)/2,q-p,0,L+1,2*p,2*p+6))},q=-p*.42,b=u(l.hull([f(14,0,0,1,6,9),f(w-1.6,0,0,1.3,Math.max(3,p*.65),p*1.35)])),B=g(x(d(5.8,11.8),f(8,0,0,13,6,9),b,_(w,1)),d(3.025,14)),D=h(u(u(l.sphere(p,64)).scale([.68,1,1])),w+m+1,q,0),k=u(l.intersection([D,f(w+m+1+p/2,q+p/2,0,p,p,2*p+2)])),X=x(_(w+m,-1),k);O("01-portacartucho","Aluminio",B,"Cajera R"+Gt(p+t)+" \xB7 fondo 2 \xB7 alojamiento \xD86,05",[-1,0,0],!0),O("02-nariz","Resina opaca",X,"Cajera R"+Gt(p+t)+" \xB7 fondo 2 \xB7 labio "+Gt(L),[2,0,0],!0);let H=g(x(f(-9,-15.9,0,9,4.2,12),f(-13,-7,0,5,17,12),d(4,27,-24.5,0,0,0),...[-1,1].map(Ce=>x(f(0,-7,Ce*7.8,12,14,3.6),d(6,3.6,0,0,Ce*7.8))),f(0,-15.9,0,12,4.2,19.2)),d(2.15,24),d(1.05,12,-27,0,0,2),d(1.05,12,-27,0,0,1));O("03-horquilla","Aluminio",H,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let ne=g(d(3,11.7),d(2.05,14));O("04-casquillo","Bronce",ne,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let J=(Ce,Ne,ye,U)=>h(u(u(l.cylinder(ye,Ce,Ne,96,!0)).rotate([-90,0,0])),0,U+ye/2,0),xe=E*.88,me=i-12,Re=x(J(xe,xe,3,-M),J(xe,xe*.95,me*.49,-M+2),J(xe*.95,10,me*.51+1,-M+2+me*.49),J(10,8,7,-27.5),d(6,4,0,-20,0,1)),te=g(J(xe-3,6,me,-M-.1),d(6,i+1,0,-M+i/2,0,1)),le=g(Re,te,d(1.65,14,0,-24,0,1),d(1.65,14,0,-M+6,0,1));O("05-pedestal","Aluminio",le,"Campana \xD8"+Gt(2*xe)+" \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let W=g(x(d(E,5,0,-M-4.5,0,1),J(E,E-2,2,-M-2)),d(2.2,10,0,-M-3,0,1),d(4,5,0,-M-5.3,0,1));O("06-base","Lat\xF3n",W,"\xD8"+Gt(2*E)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),O("07-apoyo","Elast\xF3mero",g(d(E-1,1,0,-M-7.5,0,1),d(5,3,0,-M-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let Y=g(d(13,.8,0,0,-10),d(2.25,2,0,0,-10));O("08-limbo","Lat\xF3n",Y,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),O("09-eje","Acero",x(d(2,25,0,0,2.1),d(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),O("10-tuerca","Acero",g(d(4.04,3.2,0,0,11.2,2,6),d(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let ce=(Ce,Ne,ye)=>x(d(3.5,ye,0,Ce+Ne*ye/2,0,1),d(1.63,12.1,0,Ce-Ne*5.95,0,1));O("11-fijacion-superior","Acero",d(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),O("12-fijacion-inferior","Acero",ce(-M-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let ge=u(d(4.075,65,0,0,0,0).rotate([0,0,s])),Fe=(Ce,Ne)=>u(u(d(Ce,Ne).rotate([a,0,0])).rotate([0,0,s])),ke=g(x(u(d(9,18,0,0,0,0).rotate([0,0,s])),d(5,15,0,-10.5,0,1)),ge,Fe(1.1,28),d(1.65,10,0,-14,0,1));O("14-cojinete-polar","Bronce",ke,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),O("15-pasador","Acero",Fe(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Gt(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let Ce of o?[...new Set([...Array.from({length:61},(Ne,ye)=>ye-30),r])]:[]){let Ne=u(B.rotate([0,0,Ce])),ye=u(l.intersection([Ne,H])).volume();R.push([Ce,Gt(ye)])}return{parts:T,tests:R,B:w,H:M,y:q,angle:r,foot:E,gap:t}}finally{c.reverse().forEach(q=>q.delete())}}function Mf(n,e,t,i,r){let s=i.forward([-27,0,0]),o=s.map(l=>-l),a=(l,c)=>l.map((u,h)=>u+c[h]);n.center=a(t.forward([n.B+e.length/2,n.y,0]),o);for(let l of n.parts){let c=parseInt(l.name),u=c<=2?t.forward:[3,4,8,9,10].includes(c)?i.forward:null;u&&(l.mesh.vertices=l.mesh.vertices.map(h=>a(u(h),o)),l.dir=u(l.dir))}return n.lat=r,n}function ja(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function Sf(n,e,t){let i=n.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(ja(n,t.mesh)),l=s(a.translate(e.center));if(l.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let c=[.22,.78,.5,.38,.62].flatMap(f=>Array.from({length:15},(d,g)=>t.point(f,.15+.05*g,t.o.thick).toArray().map((x,p)=>x+e.center[p]))).sort((f,d)=>f[1]-d[1]),u=[],h=0;for(let[f,d,g]of c){if(d-o<12||Math.hypot(f,g)<e.foot+8||u.some(R=>Math.hypot(R[0]-f,R[1]-g)<18))continue;if(++h>24)break;let x=(R,O,q)=>s(s(i.cylinder(O,R,R,32)).rotate([-90,0,0])).translate([f,q,g]),p=s(x(2.5,d-o+10,o)),m=s(x(7,3,o)),w=s(x(1.25,10,o-1)),L=s(i.difference([s(i.union([p,m])),w,l])).decompose().map(s).find(R=>R.boundingBox().min[1]<o+.01);if(!L||L.boundingBox().max[1]>d+9.99)continue;let T=L.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:L.volume(),mesh:{vertices:Ei(T.vertProperties),faces:Ei(T.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Gt(f)+" Z "+Gt(g)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([f,g]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function H_(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=ja(n,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let l=0;l<t.length-1;l++){let c=t[l],u=c.boundingBox();if(o.some((f,d)=>f>=u.max[d]-1e-5||a[d]<=u.min[d]+1e-5))continue;let h=n.Manifold.intersection([s,c]);try{if(h.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let f=h.volume();f>1e-4&&i.push([e[l].name,r.name,f.toFixed(5)].join(";"))}finally{h.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function _f(n,e,t,i){let r=(l,c)=>[Gt(13+c*Math.sin(l*xf)),Gt(13-c*Math.cos(l*xf))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',o="";function a(l,c,u){let[h,f]=r(l,12-c),[d,g]=r(l,12);if(s+='<path d="M'+h+" "+f+"L"+d+" "+g+'"/>',u!=null){let[x,p]=r(l,9.3);o+='<text x="'+x+'" y="'+p+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(n==="calendar")for(let l=1;l<=12;l++){let c=jt(xt("date").slice(0,4)+"-"+String(l).padStart(2,"0")+"-21"),u=t==="digital"?Rr(c,Math.min(330,i)):c,h=r(u,12),f=l<7?1.8:24.2,d=5+(l-1)%6*3;s+='<path d="M'+h.join(" ")+"L"+f+" "+d+'"/>',o+='<text x="'+(f-1)+'" y="'+d+'">'+l+"</text>"}else if(n==="vernier")for(let l=0;l<=10;l++)a(l*.9,l%5?1:2,l%5?null:l);else for(let l=-90;l<=90;l+=e)a(l,l%10===0?2:l%5===0?1.4:.75,l%10?null:l);return Yr(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+o+"</g>")}function bf({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let h=0;h<=e.cols-i;h++){let f=e.columns.slice(h,h+i).reduce((d,g)=>d+g.cuts.length,0);f>s&&(s=f,r=h)}let o=(e.columns[r].x+e.columns[r+i-1].x)/2,a=ja(n,{vertices:Ei(t.points),faces:Ei(t.indices)}),l=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),c=l.translate([o,0,0]),u=n.Manifold.intersection([a,c]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let h=u.getMesh();return{first:r+1,count:i,mesh:{vertices:Ei(h.vertProperties).map(([f,d,g])=>[f-o,-g,d]),faces:Ei(h.triVerts)}}}finally{for(let h of[u,c,l,a])h.delete()}}function wf(){Ie("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),Ie("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function Ef(n,e){let t;function i(){let{m:s,mesh:o,lib:a,valid:l,viewer:c}=n();if(!l)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...c.kit,parts:[...c.kit.parts]};u.tests=ku(a,s,u.gap,u.H-18,-Qt("trim"),Qt("lat")).tests;let h={vertices:Ei(o.points).map(([L,T,R])=>n().sun.forward([L,T,R]).map((O,q)=>O+u.center[q])),faces:Ei(o.indices)};u.parts.unshift({name:"00-matriz",mesh:h,volume:o.volume,material:xt("process")==="filament"?"Filamento opaco":xt("process")==="own"?"Material personalizado":"Resina opaca",note:"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],c.receiver&&t.push({name:"13-receptor",mesh:{vertices:c.receiver.mesh.vertices.map(L=>L.map((T,R)=>T+u.center[R])),faces:c.receiver.mesh.faces},material:xt("surface"),note:"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=H_(a,t);let f=u.tests.some(L=>L[1]>1e-4),d=s.axial-s.slot,g=h.vertices.reduce((L,T)=>Math.min(L,T[1]),1/0)+u.H+8;Ie("measures").textContent="Barrido terminal / horquilla \xB7 "+(f?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Gt(d)+" mm"+(d<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Gt(g)+" mm"+(g<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let x={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2},p=0,m=0,w=0;u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm"];for(let L of t){let{vertices:T,faces:R}=L.mesh,O=0,q=0,_=0;for(let[X,H,ne]of R){let[J,xe,me]=T[X],[Re,te,le]=T[H],[W,Y,ce]=T[ne],ge=J*(te*ce-le*Y)-xe*(Re*ce-le*W)+me*(Re*Y-te*W);O+=ge,q+=ge*(J+Re+W),_+=ge*(me+le+ce)}if(Math.abs(O)<1e-8)throw Error("Volumen nulo \xB7 "+L.name);let b=x[L.material]||1,B=b*Math.abs(O)/6e3,D=q/(4*O),k=_/(4*O);u.mass.push([L.name,b,Gt(B),Gt(D),Gt(k)].join(";")),p+=B,m+=B*D,w+=B*k}let M=u.foot-1-Math.hypot(m,w)/p;u.balance="Masa estimada "+Gt(p)+" g \xB7 margen est\xE1tico "+Gt(M)+" mm sobre el apoyo. "+(M<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",Ie("measures").textContent+=" "+u.balance+(c.receiver?" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. "+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let E=Ie("parts");E.replaceChildren();for(let L of t){let T=document.createElement("button");T.textContent=L.name+" \xB7 STL",T.onclick=()=>e("stl",xi(L.mesh),L.name);let R=document.createElement("p");R.textContent=L.note,E.append(T,R)}return u}function r(s){try{s()}catch(o){Ie("measures").textContent=o.message,console.error(o)}}return Ie("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let o=bf(s);e("stl",xi(o.mesh),"probeta-"+o.first+"-"+(o.first+o.count-1))}),Ie("inspect").onclick=()=>r(i),Ie("collection").onchange=()=>{let[s,o,a,l]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][Ie("collection").selectedIndex];Ie("finish").value=s,Ie("surface").value=o,Ie("sheen").value=a,Ie("inkColor").value=l},Ie("scale").onclick=()=>e("svg",_f("angular",Qt("tick")),"limbo"),Ie("exportKit").onclick=()=>{Ie("files").close(),Ie("machine").open=!0,Ie("machine").scrollIntoView(),Ie("package").click()},Ie("package").onclick=()=>r(()=>{let s=i(),o=n(),a=o.viewer.receiver,l={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:vf},null,2)},c=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[h,f]of t.entries()){let d=(h===0||f.name==="02-nariz"?"aditiva/":h===7?"corte/":h>=9&&h<=12?"comerciales/":f.name.startsWith("13-")?"receptor/":f.name.startsWith("15-")?"comerciales/":"cnc/")+f.name;l[d+".stl"]=xi(f.mesh),f.mesh.faces.length<=35e3&&(l[d+".step"]=Pr(f.mesh)),c.push([f.name,1,f.material,f.note].join(";")),u.push('color("'+(h===0?"DimGray":h%2?"Goldenrod":"Silver")+'") import("'+d+'.stl");')}if(a){let h=(s.mounts||[]).map(([f,d])=>'<circle cx="'+Gt(f+300)+'" cy="'+Gt(d+300)+'" r="1.7"/>').join("");l["planos/anclajes.svg"]=Yr(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+h+"</g>"),l["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}try{let h=bf(o);l["control/probeta.stl"]=xi(h.mesh),l["control/probeta.txt"]="Columnas "+h.first+" a "+(h.first+h.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(h){l["control/probeta.txt"]=h.message}l["solapes.csv"]=s.clashes.join(`
`),l["ajustes.csv"]=`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,l["masas.csv"]=s.mass.join(`
`),l["equilibrio.txt"]=s.balance,l["limites-de-fabricacion.txt"]=Ie("buildAdvice").textContent+`
`+Ie("measures").textContent,l["origen.txt"]="Referencia de proporciones y principio \xF3ptico: Digital Sundial, Mojoptix, https://www.thingiverse.com/thing:1068443 \xB7 Creative Commons Attribution. Geometr\xEDa param\xE9trica nueva, cartucho, articulaci\xF3n y base propios de SunMagic.",l["bom.csv"]=c.join(`
`),l["montaje.scad"]=u.join(`
`),l["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(h=>h.join(";")).join(`
`),l["montaje.txt"]=["Prototipo \xB7 mm. STEP facetado hasta 35 000 caras. Roscas indicadas en BOM, sin h\xE9lice. Los v\xE1stagos de las fijaciones se representan por el n\xFAcleo, no son planos de torniller\xEDa.","1. Comprobar el di\xE1metro impreso y ensayar el juego radial de "+s.gap+" mm antes del acabado. Fijar portacartucho y nariz con adhesivo compatible en los labios. Cambiar el cartucho completo retirando la tuerca y el eje M4. Evitar el campo de canales.","2. Escariar el alojamiento del casquillo a 6,05 y comprobar el paso del eje. Centrar con adhesivo sin invadir el interior. El eje M4 representado es una envolvente. Elegir un tramo liso sobre el cojinete.","3. Roscar pedestal M4 en ambos extremos. Unir la base desde abajo y el cojinete con esp\xE1rrago desde arriba antes de insertar el terminal. Pegar el apoyo al final.","4. Adherir limbo, centrar el terminal, insertar el eje y ajustar la tuerca. Comprobar fricci\xF3n y movimiento antes de soltar la carga. Verificar la necesidad de calces y retenci\xF3n.","5. Comprobar soporte del receptor y estabilidad antes del montaje.","6. Introducir el mu\xF1\xF3n en el cojinete y retener con pasador. Retirar antes de girar 90\xB0 y reinsertar. Prever bloqueo angular adicional. Solapes CSV eval\xFAa el montaje actual. El barrido solo incluye terminal y horquilla.","7. Los desarrollos interiores son geom\xE9tricos, sin compensaci\xF3n de plegado o fibra neutra. DXF en mm sin texto. Los mapas UV no son contornos de corte. El CSV compara las secciones transversales.","8. No hay certificaci\xF3n de tolerancias ISO, resistencia ni validaci\xF3n f\xEDsica."].join(`
`);for(let h of["angular","calendar","vernier"])l["escalas/"+h+".svg"]=_f(h,Qt("tick"),o.mode,(Qt("count")-1)*o.step/2);Object.assign(l,gf(a,a?Bu(a,o):null,s,o.m,s.H-18)),l["planos/alzado.svg"]=G_(o.lib,t),e("zip",yf(l),"fabricacion")}),()=>{Ie("parts").replaceChildren(),Ie("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function G_(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,o=[];for(let c of e){let u=ja(n,c.mesh);try{let h=u.project();try{let f="";for(let d of h.toPolygons()){for(let[g,[x,p]]of d.entries())t=Math.min(t,x),i=Math.max(i,x),r=Math.min(r,p),s=Math.max(s,p),f+=(g?"L":"M")+Gt(x)+" "+Gt(-p);f+="Z"}o.push('<path id="p-'+c.name+'" d="'+f+'"/>')}finally{h.delete()}}finally{u.delete()}}let a=Gt(i-t),l=Gt(s-r);return Yr(Math.max(110,a+16),l+26,'<g transform="translate('+Gt(8-t)+" "+Gt(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(l+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+l+" mm \xB7 1:1</text>")}var zu=Math.PI/180,Vn=(...n)=>new $(...n);function Af(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art"),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),engrave:n("marking")}}function Za(n,e,t){let{kind:i,r,arc:s,thick:o}=n;if(i==="off")return null;let a=i==="flat"||i==="axial",l=i==="sphere",c=i==="spiral",u=["orbit","sella","petal","double"].includes(i),h=u?n.profile:null,f=s*zu,d=h?.width||e.length+6,g=Math.min(2.6,d/r),[x,p,m]=i==="cylinder"||i==="flat"?[Vn(0,1,0),Vn(-1,0,0),Vn(0,0,1)]:[Vn(...t.forward([1,0,0])),Vn(...t.forward([0,1,0])),Vn(...t.forward([0,0,1]))];p.applyAxisAngle(x,n.tilt*zu),m.applyAxisAngle(x,n.tilt*zu);let w=Vn(n.x,n.y,n.z),M=s===360&&!a&&!c,E=l?32:i==="sella"?12:1,L=a?1:Math.max(8,Math.ceil(s/3)),T=l?r*g:d,R=a?d:r*f*(c?1.2:1);function O(Y){let ce=h?.rows.length-1,ge=Math.floor(Y*ce),Fe=Y*ce-ge,[ke,Ce]=h?h.rows[ge].map((ye,U)=>ye*(1-Fe)+h.rows[Math.min(ge+1,ce)][U]*Fe):[0,d],Ne=i==="double"?1+.15*Math.sin(2*Math.PI*Y)**2:i==="petal"?1+.12*Math.sin(Math.PI*Y):1;return[ke,Ce*Ne]}function q(Y,ce,ge=0){let Fe=(ce-.5)*f,ke=(Y-.5)*g,Ce=r*(c?1+.4*ce:i==="sella"?1+.12*((2*Y-1)**2-Math.sin(Math.PI*ce)**2):1)+ge,Ne=Ce*(l?Math.cos(ke):1),[ye,U]=O(ce);return w.clone().addScaledVector(x,l?Ce*Math.sin(ke):ye+(Y-.5)*U).addScaledVector(p,a?-Ce:-Ne*Math.cos(Fe)).addScaledVector(m,a?(ce-.5)*d:Ne*Math.sin(Fe))}let _=[],b=[],B=[],D=[],k=[];for(let Y=0;Y<2;Y++)for(let ce=0;ce<=L;ce++)for(let ge=0;ge<=E;ge++)_.push(q(ge/E,ce/L,Y*o).toArray()),B.push(ge/E,1-ce/L);let X=(E+1)*(L+1);function H(Y,ce,ge,Fe,ke){Y.push([ce,ge,Fe],[ce,Fe,ke])}for(let Y=0;Y<L;Y++)for(let ce=0;ce<E;ce++){let ge=Y*(E+1)+ce,Fe=ge+1,ke=Fe+E+1,Ce=ke-1;H(D,ge,Ce,ke,Fe),H(k,ge+X,Fe+X,ke+X,Ce+X),ce===0&&H(k,ge,ge+X,Ce+X,Ce),ce===E-1&&H(k,Fe,ke,ke+X,Fe+X),!M&&Y===0&&H(k,ge,Fe,Fe+X,ge+X),!M&&Y===L-1&&H(k,Ce,Ce+X,ke+X,ke)}let ne=new Map,J=[],xe=_.map((Y,ce)=>{let ge=M&&ce%X>=X-(E+1)?ce-L*(E+1):ce;return ne.has(ge)||(ne.set(ge,J.length),J.push(_[ge])),ne.get(ge)});for(let Y of[...D,...k])b.push(Y.map(ce=>xe[ce]));let me=new Pn;me.setAttribute("position",new ln(_.flat(),3)),me.setAttribute("uv",new ln(B,2)),me.setIndex([...D,...k].flat()),me.addGroup(0,D.length*3,0),me.addGroup(D.length*3,k.length*3,1),me.computeVertexNormals();let Re=new ri({side:Nn}),te=new Ot(me,[Re,Re]),le=Math.min(..._.map(Y=>Y[1]));function W(Y,ce){return new Ns(Y,ce,.001).intersectObject(te,!1)[0]}return{point:q,section:O,width:T,height:R,minY:le,g:me,trace:W,inner:D,vertices:_,mesh:{vertices:J,faces:b},o:n,dispose(){me.dispose(),Re.dispose()}}}function W_(n,e,t,i,r){let s=Vn(...e).normalize(),o=Vn(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/i);let a=s.clone().cross(o),l=r/2-t.dot(o),c=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:h,indices:f}of n){let d=new Float32Array(h.length),g=Vn();for(let x=0;x<h.length;x+=3)g.fromArray(h,x),d[x]=g.dot(o)+l,d[x+1]=g.dot(a)+c,d[x+2]=g.dot(s);for(let x=0;x<f.length;x+=3){let p=3*f[x],m=3*f[x+1],w=3*f[x+2];d[p+1]>d[m+1]&&([p,m]=[m,p]),d[m+1]>d[w+1]&&([m,w]=[w,m]),d[p+1]>d[m+1]&&([p,m]=[m,p]);let M=d[p+1],E=d[m+1],L=d[w+1];for(let T=Math.max(0,Math.ceil(M-.5));T<Math.min(r,L-.5);T++){let R=T+.5,O=R<E?p:m,q=R<E?m:w,_=(R-M)/(L-M),b=(R-d[O+1])/(d[q+1]-d[O+1]),B=d[p]+(d[w]-d[p])*_,D=d[O]+(d[q]-d[O])*b,k=d[p+2]+(d[w+2]-d[p+2])*_,X=d[O+2]+(d[q+2]-d[O+2])*b;B>D&&([B,D]=[D,B],[k,X]=[X,k]);let H=(X-k)/(D-B);for(let ne=Math.max(0,Math.ceil(B-.5));ne<Math.min(r,D-.5);ne++){let J=T*r+ne;u[J]=Math.max(u[J],k+(ne+.5-B)*H)}}}}return(h,f)=>{let d=Math.floor(h.dot(o)+l),g=Math.floor(h.dot(a)+c);return d>=0&&d<r&&g>=0&&g<r&&u[g*r+d]>h.dot(s)+f}}function Tf(n,e,t,i,r,s){let o=r.width,a=r.height,l=r.getContext("2d"),c=l.createImageData(o,a),u=c.data,h=2.1*Math.max(...n.vertices.map(m=>Vn(...m).length())),f=1024,d=Cr(t.world,s?1:7),g=new Uint8Array(o*a),x=Vn();if(!n.coords){let m=n.coords=new Float32Array(o*a*3);for(let w=0;w<a;w++)for(let M=0;M<o;M++)n.point((M+.5)/o,(w+.5)/a).toArray(m,3*(w*o+M))}if(t.alt>0)for(let m of d){if(m[1]<=0)continue;let w=W_(e,m,i,h,f);for(let M=0;M<g.length;M++)w(x.fromArray(n.coords,3*M).add(i),h/f*1.6)||g[M]++}let p={Cer\u00E1mica:[247,229,193],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230]}[n.o.material];for(let m=0;m<g.length;m++){let w=.17+.83*g[m]/d.length;for(let M=0;M<3;M++)u[4*m+M]=p[M]*w;u[4*m+3]=255}if(l.putImageData(c,0,0),n.o.art&&wo(JSON.parse(n.o.art),l),n.o.engrave!=="Ninguno"){l.fillStyle="#765235";for(let m=0;m<=20;m++)l.fillRect(0,m*(a-2)/20,m%5?7:15,2);n.o.engrave==="Escala y nombre"&&(l.font="bold 14px Georgia",l.fillText("SunMagic",20,18))}}function ks(n,e,t,i=!1){let r=0,s=0,o=0,a=0,l=Vn(...t.world).normalize(),c=l.clone().negate();if(t.alt>0)for(let u of e.cells){if(!eo(e,u,t.local).open)continue;r++;let h=Vn(...t.forward([u.x,0,u.z])),f=n.trace(h,c);if(!(!f||f.face.materialIndex!==0)){if(n.trace(h,l)){o++;continue}s++,a+=1-Math.abs(f.face.normal.dot(l))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let n={shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=d=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[d]+"</svg>",i=["digital","planar","shadow","ring"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=d=>d==="custom"?n[d]:"Sun"+n[d];function a(d){try{return localStorage.getItem("solar.nav."+d)}catch{}}function l(d,g){try{localStorage.setItem("solar.nav."+d,g)}catch{}}function c(d){let g=a(d);return r.includes(g)?g:"digital"}function u(d,g){return"#"+(d==="ring"?"ring":(d==="planar"?"planar/":"")+g)}function h(){let d=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||a("last")||"digital",[g,x]=d.split("/"),p=g==="planar"||g==="lab"?"planar":g==="ring"?"ring":"digital",m=p==="planar"||x&&g==="digital"?x:g;return{family:p,mode:r.includes(m)?m:c(p)}}function f(d,g=!1,x=!1){let p=k=>document.querySelector(k),m=g?"lab":d,w=document.createElement("style");w.textContent=`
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
`,document.head.append(w);let M=document.createElement("button"),E=matchMedia("(prefers-color-scheme: light)");M.id="tone",p("#help").before(M);let L="auto";try{L=localStorage.getItem("solar.theme")||L}catch{}function T(){document.documentElement.dataset.theme=L==="auto"?E.matches?"light":"dark":L;let k=H=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+H+"</svg>";M.innerHTML=k({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[L]);let X=p("button#reset[aria-label*=Restablecer]");X&&(X.innerHTML=k('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),M.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[L]+" \xB7 Cambiar",M.setAttribute("aria-label",M.title)}M.onclick=()=>{L={auto:"light",light:"dark",dark:"auto"}[L];try{localStorage.setItem("solar.theme",L)}catch{}T()},E.addListener(T),T(),document.addEventListener("DOMContentLoaded",T),addEventListener("storage",k=>{k.key==="solar.theme"&&(L=k.newValue||"auto",T())}),p("header").id="bar",p("#brand").href="/sunmagic/",p("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",p("#help").textContent=x?"Taller":"Manual";let R=p("nav");R.id="tools",R.setAttribute("aria-label","Instrumentos");let O=p("h1");O.className="instrument",w.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column}}
`;let q=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,_={};for(let k of i){let X=_[k]=document.createElement("a");X.innerHTML=t(k)+"<span>"+o(k)+"</span>",X.onclick=H=>{H.ctrlKey||H.metaKey||H.shiftKey||H.altKey||k==="shadow"&&d!=="shadow"||(q&&k!=="ring"?(H.preventDefault(),parent.postMessage({sunFamily:k},location.origin)):!x&&X.hasAttribute("aria-current")&&H.preventDefault())},R.append(X)}let b=p("link[rel=icon]")||document.createElement("link");b.rel="icon",document.head.append(b);function B(k,X,H=""){let ne=k==="ring";!x&&k!=="shadow"&&(l("last",u(k,X).slice(1)),ne||l(k,X));for(let xe of i){let me=_[xe];me.removeAttribute("aria-current"),xe===k&&me.setAttribute("aria-current","page"),me.href=xe==="shadow"?"/sunmagic/shadow/":(x||ne||d==="shadow"?"/sunmagic/":"")+u(xe,c(xe)),q&&(me.target="_top")}O.innerHTML="";let J=ne?"ring":X;if(x)O.innerHTML=t(J)+"Manual \xB7 "+(k==="planar"?"SunPlanar \xB7 ":"")+o(J);else{let xe=document.createElement("label"),me=document.createElement("select");xe.innerHTML=t(J),me.id="variant",me.setAttribute("aria-label","Modo de "+o(k));for(let te of ne?Object.keys(s):r)me.add(new Option(ne?s[te]:o(te),te));me.value=X,me.onchange=()=>{ne?p('#forms [data-mode="'+me.value+'"]')?.click():location.hash=u(k,me.value)},xe.append(me),O.append(xe);let Re=document.createElement("span");Re.className="caption",Re.textContent=H,O.append(Re)}b.href="data:image/svg+xml,"+encodeURIComponent(t(k).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=B,B(d==="shadow"?"shadow":d==="ring"?"ring":g?"planar":"digital",d==="ring"?"movil1":d),p("#brand").href="/sunmagic/changelog.html#magic",p("#brand").title="Versiones e historial de SunMagic",x&&q&&(p("#help").href="./")}globalThis.SunIdentity={mount:f,icon:t,route:h,last:c,hash:u,label:o}})();var rn=n=>document.getElementById(n),Vu=()=>Af(n=>rn(n).value);function Cf({receptor:n,height:e,check:t},i){rn("scene").hidden=i,rn("unfold").hidden=!i,rn("surfaceInfo").hidden=!n,rn("controls").hidden=rn("flat").hidden=rn("wallFormats").hidden=!n,rn("follow").hidden=!!n,rn("aperture").closest("label").hidden=["axial","flat"].includes(n?.o.kind),rn("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?" La elevaci\xF3n extra se suma a la holgura autom\xE1tica.":" Elige la geometr\xEDa del receptor."),n&&(rn("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",rn("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 "))}function Rf({refresh:n,save:e,viewer:t,get:i,stop:r}){rn("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),l=o.width,c=o.height,u=o.o.engrave==="Ninguno"?"":Array.from({length:21},(f,d)=>'<path d="M0 '+d*c/20+"h"+(d%5?7:15)*l/512+'"/>').join(""),h='<svg xmlns="http://www.w3.org/2000/svg" width="'+l+'mm" height="'+c+'mm" viewBox="0 0 '+l+" "+c+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+l+'" height="'+c+'"/>'+u+"</g>"+(o.o.engrave==="Escala y nombre"?'<text x="'+20*l/512+'" y="'+18*c/512+'" font-size="'+14*c/512+'">SunMagic</text>':"")+"</svg>";e(a,a==="svg"?h:a==="step"?Pr(o.mesh):xi(o.mesh),"receptor")},rn("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:l}=i();if(!s)return;r();let c,u=rn("searchResult");rn("searchWall").disabled=!0;try{let h=o.filter((f,d)=>d%Math.ceil(o.length/7)===0);for(let f of["coax","cylinder","sphere","spiral","flat"])for(let d of[1.6,2.1,2.7].map(g=>Math.ceil(g*s.radius))){let g={...Vu(),kind:f,r:d,arc:f==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(d<10||d>180)continue;let x=Za(g,s,a(o[0])),p=0,m=0,w=0;for(let M of h){let E=ks(x,s,a(M));m+=E.hits,w+=E.open,p+=(E.hits*(1-.35*E.stretch)-E.blocked)/(E.open||1)}if(p=p/h.length-8e-4*(2*d+Math.max(0,-x.minY)),x.dispose(),w&&m&&(!c||c.score<p)&&(c={o:g,score:p,hits:m,total:w}),u.textContent="Comparando "+f+" \xB7 "+d+" mm\u2026",await new Promise(M=>setTimeout(M,0)),l!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!c){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}rn("receiver").value=c.o.kind,rn("radius").value=c.o.r,rn("aperture").value=c.o.arc;for(let f of["rx","ry","rz","tilt"])rn(f).value=0;n(),u.textContent=c.hits+"/"+c.total+" rayos sobre "+h.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{rn("searchWall").disabled=!1}}}async function X_(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:v}=await import("node:module");var o=v(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function v(F,G,he=(Se=>Se)){if(G)for(let Se of G)F.push_back(he(Se));return F}function y(F=0){return typeof F!="object"&&(F={segments:F}),{...t._DefaultCircularQuality(),...F}}t.segmentsFor=function(F,G){return t._SegmentsFor(y(G),F)},t.forDivisions=function(F,G){return t._ForDivisions(F,G)};function A(F,G=(he=>he)){let he=[],Se=F.size();for(let Ue=0;Ue<Se;Ue++)he.push(G(F.get(Ue)));return he}function P(F,G,he){let Se={failed:!1,failure:void 0},Ue=oh(F(Se),G),rt;try{rt=he(Ue)}finally{ah(Ue)}if(Se.failed)throw rt.delete(),Se.failure;return rt}function V(F){return F._IsEmpty()?F.status():"NoError"}function Z(F){let G=V(F);if(G!=="NoError")throw new t.ManifoldError(G)}function ee(F){for(let G of F){let he=V(G);if(he!=="NoError"){for(let Se of F)Se.delete();throw new t.ManifoldError(he)}}return F}function K(F){return ee([F])[0]}function de(F){return typeof F?.[0]=="number"||typeof F?.x=="number"}function _e(F){let G=Array.isArray(F)?F:[...F];if(G.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};de(G[0])&&(G=[G]);let he=G.length,Se=0,Ue=G!==F;for(let nn=0;nn<he;nn++){let Xn=G[nn];Array.isArray(Xn)||(Ue||(G=G.slice(),Ue=!0),Xn=[...Xn],G[nn]=Xn),Se+=Xn.length}let rt=new Float64Array(Se*2),Dt=new Uint32Array(he+1),yt=0,Xt=0;for(let nn=0;nn<he;nn++){let Xn=G[nn],$t=Xn.length;for(let qs=0;qs<$t;qs++){let Ys=Xn[qs];Array.isArray(Ys)?(rt[yt++]=Ys[0],rt[yt++]=Ys[1]):(rt[yt++]=Ys.x,rt[yt++]=Ys.y)}Xt+=$t,Dt[nn+1]=Xt}return{points:rt,offsets:Dt}}function Me(F){return F[0]instanceof Array?{x:F[0][0],y:F[0][1]}:typeof F[0]=="number"?{x:F[0],y:F[1]??0}:F[0]}function Te(F){return F[0]instanceof Array?{x:F[0][0],y:F[0][1],z:F[0][2]}:typeof F[0]=="number"?{x:F[0],y:F[1]??0,z:F[2]??0}:F[0]}function He(F){if(F==="Square")return 0;if(F==="Round")return 1;if(F==="Miter")return 2;if(F==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Je(F,G){if(F.length!==G)throw new TypeError(`Expected matrix with ${G} elements`)}let tt=t.CrossSection;function ot(F,G){if(F instanceof tt)return G(F);let he=new t.CrossSection(F);try{return G(he)}finally{he.delete()}}t.CrossSection.prototype.translate=function(...F){return this._Translate(Me(F))},t.CrossSection.prototype.scale=function(F){return typeof F=="number"?this._Scale({x:F,y:F}):this._Scale(Me([F]))},t.CrossSection.prototype.transform=function(F){return Je(F,9),this._Transform(F)},t.CrossSection.prototype.mirror=function(F){return this._Mirror(Me([F]))},t.CrossSection.prototype.warp=function(F){return P(G=>function(he){if(!G.failed)try{let Se=nt(he,"double"),Ue=nt(he+8,"double"),rt=[Se,Ue];F(rt),I(he,rt[0],"double"),I(he+8,rt[1],"double")}catch(Se){G.failed=!0,G.failure=Se}},"vi",G=>this._Warp(G))},t.CrossSection.prototype.warpBatch=function(F){return P(G=>function(he,Se){if(!G.failed)try{let Ue=t.HEAPF64??X;if(!Ue)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let rt=new Float64Array(Ue.buffer,he,Se*2).slice();F(rt,Se);let Dt=t.HEAPF64??X;new Float64Array(Dt.buffer,he,Se*2).set(rt)}catch(Ue){G.failed=!0,G.failure=Ue}},"vii",G=>this._WarpBatch(G))},t.CrossSection.prototype.decompose=function(){let F=this._Decompose(),G=A(F);return F.delete(),G},t.CrossSection.prototype.bounds=function(){let F=this._Bounds();return{min:["x","y"].map(G=>F.min[G]),max:["x","y"].map(G=>F.max[G])}},t.CrossSection.prototype.windingNumber=function(F){let G=new t.Vector_vec2;for(let Ue of F)G.push_back(Me([Ue]));let he=this._WindingNumber(G);G.delete();let Se=A(he);return he.delete(),Se},t.CrossSection.prototype.offset=function(F,G="Round",he=2,Se=0){return this._Offset(F,He(G),he,y(Se))},t.CrossSection.prototype.simplify=function(F=0){return this._Simplify(F)},t.CrossSection.prototype.extrude=function(F,G=0,he=0,Se=[1,1],Ue=!1){typeof Se=="number"&&(Se=[Se,Se]),Se=Me([Se]);let rt=this._ToPolygons(),Dt=t._Extrude(rt,F,G,he,Se);rt.delete();let yt=K(Dt);if(!Ue)return yt;let Xt=yt._Translate({x:0,y:0,z:-F/2});return yt.delete(),Xt},t.CrossSection.prototype.revolve=function(F=0,G=360){let he=this._ToPolygons(),Se=t._Revolve(he,y(F),G);return he.delete(),K(Se)},t.CrossSection.prototype.add=function(F){return ot(F,G=>this._add(G))},t.CrossSection.prototype.subtract=function(F){return ot(F,G=>this._subtract(G))},t.CrossSection.prototype.intersect=function(F){return ot(F,G=>this._intersect(G))},t.CrossSection.prototype.toPolygons=function(){let{points:F,offsets:G}=this._ToPolygonsPacked(),he=G.length-1,Se=new Array(he);for(let Ue=0;Ue<he;Ue++){let rt=G[Ue],Dt=G[Ue+1],yt=new Array(Dt-rt);for(let Xt=rt,nn=0;Xt<Dt;Xt++,nn++)yt[nn]=[F[Xt*2],F[Xt*2+1]];Se[Ue]=yt}return Se},t.Manifold.prototype.warp=function(F){let G=P(he=>function(Se){if(!he.failed)try{let Ue=nt(Se,"double"),rt=nt(Se+8,"double"),Dt=nt(Se+16,"double"),yt=[Ue,rt,Dt];F(yt),I(Se,yt[0],"double"),I(Se+8,yt[1],"double"),I(Se+16,yt[2],"double")}catch(Ue){he.failed=!0,he.failure=Ue}},"vi",he=>this._Warp(he));return K(G)},t.Manifold.prototype.warpBatch=function(F){let G=P(he=>function(Se,Ue){if(!he.failed)try{let rt=t.HEAPF64??X;if(!rt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Dt=new Float64Array(rt.buffer,Se,Ue*3).slice();F(Dt,Ue);let yt=t.HEAPF64??X;new Float64Array(yt.buffer,Se,Ue*3).set(Dt)}catch(rt){he.failed=!0,he.failure=rt}},"vii",he=>this._WarpBatch(he));return K(G)};for(let F of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let G=t.Manifold.prototype["_"+F[0].toUpperCase()+F.slice(1)];t.Manifold.prototype[F]=function(...he){return K(G.apply(this,he))}}t.Manifold.prototype.asOriginal=function(F=-1){return K(this._AsOriginal(F))};for(let F of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let G=t.Manifold.prototype["_"+F[0].toUpperCase()+F.slice(1)];t.Manifold.prototype[F]=function(...he){return Z(this),G.apply(this,he)}}t.Manifold.prototype.getPrecision=function(){let F=this._GetPrecision();return Z(this),F},t.Manifold.prototype.minGap=function(F,G){return Z(this),Z(F),this._MinGap(F,G)},t.Manifold.prototype.calculateNormals=function(F=52.5){return K(this._CalculateNormals(F))},t.Manifold.prototype.smoothByNormals=function(){return K(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(F,G){let he=this._NumProp(),Se=P(Ue=>function(rt,Dt,yt){if(!Ue.failed)try{let Xt=[];for(let $t=0;$t<F;++$t)Xt[$t]=nt(rt+8*$t,"double");let nn=[];for(let $t=0;$t<3;++$t)nn[$t]=nt(Dt+8*$t,"double");let Xn=[];for(let $t=0;$t<he;++$t)Xn[$t]=nt(yt+8*$t,"double");G(Xt,nn,Xn);for(let $t=0;$t<F;++$t)I(rt+8*$t,Xt[$t],"double")}catch(Xt){Ue.failed=!0,Ue.failure=Xt}},"viii",Ue=>this._SetProperties(F,Ue));return K(Se)},t.Manifold.prototype.translate=function(...F){return this._Translate(Te(F))},t.Manifold.prototype.rotate=function(F,G,he){return Array.isArray(F)?this._Rotate(...F):this._Rotate(F,G??0,he??0)},t.Manifold.prototype.scale=function(F){return typeof F=="number"?this._Scale({x:F,y:F,z:F}):this._Scale(Te([F]))},t.Manifold.prototype.transform=function(F){return Je(F,16),this._Transform(F)},t.Manifold.prototype.mirror=function(F){return this._Mirror(Te([F]))},t.Manifold.prototype.trimByPlane=function(F,G=0){return this._TrimByPlane(Te([F]),G)},t.Manifold.prototype.slice=function(F=0){Z(this);let G=this._Slice(F),he=new tt(G);return G.delete(),he},t.Manifold.prototype.project=function(){Z(this);let F=this._Project(),G=new tt(F);return F.delete(),G},t.Manifold.prototype.windingNumber=function(F){Z(this);let G=new t.Vector_vec3;for(let Ue of F)G.push_back(Te([Ue]));let he=this._WindingNumber(G);G.delete();let Se=A(he);return he.delete(),Se},t.Manifold.prototype.rayCast=function(F,G){Z(this);let he=this._RayCast(Te([F]),Te([G])),Se=A(he,Ue=>({originalID:Ue.originalID,faceID:Ue.faceID,distance:Ue.distance,position:["x","y","z"].map(rt=>Ue.position[rt]),normal:["x","y","z"].map(rt=>Ue.normal[rt]),crossing:Ue.crossing}));return he.delete(),Se},t.Manifold.prototype.split=function(F){let G=this._Split(F),he=A(G);return G.delete(),ee(he)},t.Manifold.prototype.splitByPlane=function(F,G=0){let he=this._SplitByPlane(Te([F]),G),Se=A(he);return he.delete(),ee(Se)},t.Manifold.prototype.decompose=function(){let F=this._Decompose(),G=A(F);return F.delete(),ee(G)},t.Manifold.prototype.boundingBox=function(){Z(this);let F=this._boundingBox();return{min:["x","y","z"].map(G=>F.min[G]),max:["x","y","z"].map(G=>F.max[G])}},t.Manifold.prototype.simplify=function(F=0){return K(this._Simplify(F))};class dt{constructor(G,{numProp:he=3,triVerts:Se=new Uint32Array,vertProperties:Ue=new G,mergeFromVert:rt=new Uint32Array,mergeToVert:Dt=new Uint32Array,runIndex:yt=new Uint32Array,runOriginalID:Xt=new Uint32Array,faceID:nn=new Uint32Array,halfedgeTangent:Xn=new G,runTransform:$t=new G,runFlags:qs=new Uint8Array}={}){this.numProp=he,this.triVerts=Se,this.vertProperties=Ue,this.mergeFromVert=rt,this.mergeToVert=Dt,this.runIndex=yt,this.runOriginalID=Xt,this.faceID=nn,this.halfedgeTangent=Xn,this.runTransform=$t,this.runFlags=qs}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(G){return this.triVerts.subarray(3*G,3*(G+1))}position(G){return this.vertProperties.subarray(this.numProp*G,this.numProp*G+3)}extras(G){return this.vertProperties.subarray(this.numProp*G+3,this.numProp*(G+1))}tangent(G){return this.halfedgeTangent.subarray(4*G,4*(G+1))}transform(G){let he=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(G>=0&&12*(G+1)<=(this.runTransform?.length??0)))return he;for(let Se of[0,1,2,3])for(let Ue of[0,1,2])he[4*Se+Ue]=this.runTransform[12*G+3*Se+Ue];return he}backside(G){return this.runFlags!=null&&G<this.runFlags.length&&(this.runFlags[G]&1)!==0}hasNormals(G){return this.runFlags!=null&&G<this.runFlags.length&&(this.runFlags[G]&2)!==0}}class vt extends dt{constructor(G){super(Float32Array,G)}merge(G=0){return new vt(t._Merge(this,G))}}class Ut extends dt{constructor(G){super(Float64Array,G)}merge(G=0){return new Ut(t._Merge64(this,G))}}let Nt=Symbol.for("manifold-3d.Mesh64");Ut.prototype[Nt]=!0,t.Mesh=vt,t.Mesh64=Ut,t.Manifold.prototype.getMesh=function(){return Z(this),new vt(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return Z(this),new Ut(this._GetMesh64JS())},t.ManifoldError=function(G,...he){let Se=t._ErrorMessage(t.status[G]?.value??-1),Ue=Error.apply(this,[Se,...he]);Ue.name=this.name="ManifoldError",this.message=Ue.message,this.stack=Ue.stack,this.code=G},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(F){let{points:G,offsets:he}=_e(F);return t._OfPolygonsPacked(G,he)},t.CrossSection.evenOdd=function(F){let{points:G,offsets:he}=_e(F);return t._EvenOdd(G,he)},t.CrossSection.nonZero=function(F){let{points:G,offsets:he}=_e(F);return t._NonZero(G,he)},t.CrossSection.square=function(...F){let G;F.length==0?G={x:1,y:1}:typeof F[0]=="number"?G={x:F[0],y:F[0]}:G=Me(F);let he=F[1]||!1;return t._Square(G,he)},t.CrossSection.circle=function(F,G=0){return t._Circle(F,y(G))};function mn(F){return function(...G){G.length==1&&(G=G[0]);let he=new t.Vector_crossSection;for(let Ue of G)ot(Ue,rt=>he.push_back(rt));let Se=t["_crossSection"+F](he);return he.delete(),Se}}t.CrossSection.union=mn("UnionN"),t.CrossSection.difference=mn("DifferenceN"),t.CrossSection.intersection=mn("IntersectionN");function hn(F,G){v(F,G,he=>he instanceof Array?{x:he[0],y:he[1]}:he)}t.CrossSection.hull=function(...F){F.length==1&&(F=F[0]);let G=new t.Vector_vec2;for(let Se of F)if(Se instanceof tt)t._crossSectionCollectVertices(G,Se);else if(de(Se))hn(G,[Se]);else{let Ue=de(Se[0])?[Se]:Se;for(let rt of Ue)hn(G,rt)}let he=t._crossSectionHullPoints(G);return G.delete(),he},t.CrossSection.prototype=Object.create(tt.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>F=>F instanceof tt});let xn=t.Manifold;t.Manifold=function(F){return K(F?.[Nt]?t._FromMesh64(F):t._FromMesh(F))},t.Manifold.tetrahedron=function(){return K(t._Tetrahedron())},t.Manifold.cube=function(...F){let G;F.length==0?G={x:1,y:1,z:1}:typeof F[0]=="number"?G={x:F[0],y:F[0],z:F[0]}:G=Te(F);let he=F[1]||!1;return K(t._Cube(G,he))},t.Manifold.cylinder=function(F,G,he=-1,Se=0,Ue=!1){return K(t._Cylinder(F,G,he,y(Se),Ue))},t.Manifold.sphere=function(F,G=0){return K(t._Sphere(F,y(G)))},t.Manifold.extrude=function(F,G,he=0,Se=0,Ue=[1,1],rt=!1){return ot(F,Dt=>Dt.extrude(G,he,Se,Ue,rt))},t.Manifold.revolve=function(F,G=0,he=360){return ot(F,Se=>Se.revolve(G,he))},t.Manifold.reserveIDs=function(F){return t._ReserveIDs(F)};function _n(F){return function(...G){G.length==1&&(G=G[0]);let he=new t.Vector_manifold;for(let Ue of G)he.push_back(Ue);let Se=t["_manifold"+F+"N"](he);return he.delete(),Se}}t.Manifold.union=_n("Union"),t.Manifold.difference=_n("Difference"),t.Manifold.intersection=_n("Intersection");function On(F,G,he){return P(Se=>function(Ue){if(Se.failed)return G-1;try{let rt=nt(Ue,"double"),Dt=nt(Ue+8,"double"),yt=nt(Ue+16,"double");return F([rt,Dt,yt])}catch(rt){return Se.failed=!0,Se.failure=rt,G-1}},"di",he)}t.Manifold.levelSet=function(F,G,he,Se=0,Ue=-1){let rt={min:{x:G.min[0],y:G.min[1],z:G.min[2]},max:{x:G.max[0],y:G.max[1],z:G.max[2]}};return K(On(F,Se,Dt=>t._LevelSet(Dt,rt,he,Se,Ue)))},t.ExecutionContext.prototype.fromMesh=function(F){return K(F?.[Nt]?this._FromMesh64(F):this._FromMesh(F))},t.ExecutionContext.prototype.levelSet=function(F,G,he,Se=0,Ue=-1){let rt={min:{x:G.min[0],y:G.min[1],z:G.min[2]},max:{x:G.max[0],y:G.max[1],z:G.max[2]}};return K(On(F,Se,Dt=>this._LevelSet(Dt,rt,he,Se,Ue)))};function Wn(F,G){v(F,G,he=>he instanceof Array?{x:he[0],y:he[1],z:he[2]}:he)}t.Manifold.hull=function(...F){F.length==1&&(F=F[0]);let G=[],he=new t.Vector_vec3;for(let yt of F)yt instanceof xn?G.push(yt):de(yt)?Wn(he,[yt]):Wn(he,yt);if(he.size()==0){let yt=new t.Vector_manifold;v(yt,G),he.delete();let Xt=t._manifoldHull(yt);return yt.delete(),K(Xt)}let Se=1/0;for(let yt of G){let Xt=V(yt);if(Xt!=="NoError")throw he.delete(),new t.ManifoldError(Xt);t._manifoldCollectVertices(he,yt),yt._IsEmpty()||(Se=Math.min(Se,yt._GetPrecision()))}let Ue=t._manifoldHullPoints(he);if(he.delete(),!isFinite(Se)||Se==Ue._GetPrecision())return K(Ue);let rt=Ue._WithPrecision(Se);Ue.delete();let Dt=rt._Hull();return rt.delete(),K(Dt)},t.Manifold.prototype=Object.create(xn.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>F=>F instanceof xn}),t.triangulate=function(F,G=-1,he=!0){let{points:Se,offsets:Ue}=_e(F),rt=t._Triangulate(Se,Ue,G,he),Dt=rt.length/3,yt=new Array(Dt);for(let Xt=0,nn=0;Xt<Dt;Xt++,nn+=3)yt[Xt]=[rt[nn],rt[nn+1],rt[nn+2]];return yt},t.version=function(){let F=t._Version();return[F[0],F[1],F[2]]}};var l=[],c="./this.program",u=(v,y)=>{throw y},h=document.currentScript.src,f="";function d(v){return t.locateFile?t.locateFile(v,f):f+v}var g,x;if(s){var p=o("node:fs");h.startsWith("file:")&&(f=o("node:path").dirname(o("node:url").fileURLToPath(h))+"/"),x=v=>{v=L(v)?new URL(v):v;var y=p.readFileSync(v);return y},g=async(v,y=!0)=>{v=L(v)?new URL(v):v;var A=p.readFileSync(v,y?void 0:"utf8");return A},process.argv.length>1&&(c=process.argv[1].replace(/\\/g,"/")),l=process.argv.slice(2),u=(v,y)=>{throw process.exitCode=v,y}}else if(i||r){try{f=new URL(".",h).href}catch{}r&&(x=v=>{var y=new XMLHttpRequest;return y.open("GET",v,!1),y.responseType="arraybuffer",y.send(null),new Uint8Array(y.response)}),g=async v=>{if(L(v))return new Promise((A,P)=>{var V=new XMLHttpRequest;V.open("GET",v,!0),V.responseType="arraybuffer",V.onload=()=>{if(V.status==200||V.status==0&&V.response){A(V.response);return}P(V.status)},V.onerror=P,V.send(null)});var y=await fetch(v,{credentials:"same-origin"});if(y.ok)return y.arrayBuffer();throw new Error(y.status+" : "+y.url)}}var m=console.log.bind(console),w=console.error.bind(console),M,E=!1,L=v=>v.startsWith("file://"),T,R,O,q,_,b,B,D,k,X,H,ne,J=!1;function xe(){var v=No.buffer;O=new Int8Array(v),_=new Int16Array(v),q=new Uint8Array(v),b=new Uint16Array(v),B=new Int32Array(v),D=new Uint32Array(v),k=new Float32Array(v),X=new Float64Array(v),H=new BigInt64Array(v),ne=new BigUint64Array(v)}function me(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)$e(t.preRun.shift());U(Ye)}function Re(){J=!0,Er.K()}function te(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Ae(t.postRun.shift());U(Ge)}function le(v){t.onAbort?.(v),v="Aborted("+v+")",w(v),E=!0,v+=". Build with -sASSERTIONS for more info.";var y=new WebAssembly.RuntimeError(v);throw R?.(y),y}var W;function Y(){return t.locateFile?d("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function ce(v){if(v==W&&M)return new Uint8Array(M);if(x)return x(v);throw"both async and sync fetching of the wasm failed"}async function ge(v){if(!M)try{var y=await g(v);return new Uint8Array(y)}catch{}return ce(v)}async function Fe(v,y){try{var A=await ge(v),P=await WebAssembly.instantiate(A,y);return P}catch(V){w(`failed to asynchronously prepare wasm: ${V}`),le(V)}}async function ke(v,y,A){if(!v&&!L(y)&&!s)try{var P=fetch(y,{credentials:"same-origin"}),V=await WebAssembly.instantiateStreaming(P,A);return V}catch(Z){w(`wasm streaming compile failed: ${Z}`),w("falling back to ArrayBuffer instantiation")}return Fe(y,A)}function Ce(){var v={a:qp};return v}async function Ne(){function v(Z,ee){return Er=Z.exports,Er=Yp(Er),Xp(Er),xe(),Er}function y(Z){return v(Z.instance)}var A=Ce();if(t.instantiateWasm)return new Promise((Z,ee)=>{t.instantiateWasm(A,(K,de)=>{Z(v(K,de))})});W??(W=Y());var P=await ke(M,W,A),V=y(P);return V}class ye{constructor(y){uh(this,"name","ExitStatus");this.message=`Program terminated with exit(${y})`,this.status=y}}var U=v=>{for(;v.length>0;)v.shift()(t)},Ge=[],Ae=v=>Ge.push(v),Ye=[],$e=v=>Ye.push(v);function nt(v,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":return O[v>>>0];case"i8":return O[v>>>0];case"i16":return _[v>>>1>>>0];case"i32":return B[v>>>2>>>0];case"i64":return H[v>>>3>>>0];case"float":return k[v>>>2>>>0];case"double":return X[v>>>3>>>0];case"*":return D[v>>>2>>>0];default:le(`invalid type for getValue: ${y}`)}}var je=!0;function I(v,y,A="i8"){switch(A.endsWith("*")&&(A="*"),A){case"i1":O[v>>>0]=y;break;case"i8":O[v>>>0]=y;break;case"i16":_[v>>>1>>>0]=y;break;case"i32":B[v>>>2>>>0]=y;break;case"i64":H[v>>>3>>>0]=BigInt(y);break;case"float":k[v>>>2>>>0]=y;break;case"double":X[v>>>3>>>0]=y;break;case"*":D[v>>>2>>>0]=y;break;default:le(`invalid type for setValue: ${A}`)}}class S{constructor(y){this.excPtr=y,this.ptr=y-24}set_type(y){D[this.ptr+4>>>2>>>0]=y}get_type(){return D[this.ptr+4>>>2>>>0]}set_destructor(y){D[this.ptr+8>>>2>>>0]=y}get_destructor(){return D[this.ptr+8>>>2>>>0]}set_caught(y){y=y?1:0,O[this.ptr+12>>>0]=y}get_caught(){return O[this.ptr+12>>>0]!=0}set_rethrown(y){y=y?1:0,O[this.ptr+13>>>0]=y}get_rethrown(){return O[this.ptr+13>>>0]!=0}init(y,A){this.set_adjusted_ptr(0),this.set_type(y),this.set_destructor(A)}set_adjusted_ptr(y){D[this.ptr+16>>>2>>>0]=y}get_adjusted_ptr(){return D[this.ptr+16>>>2>>>0]}}var re=0,fe=0;function ve(v,y,A){v>>>=0,y>>>=0,A>>>=0;var P=new S(v);throw P.init(y,A),re=v,fe++,re}var pe=()=>le(""),Ze={},we=v=>{for(;v.length;){var y=v.pop(),A=v.pop();A(y)}};function De(v){return this.fromWireType(D[v>>>2>>>0])}var lt={},be={},We={},ct=class extends Error{constructor(y){super(y),this.name="InternalError"}},at=v=>{throw new ct(v)},Be=(v,y,A)=>{v.forEach(K=>We[K]=y);function P(K){var de=A(K);de.length!==v.length&&at("Mismatched type converter count");for(var _e=0;_e<v.length;++_e)ie(v[_e],de[_e])}var V=new Array(y.length),Z=[],ee=0;for(let[K,de]of y.entries())be.hasOwnProperty(de)?V[K]=be[de]:(Z.push(de),lt.hasOwnProperty(de)||(lt[de]=[]),lt[de].push(()=>{V[K]=be[de],++ee,ee===Z.length&&P(V)}));Z.length===0&&P(V)},gt=function(v){v>>>=0;var y=Ze[v];delete Ze[v];var A=y.rawConstructor,P=y.rawDestructor,V=y.fields,Z=V.map(ee=>ee.getterReturnType).concat(V.map(ee=>ee.setterArgumentType));Be([v],Z,ee=>{var K={};for(var[de,_e]of V.entries()){let Me=ee[de],Te=_e.getter,He=_e.getterContext,Je=ee[de+V.length],tt=_e.setter,ot=_e.setterContext;K[_e.fieldName]={read:dt=>Me.fromWireType(Te(He,dt)),write:(dt,vt)=>{var Ut=[];tt(ot,dt,Je.toWireType(Ut,vt)),we(Ut)},optional:Me.optional}}return[{name:y.name,fromWireType:Me=>{var Te={};for(var He in K)Te[He]=K[He].read(Me);return P(Me),Te},toWireType:(Me,Te)=>{for(var He in K)if(!(He in Te)&&!K[He].optional)throw new TypeError(`Missing field: "${He}"`);var Je=A();for(He in K)K[He].write(Je,Te[He]);return Me!==null&&Me.push(P,Je),Je},readValueFromPointer:De,destructorFunction:P}]})},ue=v=>{v>>>=0;for(var y="";;){var A=q[v++>>>0];if(!A)return y;y+=String.fromCharCode(A)}},ze=class extends Error{constructor(y){super(y),this.name="BindingError"}},N=v=>{throw new ze(v)};function Ee(v,y,A={}){var P=y.name;if(v||N(`type "${P}" must have a positive integer typeid pointer`),be.hasOwnProperty(v)){if(A.ignoreDuplicateRegistrations)return;N(`Cannot register type '${P}' twice`)}if(be[v]=y,delete We[v],lt.hasOwnProperty(v)){var V=lt[v];delete lt[v],V.forEach(Z=>Z())}}function ie(v,y,A={}){return Ee(v,y,A)}var ae=(v,y,A)=>{switch(y){case 1:return A?P=>O[P>>>0]:P=>q[P>>>0];case 2:return A?P=>_[P>>>1>>>0]:P=>b[P>>>1>>>0];case 4:return A?P=>B[P>>>2>>>0]:P=>D[P>>>2>>>0];case 8:return A?P=>H[P>>>3>>>0]:P=>ne[P>>>3>>>0];default:throw new TypeError(`invalid integer width (${y}): ${v}`)}},Le=function(v,y,A,P,V){v>>>=0,y>>>=0,A>>>=0,y=ue(y);let Z=P===0n,ee=K=>K;if(Z){let K=A*8;ee=de=>BigInt.asUintN(K,de),V=ee(V)}ie(v,{name:y,fromWireType:ee,toWireType:(K,de)=>(typeof de=="number"&&(de=BigInt(de)),de),readValueFromPointer:ae(y,A,!Z),destructorFunction:null})};function Oe(v,y,A,P){v>>>=0,y>>>=0,y=ue(y),ie(v,{name:y,fromWireType:function(V){return!!V},toWireType:function(V,Z){return Z?A:P},readValueFromPointer:function(V){return this.fromWireType(q[V>>>0])},destructorFunction:null})}var ft=v=>({count:v.count,deleteScheduled:v.deleteScheduled,preservePointerOnDelete:v.preservePointerOnDelete,ptr:v.ptr,ptrType:v.ptrType,smartPtr:v.smartPtr,smartPtrType:v.smartPtrType}),Bt=v=>{function y(A){return A.$$.ptrType.registeredClass.name}N(y(v)+" instance already deleted")},Wt=!1,Mt=v=>{},Jt=v=>{v.smartPtr?v.smartPtrType.rawDestructor(v.smartPtr):v.ptrType.registeredClass.rawDestructor(v.ptr)},wn=v=>{v.count.value-=1;var y=v.count.value===0;y&&Jt(v)},pn=v=>globalThis.FinalizationRegistry?(Wt=new FinalizationRegistry(y=>{wn(y.$$)}),pn=y=>{var A=y.$$,P=!!A.smartPtr;if(P){var V={$$:A};Wt.register(y,V,y)}return y},Mt=y=>Wt.unregister(y),pn(v)):(pn=y=>y,v),vi=[],Qn=()=>{for(;vi.length;){var v=vi.pop();v.$$.deleteScheduled=!1,v.delete()}},Kr,Lo=()=>{let v=_r.prototype;Object.assign(v,{isAliasOf(A){if(!(this instanceof _r)||!(A instanceof _r))return!1;var P=this.$$.ptrType.registeredClass,V=this.$$.ptr;A.$$=A.$$;for(var Z=A.$$.ptrType.registeredClass,ee=A.$$.ptr;P.baseClass;)V=P.upcast(V),P=P.baseClass;for(;Z.baseClass;)ee=Z.upcast(ee),Z=Z.baseClass;return P===Z&&V===ee},clone(){if(this.$$.ptr||Bt(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var A=pn(Object.create(Object.getPrototypeOf(this),{$$:{value:ft(this.$$)}}));return A.$$.count.value+=1,A.$$.deleteScheduled=!1,A},delete(){this.$$.ptr||Bt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&N("Object already scheduled for deletion"),Mt(this),wn(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Bt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&N("Object already scheduled for deletion"),vi.push(this),vi.length===1&&Kr&&Kr(Qn),this.$$.deleteScheduled=!0,this}});let y=Symbol.dispose;y&&(v[y]=v.delete)};function _r(){}var Ri=(v,y)=>Object.defineProperty(y,"name",{value:v}),Gs={},br=(v,y,A)=>{if(v[y].overloadTable===void 0){var P=v[y];v[y]=function(...V){return v[y].overloadTable.hasOwnProperty(V.length)||N(`Function '${A}' called with an invalid number of arguments (${V.length}) - expects one of (${v[y].overloadTable})!`),v[y].overloadTable[V.length].apply(this,V)},v[y].overloadTable=[],v[y].overloadTable[P.argCount]=P}},Zi=(v,y,A)=>{t.hasOwnProperty(v)?((A===void 0||t[v].overloadTable!==void 0&&t[v].overloadTable[A]!==void 0)&&N(`Cannot register public name '${v}' twice`),br(t,v,v),t[v].overloadTable.hasOwnProperty(A)&&N(`Cannot register multiple overloads of a function with the same number of arguments (${A})!`),t[v].overloadTable[A]=y):(t[v]=y,t[v].argCount=A)},Do=48,ul=57,hl=v=>{v=v.replace(/[^a-zA-Z0-9_]/g,"$");var y=v.charCodeAt(0);return y>=Do&&y<=ul?`_${v}`:v};function dl(v,y,A,P,V,Z,ee,K){this.name=v,this.constructor=y,this.instancePrototype=A,this.rawDestructor=P,this.baseClass=V,this.getActualType=Z,this.upcast=ee,this.downcast=K,this.pureVirtualFunctions=[]}var C=(v,y,A)=>{for(;y!==A;)y.upcast||N(`Expected null or instance of ${A.name}, got an instance of ${y.name}`),v=y.upcast(v),y=y.baseClass;return v},j=v=>{if(v===null)return"null";var y=typeof v;return y==="object"||y==="array"||y==="function"?v.toString():""+v};function se(v,y){if(y===null)return this.isReference&&N(`null is not a valid ${this.name}`),0;y.$$||N(`Cannot pass "${j(y)}" as a ${this.name}`),y.$$.ptr||N(`Cannot pass deleted object as a pointer of type ${this.name}`);var A=y.$$.ptrType.registeredClass,P=C(y.$$.ptr,A,this.registeredClass);return P}function oe(v,y){var A;if(y===null)return this.isReference&&N(`null is not a valid ${this.name}`),this.isSmartPointer?(A=this.rawConstructor(),v!==null&&v.push(this.rawDestructor,A),A):0;(!y||!y.$$)&&N(`Cannot pass "${j(y)}" as a ${this.name}`),y.$$.ptr||N(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&y.$$.ptrType.isConst&&N(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);var P=y.$$.ptrType.registeredClass;if(A=C(y.$$.ptr,P,this.registeredClass),this.isSmartPointer)switch(y.$$.smartPtr===void 0&&N("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:y.$$.smartPtrType===this?A=y.$$.smartPtr:N(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:A=y.$$.smartPtr;break;case 2:if(y.$$.smartPtrType===this)A=y.$$.smartPtr;else{var V=y.clone();A=this.rawShare(A,sn.toHandle(()=>V.delete())),v!==null&&v.push(this.rawDestructor,A)}break;default:N("Unsupported sharing policy")}return A}function Q(v,y){if(y===null)return this.isReference&&N(`null is not a valid ${this.name}`),0;y.$$||N(`Cannot pass "${j(y)}" as a ${this.name}`),y.$$.ptr||N(`Cannot pass deleted object as a pointer of type ${this.name}`),y.$$.ptrType.isConst&&N(`Cannot convert argument of type ${y.$$.ptrType.name} to parameter type ${this.name}`);var A=y.$$.ptrType.registeredClass,P=C(y.$$.ptr,A,this.registeredClass);return P}var Pe=(v,y,A)=>{if(y===A)return v;if(A.baseClass===void 0)return null;var P=Pe(v,y,A.baseClass);return P===null?null:A.downcast(P)},Xe={},et=(v,y)=>{for(y===void 0&&N("ptr should not be undefined");v.baseClass;)y=v.upcast(y),v=v.baseClass;return y},it=(v,y)=>(y=et(v,y),Xe[y]),ut=(v,y)=>{(!y.ptrType||!y.ptr)&&at("makeClassHandle requires ptr and ptrType");var A=!!y.smartPtrType,P=!!y.smartPtr;return A!==P&&at("Both smartPtrType and smartPtr must be specified"),y.count={value:1},pn(Object.create(v,{$$:{value:y,writable:!0}}))};function pt(v){var y=this.getPointee(v);if(!y)return this.destructor(v),null;var A=it(this.registeredClass,y);if(A!==void 0){if(A.$$.count.value===0)return A.$$.ptr=y,A.$$.smartPtr=v,A.clone();var P=A.clone();return this.destructor(v),P}function V(){return this.isSmartPointer?ut(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:y,smartPtrType:this,smartPtr:v}):ut(this.registeredClass.instancePrototype,{ptrType:this,ptr:v})}var Z=this.registeredClass.getActualType(y),ee=Gs[Z];if(!ee)return V.call(this);var K;this.isConst?K=ee.constPointerType:K=ee.pointerType;var de=Pe(y,this.registeredClass,K.registeredClass);return de===null?V.call(this):this.isSmartPointer?ut(K.registeredClass.instancePrototype,{ptrType:K,ptr:de,smartPtrType:this,smartPtr:v}):ut(K.registeredClass.instancePrototype,{ptrType:K,ptr:de})}var st=()=>{Object.assign(Tt.prototype,{getPointee(v){return this.rawGetPointee&&(v=this.rawGetPointee(v)),v},destructor(v){this.rawDestructor?.(v)},readValueFromPointer:De,fromWireType:pt})};function Tt(v,y,A,P,V,Z,ee,K,de,_e,Me){this.name=v,this.registeredClass=y,this.isReference=A,this.isConst=P,this.isSmartPointer=V,this.pointeeType=Z,this.sharingPolicy=ee,this.rawGetPointee=K,this.rawConstructor=de,this.rawShare=_e,this.rawDestructor=Me,!V&&y.baseClass===void 0?P?(this.toWireType=se,this.destructorFunction=null):(this.toWireType=Q,this.destructorFunction=null):this.toWireType=oe}var zt=(v,y,A)=>{t.hasOwnProperty(v)||at("Replacing nonexistent public symbol"),t[v].overloadTable!==void 0&&A!==void 0?t[v].overloadTable[A]=y:(t[v]=y,t[v].argCount=A)},Ht=v=>Xs.get(v),Dn=(v,y,A=[],P=!1)=>{var V=Ht(y),Z=V(...A);function ee(K){return v[0]=="p"?K>>>0:K}return ee(Z)},Pt=(v,y,A=!1)=>(...P)=>Dn(v,y,P,A),Ke=(v,y,A=!1)=>{v=ue(v);function P(){if(v.includes("p"))return Pt(v,y,A);var Z=Ht(y);return Z}var V=P();return typeof V!="function"&&N(`unknown function pointer with signature ${v}: ${y}`),V};class un extends Error{}var Ct=v=>{var y=lh(v),A=ue(y);return Pi(y),A},En=(v,y)=>{var A=[],P={};function V(Z){if(!P[Z]&&!be[Z]){if(We[Z]){We[Z].forEach(V);return}A.push(Z),P[Z]=!0}}throw y.forEach(V),new un(`${v}: `+A.map(Ct).join([", "]))};function Ji(v,y,A,P,V,Z,ee,K,de,_e,Me,Te,He){v>>>=0,y>>>=0,A>>>=0,P>>>=0,V>>>=0,Z>>>=0,ee>>>=0,K>>>=0,de>>>=0,_e>>>=0,Me>>>=0,Te>>>=0,He>>>=0,Me=ue(Me),Z=Ke(V,Z),K&&(K=Ke(ee,K)),_e&&(_e=Ke(de,_e)),He=Ke(Te,He);var Je=hl(Me);Zi(Je,function(){En(`Cannot construct ${Me} due to unbound types`,[P])}),Be([v,y,A],P?[P]:[],tt=>{var _n;tt=tt[0];var ot,dt;P?(ot=tt.registeredClass,dt=ot.instancePrototype):dt=_r.prototype;var vt=Ri(Me,function(...On){if(Object.getPrototypeOf(this)!==Ut)throw new ze(`Use 'new' to construct ${Me}`);if(Nt.constructor_body===void 0)throw new ze(`${Me} has no accessible constructor`);var Wn=Nt.constructor_body[On.length];if(Wn===void 0)throw new ze(`Tried to invoke ctor of ${Me} with invalid number of parameters (${On.length}) - expected (${Object.keys(Nt.constructor_body).toString()}) parameters instead!`);return Wn.apply(this,On)}),Ut=Object.create(dt,{constructor:{value:vt}});vt.prototype=Ut;var Nt=new dl(Me,vt,Ut,He,ot,Z,K,_e);Nt.baseClass&&((_n=Nt.baseClass).__derivedClasses??(_n.__derivedClasses=[]),Nt.baseClass.__derivedClasses.push(Nt));var mn=new Tt(Me,Nt,!0,!1,!1),hn=new Tt(Me+"*",Nt,!1,!1,!1),xn=new Tt(Me+" const*",Nt,!1,!0,!1);return Gs[v]={pointerType:hn,constPointerType:xn},zt(Je,vt),[mn,hn,xn]})}var yn=(v,y)=>{for(var A=[],P=0;P<v;P++)A.push(D[y+P*4>>>2>>>0]);return A};function Ws(v){for(var y=1;y<v.length;++y)if(v[y]!==null&&v[y].destructorFunction===void 0)return!0;return!1}var Kt={ftfn:function(y,A,P,V,Z,ee,K,de){return function(_e){var Me=de(null,_e),Te=P(V,Me),He=ee(Te);return He}},ftf:function(y,A,P,V,Z,ee,K){return function(){var de=P(V),_e=ee(de);return _e}},tffn:function(y,A,P,V,Z,ee,K){return function(){var de=K(null,this);P(V,de)}},ttfn:function(y,A,P,V,Z,ee,K){return function(){var de=K(null,this),_e=P(V,de),Me=ee(_e);return Me}},ttfnn:function(y,A,P,V,Z,ee,K,de){return function(_e){var Me=K(null,this),Te=de(null,_e),He=P(V,Me,Te),Je=ee(He);return Je}},ttfnntnnn:function(y,A,P,V,Z,ee,K,de,_e,Me,Te,He,Je){return function(tt,ot,dt,vt,Ut){var Nt=K(null,this),mn=de(null,tt),hn=_e(null,ot),xn=Me(null,dt),_n=Te(null,vt),On=He(null,Ut),Wn=P(V,Nt,mn,hn,xn,_n,On);Je(hn);var F=ee(Wn);return F}},tffnt:function(y,A,P,V,Z,ee,K,de,_e){return function(Me){var Te=K(null,this),He=de(null,Me);P(V,Te,He),_e(He)}},tffnnt:function(y,A,P,V,Z,ee,K,de,_e,Me){return function(Te,He){var Je=K(null,this),tt=de(null,Te),ot=_e(null,He);P(V,Je,tt,ot),Me(ot)}},ttfnnt:function(y,A,P,V,Z,ee,K,de,_e,Me){return function(Te,He){var Je=K(null,this),tt=de(null,Te),ot=_e(null,He),dt=P(V,Je,tt,ot);Me(ot);var vt=ee(dt);return vt}},tffnn:function(y,A,P,V,Z,ee,K,de){return function(_e){var Me=K(null,this),Te=de(null,_e);P(V,Me,Te)}},tffnnn:function(y,A,P,V,Z,ee,K,de,_e){return function(Me,Te){var He=K(null,this),Je=de(null,Me),tt=_e(null,Te);P(V,He,Je,tt)}},ttfnnn:function(y,A,P,V,Z,ee,K,de,_e){return function(Me,Te){var He=K(null,this),Je=de(null,Me),tt=_e(null,Te),ot=P(V,He,Je,tt),dt=ee(ot);return dt}},ttfnt:function(y,A,P,V,Z,ee,K,de,_e){return function(Me){var Te=K(null,this),He=de(null,Me),Je=P(V,Te,He);_e(He);var tt=ee(Je);return tt}},ttfnnnnt:function(y,A,P,V,Z,ee,K,de,_e,Me,Te,He){return function(Je,tt,ot,dt){var vt=K(null,this),Ut=de(null,Je),Nt=_e(null,tt),mn=Me(null,ot),hn=Te(null,dt),xn=P(V,vt,Ut,Nt,mn,hn);He(hn);var _n=ee(xn);return _n}},ftfnn:function(y,A,P,V,Z,ee,K,de,_e){return function(Me,Te){var He=de(null,Me),Je=_e(null,Te),tt=P(V,He,Je),ot=ee(tt);return ot}},ftftn:function(y,A,P,V,Z,ee,K,de,_e,Me){return function(Te,He){var Je=de(null,Te),tt=_e(null,He),ot=P(V,Je,tt);Me(Je);var dt=ee(ot);return dt}},ftfnt:function(y,A,P,V,Z,ee,K,de,_e,Me){return function(Te,He){var Je=de(null,Te),tt=_e(null,He),ot=P(V,Je,tt);Me(tt);var dt=ee(ot);return dt}},fffnn:function(y,A,P,V,Z,ee,K,de,_e){return function(Me,Te){var He=de(null,Me),Je=_e(null,Te);P(V,He,Je)}},ttfntn:function(y,A,P,V,Z,ee,K,de,_e,Me){return function(Te,He){var Je=K(null,this),tt=de(null,Te),ot=_e(null,He),dt=P(V,Je,tt,ot);Me(tt);var vt=ee(dt);return vt}},ttfnnnn:function(y,A,P,V,Z,ee,K,de,_e,Me){return function(Te,He,Je){var tt=K(null,this),ot=de(null,Te),dt=_e(null,He),vt=Me(null,Je),Ut=P(V,tt,ot,dt,vt),Nt=ee(Ut);return Nt}},ttfntt:function(y,A,P,V,Z,ee,K,de,_e,Me,Te){return function(He,Je){var tt=K(null,this),ot=de(null,He),dt=_e(null,Je),vt=P(V,tt,ot,dt);Me(ot),Te(dt);var Ut=ee(vt);return Ut}},ftfnnntn:function(y,A,P,V,Z,ee,K,de,_e,Me,Te,He,Je){return function(tt,ot,dt,vt,Ut){var Nt=de(null,tt),mn=_e(null,ot),hn=Me(null,dt),xn=Te(null,vt),_n=He(null,Ut),On=P(V,Nt,mn,hn,xn,_n);Je(xn);var Wn=ee(On);return Wn}},ftfnnnnt:function(y,A,P,V,Z,ee,K,de,_e,Me,Te,He,Je){return function(tt,ot,dt,vt,Ut){var Nt=de(null,tt),mn=_e(null,ot),hn=Me(null,dt),xn=Te(null,vt),_n=He(null,Ut),On=P(V,Nt,mn,hn,xn,_n);Je(_n);var Wn=ee(On);return Wn}},ftfnnnn:function(y,A,P,V,Z,ee,K,de,_e,Me,Te){return function(He,Je,tt,ot){var dt=de(null,He),vt=_e(null,Je),Ut=Me(null,tt),Nt=Te(null,ot),mn=P(V,dt,vt,Ut,Nt),hn=ee(mn);return hn}},ftfntn:function(y,A,P,V,Z,ee,K,de,_e,Me,Te){return function(He,Je,tt){var ot=de(null,He),dt=_e(null,Je),vt=Me(null,tt),Ut=P(V,ot,dt,vt);Te(dt);var Nt=ee(Ut);return Nt}},ftfntnnn:function(y,A,P,V,Z,ee,K,de,_e,Me,Te,He,Je){return function(tt,ot,dt,vt,Ut){var Nt=de(null,tt),mn=_e(null,ot),hn=Me(null,dt),xn=Te(null,vt),_n=He(null,Ut),On=P(V,Nt,mn,hn,xn,_n);Je(mn);var Wn=ee(On);return Wn}},fff:function(y,A,P,V,Z,ee,K){return function(){P(V)}}};function yi(v,y,A,P){let V=[y?"t":"f",A?"t":"f",P?"t":"f"];for(let Z=y?1:2;Z<v.length;++Z){let ee=v[Z],K="";ee.destructorFunction===void 0?K="u":ee.destructorFunction===null?K="n":K="t",V.push(K)}return V.join("")}function Mr(v,y,A,P,V,Z){var ee=y.length;ee<2&&N("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var K=y[1]!==null&&A!==null,de=Ws(y),_e=!y[0].isVoid,Me=y[0],Te=y[1],He=[v,N,P,V,we,Me.fromWireType.bind(Me),Te?.toWireType.bind(Te)],Je=2;Je<ee;++Je){var tt=y[Je];He.push(tt.toWireType.bind(tt))}if(!de)for(var Je=K?1:2;Je<y.length;++Je)y[Je].destructorFunction!==null&&He.push(y[Je].destructorFunction);var ot=yi(y,K,_e,Z),dt=Kt[ot](...He);return Ri(v,dt)}var Fn=function(v,y,A,P,V,Z){v>>>=0,A>>>=0,P>>>=0,V>>>=0,Z>>>=0;var ee=yn(y,A);V=Ke(P,V),Be([],[v],K=>{K=K[0];var de=`constructor ${K.name}`;if(K.registeredClass.constructor_body===void 0&&(K.registeredClass.constructor_body=[]),K.registeredClass.constructor_body[y-1]!==void 0)throw new ze(`Cannot register multiple constructors with identical number of parameters (${y-1}) for class '${K.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return K.registeredClass.constructor_body[y-1]=()=>{En(`Cannot construct ${K.name} due to unbound types`,ee)},Be([],ee,_e=>(_e.splice(1,0,null),K.registeredClass.constructor_body[y-1]=Mr(de,_e,null,V,Z),[])),[]})},Qr=v=>{v=v.trim();let y=v.indexOf("(");return y===-1?v:v.slice(0,y)},fl=function(v,y,A,P,V,Z,ee,K,de,_e){v>>>=0,y>>>=0,P>>>=0,V>>>=0,Z>>>=0,ee>>>=0;var Me=yn(A,P);y=ue(y),y=Qr(y),Z=Ke(V,Z,de),Be([],[v],Te=>{Te=Te[0];var He=`${Te.name}.${y}`;y.startsWith("@@")&&(y=Symbol[y.substring(2)]),K&&Te.registeredClass.pureVirtualFunctions.push(y);function Je(){En(`Cannot call ${He} due to unbound types`,Me)}var tt=Te.registeredClass.instancePrototype,ot=tt[y];return ot===void 0||ot.overloadTable===void 0&&ot.className!==Te.name&&ot.argCount===A-2?(Je.argCount=A-2,Je.className=Te.name,tt[y]=Je):(br(tt,y,He),tt[y].overloadTable[A-2]=Je),Be([],Me,dt=>{var vt=Mr(He,dt,Te,Z,ee,de);return tt[y].overloadTable===void 0?(vt.argCount=A-2,tt[y]=vt):tt[y].overloadTable[A-2]=vt,[]}),[]})},Uo=function(v,y,A){v>>>=0,y>>>=0,v=ue(v),Be([],[y],P=>(P=P[0],t[v]=P.fromWireType(A),[]))},Ju=[],Sr=[0,1,,1,null,1,!0,1,!1,1];function pl(v){v>>>=0,v>9&&--Sr[v+1]===0&&(Sr[v]=void 0,Ju.push(v))}var sn={toValue:v=>(v||N(`Cannot use deleted val. handle = ${v}`),Sr[v]),toHandle:v=>{switch(v){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let y=Ju.pop()||Sr.length;return Sr[y]=v,Sr[y+1]=1,y}}}},Ku={name:"emscripten::val",fromWireType:v=>{var y=sn.toValue(v);return pl(v),y},toWireType:(v,y)=>sn.toHandle(y),readValueFromPointer:De,destructorFunction:null};function Xf(v){return v>>>=0,ie(v,Ku)}var ml=(v,y,A)=>{switch(y){case 1:return A?function(P){return this.fromWireType(O[P>>>0])}:function(P){return this.fromWireType(q[P>>>0])};case 2:return A?function(P){return this.fromWireType(_[P>>>1>>>0])}:function(P){return this.fromWireType(b[P>>>1>>>0])};case 4:return A?function(P){return this.fromWireType(B[P>>>2>>>0])}:function(P){return this.fromWireType(D[P>>>2>>>0])};default:throw new TypeError(`invalid integer width (${y}): ${v}`)}};function qf(v){return v===0?"object":v===1?"number":"string"}function Yf(v,y,A,P,V){v>>>=0,y>>>=0,A>>>=0,y=ue(y);let Z=qf(V);switch(Z){case"object":{let _e=function(){};_e.values={},ie(v,{name:y,constructor:_e,valueType:Z,fromWireType:function(Me){return this.constructor.values[Me]},toWireType:(Me,Te)=>Te.value,readValueFromPointer:ml(y,A,P),destructorFunction:null}),Zi(y,_e);break}case"number":{var ee={};ie(v,{name:y,keysMap:ee,valueType:Z,fromWireType:_e=>_e,toWireType:(_e,Me)=>Me,readValueFromPointer:ml(y,A,P),destructorFunction:null}),Zi(y,ee),delete t[y].argCount;break}case"string":{var K={},de={},ee={};ie(v,{name:y,valuesMap:K,reverseMap:de,keysMap:ee,valueType:Z,fromWireType:function(Me){return this.reverseMap[Me]},toWireType:function(Me,Te){return this.valuesMap[Te]},readValueFromPointer:ml(y,A,P),destructorFunction:null}),Zi(y,ee),delete t[y].argCount;break}}}var Qu=(v,y)=>{var A=be[v];return A===void 0&&N(`${y} has unknown type ${Ct(v)}`),A};function $f(v,y,A){v>>>=0,y>>>=0;var P=Qu(v,"enum");switch(y=ue(y),P.valueType){case"object":{var V=P.constructor,Z=Object.create(P.constructor.prototype,{value:{value:A},constructor:{value:Ri(`${P.name}_${y}`,function(){})}});V.values[A]=Z,V[y]=Z;break}case"number":{P.keysMap[y]=A;break}case"string":{P.valuesMap[y]=A,P.reverseMap[A]=y,P.keysMap[y]=y;break}}}var jf=(v,y)=>{switch(y){case 4:return function(A){return this.fromWireType(k[A>>>2>>>0])};case 8:return function(A){return this.fromWireType(X[A>>>3>>>0])};default:throw new TypeError(`invalid float width (${y}): ${v}`)}},Zf=function(v,y,A){v>>>=0,y>>>=0,A>>>=0,y=ue(y),ie(v,{name:y,fromWireType:P=>P,toWireType:(P,V)=>V,readValueFromPointer:jf(y,A),destructorFunction:null})};function Jf(v,y,A,P,V,Z,ee,K){v>>>=0,A>>>=0,P>>>=0,V>>>=0,Z>>>=0;var de=yn(y,A);v=ue(v),v=Qr(v),V=Ke(P,V,ee),Zi(v,function(){En(`Cannot call ${v} due to unbound types`,de)},y-1),Be([],de,_e=>{var Me=[_e[0],null].concat(_e.slice(1));return zt(v,Mr(v,Me,null,V,Z,ee),y-1),[]})}var Kf=function(v,y,A,P,V){v>>>=0,y>>>=0,A>>>=0,y=ue(y);let Z=P===0,ee=de=>de;if(Z){var K=32-8*A;ee=de=>de<<K>>>K,V=ee(V)}ie(v,{name:y,fromWireType:ee,toWireType:(de,_e)=>_e,readValueFromPointer:ae(y,A,P!==0),destructorFunction:null})},Qf=(v,y,A)=>{let P=(V,Z)=>{let ee=0;return{next(){if(ee>=V)return{done:!0};let K=ee;return ee++,{value:Z(K),done:!1}},[Symbol.iterator](){return this}}};v[Symbol.iterator]||(v[Symbol.iterator]=function(){let V=this[y]();return P(V,Z=>this[A](Z))})},ep=function(v,y,A,P){v>>>=0,y>>>=0,A>>>=0,P>>>=0,A=ue(A),P=ue(P),Be([],[v,y],V=>{let Z=V[0];return Qf(Z.registeredClass.instancePrototype,A,P),[]})};function tp(v,y,A){v>>>=0,A>>>=0;var P=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],V=P[y];function Z(ee){var K=D[ee>>>2>>>0],de=D[ee+4>>>2>>>0];return new V(O.buffer,de,K)}A=ue(A),ie(v,{name:A,fromWireType:Z,readValueFromPointer:Z},{ignoreDuplicateRegistrations:!0})}var np=Object.assign({optional:!0},Ku);function ip(v,y){v>>>=0,y>>>=0,ie(v,np)}var rp=(v,y,A,P)=>{if(A>>>=0,!(P>0))return 0;for(var V=A,Z=A+P-1,ee=0;ee<v.length;++ee){var K=v.codePointAt(ee);if(K<=127){if(A>=Z)break;y[A++>>>0]=K}else if(K<=2047){if(A+1>=Z)break;y[A++>>>0]=192|K>>6,y[A++>>>0]=128|K&63}else if(K<=65535){if(A+2>=Z)break;y[A++>>>0]=224|K>>12,y[A++>>>0]=128|K>>6&63,y[A++>>>0]=128|K&63}else{if(A+3>=Z)break;y[A++>>>0]=240|K>>18,y[A++>>>0]=128|K>>12&63,y[A++>>>0]=128|K>>6&63,y[A++>>>0]=128|K&63,ee++}}return y[A>>>0]=0,A-V},sp=(v,y,A)=>rp(v,q,y,A),op=v=>{for(var y=0,A=0;A<v.length;++A){var P=v.charCodeAt(A);P<=127?y++:P<=2047?y+=2:P>=55296&&P<=57343?(y+=4,++A):y+=3}return y},eh=globalThis.TextDecoder&&new TextDecoder,th=(v,y,A,P)=>{var V=y+A;if(P)return V;for(;v[y]&&!(y>=V);)++y;return y},ap=(v,y=0,A,P)=>{y>>>=0;var V=th(v,y,A,P);if(V-y>16&&v.buffer&&eh)return eh.decode(v.subarray(y,V));for(var Z="";y<V;){var ee=v[y++];if(!(ee&128)){Z+=String.fromCharCode(ee);continue}var K=v[y++]&63;if((ee&224)==192){Z+=String.fromCharCode((ee&31)<<6|K);continue}var de=v[y++]&63;if((ee&240)==224?ee=(ee&15)<<12|K<<6|de:ee=(ee&7)<<18|K<<12|de<<6|v[y++]&63,ee<65536)Z+=String.fromCharCode(ee);else{var _e=ee-65536;Z+=String.fromCharCode(55296|_e>>10,56320|_e&1023)}}return Z},lp=(v,y,A)=>(v>>>=0,v?ap(q,v,y,A):"");function cp(v,y){v>>>=0,y>>>=0,y=ue(y);var A=!0;ie(v,{name:y,fromWireType(P){var V=D[P>>>2>>>0],Z=P+4,ee;if(A)ee=lp(Z,V,!0);else{ee="";for(var K=0;K<V;++K)ee+=String.fromCharCode(q[Z+K>>>0])}return Pi(P),ee},toWireType(P,V){V instanceof ArrayBuffer&&(V=new Uint8Array(V));var Z,ee=typeof V=="string";ee||ArrayBuffer.isView(V)&&V.BYTES_PER_ELEMENT==1||N("Cannot pass non-string to std::string"),A&&ee?Z=op(V):Z=V.length;var K=xl(4+Z+1),de=K+4;if(D[K>>>2>>>0]=Z,ee)if(A)sp(V,de,Z+1);else for(var _e=0;_e<Z;++_e){var Me=V.charCodeAt(_e);Me>255&&(Pi(K),N("String has UTF-16 code units that do not fit in 8 bits")),q[de+_e>>>0]=Me}else q.set(V,de>>>0);return P!==null&&P.push(Pi,K),K},readValueFromPointer:De,destructorFunction(P){Pi(P)}})}var nh=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,up=(v,y,A)=>{var P=v>>>1,V=th(b,P,y/2,A);if(V-P>16&&nh)return nh.decode(b.subarray(P>>>0,V>>>0));for(var Z="",ee=P;ee<V;++ee){var K=b[ee>>>0];Z+=String.fromCharCode(K)}return Z},hp=(v,y,A)=>{if(A??(A=2147483647),A<2)return 0;A-=2;for(var P=y,V=A<v.length*2?A/2:v.length,Z=0;Z<V;++Z){var ee=v.charCodeAt(Z);_[y>>>1>>>0]=ee,y+=2}return _[y>>>1>>>0]=0,y-P},dp=v=>v.length*2,fp=(v,y,A)=>{for(var P="",V=v>>>2,Z=0;!(Z>=y/4);Z++){var ee=D[V+Z>>>0];if(!ee&&!A)break;P+=String.fromCodePoint(ee)}return P},pp=(v,y,A)=>{if(y>>>=0,A??(A=2147483647),A<4)return 0;for(var P=y,V=P+A-4,Z=0;Z<v.length;++Z){var ee=v.codePointAt(Z);if(ee>65535&&Z++,B[y>>>2>>>0]=ee,y+=4,y+4>V)break}return B[y>>>2>>>0]=0,y-P},mp=v=>{for(var y=0,A=0;A<v.length;++A){var P=v.codePointAt(A);P>65535&&A++,y+=4}return y};function gp(v,y,A){v>>>=0,y>>>=0,A>>>=0,A=ue(A);var P,V,Z;y===2?(P=up,V=hp,Z=dp):(P=fp,V=pp,Z=mp),ie(v,{name:A,fromWireType:ee=>{var K=D[ee>>>2>>>0],de=P(ee+4,K*y,!0);return Pi(ee),de},toWireType:(ee,K)=>{typeof K!="string"&&N(`Cannot pass non-string to C++ string type ${A}`);var de=Z(K),_e=xl(4+de+y);return D[_e>>>2>>>0]=de/y,V(K,_e+4,de+y),ee!==null&&ee.push(Pi,_e),_e},readValueFromPointer:De,destructorFunction(ee){Pi(ee)}})}function vp(v,y,A,P,V,Z){v>>>=0,y>>>=0,A>>>=0,P>>>=0,V>>>=0,Z>>>=0,Ze[v]={name:ue(y),rawConstructor:Ke(A,P),rawDestructor:Ke(V,Z),fields:[]}}function yp(v,y,A,P,V,Z,ee,K,de,_e){v>>>=0,y>>>=0,A>>>=0,P>>>=0,V>>>=0,Z>>>=0,ee>>>=0,K>>>=0,de>>>=0,_e>>>=0,Ze[v].fields.push({fieldName:ue(y),getterReturnType:A,getter:Ke(P,V),getterContext:Z,setterArgumentType:ee,setter:Ke(K,de),setterContext:_e})}var xp=function(v,y){v>>>=0,y>>>=0,y=ue(y),ie(v,{isVoid:!0,name:y,fromWireType:()=>{},toWireType:(A,P)=>{}})};function _p(v,y){v>>>=0,y>>>=0,v=sn.toValue(v),y=sn.toValue(y),v.set(y)}var gl=[],bp=v=>{var y=gl.length;return gl.push(v),y},Mp=(v,y)=>{for(var A=new Array(v),P=0;P<v;++P)A[P]=Qu(D[y+P*4>>>2>>>0],`parameter ${P}`);return A},Sp=(v,y,A)=>{var P=[],V=v(P,A);return P.length&&(D[y>>>2>>>0]=sn.toHandle(P)),V},wp={},ih=v=>{var y=wp[v];return y===void 0?ue(v):y},Ep=function(v,y,A){y>>>=0;var P=8,[V,...Z]=Mp(v,y),ee=V.toWireType.bind(V),K=Z.map(Te=>Te.readValueFromPointer.bind(Te));v--;var de=new Array(v),_e=(Te,He,Je,tt)=>{for(var ot=0,dt=0;dt<v;++dt)de[dt]=K[dt](tt+ot),ot+=P;var vt;switch(A){case 0:vt=sn.toValue(Te).apply(null,de);break;case 2:vt=Reflect.construct(sn.toValue(Te),de);break;case 3:vt=de[0];break;case 1:vt=sn.toValue(Te)[ih(He)](...de);break}return Sp(ee,Je,vt)},Me=`methodCaller<(${Z.map(Te=>Te.name)}) => ${V.name}>`;return bp(Ri(Me,_e))};function Ap(v,y){return v>>>=0,y>>>=0,v=sn.toValue(v),y=sn.toValue(y),v==y}function Tp(v,y){return v>>>=0,y>>>=0,v=sn.toValue(v),y=sn.toValue(y),sn.toHandle(v[y])}function Cp(v){v>>>=0,v>9&&(Sr[v+1]+=1)}function Rp(v,y,A,P,V){return v>>>=0,y>>>=0,A>>>=0,P>>>=0,V>>>=0,gl[v](y,A,P,V)}function Pp(v){return v>>>=0,sn.toHandle(ih(v))}function Ip(){return sn.toHandle({})}function Lp(v){v>>>=0;var y=sn.toValue(v);we(y),pl(v)}function Dp(v,y,A){v>>>=0,y>>>=0,A>>>=0,v=sn.toValue(v),y=sn.toValue(y),A=sn.toValue(A),v[y]=A}var Up=()=>4294901760,Np=(v,y)=>Math.ceil(v/y)*y,Fp=v=>{var y=No.buffer.byteLength,A=(v-y+65535)/65536|0;try{return No.grow(A),xe(),1}catch{}};function Op(v){v>>>=0;var y=q.length,A=Up();if(v>A)return!1;for(var P=1;P<=4;P*=2){var V=y*(1+.2/P);V=Math.min(V,v+100663296);var Z=Math.min(A,Np(Math.max(v,V),65536)),ee=Fp(Z);if(ee)return!0}return!1}var Bp=(v,y)=>{if(wr)for(var A=v;A<v+y;A++){var P=Ht(A);P&&wr.set(P,A)}},wr,kp=v=>(wr||(wr=new WeakMap,Bp(0,Xs.length)),wr.get(v)||0),vl=[],zp=()=>vl.length?vl.pop():Xs.grow(1),yl=(v,y)=>Xs.set(v,y),rh=v=>{let y=v.length;return[y%128|128,y>>7,...v]},Vp={i:127,p:127,j:126,f:125,d:124,e:111},sh=v=>rh(Array.from(v,y=>{var A=Vp[y];return A})),Hp=(v,y)=>{var A=Uint8Array.of(0,97,115,109,1,0,0,0,1,...rh([1,96,...sh(y.slice(1)),...sh(y[0]==="v"?"":y[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),P=new WebAssembly.Module(A),V=new WebAssembly.Instance(P,{e:{f:v}}),Z=V.exports.f;return Z},oh=(v,y)=>{var A=kp(v);if(A)return A;var P=zp();try{yl(P,v)}catch(Z){if(!(Z instanceof TypeError))throw Z;var V=Hp(v,y);yl(P,V)}return wr.set(v,P),P},ah=v=>{wr.delete(Ht(v)),yl(v,null),vl.push(v)};if(Lo(),st(),t.noExitRuntime&&(je=t.noExitRuntime),t.print&&(m=t.print),t.printErr&&(w=t.printErr),t.wasmBinary&&(M=t.wasmBinary),t.arguments&&(l=t.arguments),t.thisProgram&&(c=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=oh,t.removeFunction=ah;var lh,xl,Pi,Gp,Wp,No,Xs;function Xp(v){lh=v.L,xl=v.N,Pi=v.O,Gp=No=v.J,Wp=Xs=v.M}var qp={q:ve,C:pe,l:gt,x:Le,F:Oe,i:Ji,k:Fn,a:fl,I:Uo,D:Xf,A:Yf,z:$f,w:Zf,c:Jf,j:Kf,n:ep,d:tp,o:ip,E:cp,s:gp,m:vp,h:yp,G:xp,r:_p,g:Ep,b:pl,p:Ap,H:Tp,y:Cp,f:Rp,t:Pp,u:Ip,e:Lp,v:Dp,B:Op};function Yp(v){v=Object.assign({},v);var y=P=>V=>P(V)>>>0,A=P=>()=>P()>>>0;return v.L=y(v.L),v.N=y(v.N),v._emscripten_stack_alloc=y(v._emscripten_stack_alloc),v.emscripten_stack_get_current=A(v.emscripten_stack_get_current),v}function $p(){me();function v(){t.calledRun=!0,!E&&(Re(),T?.(t),t.onRuntimeInitialized?.(),te())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),v()},1)):v()}var Er;return Er=await Ne(),$p(),J?e=t:e=new Promise((v,y)=>{T=v,R=y}),e}var Pf=X_;var Ja=class extends Ls{constructor(){super();let e=new Hr;e.deleteAttribute("uv");let t=new Gr({side:Cn}),i=new Gr,r=new Wa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ot(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Ot(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Ot(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Ot(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ot(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new Ot(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new Ot(e,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let f=new Ot(e,zs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new Ot(e,zs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new Ot(e,zs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Ot(e,zs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let p=new Ot(e,zs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new Ot(e,zs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function zs(n){let e=new ri;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function o(c,u){n.dispatchEvent(new PointerEvent(c,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:c==="pointerdown"?1:0,bubbles:!0}))}function a(){if(clearTimeout(t),!(r||!e.size)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let c of e.values())c.sent||(c.sent=!0,o("pointerdown",c.start))}}function l(c){if(c.pointerType!=="touch"||!c.isTrusted)return;let u=c.pointerId,h=e.get(u);if(c.type==="pointerdown"){c.stopImmediatePropagation(),e.set(u,{start:c}),e.size===1?t=setTimeout(a,350):e.size===2&&a();return}if((!h||!h.sent)&&c.stopImmediatePropagation(),!!h){if(c.type==="pointermove"){!i&&Math.hypot(c.clientX-h.start.clientX,c.clientY-h.start.clientY)>7&&(clearTimeout(t),r=!0);return}clearTimeout(t),!i&&!r&&c.type==="pointerup"&&(o("pointerdown",h.start),o("pointerup",c)),e.delete(u),e.size||(i&&(n.style.outline=s),i=r=!1)}}for(let c of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(c,l,!0);n.addEventListener("touchmove",c=>{i&&c.cancelable&&c.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",c=>c.preventDefault())};globalThis.solarCamera=function(n,e,t,{min:i=.4,max:r=4,low:s=-1.42,high:o=1.42,joint:a,pan:l,home:c}={}){let u=(T,R,O)=>Math.max(R,Math.min(T,O)),h=e.active,f=!1,d=null,g=null,x=0,p=1,m;function w(T,R,O){let q=n.getBoundingClientRect(),_=T/e.magnify;l&&(e.panX+=(R-q.left-q.width/2-e.panX)*(1-_),e.panY+=(O-q.top-q.height/2-e.panY)*(1-_)),e.magnify=T}let M=()=>{let[T,R]=h.values();return T&&R?Math.hypot(T.x-R.x,T.y-R.y):0},E=()=>{f=!1,h.clear(),d=g=null,n.style.cursor="grab",t()};globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",T=>{T.button===2||h.size>=2||(T.pointerType!=="touch"&&n.setPointerCapture(T.pointerId),h.set(T.pointerId,{x:T.clientX,y:T.clientY}),n.style.cursor="grabbing",h.size===2?(f=!0,g=d=null,x=M(),p=e.magnify):g={x:T.clientX,y:T.clientY,t:T.timeStamp})}),n.addEventListener("pointermove",T=>{let R=h.get(T.pointerId);if(!R)return;let O=T.clientX,q=T.clientY,_=O-R.x,b=q-R.y;if(h.set(T.pointerId,{x:O,y:q}),f){if(h.size<2)return;if(l&&(n.dispatchEvent(new Event("panning")),e.panX=u(e.panX+_/2,-n.clientWidth*.75,n.clientWidth*.75),e.panY=u(e.panY+b/2,-n.clientHeight*.75,n.clientHeight*.75)),x<12){x=M(),p=e.magnify;return}let[B,D]=h.values();w(u(p*M()/x,i,r),(B.x+D.x)/2,(B.y+D.y)/2)}else{g&&Math.hypot(O-g.x,q-g.y)>6&&(g=d=null);let B=document.getElementById("pan")?.getAttribute("aria-pressed")==="true",D=B||T.buttons===4?null:a?.();if(D&&D!=="camera"){let k=document.querySelector('[data-joint="'+D+'"]');k&&(k.value=String(+k.value+(_-b)*.5),k.dispatchEvent(new Event("input",{bubbles:!0})))}else if(l&&(B||T.buttons===4||T.shiftKey||e.fixed))e.panX=u(e.panX+_,-n.clientWidth*.75,n.clientWidth*.75),e.panY=u(e.panY+b,-n.clientHeight*.75,n.clientHeight*.75);else{let k=u(2.6/Math.max(1,n.clientWidth),.003,.007);e.yaw-=u(_,-60,60)*k,e.pitch=u(e.pitch+u(b,-60,60)*k,s,o)}}t()});function L(T){h.delete(T.pointerId)&&(T.type==="pointerup"&&g&&!f&&T.timeStamp-g.t<230&&Math.hypot(T.clientX-g.x,T.clientY-g.y)<7?d&&T.timeStamp-d.t<300&&Math.hypot(g.x-d.x,g.y-d.y)<24?(c?.(),d=null):d=g:d=null,g=null,h.size||(f=!1,n.style.cursor="grab"),t())}for(let T of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(T,L);return window.addEventListener("blur",E),n.addEventListener("wheel",T=>{T.preventDefault(),e.wheeling=!0,clearTimeout(m),m=setTimeout(()=>{e.wheeling=!1,t()},140),w(u(e.magnify*Math.exp(-u(T.deltaY,-240,240)*.0012),i,r),T.clientX,T.clientY),t()},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(()=>t()),e.observer.observe(n)):window.addEventListener("resize",t),e};function If(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{Object.assign(t,{yaw:-.77,pitch:.92,magnify:1,panX:0,panY:0}),i()},t.home(),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}var si=n=>new $(...n),AM=new $(0,1,0),TM=2*Math.PI,Lf=(n,e,t)=>Math.max(e,Math.min(n,t));function q_(n,e,t,i,r,s,o){let a=Cr(e,o),l=new Uint8Array(t*t),c=new Uint8Array(t*t),u=t/i;for(let[h,f,d]of a){if(f<=0){for(let g=0;g<l.length;g++)l[g]++;continue}c.fill(0);for(let{points:g,indices:x}of n){let p=new Float32Array(g.length);for(let m=0;m<g.length;m+=3)p[m]=(g[m]-g[m+1]*h/f-r)*u+t/2,p[m+1]=(g[m+2]-g[m+1]*d/f-s)*u+t/2;for(let m=0;m<x.length;m+=3){let w=3*x[m],M=3*x[m+1],E=3*x[m+2];p[w+1]>p[M+1]&&([w,M]=[M,w]),p[M+1]>p[E+1]&&([M,E]=[E,M]),p[w+1]>p[M+1]&&([w,M]=[M,w]);let L=p[w+1],T=p[M+1],R=p[E+1];if(!(R<=0||L>=t||L===R))for(let O=Math.max(0,Math.ceil(L-.5));O<Math.min(t,R-.5);O++){let q=O+.5,_=q<T?w:M,b=q<T?M:E,B=p[w]+(q-L)*(p[E]-p[w])/(R-L),D=p[_]+(q-p[_+1])*(p[b]-p[_])/(p[b+1]-p[_+1]),k=Math.max(0,Math.ceil(Math.min(B,D)-.5)),X=Math.min(t,Math.ceil(Math.max(B,D)-.5));k<X&&c.fill(1,O*t+k,O*t+X)}}}for(let g=0;g<l.length;g++)l[g]+=c[g]}return l}function Hu(n,e=.34,t=.76){return new Gr({color:n,roughness:e,metalness:t,side:Nn})}function Gu(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function Ka(n,e,t,i){let r=new Ot(e,t);return r.position.copy(si(i)),n.add(r),r}function Y_(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}function Df(n){let e=new Ls,t=new Ps(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new Oa({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let ye=new Ja,U=new Is(i);e.environment=U.fromScene(ye,.04).texture,ye.dispose(),U.dispose(),e.environmentIntensity=.75,i.toneMapping=Au,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new Ha(16775404,9008482,.9),o=new bo(16770747,3),a=new bo(13891327,2.4);a.position.set(-1,1,-2);let l=new Mi,c=new Mi,u=new Mi;e.add(l,c,u,s,o,a);let h=document.createElement("canvas");h.width=h.height=512;let f=new xo(h);f.colorSpace=jn;let d=new ri({map:f,side:Nn,toneMapped:!1}),g=Hu(8873025),x,p,m,w=!1,M=document.createElement("canvas"),E=M.getContext("2d"),L=n.clientWidth<500?1152:1536,T=L;M.width=M.height=T;let R=new xo(M);R.colorSpace=jn,R.anisotropy=4;let O=Ka(e,new Rs(1,1),new ri({map:R,toneMapped:!1,side:Nn}),[0,0,0]);O.rotation.x=-Math.PI/2,e.background=new wt(1449504);let q=If(n,Ne),_=new Xa(l,14920258);_.visible=!1,e.add(_),n.addEventListener("part",ye=>{let U=[l,p,c][ye.detail];_.visible=!!U,U&&_.setFromObject(U),Ne()});let b;n.addEventListener("pointerdown",ye=>b=[ye.clientX,ye.clientY]),n.addEventListener("pointerup",ye=>{if(!b||Math.hypot(ye.clientX-b[0],ye.clientY-b[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let U=n.getBoundingClientRect(),Ge=new Ns;Ge.setFromCamera(new Rt(2*(ye.clientX-U.left)/U.width-1,1-2*(ye.clientY-U.top)/U.height),t);let Ae=Ge.intersectObjects([l,p,c].filter(Ye=>Ye?.visible),!0)[0];Ae&&n.dispatchEvent(new CustomEvent("pick",{detail:Ae.object===p?1:Ae.object.parent===l?0:2}))});let B,D,k,X,H,ne="scene",J=[],xe=new $,me=150,Re,te,le,W,Y=!1,ce,ge=12683846,Fe=1516327;function ke(ye,U,Ge){k=ye,X=U,ce=Ge,Gu(l);let Ae=new Pn;Ae.setAttribute("position",new bn(U.points,3)),Ae.setIndex(new bn(U.indices,1));let Ye=Ae.toNonIndexed();Ye.computeVertexNormals(),Ae.dispose();let $e=new wt(Ge),nt=[],je=Ye.attributes.position;for(let S=0;S<je.count;S+=3){let re=ye.planar||[S,S+1,S+2].every(ve=>Math.hypot(je.getY(ve),je.getZ(ve))>ye.radius*.998)||[S,S+1,S+2].every(ve=>Math.abs(je.getX(ve))>ye.length/2-.001)||[S,S+1,S+2].every(ve=>je.getY(ve)<.001),fe=$e.clone().multiplyScalar(re?1.38:.055);for(let ve=0;ve<3;ve++)nt.push(fe.r,fe.g,fe.b)}Ye.setAttribute("color",new ln(nt,3));let I=Hu(16777215,.34,.54);I.vertexColors=!0,I.envMapIntensity=.48,Ka(l,Ye,I,[0,0,0]),ye.planar&&(Ye.userData.assembled=je.array.slice())}function Ce(ye,U,Ge,Ae){(U!==X||ce!==Ae.finish)&&ke(ye,U,Ae.finish),H=Ge,H.references=Ae.references,ne=Ae.view,q.fixed=ne==="shadow"||ne==="sun",Y=Ae.explode,Gu(u);let Ye=ye.radius,$e=ye.length,nt=[[1,0,0],[0,1,0],[0,0,1]].map(ue=>si(Ge.forward(ue)));l.quaternion.setFromRotationMatrix(new qt().makeBasis(...nt));let je=nt[0].y>=0?-1:1,I=Math.min(...[0,1].map(ue=>ue*nt[1].y))-Math.abs(nt[2].y),S=JSON.stringify([Ae.receiver,nt,$e]);if(w=Ae.follow,m!==S&&(p&&e.remove(p),x?.dispose(),p=null,x=Za(Ae.receiver,ye,Ge),m=S,x)){let ue=N=>Ge.inverse(N);(x.vertices.some(N=>{let[Ee,ie,ae]=ue(N);return Math.abs(Ee)<$e/2&&ie>=0&&Math.hypot(ie,ae)<Ye})||Ae.receiver.r<=Ye&&["coax","spiral"].includes(Ae.receiver.kind))&&(x.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),p=new Ot(x.g,[d,g]),e.add(p),g.color.set({Cer\u00E1mica:15851448,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388}[Ae.receiver.material]),g.transparent=d.transparent=Ae.receiver.finish==="Transl\xFAcido",g.opacity=d.opacity=g.transparent?.65:1,g.roughness=Ae.receiver.finish==="Mate"?.84:.32,g.metalness=Ae.receiver.material==="Cer\xE1mica"?.05:.52}let re=JSON.stringify([ye.planar,ye.separation,nt,$e,Ye,Ae.post,Ae.gap,Ae.lift,Ae.lat,Ae.polar.forward([1,0,0]),Ae.receiver,Ae.mounts,Ae.indexAngle,Y]);if(re!==D){if(Gu(c),B=ye.planar?{H:Math.hypot(Ye,$e/2,ye.separation+ye.thickness)+Ae.lift,center:[0,0,0],parts:[]}:Mf(ku(Ae.lib,ye,Ae.gap,Ae.post+Ae.lift,0,Ae.lat,!1,Ae.indexAngle),ye,Ge,Ae.polar,Ae.lat),!ye.planar&&x&&Ae.mounts){try{Sf(Ae.lib,B,x)}catch(ue){B.mountError=ue.message}B.mounts?.length!==2&&(x.warning="Apoyos incompletos. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.")}for(let ue of B.parts){let ze=new Pn;ze.setAttribute("position",new ln(ue.mesh.vertices.flat(),3)),ze.setIndex(ue.mesh.faces.flat());let N=ze.toNonIndexed();N.computeVertexNormals(),ze.dispose();let Ee={Lat\u00F3n:ge,Aluminio:2372408,"Resina opaca":2372408,Bronce:11959875,Acero:11188412}[ue.material]||Fe;Ka(c,N,Hu(Ee),ue.dir.map(ie=>Y?ie*9:0))}D=re}let fe=si([0,B.H+8,0]);c.position.copy(fe),te=fe.clone().add(si(B.center));let ve=te.y;if(l.position.copy(te),p&&(p.position.copy(te),Y&&(p.position.z+=Ye*2)),ye.planar){let ue=l.children[0].geometry,ze=ue.attributes.position;if(ue.userData.expanded!==Y){let N=ue.userData.assembled;for(let Ee=1;Ee<N.length;Ee+=3)ze.array[Ee]=N[Ee]+(Y&&N[Ee]>ye.separation/2+ye.thickness/2?Ye*.7:0);ze.needsUpdate=!0,ue.computeBoundingSphere(),ue.userData.expanded=Y}}else Y&&l.position.addScaledVector(nt[0],10);if(o.position.copy(si(Ge.world)).multiplyScalar(200),o.intensity=Ge.alt>0?3.5:0,e.updateMatrixWorld(!0),J=[...l.children,...c.children].map(Y_),p){let ue=p.geometry.attributes.position.clone().applyMatrix4(p.matrixWorld).array;J.push({points:ue,indices:p.geometry.index.array,color:g.color,wall:!0}),Tf(x,J,Ge,te,h,Ae.fast),f.needsUpdate=!0}let pe=si(Ge.world),Ze=ue=>ue.clone().addScaledVector(pe,-ue.y/pe.y);Re=Ge.alt>.5?Ze(te):new $;let we=new ii;for(let ue of[te,Re,new $,fe])we.expandByPoint(ue);let De=new ii;for(let ue of[-$e/2,$e/2])for(let ze of[-Ye,Ye]){let N=te.clone().addScaledVector(nt[0],ue).addScaledVector(nt[2],ze);we.expandByPoint(N),we.expandByPoint(N.clone().addScaledVector(nt[1],Ye)),Ge.alt>2&&De.expandByPoint(Ze(N))}Ge.alt>2&&we.union(De),xe=we.getCenter(new $);let lt=we.getSize(new $);if(me=Math.max(lt.x,lt.z,lt.y,$e)*1.09,ne==="detail"&&(xe=te.clone().addScaledVector(nt[1],Ye*.4),me=$e*1.1),ne==="shadow"&&Ge.alt>2){xe=Re.clone();let ue=De.getSize(new $);me=Math.max(ue.x,ue.z,Ye*2)*1.12}if(W=xe.clone(),W.y=0,le=me*2.45,ne==="scene"&&(xe=te.clone().multiplyScalar(.5),me=Math.max($e*2,ve*2),W=xe.clone(),W.y=0,le=Math.max(me*3.2,...Ge.references.filter(ue=>ue.alt>=12).map(ue=>2.35*(ve+$e/2+Ye)/ue.world[1]))),ne==="scene"&&w&&!p&&Ge.alt>0&&(W.copy(Re).multiplyScalar(.5),W.y=0,le=Math.max(le,2.4*Re.length()+$e*2),me=Math.max(me,Re.length())),ne==="scene"&&p&&(le=Math.max(le,Math.max(...x.vertices.map(ue=>si(ue).length()))*3)),Ae.rays&&Ge.alt>0&&!Y){let ue=0,ze=0;for(let N of ye.cells){let Ee=ts(ye,N,Ge.local);if(Ee.open?ue>=16:ze>=5)continue;Ee.open?ue++:ze++;let ie=te.clone().add(si(Ge.forward([N.x,0,N.z]))),ae=Ee.open&&x?.trace(ie.clone().sub(te),pe.clone().negate()),Le=ae?ae.point.clone().add(te):Ee.open?Ze(ie):ie,Oe=ie.clone().addScaledVector(pe,Ee.open?Ye*2.35:Ee.end/Math.max(.001,Ge.local[1])),ft=new yo(new Pn().setFromPoints([Oe,Le]),new Ds({color:Ee.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));ft.renderOrder=5,u.add(ft),Ee.open&&Ka(u,new za(.31,8,6),new ri({color:16757557}),Le)}}let be=Ae.fast;T=be?Math.round(L*2/3):L,M.width!==T&&(R.dispose(),M.width=M.height=T);let We=be?1:7,ct=Ge.alt>0?q_(J,Ge.world,T,le,W.x,W.z,We):null,at=E.createImageData(T,T),Be=at.data,gt=327;for(let ue=0;ue<T*T;ue++){let ze=ue%T/T-.5,N=Math.floor(ue/T)/T-.5;gt=gt*16807%2147483647;let Ee=(gt/2147483647*7-3.5)*Lf((.5-Math.max(Math.abs(ze),Math.abs(N)))*22,0,1),ie=ct?1-ct[ue]/We:0,ae=(ct?1:0)+Lf((.5-Math.max(Math.abs(ze),Math.abs(N)))*22,0,1)*(ie-(ct?1:0)+.012*Math.sin(75*ze+12*N));Be[4*ue]=38+190*ae+Ee,Be[4*ue+1]=42+171*ae+Ee,Be[4*ue+2]=41+143*ae+Ee,Be[4*ue+3]=255}return E.putImageData(at,0,0),R.wrapS=R.wrapT=Vi,O.position.copy(W),O.scale.set(le,le,1),e.background.set(Ge.alt>0?14996920:2501161),R.needsUpdate=!0,Ne(),{receptor:x,height:ve,check:x&&!Ae.fast?ks(x,ye,Ge):null}}function Ne(){if(!k||!n.clientWidth||!n.clientHeight)return;if(ne==="flat"&&x){let we=document.getElementById("unfold");we.width=h.width,we.height=h.height,we.getContext("2d").drawImage(h,0,0),we.style.aspectRatio=x.width+"/"+x.height;return}let ye=n.clientWidth,U=n.clientHeight,Ge=ye/U,{yaw:Ae,pitch:Ye}=q,$e=new $(Math.sin(Ae)*Math.cos(Ye),Math.sin(Ye),Math.cos(Ae)*Math.cos(Ye));ne==="shadow"&&$e.set(0,1,1e-5),ne==="sun"&&($e=si(H.world)),O.visible=ne!=="sun",t.up.set(0,1,0),ne==="shadow"&&t.up.set(...k.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(xe).addScaledVector($e,me*3),t.lookAt(xe),t.updateMatrixWorld();let nt=new ii,je=new $,I=si(H.world),S=we=>nt.expandByPoint(we.clone().applyMatrix4(t.matrixWorldInverse));for(let we of J.slice(0,ne==="detail"||ne==="shadow"?1:J.length)){let De=we.points;for(let lt=0;lt<De.length;lt+=3)je.fromArray(De,lt),ne!=="shadow"&&S(je),ne==="scene"&&w&&!p&&H.alt>2&&S(je.clone().addScaledVector(I,-je.y/I.y)),ne==="shadow"&&H.alt>2&&S(je.addScaledVector(I,-je.y/I.y))}if(ne==="scene"&&!p)for(let we of w?[H]:H.references.slice(0,1)){if(we.alt<=(w?0:12))continue;let De=si(we.world),lt=J[0].points;for(let be=0;be<lt.length;be+=3)je.fromArray(lt,be),S(je.addScaledVector(De,-je.y/Math.max(De.y,.045)))}nt.isEmpty()&&S(xe);let re=nt.getSize(new $),fe=nt.getCenter(new $),ve=Math.max(k.radius*1.6,re.x/Ge,re.y)*1.09/q.magnify,pe=fe.x-q.panX*ve/U,Ze=fe.y+q.panY*ve/U;if(Object.assign(t,{left:pe-ve*Ge/2,right:pe+ve*Ge/2,top:Ze+ve/2,bottom:Ze-ve/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),p&&(p.visible=ne!=="shadow"),l.visible=c.visible=ne!=="shadow",u.visible=ne==="scene",i)i.setPixelRatio(q.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(ye,U,!1),i.render(e,t);else{n.width=ye,n.height=U;let we=ue=>{let ze=ue.project(t);return[(1+ze.x)*ye/2,(1-ze.y)*U/2,ze.z]},De=(ue,ze)=>we(W.clone().add(new $(ue,0,ze))),[lt,be]=De(-le/2,-le/2),[We,ct]=De(le/2,-le/2),[at,Be]=De(-le/2,le/2);if(r.fillStyle=H.alt>0?"#e4d5b8":"#262a29",r.fillRect(0,0,ye,U),r.save(),r.setTransform(We-lt,ct-be,at-lt,Be-be,lt,be),O.visible&&r.drawImage(M,0,0,1,1),r.restore(),ne==="shadow")return;let gt=[];for(let{points:ue,indices:ze,color:N,wall:Ee}of J){let ie=[];for(let ae=0;ae<ue.length;ae+=3)ie.push(we(new $().fromArray(ue,ae)));for(let ae=0;ae<ze.length;ae+=3){let[Le,Oe,ft]=[ie[ze[ae]],ie[ze[ae+1]],ie[ze[ae+2]]];if((Oe[0]-Le[0])*(ft[1]-Le[1])>(ft[0]-Le[0])*(Oe[1]-Le[1]))continue;let Bt=new zi(...[0,1,2].map(Wt=>new $().fromArray(ue,ze[ae+Wt]*3))).getNormal(new $);if(Ee&&ae<x.inner.length*3){let Wt=x.g.attributes.uv,Mt=[ze[ae],ze[ae+1],ze[ae+2]].map(Jt=>[Wt.getX(Jt)*512,(1-Wt.getY(Jt))*512]);gt.push([Le,Oe,ft,Le[2]+Oe[2]+ft[2],Mt]);continue}gt.push([Le,Oe,ft,Le[2]+Oe[2]+ft[2],(ue===J[0].points?new wt(ce):N.clone()).multiplyScalar(.45+Math.max(0,Bt.dot(si(H.world)))).getStyle()])}}for(let[ue,ze,N,,Ee]of gt.sort((ie,ae)=>ae[3]-ie[3])){if(Array.isArray(Ee)){let Mt=function(pn){let vi=((ze[pn]-ue[pn])*(Bt-ae)-(N[pn]-ue[pn])*(Oe-ae))/Wt,Qn=((N[pn]-ue[pn])*(Le-ie)-(ze[pn]-ue[pn])*(ft-ie))/Wt;return[vi,Qn,ue[pn]-vi*ie-Qn*ae]},[[ie,ae],[Le,Oe],[ft,Bt]]=Ee,Wt=(Le-ie)*(Bt-ae)-(ft-ie)*(Oe-ae),Jt=Mt(0),wn=Mt(1);r.save(),r.beginPath(),r.moveTo(ue[0],ue[1]),r.lineTo(ze[0],ze[1]),r.lineTo(N[0],N[1]),r.closePath(),r.clip(),r.setTransform(Jt[0],wn[0],Jt[1],wn[1],Jt[2],wn[2]),r.drawImage(h,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=Ee,r.lineWidth=.55,r.beginPath(),r.moveTo(...ue.slice(0,2)),r.lineTo(...ze.slice(0,2)),r.lineTo(...N.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let ue of u.children.filter(ze=>ze.isLine)){let ze=ue.geometry.attributes.position;r.strokeStyle=ue.material.color.getStyle(),r.beginPath();for(let N=0;N<2;N++)r.lineTo(...we(new $().fromBufferAttribute(ze,N)).slice(0,2));r.stroke()}}}return{update:Ce,state:q,draw:Ne,webgl:!!i,get kit(){return B},get receiver(){return x},surface:h}}var Qa,Uf,z=n=>document.getElementById(n),Of=n=>document.querySelector(n),Hn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Nf=n=>Math.round(n*100)+" %",$_=[[41.65,-.89,"Europe/Madrid"],[40.42,-3.7,"Europe/Madrid"],[-.18,-78.47,"America/Guayaquil"],[-34.6,-58.38,"America/Argentina/Buenos_Aires"],[-33.87,151.21,"Australia/Sydney"]],j_=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function Z_(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=j_[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function J_(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function el(n,e,t,i){if(i?.startsWith("Micro"))return bl(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,l)=>Array.from({length:e},(c,u)=>+(o[4*(l*e+u)+3]>85)))}var Yu=n=>n.map(e=>z("font").value==="Digital"?Z_(Hn(e)):z("font").value==="Typewriter"?J_(Hn(e)):el(Hn(e),31,13,z("font").value)),Ti=SunIdentity,tl=Ti.route(),At=tl.family==="ring"?Ti.last("digital"):tl.mode,Et=tl.family==="planar",Ao=!1,ht=n=>Number(z(n).value),cl=new URL(".",document.currentScript.src);Ti.mount(At,Et);z("date").value=new Date().toISOString().slice(0,10);Mh();pf();wf();Oh(z);dh(z);z("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="40" value="4" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="3" value=".1" required></label><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');z("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var nl=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),Jr=()=>Object.fromEntries(nl.map(n=>[n.id,n.value])),Ff=Jr(),il,rl;function mi(n){for(let e of nl)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var K_=["lat","lon","city","zone","date","locality","elev"],Bf=()=>(Et?"planar.":"")+At;function kf(){il=(Et?"sunmagic.planar.3.":"sunmagic.3.")+At;let n=At==="digital";mi(Ff),z("font").value=At==="poem"?"MicroPlus":Et||At==="custom"?"Micro":"Digital",z("count").value=n?19:At==="video"?7:3,z("center").value=n?"13:00":"12:00",z("width").value=Et?.24:n?.66:At==="calendar"?.64:.52,z("webMin").value=n&&!Et?Ff.webMin:.4,z("program").value="custom",rl=Jr();try{mi(JSON.parse(localStorage.getItem(il))),mi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}document.body.dataset.family=Et?"planar":"digital";let e={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},t=z("defaults");Ti.refresh(document.body.dataset.family,At,e[At]),t.textContent="Restaurar modelo",z("variant").parentElement.after(t),document.title=(Et?"SunPlanar \xB7 ":"")+Ti.label(At)+" \xB7 Taller solar"}kf();function zf(){try{let n=JSON.parse(localStorage.getItem(il))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var Mn=Df(z("scene"));z("render").textContent=Mn.webgl?"WebGL 2":"Canvas 3D";var Lt,To=0,$u=[],Co,Qe,ai,qi,gi,kt,Ai,Sn,sl,ol,cn=!1,en=zf(),ji="scene",tn=0,Wu="",In,Ro,jr=n=>z(n).getAttribute("aria-pressed")==="true",Kn=(n,e)=>z(n).setAttribute("aria-pressed",String(e));function Ln(){clearTimeout(sl),sl=null,z("play").textContent="\u25B6 Simular"}function Hs(){cancelAnimationFrame(ol),ol=null,Kn("spin",!1)}function Po(n){cn=!1,To++,Ln(),z("status").hidden=!1,z("status").textContent=n,z("scene").hidden=!ai,ai&&(z("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),z("fit").disabled=!0,z("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])z(e).disabled=!0}var Ci=()=>z("program")?.value==="dual",yr=()=>({m:Qe,mesh:ai,frames:qi,times:Ci()&&kt?[...kt.slice(0,-1),...kt.map(n=>n+360)]:kt,position:li,target:Vs,lib:Co,sun:In,viewer:Mn,valid:cn,minute:Sn,mode:At,center:gi,step:Ai});mf(yr,vn,$i,ks);var Q_=Ef(yr,$i),eb=Sh(yr,vn),It,Yi,Zr;function $r(){if(z("sequenceData").value)return JSON.parse(z("sequenceData").value);let n=z("date").value,e=n.slice(0,4),t=ht("count"),i=parseInt(z("interval").value),r=Array.from({length:t},(o,a)=>z("center").valueAsNumber/6e4+(a-(t-1)/2)*i),s=At==="digital"?Yu(r):At==="poem"?Oo[0].split(`
`).map(o=>el(o,48,14,"MicroPlus")):At==="calendar"?["-23","0","+23"].map(o=>el(o,17,5,"Micro")):At==="custom"?[bl("SOL",!1)]:r.map((o,a)=>Bo(At,0,a/Math.max(1,t-1)));return{date:n,n:t,step:i,center:z("center").value,kind:At==="calendar"?"point":"series",type:At==="digital"?"clock":"custom",preset:z("program").value,font:z("font").value,base:s,art:{},points:At==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:n,hour:z("center").value,duration:0}]}}function Xu(n,e=0){let t=Li(n),i=z("font").value;z("font").value=n.font;let r=n.type==="clock"?Yu(t.map(u=>u.t+e)):n.base;z("font").value=i;let s=t.map((u,h)=>!e&&n.art[h]||r[h%r.length]),o=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,a=z("resolution").value==="native",l=a?Math.max(...s.map(u=>u[0].length)):ht("mx"),c=a?Math.max(...s.map(u=>u.length)):ht("my");if(!(l>=2&&l<=256&&c>=2&&c<=64))throw Error("Revisa la resoluci\xF3n");if(o&&s.some((u,h)=>n.texts[h]!=null&&(u.length>c||u[0].length>l)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,h)=>a||o&&n.texts[h]!=null?hh(u,l,c):Ih(u,l,c))}function ju(n){let e=qo(n,ht("lat"));z("sequenceData").value=JSON.stringify(n),z("program").value=e.point?"custom":n.preset,z("font").value=n.font,z("center").value=Hn(e.center),z("count").value=e.slots.length,z("interval").value=n.step+" min",z("designDelta").value=e.slots[0].delta.toFixed(3)}function Vf(n){cn&&(Ln(),n.date!==z("date").value?(z("date").value=n.date,Sn=n.t,vn(!1)):Gn(n.t))}var vr=Uh(Bf(),Xu,async n=>{let e=Jr(),t=en;ju(n),z("date").value=Li(n)[0].date,en=-1;let i=tn+1;if(await vn(),tn!==i)return!1;if(!cn){let r=z("status").textContent;throw mi(e),en=t,await vn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},Vf,$r,(n,e)=>el(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function Io(n=!1){let e=$r();ju(e),vr.recover(e,n)}Io(!0);function Zu(){Yi?.terminate(),Yi=null,Zr?.(Error("C\xE1lculo cancelado")),Zr=null}var Jn=Ml(At,cl,()=>{++tn,Zu(),vn(!1,!0)},()=>{cn&&Gn(Sn)});function tb(n){return new Promise((e,t)=>{Yi??(Yi=new Worker(new URL("worker.js?v=070",cl))),Zr=t,Yi.onmessage=({data:i})=>{Zr=null,i.error?t(Error(i.error)):e(i.mesh)},Yi.onerror=i=>{Zr=null,Yi.terminate(),Yi=null,t(Error(i.message||"Motor no disponible"))},Yi.postMessage(n)})}async function vn(n=!0,e=!1){if(!Co)return;z("fit").disabled=!1;let t=++tn;if(Zr&&Zu(),Jn.idle(),e){if(!Qa){Po("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),z("generate").disabled=!1;return}mi(Qa),en=Uf}Ln(),clearTimeout(Ro),z("report").textContent="";try{for(let u of nl)u.removeAttribute("aria-invalid");let i=nl.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=$r();It=qo(r,ht("lat")),gi=It.center,Ao=It.calendar,Ai=+r.step,kt=It.slots.map(u=>u.t);let s=kt.length;if(!It.point&&(s-1)*Ai>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(It.point&&It.slots.some((u,h)=>It.slots.slice(0,h).some(f=>Math.hypot(u.delta-f.delta,(u.t-f.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(z("tracking").value==="auto"&&(z("trim").value=(It.point?It.tilt:Rr(jt(z("date").value),(s-1)*Ai/2)).toFixed(2)),Zs(z("date").value,gi,ht("lon"),z("zone").value),qi=Xu(r),Ci()){let u=Xu(r,360);qi=qi.map((h,f)=>h.map((d,g)=>[...d,0,0,...u[f][g]]))}Jn.dimensions(qi[0]);let o=ht("webMin"),a=z("lockD").value==="yes",l=Et?{d:ht("diam"),w:ht("width")}:Nh(qi[0].length,ht("diam"),ht("width"),ht("ratio"),o,a,z("lockW").value==="yes");if(a&&l.d>ht("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(l.d*100)/100+" mm o reduce filas.");a||(z("diam").value=Math.ceil(l.d*1e4)/1e4),z("width").value=Math.max(.05,l.w),Jn.dimensions(qi[0]);let c=JSON.stringify([o,qi,It.slots,It.point,Et,ht("separation"),ht("foil"),ht("diam"),ht("width"),Ai,en,ht("ratio"),ht("designDelta")]);if(c!==Wu){let u=wl(qi,ht("diam")/2,ht("width"),Ai,Ao,en);if(Et)_h(u,It,ht("separation"),ht("foil"),o);else{It.point?Dh(u,It):El(u,It.slots[0].delta,Ai),u.seasonal=Ao;let f=ht("ratio")/100;u.axial*=f,u.slot=Math.min(u.slot*f,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let d of u.columns)d.x*=f;for(let d of u.cells)d.x*=f;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((f,d)=>f+d.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");cn=!1;for(let f of["play","save","export","generate","fit","auto","audit","minute"])z(f).disabled=!0;Jn.busy(Et?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((f,d)=>f+d.cuts.length,0)+" conductos");let h=await tb(u);if(t!==tn)return;ai=h,Qe=u,Wu=c}for(let[u,h]of[["col",Qe.cols],["row",Qe.rows]])z(u).max=h,z(u).value=Math.max(1,Math.min(h,Math.round(ht(u))||1));Lt=xh(ht("lat"),jt(z("date").value)),z("minute").min=Lt.start,z("minute").max=Lt.end,z("rise").textContent=Lt.kind==="normal"?"\u2191 "+Hn(Lt.start):Lt.kind==="day"?"D\xEDa polar":"Noche polar",z("set").textContent=(Lt.kind==="normal"?"\u2193 ":"")+Hn(Lt.end),z("minute").disabled=z("play").disabled=!1,z("strip").replaceChildren();for(let[u,h]of yr().times.entries()){let f=document.createElement("button");f.textContent=(It.point?It.slots[u].date.slice(5)+" \xB7 ":"")+Hn(h),f.disabled=!It.point&&(h<Lt.start||h>Lt.end||Lt.kind==="night"),f.onclick=()=>{Ln(),It.point?Vf(It.slots[u]):Gn(h)},z("strip").append(f)}z("span").textContent=Qe.cols+" \xD7 "+Qe.rows+" celdas \xB7 "+Hn(kt[0])+" \u2013 "+Hn(kt[s-1]+(Ci()?360:0)),z("size").textContent=z("dimensions").textContent=Qe.length.toFixed(1)+" \xD7 "+(2*Qe.radius).toFixed(1)+" \xD7 "+(Et?Qe.separation+Qe.thickness:Qe.radius).toFixed(2)+" mm \xB7 Tabique "+(Et?Qe.web:Qe.axial-Qe.slot).toFixed(2)+" mm \xB7 "+(ai.volume/1e3).toFixed(1)+" cm\xB3",z("status").textContent="",z("status").hidden=!0,z("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])z(u).disabled=!1;if(cn=!0,eb(),vr.refresh(),Jn.sync(Qe),Et){let u=[Qe.web<ht("wallLimit")?"tabique fino":"",Qe.width<ht("detailLimit")?"abertura peque\xF1a":"",Qe.merged?Qe.merged+" ventanas unidas":""].filter(Boolean);z("risk").textContent=u.length?"\u26A0 Revisar \xB7 "+u.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",z("buildAdvice").textContent=z("exportAdvice").textContent="Dos l\xE1minas de "+Qe.thickness+" mm. Hueco libre "+(Qe.separation-Qe.thickness).toFixed(3)+" mm. Abertura "+Qe.width+" mm. Tabique m\xEDnimo de dise\xF1o "+Qe.web.toFixed(3)+" mm. Comprueba el ancho de corte y las fugas antes de fabricar."}else fh(z,Qe);Q_(),$u=[],rb(++To),Gn(n?kt[It.point?0:Math.floor(s/2)]:Sn??gi),Qa=Jr(),Uf=en;try{localStorage.setItem(il,JSON.stringify({...Jr(),blocked:en})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(K_.map(u=>[u,z(u).value]))))}catch{}}catch(i){if(t!==tn)return;Po(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===tn&&(Jn.idle(),z("generate").disabled=!1,z("fit").disabled=!cn)}}var li=(n,e)=>Tr(ht("lat"),e,n,gi+(Ci()&&n>=720?360:0),ht("trim"),Ao,ht("offset")),Vs=(n,e)=>It.point?Lh(It,n,e):Ao?e<-11.72?0:e>11.72?2:1:Math.round((n-(Ci()&&n>=720?360:0)-kt[0])/Ai);function nb(n=!1){if(cn){ji==="flat"&&z("receiver").value==="off"&&(ji="scene",Kn("flat",!1),Kn("sceneView",!0)),z("scene").hidden=!1;let e=Mn.update(Qe,ai,In,{receiver:Vu(),indexAngle:-(gi-720)/4+ht("offset"),mounts:z("mounts").value==="yes",lib:Co,lat:ht("lat"),post:ht("post"),gap:ht("clearance"),polar:Tr(ht("lat"),0,720,gi+(Ci()&&Sn>=720?360:0),0,!1,ht("offset")),follow:jr("follow"),view:ji,references:[720,gi].map(t=>li(t,jt(z("date").value))),fast:n,rays:jr("rays"),explode:jr("explode"),lift:ht("lift"),finish:z("finish").value});Cf(e,ji==="flat")}}function Gn(n,e=!1){if(!cn)return;Sn=n=Math.min(Lt.end,Math.max(Lt.start,Math.round(n))),z("minute").value=n;let t=z("date").value,i=jt(t);In=li(n,i);let r=Hf(n,i),s=qn(Qe,In,r,!e);Fh(Qe,r,s,qu),z("state").textContent=ib[Qi(In,s,r>=0)],ll(),Of("output").textContent=Hn(n),Ci()&&(z("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),z("civil").textContent=Zs(t,n,ht("lon"),z("zone").value),z("metrics").innerHTML=["Altura "+In.alt.toFixed(1)+"\xB0","Se\xF1al "+Nf(s.signal),"Fuga "+Nf(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),z("notice").textContent=[Mn.kit&&Mn.receiver&&Mn.kit.center[1]+Mn.kit.H+8+Mn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",In.alt<=0?"Sol bajo el horizonte":In.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Qe.axial-Qe.slot<.35?"Tabiques menores de 0,35 mm":"",jr("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",en>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(z("strip").children).forEach((a,l)=>a.setAttribute("aria-pressed",String(yr().times[l]===n&&(!It.point||l===r))));let o=z("strip").querySelector('[aria-pressed="true"]');if(o){let a=z("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}nb(e),qu()}var al=()=>Qe.cells[(ht("row")-1)*Qe.cols+ht("col")-1];function qu(){if(!cn||!al())return;let n=z("cut").getContext("2d"),e=al(),t=Qe.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),Et){let s=ts(Qe,e,In.local);n.fillStyle="#223535";let o=560/Qe.pitch;for(let[a,l]of[[265,Qe.front],[60,Qe.back]]){n.fillRect(20,a,560,12),n.save(),n.fillStyle="#efe5cd";for(let c of l)e.x+Qe.length/2>=c.x&&e.x+Qe.length/2<=c.x+c.w&&Math.abs(c.y+c.h/2-Qe.height/2-e.z)<Qe.pitch/2&&n.fillRect(300+o*(c.y-Qe.height/2-e.z),a,c.h*o,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+o*s.end*In.local[2]/Math.max(1e-4,In.local[1]),277-217*s.end/Qe.separation),n.lineWidth=4,n.strokeStyle=s.open?"#168459":"#b65229",n.stroke(),z("probe").textContent=(In.alt<=0?"Noche":s.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+Qe.separation+" mm",z("block").textContent=en>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";for(let{z:s,slope:o}of Qe.columns[e.col].cuts)n.beginPath(),n.moveTo(s-Qe.width/2,0),n.lineTo(s+Qe.width/2,0),n.lineTo(s+Qe.width/2+o*t,t),n.lineTo(s-Qe.width/2+o*t,t),n.fill();n.restore();let r=ts(Qe,e,In.local);n.lineWidth=3/i,n.strokeStyle=r.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+r.end*In.local[2]/Math.max(In.local[1],1e-8),r.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),z("probe").textContent=In.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",z("block").textContent=en>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}z("block").onclick=()=>{al()&&(en=en>=0?-1:al().id,vn(!1))};z("city").onchange=()=>{let n=$_[z("city").selectedIndex];n&&["lat","lon","zone"].forEach((e,t)=>z(e).value=n[t])};z("date").onchange=()=>vn(!1);Of("aside").onchange=n=>{if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&At==="digital"){let e=(ht("count")-1)*Ai/2;z("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(z("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(z("city").value="Personalizada"),["row","col"].includes(n.target.id))return qu();["count","center","interval","font"].includes(n.target.id)&&(en=-1),vn(["count","center","interval","program"].includes(n.target.id))}};z("align").onclick=()=>{z("tracking").value="auto",vn(!1)};z("auto").onclick=async()=>{if(Ln(),z("lockW").value==="yes"){z("notice").textContent="Libera la ranura para optimizar.";return}let n=++tn,e=jt(z("date").value),t=Math.min(6,Qe.pitch*.89,Qe.pitch-ht("webMin"),Qe.radius*Math.tan(Ai*Math.PI/720)*1.32),i=-1/0,r=Qe.width;z("auto").disabled=!0,z("audit").disabled=!0,z("fit").disabled=!0;let s=Math.max(1,Math.ceil((kt[kt.length-1]-kt[0])*Qe.cells.length*kt.length/18e4));for(let o=4;o<=13;o++){if(z("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(h=>setTimeout(h,0)),n!==tn)return;let a={...Qe,width:Math.max(.05,o*t/13)},l=0,c=new Set(yr().times);for(let h=kt[0];h<=kt[kt.length-1];h+=s)c.add(h);let u=It.point?It.slots:[...c].map(h=>({t:h,delta:e}));for(let{t:h,delta:f}of u){let d=qn(a,li(h,f),Vs(h,f),!0);l+=(kt.includes(h)?3:1)*((ns(d)?1:0)+d.signal*.1-d.leak*.25)}l>i&&(i=l,r=a.width)}z("width").value=r.toFixed(3),await vn(!1),!(!cn||tn!==n+1)&&(z("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};z("minute").oninput=n=>{Ln(),Gn(+n.target.value,!0),clearTimeout(Ro),Ro=setTimeout(()=>Gn(Sn),160)};z("play").onclick=()=>{if(Kn("explode",!1),clearTimeout(Ro),sl){Ln(),Gn(Sn);return}Sn>=Lt.end&&Gn(Lt.start,!0),z("play").textContent="\u2161 Pausa";let n=performance.now(),e=Sn>=Lt.end?Lt.start:Sn;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*ht("speed"),n=i,e>=Lt.end){Ln(),Gn(Lt.end);return}Math.floor(e)!==Sn&&Gn(Math.floor(e),!0),sl=setTimeout(t,32)}t()};z("scene").addEventListener("pointerdown",Hs);document.addEventListener("visibilitychange",()=>{document.hidden&&(Ln(),Hs())});function xr(n){ji=n;for(let e of["sceneView","shadow","sun","detail","flat"])Kn(e,(e==="sceneView"?"scene":e)===ji);n!=="scene"&&(Hs(),Kn("explode",!1),Kn("rays",!1)),Mn.state.home(),Gn(Sn)}z("flat").onclick=()=>xr("flat");z("follow").onclick=()=>{Kn("follow",!jr("follow")),Gn(Sn)};z("sceneView").onclick=()=>xr("scene");z("detail").onclick=()=>xr("detail");z("shadow").onclick=()=>xr("shadow");z("sun").onclick=()=>xr("sun");for(let n of["rays","explode"])z(n).onclick=()=>{Ln();let e=jr(n);ji!=="scene"&&xr("scene"),Kn(n,!e),Kn(n==="rays"?"explode":"rays",!1),Gn(Sn)};z("spin").onclick=()=>{if(ol)return Hs();ji!=="scene"&&xr("scene"),Kn("spin",!0);function n(){Mn.state.yaw+=.009,Mn.draw(),ol=requestAnimationFrame(n)}n()};z("reset").onclick=()=>{Hs(),Kn("explode",!1),Kn("rays",!1),xr("scene")};for(let n of["minus","plus"])z(n).onclick=()=>{Mn.state.magnify=Math.max(.32,Math.min(8,Mn.state.magnify*(n==="plus"?1.25:.8))),Mn.draw()};z("audit").onclick=async()=>{if(It.point){let h=0,f=++tn;for(let[d,g]of It.slots.entries()){if(await new Promise(p=>setTimeout(p,0)),tn!==f)return;let x=li(g.t,g.delta);x.alt>0&&ns(qn(Qe,x,d,!0))&&h++}z("report").textContent=h+" de "+It.slots.length+" fechas con lectura clara";return}let n=++tn,e=+z("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=ns,r=yr().times,s=[],o=0,a=0,l=0;z("audit").disabled=!0,z("auto").disabled=!0,z("fit").disabled=!0;let c=()=>new Promise(h=>setTimeout(h,0));for(let h=0;h<t;h++){if(h%8===0&&(z("report").textContent="D\xEDa "+(h+1)+" de "+t,await c(),n!==tn))return;let f=jt(new Date(Date.UTC(e,0,h+1)).toISOString().slice(0,10));i(qn(Qe,li(gi,f),Vs(gi,f),!1))&&o++}let u=jt(z("date").value);for(let h=r[0];h<=r[r.length-1];h++){if(h%5===0&&(z("report").textContent="Comprobando "+Hn(h),await c(),n!==tn))return;let f=i(qn(Qe,li(h,u),Vs(h,u),!0));f||a++,r.includes(h)&&(f?l++:s.push(Hn(h)))}z("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+l+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",z("audit").disabled=!1,z("auto").disabled=!1,z("fit").disabled=!1};function $i(n,e,t="gnomon"){if(!cn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:At,planar:Et,releases:Ii})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(Et?"sunplanar-":"sun")+At+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}z("help").onclick=()=>{Ln(),location.href=new URL("guia.html?instrument="+At+(Et?"&family=planar":""),cl)};z("export").onclick=()=>z("files").showModal();z("save").onclick=()=>$i("json",JSON.stringify({mode:At,planar:Et,version:3,releases:Ii,values:Jr(),blocked:en}));z("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!cn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return z("save").click();if(e==="png")return Mn.draw(),(ji==="flat"?Mn.surface:z("scene")).toBlob(r=>$i(e,r));if(Et&&["stl","step","svg"].includes(e)){let r=z("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return $i(e,bh(Qe,r),s);let o=Al(Qe,r,Qe.thickness);return e==="step"&&o.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):$i(e,(e==="step"?Pr:xi)(o),s)}if(e==="step"&&ai.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<ai.points.length;r+=3)t.push(Array.from(ai.points.subarray(r,r+3)));for(let r=0;r<ai.indices.length;r+=3)i.push(Array.from(ai.indices.subarray(r,r+3)));if(e==="openscad")return $i("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");$i(e,(e==="step"?Pr:xi)({vertices:t,faces:i}))};z("load").onchange=async n=>{let e=Jr(),t=en;try{let i=n.target.files[0];if(!i||i.size>3e6)throw Error();let r=JSON.parse(await i.text());if(r.mode!==At||r.version!==2&&!!r.planar!==Et||![2,3].includes(r.version)||typeof r.values!="object"||(mi(rl),r.version===2&&(Et?(r.values.gap&&(r.values.separation=r.values.gap),r.values.slit&&(r.values.width=r.values.slit),r.values.thickness&&(r.values.foil=r.values.thickness)):delete r.values.width,mi(rl)),r.values.designDelta||(z("designDelta").value=0),mi(r.values),en=Number.isInteger(r.blocked)?r.blocked:-1,Io(),await vn(),!cn))throw Error();r.version===2&&alert("Se recuperaron los par\xE1metros comunes. Conserva el archivo original para repetir un corte de la versi\xF3n 2.")}catch{mi(e),en=t,Io(),await vn(),alert("Proyecto incompatible. Se conserva el dise\xF1o anterior.")}n.target.value=""};z("defaults").onclick=()=>{Ln(),vr.pause(),Jn.profile(At,Et);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(e=>z(e)).map(e=>[e,z(e).value]));mi(rl),mi(n),jr("pan")&&z("pan").click(),en=-1,Io(),vn(),z("reset").click()};z("tone").addEventListener("click",()=>{cn&&ll()});var ib={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},Hf=(n,e)=>It.point?Vs(n,e):n<kt[0]||n>kt[kt.length-1]+(Ci()?360:0)?-1:Vs(n,e);function ll(){let n=z("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=l=>i*(l-Lt.start)/Math.max(1,Lt.end-Lt.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(kt[0]),0,s(kt[kt.length-1]+(Ci()?360:0))-s(kt[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[l,c,u,h,f]of $u)t.fillStyle=a[h],t.fillRect(s(l),109,Math.ceil(s(l+f)-s(l)),10),t.fillStyle="#81d6bc",t.fillRect(s(l),104-c*96,Math.ceil(s(l+f)-s(l)),c*96),t.fillStyle="#ff857c",u&&t.fillRect(s(l),104-u*96,Math.ceil(s(l+f)-s(l)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let l=0;l<1440;l+=120)s(l)>29&&s(l)<i-29&&t.fillText(Hn(l),s(l),145);Number.isFinite(Sn)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(Sn)),0,3,118))}async function rb(n){let e=jt(z("date").value),t=Math.max(1,Math.ceil((Lt.end-Lt.start)/350));z("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...yr().times.filter(a=>a>=Lt.start&&a<=Lt.end),Lt.end])];for(let a=Lt.start;a<Lt.end;a+=t)i.push(a);let r=[...new Set(i)].sort((a,l)=>a-l),s=0,o=performance.now();for(let[a,l]of r.entries()){if(n!==To)return;let c=li(l,e),u=Hf(l,e),h=qn(Qe,c,u,!1),f=Qi(c,h,u>=0);$u.push([l,h.signal,h.leak,f,(r[a+1]??l+1)-l]),f==="clear"&&s++,performance.now()-o>14&&(ll(),await new Promise(d=>setTimeout(d,10)),o=performance.now())}n===To&&(ll(),z("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}z("curve").onclick=n=>{if(!cn)return;Ln();let e=n.target.getBoundingClientRect();Gn(Lt.start+(Lt.end-Lt.start)*(n.clientX-e.left)/e.width)};z("six").hidden=At!=="digital";z("six").onclick=()=>{z("program").value="custom",z("center").value="13:00",z("count").value=1+360/parseInt(z("interval").value),en=-1,z("lockW").value!=="yes"&&(z("width").value=(.66*ht("diam")/30).toFixed(3)),z("designDelta").value=jt(z("date").value).toFixed(2),z("align").click()};z("fit").onclick=async()=>{if(!cn)return;if(It.point||$r().type!=="clock"||Object.keys($r().art).length||z("lockW").value==="yes"){z("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Ci()||z("resolution").value!=="native"||ht("webMin")){z("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Ln();let n=++tn,e=jt(z("date").value),t=(kt[kt.length-1]-kt[0])/2,i=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];z("fit").disabled=!0,z("auto").disabled=z("audit").disabled=!0;try{for(let o of i){let a=Array.from({length:1+2*t/o},(c,u)=>gi-t+u*o),l=Yu(a);if(!(l.flat(2).reduce((c,u)=>c+u,0)>8500))for(let c of[...new Set(z("lockD").value==="yes"?[ht("diam")]:[18,24,30,40,ht("diam")])]){let u=wl(l,c/2,.5,o,!1,en);El(u,ht("designDelta"),o);let h=ht("ratio")/100;if(u.slot*=h,u.axial*=h,!(u.axial-u.slot<.35)){for(let f of z("lockW").value==="yes"?[ht("width")]:[.32,.48,.66,.72,1.05]){if(f>=u.pitch*.9)continue;u.width=f;let d=0,g=0,x=Math.ceil(a.length/13),p=0;for(let m=0;m<a.length;m+=x){let w=qn(u,li(a[m],e),m,!1),M=ns(w);if(M&&g++,d+=Number(M)+w.signal*.3-w.leak*.45,p++,m+1<a.length){let E=qn(u,li(a[m]+o*.35,e),m,!1);d+=.2*E.signal-.15*E.leak}}d=d/p-.003*c-.003*o,s.push({score:d,diameter:c,width:f,interval:o,count:a.length,clear:g,n:p,base:{...u},seq:a})}if(z("notice").textContent="Comparando \xD8 "+c+" mm \xB7 "+o+" min\u2026",await new Promise(f=>setTimeout(f,0)),n!==tn)return}}}for(let o of s.sort((a,l)=>l.score-a.score).slice(0,4)){let a=0;for(let[c,u]of o.seq.entries()){let h=qn(o.base,li(u,e),c,!0);if(ns(h)&&a++,c%3===0&&(z("notice").textContent="Validando finalistas \xB7 "+Hn(u),await new Promise(f=>setTimeout(f,0)),n!==tn))return}let l=o.score+2*a/o.count;(!r||l>r.score)&&(r={...o,score:l,clear:a,n:o.count})}if(!r){z("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}z("diam").value=r.diameter,z("width").value=r.width,z("count").value=r.count,z("interval").value=r.interval+" min",ju({...$r(),n:r.count,step:r.interval,preset:"custom"}),vr.recover($r()),await vn(!1),z("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{cn&&(z("fit").disabled=z("audit").disabled=z("auto").disabled=!1)}};Rf({refresh:()=>vn(!1),save:$i,viewer:Mn,get:()=>({m:Qe,times:kt,position:n=>li(n,jt(z("date").value)),token:tn}),stop:Ln});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=z(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=tn;Jn.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===tn&&await t(i)}finally{r===tn&&Jn.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=z(n).onclick;e&&(z(n).onclick=async t=>{Jn.busy(z(n).title||z(n).textContent);try{await e(t)}finally{Zr||Jn.idle()}})}z("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');z("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');z("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');function Gf(){Jn.profile(At,Et),z("sheetLabel").hidden=z("laser").hidden=!Et,z("files").querySelector("h2").textContent=Et?"Exportar SunPlanar":"Exportar gnomon",z("sheetLabel").previousElementSibling.textContent=Et?"L\xE1minas independientes":"Gnomon",z("formats").nextElementSibling.hidden=Et,z("transfer").textContent="Copiar a "+(Et?"SunDigital":"SunPlanar"),z("generate").textContent=Et?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",z("width").closest("label").firstChild.textContent=Et?"Abertura \xB7 mm":"Ranura \xB7 mm",z("six").hidden=Et||At!=="digital",z("mounts").closest("label").hidden=Et,Et&&(z("mounts").value="no")}var Eo,oi;z("transfer").onclick=()=>{try{let n=Et?"digital":"planar",e=(Et?"":"planar.")+At,t=vr.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;Eo={dest:n,mode:At,draft:t},location.hash=Ti.hash(n,At)}catch(n){z("pending").textContent=n.message}};function Wf(){let n=Ti.route();++tn,++To,Ln(),Hs(),vr.pause(),clearTimeout(Ro),Zu(),Jn.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(oi)return;oi=document.createElement("iframe"),oi.title="SunRing",oi.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",oi.src="/sunring-design/?v=080",document.body.append(oi);return}if(oi){oi.remove(),oi=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(At=n.mode,Et=n.family==="planar",en=-1,Qa=null,Wu="",ai=null,Qe=null,cn=!1,kf(),en=zf(),Gf(),vr.profile(Bf()),Io(!0),Eo?.dest===n.family&&Eo.mode===At)try{vr.loadDraft(Eo.draft),z("sequence").open=!0,z("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){z("pending").textContent=e.message}Eo=null,z("reset").click(),Po("Preparando "+Ti.label(n.family)+"\u2026"),vn()}addEventListener("message",n=>{if(n.origin!==location.origin||!oi||n.source!==oi.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=Ti.hash(e,Ti.last(e)))});addEventListener("hashchange",Wf);Gf();tl.family==="ring"&&(history.replaceState(null,"","#ring"),Wf());Po("Preparando geometr\xEDa\u2026");Pf({locateFile:()=>new URL("geometry.wasm",cl).href}).then(n=>{Co=n,Co.setup(),oi||vn()}).catch(n=>{Po("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
