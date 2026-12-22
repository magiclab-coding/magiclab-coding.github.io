(()=>{var Kp=Object.create;var _l=Object.defineProperty;var Qp=Object.getOwnPropertyDescriptor;var em=Object.getOwnPropertyNames;var tm=Object.getPrototypeOf,nm=Object.prototype.hasOwnProperty;var im=(n,e,t)=>e in n?_l(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var rm=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var ns=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var sm=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of em(e))!nm.call(n,r)&&r!==t&&_l(n,r,{get:()=>e[r],enumerable:!(i=Qp(e,r))||i.enumerable});return n};var ch=(n,e,t)=>(t=n!=null?Kp(tm(n)):{},sm(e||!n||!n.__esModule?_l(t,"default",{value:n,enumerable:!0}):t,n));var uh=(n,e,t)=>im(n,typeof e!="symbol"?e+"":e,t);var Tl=ns(ir=>{"use strict";Object.defineProperty(ir,"__esModule",{value:!0});ir.loop=ir.conditional=ir.parse=void 0;var ym=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(o){return n(e,o,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};ir.parse=ym;var _m=function(e,t){return function(i,r,s,o){t(i,r,s)&&o(i,e,r,s)}};ir.conditional=_m;var bm=function(e,t){return function(i,r,s,o){for(var a=[],l=i.pos;t(i,r,s);){var c={};if(o(i,e,r,c),i.pos===l)break;l=i.pos,a.push(c)}return a}};ir.loop=bm});var Cl=ns(on=>{"use strict";Object.defineProperty(on,"__esModule",{value:!0});on.readBits=on.readArray=on.readUnsigned=on.readString=on.peekBytes=on.readBytes=on.peekByte=on.readByte=on.buildStream=void 0;var Mm=function(e){return{data:e,pos:0}};on.buildStream=Mm;var Th=function(){return function(e){return e.data[e.pos++]}};on.readByte=Th;var Sm=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};on.peekByte=Sm;var ko=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};on.readBytes=ko;var wm=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};on.peekBytes=wm;var Em=function(e){return function(t){return Array.from(ko(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};on.readString=Em;var Am=function(e){return function(t){var i=ko(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};on.readUnsigned=Am;var Tm=function(e,t){return function(i,r,s){for(var o=typeof t=="function"?t(i,r,s):t,a=ko(e),l=new Array(o),c=0;c<o;c++)l[c]=a(i);return l}};on.readArray=Tm;var Cm=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},Rm=function(e){return function(t){for(var i=Th()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(o,a){var l=e[a];return l.length?o[a]=Cm(r,l.index,l.length):o[a]=r[l.index],o},{})}};on.readBits=Rm});var Ch=ns(Vo=>{"use strict";Object.defineProperty(Vo,"__esModule",{value:!0});Vo.default=void 0;var rr=Tl(),wt=Cl(),zo={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,o=(0,wt.readByte)()(e);o!==t&&o;o=(0,wt.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;i.push((0,wt.readBytes)(a)(e)),s+=a;break}i.push((0,wt.readBytes)(o)(e)),s+=o}for(var l=new Uint8Array(s),c=0,u=0;u<i.length;u++)l.set(i[u],c),c+=i[u].length;return l}},Pm=(0,rr.conditional)({gce:[{codes:(0,wt.readBytes)(2)},{byteSize:(0,wt.readByte)()},{extras:(0,wt.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,wt.readUnsigned)(!0)},{transparentColorIndex:(0,wt.readByte)()},{terminator:(0,wt.readByte)()}]},function(n){var e=(0,wt.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),Im=(0,rr.conditional)({image:[{code:(0,wt.readByte)()},{descriptor:[{left:(0,wt.readUnsigned)(!0)},{top:(0,wt.readUnsigned)(!0)},{width:(0,wt.readUnsigned)(!0)},{height:(0,wt.readUnsigned)(!0)},{lct:(0,wt.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,rr.conditional)({lct:(0,wt.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,wt.readByte)()},zo]}]},function(n){return(0,wt.peekByte)()(n)===44}),Lm=(0,rr.conditional)({text:[{codes:(0,wt.readBytes)(2)},{blockSize:(0,wt.readByte)()},{preData:function(e,t,i){return(0,wt.readBytes)(i.text.blockSize)(e)}},zo]},function(n){var e=(0,wt.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),Dm=(0,rr.conditional)({application:[{codes:(0,wt.readBytes)(2)},{blockSize:(0,wt.readByte)()},{id:function(e,t,i){return(0,wt.readString)(i.blockSize)(e)}},zo]},function(n){var e=(0,wt.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),Um=(0,rr.conditional)({comment:[{codes:(0,wt.readBytes)(2)},zo]},function(n){var e=(0,wt.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),Nm=[{header:[{signature:(0,wt.readString)(3)},{version:(0,wt.readString)(3)}]},{lsd:[{width:(0,wt.readUnsigned)(!0)},{height:(0,wt.readUnsigned)(!0)},{gct:(0,wt.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,wt.readByte)()},{pixelAspectRatio:(0,wt.readByte)()}]},(0,rr.conditional)({gct:(0,wt.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,rr.loop)([Pm,Dm,Um,Im,Lm],function(n){var e=(0,wt.peekByte)()(n);return e===33||e===44})}],Fm=Nm;Vo.default=Fm});var Rh=ns(Ho=>{"use strict";Object.defineProperty(Ho,"__esModule",{value:!0});Ho.deinterlace=void 0;var Om=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(d,f){var g=e.slice(f*t,(f+1)*t);i.splice.apply(i,[d*t,t].concat(g))},o=[0,4,2,1],a=[8,8,4,2],l=0,c=0;c<4;c++)for(var u=o[c];u<r;u+=a[c])s(u,l),l++;return i};Ho.deinterlace=Om});var Ph=ns(Go=>{"use strict";Object.defineProperty(Go,"__esModule",{value:!0});Go.lzw=void 0;var Bm=function(e,t,i){var r=4096,s=-1,o=i,a,l,c,u,h,d,f,I,g,x,U,p,F,q,M,_,m=new Array(i),w=new Array(r),b=new Array(r),E=new Array(r+1);for(p=e,l=1<<p,h=l+1,a=l+2,f=s,u=p+1,c=(1<<u)-1,g=0;g<l;g++)w[g]=0,b[g]=g;var U,I,C,F,q,_,M;for(U=I=C=F=q=_=M=0,x=0;x<o;){if(q===0){if(I<u){U+=t[M]<<I,I+=8,M++;continue}if(g=U&c,U>>=u,I-=u,g>a||g==h)break;if(g==l){u=p+1,c=(1<<u)-1,a=l+2,f=s;continue}if(f==s){E[q++]=b[g],f=g,F=g;continue}for(d=g,g==a&&(E[q++]=F,g=f);g>l;)E[q++]=b[g],g=w[g];F=b[g]&255,E[q++]=F,a<r&&(w[a]=f,b[a]=F,a++,(a&c)===0&&a<r&&(u++,c+=a)),f=d}q--,m[_++]=E[q],x++}for(x=_;x<o;x++)m[x]=0;return m};Go.lzw=Bm});var Lh=ns(sr=>{"use strict";Object.defineProperty(sr,"__esModule",{value:!0});sr.decompressFrames=sr.decompressFrame=sr.parseGIF=void 0;var km=Wm(Ch()),zm=Tl(),Vm=Cl(),Hm=Rh(),Gm=Ph();function Wm(n){return n&&n.__esModule?n:{default:n}}var Xm=function(e){var t=new Uint8Array(e);return(0,zm.parse)((0,Vm.buildStream)(t),km.default)};sr.parseGIF=Xm;var qm=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];i[s]=a[0],i[s+1]=a[1],i[s+2]=a[2],i[s+3]=o!==e.transparentIndex?255:0}return i},Ih=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,Gm.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,Hm.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),i&&(a.patch=qm(a)),a};sr.decompressFrame=Ih;var Ym=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return Ih(i,e.gct,t)})};sr.decompressFrames=Ym});var om={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},am={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function bl(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&am[r],o=s?5:3,a=s||om[r];if(!a)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(a,l=>Array.from({length:o},(c,u)=>+l>>o-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(o=>[...o[s],0]).slice(0,-1))}function hh(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,o)=>Array.from({length:e},(a,l)=>n[o-r]?.[l-i]||0))}function lm(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),o=[],a=u=>u.toFixed(3)+" mm";i<e-1e-8&&o.push("Tabique axial "+a(i)),r<e-1e-8&&o.push("Tabique transversal "+a(r)),s<t-1e-8&&o.push("Abertura peque\xF1a "+a(s));let l=0,c=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let h=1;h<=16;h++){let d=n.radius*h/17,f=Math.sqrt(n.radius**2-d**2),g=u.cuts.filter(x=>Math.abs((x.axialSlope||0)*d)<=n.slot/2).map(x=>x.z+d*x.slope).filter(x=>Math.abs(x)<f+n.width/2).sort((x,p)=>x-p);for(let x=1;x<g.length;x++){let p=g[x]-g[x-1]-n.width;p>1e-6&&(c++,p<e-1e-8&&l++)}}return l&&o.push("Secciones interiores bajo el l\xEDmite en "+l+" de "+c+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&o.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||o.push("Matriz sin perforaciones"),{messages:o,thin:l,axial:i,transverse:r,detail:s}}function dh(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";n("machine").insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function fh(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:o}=lm(e,t,i),a=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=a,n("buildReport").classList.toggle("warning",!!r.length);let l=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+o.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=l,n("exportAdvice").textContent=a+". "+l}var Si={magic:"0.12.0-dev.1",dial:"0.2.0-dev.1",digital:"0.9.0",video:"0.7.0",picture:"0.7.0",poem:"0.7.0",calendar:"0.7.0",ring:"0.9.0",engine:"0.6.0",custom:"0.7.0",planar:"0.9.0",shadow:"0.3.0"};var um={planar:"Dos m\xE1scaras independientes con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},Ve=n=>document.getElementById(n),hm={custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},ph=n=>hm[n]||"Sun"+n[0].toUpperCase()+n.slice(1),mh=[[/matriz|medidas/i,"El di\xE1metro fija el paso entre filas. M\xE1s filas reducen el espacio disponible. El tabique m\xEDnimo limita la abertura y puede exigir mayor di\xE1metro."],[/evaluar|diagnóstico/i,"Compara el objetivo y la luz que alcanza cada celda. El rojo identifica luz par\xE1sita y el naranja, se\xF1al insuficiente."],[/receptor/i,"El radio y la altura cambian d\xF3nde se recoge la proyecci\xF3n. Comprueba los rayos perdidos y la luz bloqueada antes de grabar."],[/mecánica/i,"Elige piezas y holguras para el montaje. Comprueba los ajustes en despiece y contrasta las medidas con una probeta."],[/secuenciador/i,"Secuencia reparte los estados alrededor de la hora central. Puntual asigna una fecha y una hora solar a cada dibujo. Aplica para perforar la matriz."],[/biblioteca|archivo/i,"Guarda los par\xE1metros antes de experimentar. Importar recupera el dise\xF1o y los dibujos. Un JSON de secuencia solo contiene el programa."],[/lugar|ubicación|sol y ubicación/i,"La latitud cambia la trayectoria. Longitud, fecha y huso horario determinan la diferencia entre hora civil y solar."],[/canal/i,"Selecciona fila y columna para examinar los t\xFAneles. Cegar una salida permite localizar su contribuci\xF3n a la imagen."],[/inscrip|trazado|grabado/i,"Ajusta l\xEDneas, textos y marcas sobre la superficie de lectura. Revisa la escala y las interferencias en el desarrollo plano."],[/óptica|aro/i,"El orificio define el haz. Una abertura grande facilita encontrarlo y ensancha el punto. La posici\xF3n estacional desplaza la lectura."]],dm=`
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
`;function fm(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector("aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let l=()=>r?n.querySelector("aside").offsetWidth:t.offsetHeight;function c(h,d=!0){let f=Math.round(Math.max(r?310:240,Math.min(h,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",f+"px"):t.style.setProperty("height",f+"px","important"),s.setAttribute("aria-valuenow",f),d&&localStorage.setItem(a,f)}let u=()=>{+localStorage.getItem(a)&&c(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=h=>{if(h.target!==s)return;h.preventDefault(),s.setPointerCapture(h.pointerId);let d=l(),f=r?h.clientX:h.clientY;s.onpointermove=g=>c(d+(r?f-g.clientX:g.clientY-f)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=h=>{h.key.startsWith("Arrow")&&(h.preventDefault(),c(l()+(/Left|Down/.test(h.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function Ml(n,e,t,i){let r=n==="ring",s=Ve(r?"stage":"viewport"),o=Ve(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:dm})),fm(document.querySelector(r?".workspace":"main"),s,r?s:o),Ve("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function a(){Ve("follow")?.getAttribute("aria-pressed")==="true"&&Ve("follow").click()}Ve("pan").onclick=()=>{let R=Ve("pan").getAttribute("aria-pressed")!=="true";Ve("pan").setAttribute("aria-pressed",R),o.style.cursor=R?"move":"grab",Ve("pan").title=R?"Volver a girar":"Desplazar vista",R&&(a(),r&&Ve("turn")?.getAttribute("aria-pressed")==="true"&&Ve("turn").click())},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let l=Ve("infobox"),c=Ve("working");c.querySelector("button").onclick=t;function u(R,L){l.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+L,l.querySelector("h2").textContent=R,l.querySelector("button").onclick=()=>l.close(),l.showModal()}let h=r?"guia.html":new URL("guia.html?instrument="+n,e).href;function d(){for(let R of document.querySelectorAll("aside summary,#orn summary")){if(R.querySelector(".infoBtn"))continue;let L=R.textContent.trim(),O=document.createElement("button");O.className="infoBtn",O.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v2"/></svg>',O.setAttribute("aria-label","Informaci\xF3n \xB7 "+L),O.onclick=z=>{z.preventDefault(),z.stopPropagation();let se=[...R.parentNode.querySelectorAll("label")].filter(ue=>!ue.closest("[hidden]")).map(ue=>ue.firstChild?.textContent.trim()).filter(Boolean).slice(0,6),ee=mh.findIndex(([ue])=>ue.test(L));u(L,'<svg viewBox="0 0 300 108" fill="none" stroke="currentColor" stroke-width="2"><path d="'+(ee===2?"M85 34Q150 134 215 34":ee===9?"M100 48a50 43 0 1 1 100 0a50 43 0 1 1-100 0":"M100 21h100v42H100z M120 21v42M140 21v42M160 21v42M180 21v42")+'"/><path stroke-dasharray="4 4" d="M40 95H260"/><path d="M100 1L190 95" stroke-width="4"><animateTransform attributeName="transform" type="rotate" values="-20 150 51;25 150 51;-20 150 51" dur="5s" repeatCount="indefinite"/></path></svg><p></p><small></small><p><a href="'+h+'">Manual \xB7 '+ph(n)+"</a></p>"),l.querySelector("p").textContent=ee===0&&document.body.dataset.family==="planar"?"Separar las l\xE1minas distancia las ventanas. Un espesor alto bloquea los rayos oblicuos. Comprueba las fugas en Diagn\xF3stico de lectura.":mh[ee]?.[1]||"Ajusta los par\xE1metros y comprueba su efecto en el modelo antes de exportar.",l.querySelector("small").textContent=se.join(" \xB7 ")},R.append(O)}}d(),new MutationObserver(d).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",R=>R.target.classList.add("modified"));let f=document.createElement("div");f.id="history",(r?document.querySelector(".left"):Ve("render").parentElement).append(f);function g(R){f.replaceChildren();for(let L of["magic",...R?["planar"]:[],n,...r?[]:["engine"]]){let O=document.createElement("button"),z="read."+L,se=ph(L)+" "+Si[L];O.textContent=se+(localStorage.getItem(z)===Si[L]?"":" \u2022"),O.onclick=()=>{localStorage.setItem(z,Si[L]),O.textContent=se,u(se,"<p>"+(Si[L]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+um[L]+"</p><a href='"+new URL("changelog.html#"+L,e)+"'>Historial completo</a>")},f.append(O)}}g(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(R=>R.json()).then(R=>{if(R[n]!==Si[n]){let L=document.createElement("button");L.textContent="Actualizar a "+R[n],L.onclick=()=>location.reload(),f.append(L)}}).catch(()=>{});let x=document.createElement("a");if(x.textContent="Cuaderno de uso \xB7 PDF",x.href=h+"#pdf",r?Ve("outputs").before(x):Ve("files").append(x),r)return;let p=R=>Ve(R).closest("label");for(let R of["finish","lockD","lockW","tracking","trim","offset","lift"])p(R).hidden=!0;Ve("dial").hidden=!0;let m=document.createElement("div");m.className="pair",Ve("matrix").querySelector("summary").after(m),m.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(p)),m.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let w=!1,b=!1,E=1;function U(R,L){let O=document.createElement("button");O.className="lock",O.type="button";function z(){let se=L?Ve(L).value==="yes":R==="lengthMm"?w:b;O.title=(se?"Desbloquear ":"Bloquear ")+(R==="mx"?"proporciones":p(R).firstChild.textContent),O.setAttribute("aria-label",O.title),O.setAttribute("aria-pressed",se);let ee=R==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(se?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):se?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";O.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+ee+'"/></svg>'}return O.onclick=se=>{se.preventDefault(),L?Ve(L).value=Ve(L).value==="yes"?"no":"yes":R==="lengthMm"?w=!w:(b=!b,E=+Ve("mx").value/+Ve("my").value),z(),L&&Ve(L).dispatchEvent(new Event("change",{bubbles:!0}))},Ve(R).before(O),z(),z}let I=[U("diam","lockD"),U("width","lockW"),U("lengthMm"),U("mx")];for(let R of["mx","my"])Ve(R).addEventListener("change",()=>{b&&(R==="mx"?Ve("my").value=Math.round(Ve("mx").value/E):Ve("mx").value=Math.round(Ve("my").value*E))},!0);Ve("lengthMm").onchange=()=>{w=!0,I[2]()},Ve("ratio").step="any",Ve("trim").disabled=!1;let C=Ve("align").parentElement;Ve("matrix").append(C);for(let[R,L]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let O=Ve(R);O.hidden=!1,O.title=O.textContent,O.setAttribute("aria-label",O.title),O.textContent=L}s.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Posici\xF3n del instrumento</summary><button id="axisReset">Restaurar posici\xF3n</button><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');let F=document.createElement("div");F.className="axisActions",Ve("axes").querySelector("summary").after(F),F.append(Ve("axisReset"),Ve("tiltAuto"));function q(){Ve("needle").setAttribute("transform","rotate("+Ve("trim").value+" 85 42)"),Ve("tiltAuto").setAttribute("aria-pressed",Ve("tracking").value==="auto");for(let R of["trim","offset","lift"]){let L=Ve(R).value;Ve(R+"Range").value=L,Ve(R+"Num").textContent=L+(R==="lift"?" mm":"\xB0")+(R==="offset"?" \xB7 "+(+L*4).toFixed(1)+" min":"")}}for(let[R,L]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let O=Ve(R);Ve("axes").insertAdjacentHTML("beforeend","<label>"+L+' <b id="'+R+'Num"></b><input type="range" min="'+O.min+'" max="'+O.max+'" step="'+(R==="lift"?1:.1)+'" id="'+R+'Range"></label>');let z=Ve(R+"Range");z.oninput=()=>{O.value=z.value,R==="trim"&&(Ve("tracking").value="manual"),q(),i()},z.onchange=()=>O.dispatchEvent(new Event("change",{bubbles:!0}))}Ve("axes").querySelector("svg").setAttribute("viewBox","0 -24 170 78");let _=document.createElement("div");_.className="axisGrid",_.append(...Ve("axes").querySelectorAll("label")),Ve("axes").append(_),s.after(Ve("axes")),Ve("axisReset").onclick=()=>{for(let R of["trim","offset","lift"])Ve(R).value=Ve(R).defaultValue;Ve("tracking").value="auto",q(),Ve("reset").click(),Ve("align").click()},Ve("tiltAuto").title="Ajustar la inclinaci\xF3n a la fecha",Ve("tiltAuto").onclick=()=>Ve("align").click(),document.querySelector("aside").prepend(Ve("matrix"),Ve("sequence"));let M=[Ve("matrix"),Ve("panel"),document.querySelector("#matrix")];M[2]=[...document.querySelectorAll("aside details")].find(R=>/Mecánica/.test(R.querySelector("summary")?.textContent))||M[0],M.forEach((R,L)=>{for(let O of["pointerenter","pointerleave"])R.addEventListener(O,()=>o.dispatchEvent(new CustomEvent("part",{detail:O==="pointerenter"?L:-1})))}),o.addEventListener("pick",R=>{let L=M[R.detail];L.open=!0,L.scrollIntoView({block:"nearest"}),L.classList.add("lit"),setTimeout(()=>L.classList.remove("lit"),1300)});let Y;return{profile(R,L){n=R,h=new URL("guia.html?instrument="+n+(L?"&family=planar":""),e).href,x.href=h+"#pdf",g(L),b=w=!1;for(let O of["diam","ratio","lengthMm"])p(O).hidden=L;p("width").querySelector("button").hidden=L;for(let O of["machine","exportKit","fit","auto","reviewLimits"])Ve(O).hidden=L;Ve("plates").hidden=!L},dimensions(R){if(w){let L=+Ve("diam").value,O=(Ve("lengthMm").value-.22*L)*100*R.length/(R[0].length*L*.68*.96);if(O<45||O>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");Ve("ratio").value=O}},sync(R){I.forEach(L=>L()),q(),Ve("resolution").value==="native"&&(Ve("mx").value=R.cols,Ve("my").value=R.rows),Ve("lengthMm").value=R.length.toFixed(5),Ve("dims").textContent=(R.planar?R.height.toFixed(1):" \xD8 "+R.radius*2)+" \xD7 "+R.length.toFixed(1)+" mm",Ve("dimensions").textContent+=" \xB7 Paso "+R.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(R.pitch-R.width).toFixed(3)+" mm"},busy(R,L=!0){c.querySelector("button").hidden=!L,clearInterval(Y);let O=performance.now();c.hidden=!1;function z(){c.firstChild.textContent=R+" \xB7 "+((performance.now()-O)/1e3).toFixed(1)+" s"}z(),Y=setInterval(z,200)},idle(){clearInterval(Y),c.hidden=!0}}}if(Ve("stage")&&Ve("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0120",document.head.append(n);let e=Ve("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}Ml("ring",new URL("/sunmagic/",location.href))}var pm=Math.PI/180,{sin:js,cos:Zs,tan:mb,atan2:gb,asin:vb,max:xb,min:yb,abs:_b}=Math;function Zt(n){let e=Date.parse(n+"T12:00Z"),t=new Date(e).getUTCFullYear(),i=Date.UTC(t,0,1,12),r=2*Math.PI*(e-i)/(Date.UTC(t+1,0,1,12)-i);return(.006918-.399912*Zs(r)+.070257*js(r)-.006758*Zs(2*r)+907e-6*js(2*r)-.002697*Zs(3*r)+.00148*js(3*r))/pm}function Js(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(n+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),l=229.18*(75e-6+.001868*Zs(a)-.032077*js(a)-.014615*Zs(2*a)-.040849*js(2*a)),c=new Date(o+Math.round(e-4*t-l)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(c)}var tr=Math.PI/180,{sin:Ks,cos:Qs,tan:mm,sqrt:gh,abs:Sl,min:eo,max:Cr}=Math;function Fo(n,e,t){let i=t*tr,r=Qs(i),s=Ks(i),o=(e+1)%3,a=(e+2)%3,l=[...n];return l[o]=r*n[o]-s*n[a],l[a]=s*n[o]+r*n[a],l}function Rr(n,e,t,i,r,s=!1,o=0){let a=(t-720)/4,l=e*tr,c=Fo(Fo([Ks(l),Qs(l),0],0,-a),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+o],[2,n]],h=f=>u.reduce((g,[x,p])=>Fo(g,x,p),f),d=f=>u.reduceRight((g,[x,p])=>Fo(g,x,-p),f);return{world:c,forward:h,inverse:d,local:d(c),alt:Math.asin(eo(1,Cr(-1,c[1])))/tr}}function wl(n,e,t,i,r=!1,s=-1){let o=n[0].length,a=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(g=>g.length!==o||g.some(x=>x.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let l=e*1.36/o,c=l*.96,u=c*.85,h=a*c+e*.44,d=Array.from({length:a},(g,x)=>({x:(x-(a-1)/2)*c,cuts:[]})),f=[];for(let g=0;g<o;g++)for(let x=0;x<a;x++){let p=d[x],m=(g-(o-1)/2)*l,w=g*a+x;f.push({id:w,x:p.x,z:m,col:x}),w!==s&&n.forEach((b,E)=>{b[g][x]&&p.cuts.push({z:m,slope:mm((E-(n.length-1)/2)*(r?23.44:-i/4)*tr),id:w,k:E})})}return{rows:o,cols:a,columns:d,cells:f,radius:e,width:t,slot:u,length:h,pitch:l,axial:c,frames:n,block:s}}function to(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,l=(gh((1+o*o)*n.radius*n.radius-a*a)-o*a)/(1+o*o);if(n.directions)return gm(n,e.x+i,a,s,o,l);let c=Sl(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/Sl(s),u=0,h=[];for(let f of n.columns[e.col].cuts){let g=o-f.slope,x=f.z-a-n.width/2,p=x+n.width;if(Sl(g)<1e-10){x<=0&&p>=0&&h.push([0,l]);continue}let m=eo(x/g,p/g),w=Cr(x/g,p/g);w>=0&&m<=l&&h.push([m,w])}h.sort((f,g)=>f[0]-g[0]);for(let[f,g]of h)if(f>u+1e-8||(u=Cr(u,g),u>=l))break;let d=eo(l,c,u);return{open:d>=l-1e-8,end:d}}function gm(n,e,t,i,r,s){let o=[];for(let l of n.columns)for(let c of l.cuts){let u=0,h=s,d=i-c.axialSlope,f=r-c.slope,g=l.x-e,x=c.z-t;if(Math.abs(d)<1e-10){if(Math.abs(g)>n.slot/2)continue}else{let p=g/d,m=n.slot/2/Math.abs(d);if(u=Cr(u,p-m),h=eo(h,p+m),u>h)continue}if(Math.abs(f)<1e-10){if(Math.abs(x)>n.width/2)continue}else{let p=x/f,m=n.width/2/Math.abs(f);if(u=Cr(u,p-m),h=eo(h,p+m),u>h)continue}if(u===0&&h>=s)return{open:!0,end:s};o.push([u,h])}o.sort((l,c)=>l[0]-c[0]);let a=0;for(let[l,c]of o){if(l>a+1e-8)break;a=Cr(a,c)}return{open:a>=s-1e-8,end:a}}function vh(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,o]=e[i.k];i.slope=o/s,i.axialSlope=r/s}return n.directions=e,n}function Pr(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,o=[0,r/s,-i/s],a=[-s,t*i/s,t*r/s];return Array.from({length:e},(l,c)=>{let u=2.39996323*c,h=Math.tan(.266*tr)*gh(c/e);return n.map((d,f)=>d+h*(o[f]*Qs(u)+a[f]*Ks(u)))})}function xh(n,e,t,i=!0){let r=Pr(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,l=0,c=0,u=0,h=n.frames[t]?.flat()??[];return{flux:n.cells.map(f=>{let g=0;if(e.alt>0)for(let p of r)for(let[m,w]of s)to(n,f,p,m*n.slot,w*n.width).open&&g++;let x=g/(r.length*s.length);return h[f.id]?(o++,a+=x,x<.25&&c++):(l=Cr(l,x),x>=.25&&u++),x}),signal:a/(o||1),leak:l,ghosts:u,lost:c}}function yh(n,e){let t=n*tr,i=e*tr,r=Ks(t)*Ks(i),s=Qs(t)*Qs(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/tr*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function nr(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}function Ir(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function El(n,e,t){let i=(n.frames.length-1)/2,r=Ir(e,i*t),s=n.frames.map((o,a)=>{let[l,c,u]=Rr(0,e,720+(a-i)*t,720,r).local;return u/c});for(let o of n.columns)for(let a of o.cuts)a.slope=s[a.k];return n}var vm={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function xm(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||vm[e]||""}var _h=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],bh=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function Mh({root:n,lat:e,lon:t,name:i,elev:r,zone:s,select:o,commit:a}){n.classList.add("sunPlace");let l=n.querySelector("#atlas"),c=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),l.after(u);let h,d=()=>h?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let x of[e,t])x.addEventListener("input",d),x.addEventListener("change",()=>{x.value&&x.checkValidity()&&(i.value="",o.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function f([x,p,m,w]){if(m<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",o.value="Personalizada";return}i.value=x,e.value=(+m).toFixed(4),t.value=(+w).toFixed(4),o.value="Personalizada",r.value=0,c.replaceChildren();let b=xm(x,p,+w);b&&(s.value=b),u.textContent=b?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",d(),a()}if(!o.options.length)for(let x of[..._h.map(p=>p[0]),"Personalizada"])o.add(new Option(x,x));o.value="Personalizada",o.onchange=x=>{x.stopPropagation();let p=_h[o.selectedIndex];p&&f(p)};function g(){l.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let x=l.firstChild;h=x.lastChild,d(),x.onclick=p=>{let m=new DOMPoint(p.clientX,p.clientY).matrixTransform(x.getScreenCTM().inverse());f(["","",Math.max(-90,Math.min(90,90-m.y)),Math.max(-180,Math.min(180,m.x-180))])},i.oninput=()=>{let p=bh(i.value.trim());if(c.replaceChildren(),p.length<2)return;let m={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let w of cities.filter(b=>bh(b[0]).startsWith(p)||m[b[0]]?.startsWith(p)).slice(0,6)){let b=document.createElement("button");b.type="button",b.textContent=w[0]+" \xB7 "+w[1],b.onclick=()=>f(w),c.append(b)}}}if(typeof coast<"u"&&typeof cities<"u")g();else{let x=document.createElement("script");x.src="/sunring-design/atlas.js",x.onload=g,x.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(x)}return d}function Al(n,e,t){let i=[],r=[],s=new Map,o=new Map;function a(d,f){let g=d+","+f;return s.has(g)||(s.set(g,i.length),i.push([d,f,0],[d,f,t])),s.get(g)}let l=n[e],c=(d,f)=>d-f,u=[...new Set([0,n.height,...l.flatMap(d=>[d.y,d.y+d.h])])].sort(c),h=u.map(d=>[0,...l.filter(f=>f.y===d||f.y+f.h===d).flatMap(f=>[f.x,f.x+f.w]),n.length].sort(c));for(let d=1;d<u.length;d++){let f=u[d-1],g=u[d],x=[0,...l.filter(p=>p.y<=f&&p.y+p.h>=g).flatMap(p=>[p.x,p.x+p.w]),n.length].sort(c);for(let p=0;p<x.length;p+=2){let m=x[p],w=x[p+1],b=I=>h[I].filter(C=>C>=m&&C<=w).map(C=>a(C,u[I])),E=[...b(d-1),...b(d).reverse()],U=a((m+w)/2,(f+g)/2);E.forEach((I,C)=>{let F=E[(C+1)%E.length];r.push([F,I,U],[I+1,F+1,U+1]),o.delete(F+","+I)||o.set(I+","+F,[I,F])})}}for(let[d,f]of o.values())r.push([d,f,f+1],[d,f+1,d+1]);return{vertices:i,faces:r}}function wi({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,l]=s.map(f=>n[f]),c=a.map((f,g)=>f-o[g]),u=l.map((f,g)=>f-o[g]),h=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],d=Math.hypot(...h);if(!d)throw Error("Tri\xE1ngulo degenerado");for(let f of[...h.map(g=>g/d),...o,...a,...l])i.setFloat32(r,f,!0),r+=4;r+=2}return t}function Lr({vertices:n,faces:e}){let t=[];function i(E){let U="#"+(t.length+1);return t.push(U+"="+E+";"),U}let r=n.map(E=>i("CARTESIAN_POINT('',("+E.map(U=>U.toFixed(8)).join(",")+"))")),s=e.map(E=>{let U=i("POLY_LOOP('',("+E.map(z=>r[z]).join(",")+"))"),I=i("FACE_OUTER_BOUND('',"+U+",.T.)"),[C,F,q]=E.map(z=>n[z]),_=F.map((z,se)=>z-C[se]),M=q.map((z,se)=>z-C[se]),Y=[_[1]*M[2]-_[2]*M[1],_[2]*M[0]-_[0]*M[2],_[0]*M[1]-_[1]*M[0]],R=z=>i("DIRECTION('',("+z.map(se=>(se/Math.hypot(...z)).toFixed(10)).join(",")+"))"),L=i("AXIS2_PLACEMENT_3D('',"+r[E[0]]+","+R(Y)+","+R(_)+")"),O=i("PLANE('',"+L+")");return i("FACE_SURFACE('',("+I+"),"+O+",.T.)")}),o=i("CLOSED_SHELL('',("+s.join(",")+"))"),a=i("FACETED_BREP('SunMagic',"+o+")"),l=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),h=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[l,c,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),d=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+h+")"),f=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+f+")");let g=i("PRODUCT_CONTEXT('',"+f+",'mechanical')"),x=i("PRODUCT('Mask','Mask','',("+g+"))"),p=i("PRODUCT_DEFINITION_FORMATION('','',"+x+")"),m=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+f+",'design')"),w=i("PRODUCT_DEFINITION('','',"+p+","+m+")"),b=i("PRODUCT_DEFINITION_SHAPE('','',"+w+")");return i("SHAPE_DEFINITION_REPRESENTATION("+b+","+d+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}function Sh(n,e,t,i,r){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");let s=e.vectors.map(({local:[p,m,w]},b)=>{if(m<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[b].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[p/m,w/m]}),o=n.width/2,a=Math.max(.4,r),l=p=>2*(o+Math.max(...s.map(m=>Math.abs(m[p])))*(t+i))+a,c=l(0),u=l(1),h=n.rows*u+4,d=n.cols*c+4;if(Math.max(d,h)>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz o intervalo.");let f=[],g=[];Object.assign(n,{planar:!0,axial:c,pitch:u,length:d,height:h,radius:h/2,slot:n.width,separation:t,thickness:i,front:f,back:g,merged:0,web:a});let x=(p,m,w,b)=>({x:p+d/2,y:m+h/2,w,h:b});for(let p of n.cells){let m=p.x=(p.col-(n.cols-1)/2)*c,w=p.z=(Math.floor(p.id/n.cols)-(n.rows-1)/2)*u;if(n.columns[p.col].x=m,p.windows=[],n.block===p.id)continue;let b=Math.floor(p.id/n.cols);for(let[E,[U,I]]of s.entries()){if(!n.frames[E][b][p.col])continue;let C=t+i/2,F=m+C*U-o-Math.abs(U)*i/2,q=m+C*U+o+Math.abs(U)*i/2,_=w+C*I-o-Math.abs(I)*i/2,M=w+C*I+o+Math.abs(I)*i/2;for(let Y=0;Y<p.windows.length;){let R=p.windows[Y];if(R.l>q+1e-6||F>R.r+1e-6||R.lo>M+1e-6||_>R.hi+1e-6){Y++;continue}F=Math.min(F,R.l),q=Math.max(q,R.r),_=Math.min(_,R.lo),M=Math.max(M,R.hi),p.windows.splice(Y,1),n.merged++,Y=0}p.windows.push({l:F,r:q,lo:_,hi:M})}if(p.windows.length){f.push(x(m-o,w-o,n.width,n.width));for(let E of p.windows){g.push(x(E.l,E.lo,E.r-E.l,E.hi-E.lo));for(let U of p.windows)E!==U&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,E.l-U.r,U.l-E.r),Math.max(0,E.lo-U.hi,U.lo-E.hi))))}}}if(!f.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(g.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function is(n,e,t,i=0,r=0){if(!n.planar)return to(n,e,t,i,r);let[s,o,a]=t,l=n.thickness,c=n.separation;if(o<=0||!e.windows.length)return{open:!1,end:0};let u=s/o,h=a/o;if(Math.max(Math.abs(i),Math.abs(r),Math.abs(i+u*l),Math.abs(r+h*l))>n.width/2)return{open:!1,end:0};let d=e.x+i+u*c,f=e.z+r+h*c,g=Math.round(d/n.axial+(n.cols-1)/2),x=Math.round(f/n.pitch+(n.rows-1)/2),p=g<0||g>=n.cols?[]:n.cells[x*n.cols+g]?.windows||[];for(let m of p)if(d>=m.l&&d<=m.r&&f>=m.lo&&f<=m.hi&&d+l*u>=m.l&&d+l*u<=m.r&&f+l*h>=m.lo&&f+l*h<=m.hi)return{open:!0,end:c+l};return{open:!1,end:c}}function $n(n,e,t,i=!0){if(!n.planar)return xh(n,e,t,i);let r=Pr(e.local,i?7:1),s=n.width*.32,o=i?[[0,0],[s,s],[-s,s],[s,-s],[-s,-s]]:[[0,0]],a=n.frames[t]?.flat()||[],l=0,c=0,u=0,h=0,d=0;return{flux:n.cells.map(g=>{let x=0;if(e.alt>0)for(let m of r)for(let[w,b]of o)is(n,g,m,w,b).open&&x++;let p=x/(r.length*o.length);return a[g.id]?(l++,c+=p,p<.25&&d++):(u=Math.max(u,p),p>=.25&&h++),p}),signal:c/(l||1),leak:u,ghosts:h,lost:d}}function wh(n,e){return'<svg xmlns="http://www.w3.org/2000/svg" width="'+n.length+'mm" height="'+n.height+'mm" viewBox="0 0 '+n.length+" "+n.height+'"><g fill="none" stroke="black" stroke-width=".01"><rect width="'+n.length+'" height="'+n.height+'"/>'+n[e].map(t=>'<rect x="'+t.x+'" y="'+(n.height-t.y-t.h)+'" width="'+t.w+'" height="'+t.h+'"/>').join("")+"</g></svg>"}var Ge=n=>document.getElementById(n),_t=n=>Ge(n).value,nn=n=>+_t(n),no=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",ii=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',Oo=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function Bo(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let l=(a-11.5)/8,c=(7.5-s)/8,u=Math.hypot(l,c),h=l+.85-1.7*t;return n==="video"?+[Math.abs(c-Math.abs(h)*Math.cos(i))<.13&&Math.abs(h)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(c,l))),(l*l+c*c-.26-.09*Math.sin(i))**3<l*l*c*c*c,u<.75&&Math.hypot(h,c)>.62,u<.23||Math.hypot(l-Math.cos(i),c-.7*Math.sin(i))<.19][e]:+[Math.abs(c-(.67-Math.min(Math.abs(l-.42),Math.abs(l+.6))*1.6-.2*t))<.14||Math.hypot(h,c-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([d,f])=>Math.hypot(l-d,c-f)<.1+.05*t),(u<.61||Math.abs(l)>.28&&Math.abs(l)<.57&&c<.85&&c>0&&c<Math.abs(l)*1.6)&&Math.hypot(Math.abs(l)-.27,c-.12)>.12,u<.74&&Math.hypot(l-1.8*t,c)>.65,Math.abs(l)<(.9-c)*(.35+.1*t)&&c>-.5||Math.abs(l)<.1&&c<0][e]}))}function Eh(){let n=(e,t)=>Ge(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+ii("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+no("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+ii("mx","Columnas",24,2,128,1)+ii("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",no("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),Ge("trim").closest("label").insertAdjacentHTML("afterend",no("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function Ah(n,e){Ge("resolution").onchange=()=>{_t("resolution").includes("\xD7")&&([Ge("mx").value,Ge("my").value]=_t("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||_t("lockW")==="yes"||_t("resolution")!=="native"&&(Ge("width").value=Math.max(.05,Math.min(nn("width"),nn("diam")*.42/nn("my"))).toFixed(3))}for(let i of["mx","my"])Ge(i).onchange=()=>{Ge("resolution").value="Personalizada",t()};return Ge("trim").onchange=()=>Ge("tracking").value="manual",Ge("scan").onclick=async()=>{let{m:i,times:r,position:s,target:o}=n(),a=Ge("yearMap").getContext("2d"),l=_t("date").slice(0,4);if(!i)return;let c=i.seasonal?[720]:r;a.fillStyle="#132422",a.fillRect(0,0,540,300),a.font="15px system-ui";for(let u=0;u<12;u++){if(n().m!==i)return;let h=Zt(l+"-"+String(u+1).padStart(2,"0")+"-15");a.fillStyle="#ecd5ae",a.fillText(u+1,3,18+u*25),c.forEach((d,f)=>{let g=s(d,h),x=o(d,h),p=nr(g,$n(i,g,x,!1),!0);a.fillStyle=g.alt<=0?"#445255":p==="clear"?"#56be94":p==="weak"?"#e8b769":"#d66954",a.fillRect(32+505*f/c.length,u*25,505/c.length-1,23)}),await new Promise(requestAnimationFrame)}},Ge("compare").onclick=()=>{let{m:i,mesh:r,position:s,times:o,target:a}=n();if(!i)return;let l=0,c=0,u=Zt(_t("date")),h=i.seasonal?[720]:o;for(let f of h){let g=s(f,u),x=$n(i,g,a(f,u),!1);c+=x.signal-x.leak,l+=nr(g,x,!0)==="clear"}let d=document.createElement("p");d.textContent=_t("date")+(i.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*i.radius+" \xD7 "+i.length.toFixed(1)+" mm \xB7 "+(r.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+l+"/"+h.length+" claras \xB7 contraste medio "+Math.round(c*100/h.length)+" %",Ge("compareRows").prepend(d),Ge("compareRows").children.length>2&&Ge("compareRows").lastChild.remove()},Mh({root:Ge("city").closest("details"),lat:Ge("lat"),lon:Ge("lon"),name:Ge("locality"),elev:Ge("elev"),zone:Ge("zone"),select:Ge("city"),commit:()=>e(!1)}),()=>{Ge("lat").dispatchEvent(new Event("input")),Ge("programHint").textContent=_t("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var Xo=ch(Lh(),1),ft=n=>document.getElementById(n),Ei=n=>JSON.parse(JSON.stringify(n)),io=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Wo=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},Uh=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,o)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((o+.5)*n[0].length/e)]));function Ni(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:Wo(r.hour),delta:Zt(r.date)}})}let e=+n.n,t=Wo(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:Zt(n.date)}))}function qo(n,e){let t=Ni(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(l=>l.t))+Math.max(...t.map(l=>l.t)))/2):Wo(n.center),s=i&&t.length>1&&t.every(l=>l.t===r),o=s?0:i?t.reduce((l,c)=>l+c.delta,0)/t.length:Ir(t[0].delta,(n.n-1)*n.step/2),a=t.map(({t:l,delta:c})=>Rr(e,c,l,r,o,s));return{slots:t,point:i,calendar:s,center:r,tilt:o,vectors:a}}function Nh(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,i=a)}),r}function Fh(n,e){vh(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var Dh=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function Oh(n,e,t,i,r,s){let o=ft("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${Dh([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${Dh([5,10,15,20,30,60].map(re=>[re,re+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label>Tipograf\xEDa<select id="seqFont">${ft("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map((re,J)=>'<button data-pen="'+J+'">'+re+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map((re,J)=>'<option value="'+J+'">'+re+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json"><div id="stored"></div></details>`;let l={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},c,u=0,h,d=[],f=new Set,g=60,x,p=[],m=[],w=1,b=!1,E="sunmagic.sequences",U=0,I="sunmagic.draft."+n;function C(re){ft("pending").textContent=re}function F(){b=!0;try{sessionStorage.setItem(I,JSON.stringify(c))}catch{}C("Cambios pendientes de aplicar")}function q(){for(let[J,G]of Object.entries(l))ft(J).value=c[G];let re=c.kind==="point";ft("seriesFields").hidden=re,ft("points").hidden=ft("addPoint").hidden=!re,ft("contentKind").closest("label").hidden=re,ft("preset").closest("label").hidden=c.type!=="clock",ft("points").replaceChildren(),re&&c.points.forEach((J,G)=>{let X=document.createElement("div");X.className="eventRow",X.innerHTML='<button title="Seleccionar">'+(G+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[oe,he,Te]=X.querySelectorAll("button");oe.onclick=()=>Y(G),X.querySelectorAll("input").forEach((be,Oe)=>{let ke=["date","hour","duration"][Oe];be.value=J[ke],be.onchange=()=>{J[ke]=Oe===2?+be.value:be.value,u=G,F(),R()}});function Ne(be){if(!be&&c.points.length===1||be===2&&c.points.length>=97)return;let Oe=c.points.map((k,gt)=>c.texts?.[gt]);Oe.splice(G,1,...Array(be).fill(Oe[G])),c.texts=Object.fromEntries(Oe.map((k,gt)=>[gt,k]).filter(k=>k[1]));let ke=c.points.map((k,gt)=>c.art[gt]||d[gt]);ke.splice(G,1,...Array(be).fill(ke[G])),c.points.splice(G,1,...Array.from({length:be},()=>Ei(J))),c.art=Object.fromEntries(ke.map((k,gt)=>[gt,k]).filter(k=>k[1])),F(),q(),R()}he.onclick=()=>Ne(2),Te.onclick=()=>Ne(0),ft("points").append(X)}),re&&ft("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function _(re,J){let G=re.getContext("2d");G.fillStyle="#101b20",G.fillRect(0,0,re.width,re.height),G.fillStyle="#f1c783";let X=re.width/J[0].length,oe=re.height/J.length;J.forEach((he,Te)=>he.forEach((Ne,be)=>{G.fillStyle=Ne?"#f1c783":"#213537",G.fillRect(X*be,oe*Te,X*.92,oe*.92)}))}function M(){if(!d.length)return;let re=d[u],J=Ni(c)[u];_(ft("frame"),re),ft("frameLabel").textContent=u+1+" / "+d.length+" \xB7 "+J.date+" \xB7 "+io(J.t)+" \xB7 "+re[0].length+" \xD7 "+re.length+" \xB7 Declinaci\xF3n de dise\xF1o "+J.delta.toFixed(2)+"\xB0",[...ft("timeline").children].forEach((G,X)=>{if(G.setAttribute("aria-pressed",X===u||f.has(X)),X===u){_(G.firstChild,re);let oe=ft("timeline");oe.scrollLeft+=G.getBoundingClientRect().left-oe.getBoundingClientRect().left-(oe.clientWidth-G.offsetWidth)/2}})}function Y(re,J=!0){d.length&&(u=(re+d.length)%d.length,M(),J&&i(Ni(c)[u]))}function R(){try{let{slots:re,vectors:J}=qo(c,+ft("lat").value);d=e(c),u=Math.min(u,d.length-1),ft("rangeInfo").textContent=io(re[0].t)+" \u2013 "+io(re[re.length-1].t)+" \xB7 "+re.length+" estados"+(c.kind==="series"?" \xB7 "+c.step/4+"\xB0 entre lecturas":""),J.some(G=>G.alt<=0)&&(ft("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),c.kind==="point"&&re.some((G,X)=>re.slice(0,X).some(oe=>Math.hypot(G.delta-oe.delta,(G.t-oe.t)/4)<.53))&&(ft("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),ft("timeline").replaceChildren(),d.forEach((G,X)=>{let oe=document.createElement("button"),he=document.createElement("canvas");he.width=100,he.height=64,_(he,G),oe.append(he,io(re[X].t)),oe.onclick=Te=>{Te.ctrlKey||Te.shiftKey||Te.metaKey?f.has(X)?f.delete(X):f.add(X):f.clear(),Y(X)},ft("timeline").append(oe)}),M()}catch(re){d=[],C(re.message)}}function L(re,J=!1){if(O(),c=Ei(re),b=!1,p=[],m=[],f.clear(),u=0,J||sessionStorage.removeItem(I),J)try{let G=sessionStorage.getItem(I);G&&(c=JSON.parse(G),b=!0)}catch{}q(),C(b?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),R()}a.addEventListener("change",re=>re.stopPropagation());for(let[re,J]of Object.entries(l))ft(re).onchange=()=>{if(c[J]=["step","n"].includes(J)?+ft(re).value:ft(re).value,J==="font")try{let G={...c.art};for(let[X,oe]of Object.entries(c.texts||{}))G[X]=s(oe,c.font);c.art=G}catch(G){C(G.message);return}["step","center","n","kind","type"].includes(J)&&(c.preset="custom"),J==="preset"&&c.preset!=="custom"&&(c.center=["am","dual"].includes(c.preset)?"09:00":c.preset==="pm"?"15:00":"12:00",c.step=20,c.n=c.preset==="full"?35:19),J==="kind"&&c.kind==="point"&&(c.type==="clock"&&(c.base=Ei(d)),c.type="custom"),F(),q(),R()};ft("addPoint").onclick=()=>{if(c.points.length>=97)return;let re=c.points[c.points.length-1];c.points.push({...re,hour:io((Wo(re.hour)+20)%1440)}),u=c.points.length-1,F(),q(),R()},ft("prev").onclick=()=>Y(u-1),ft("next").onclick=()=>Y(u+1);function O(){clearInterval(h),h=null,ft("previewPlay").textContent="\u25B6 Vista previa"}ft("previewPlay").onclick=()=>{if(h)return O();h=setInterval(()=>Y(u+1,!1),420),ft("previewPlay").textContent="\u2161 Pausa"};for(let re of["grow","shrink"])ft(re).onclick=()=>{ft("timeline").style.setProperty("--thumb",(g=Math.min(150,Math.max(46,g+(re==="grow"?14:-14))))+"px")};function z(){p.push(Ei([c.art,c.texts||{}])),p.length>24&&p.shift(),m=[]}let se=ft("frame"),ee=ft("paintTools");se.onkeydown=re=>{re.key==="Enter"&&(ee.hidden=!1)},se.onpointerdown=re=>{if(!d.length)return;if(O(),ee.hidden){ee.hidden=!1;return}se.setPointerCapture(re.pointerId),z(),c.texts&&delete c.texts[u];let J=c.art[u]=Ei(d[u]);d[u]=J;let G=X=>{let oe=se.getBoundingClientRect(),he=Math.floor(J[0].length*(X.clientX-oe.left)/oe.width),Te=Math.floor(J.length*(X.clientY-oe.top)/oe.height);J[Te]?.[he]!=null&&(J[Te][he]=w,M(),F())};se.onpointermove=G,se.onlostpointercapture=()=>se.onpointermove=null,G(re)},ee.onclick=re=>{if(!re.target.dataset.pen||!d.length)return;let J=+re.target.dataset.pen;if(J<2){w=1-J;for(let G of ee.children)G.setAttribute("aria-pressed",G===re.target);return}if(J===8){ee.hidden=!0;return}if(J===4){x=Ei(d[u]);return}if(J===6||J===7){let G=J===6?p:m,X=J===6?m:p;if(!G.length)return;X.push(Ei([c.art,c.texts||{}])),[c.art,c.texts]=G.pop()}else{z();for(let G of new Set([u,...f]))d[G]&&(c.texts&&delete c.texts[G],c.art[G]=J===5&&x?Ei(x):d[G].map(X=>X.map(oe=>J===2?1-oe:J===3?0:oe)))}F(),R()};function pe(re,J){!d.length||!re.length||(z(),re.slice(0,d.length-u).forEach((G,X)=>{c.art[u+X]=G,c.texts??(c.texts={}),J?c.texts[u+X]=J[X]:delete c.texts[u+X]}),F(),R(),re.length>d.length-u&&C("Se insertaron "+(d.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}ft("putText").onclick=()=>{try{let re=ft("caption").value.split(`
`);pe(re.map(J=>s(J,c.font)),re)}catch(re){C(re.message)}},ft("examples").onchange=re=>{if(!re.target.value)return;let J=+re.target.value;J>=10?(ft("caption").value=Oo[J-10],ft("putText").click()):pe(Array.from({length:J<5?d.length-u:1},(G,X)=>Bo(J<5?"video":"picture",J%5,X/Math.max(1,d.length-u-1)))),re.target.value=""},ft("importMedia").onchange=async re=>{let J=U,G=[...re.target.files];re.target.value="";let X=document.createElement("canvas"),oe=X.getContext("2d",{willReadFrequently:!0}),he=[];if(!d.length)return;X.width=d[0][0].length,X.height=d[0].length;function Te(be){if(J!==U)throw Error();oe.fillStyle="#000",oe.fillRect(0,0,X.width,X.height),oe.drawImage(be,0,0,X.width,X.height);let Oe=oe.getImageData(0,0,X.width,X.height).data;he.push(d[0].map((ke,k)=>ke.map((gt,Me)=>{let We=4*(Me+k*X.width);return+(Oe[We]*.3+Oe[We+1]*.59+Oe[We+2]*.11>127)})))}let Ne=d.length-u;try{C("Leyendo archivos\u2026");for(let be of G){if(he.length>=Ne)break;if(be.type==="image/gif"){let Oe=(0,Xo.parseGIF)(await be.arrayBuffer()),ke=document.createElement("canvas"),k=ke.getContext("2d");if(ke.width=Oe.lsd.width,ke.height=Oe.lsd.height,ke.width*ke.height*Oe.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let gt of(0,Xo.decompressFrames)(Oe,!0)){let{left:Me,top:We,width:Le,height:Ae}=gt.dims,He=document.createElement("canvas");He.width=Le,He.height=Ae,He.getContext("2d").putImageData(new ImageData(gt.patch,Le,Ae),0,0);let D=gt.disposalType===3?k.getImageData(0,0,ke.width,ke.height):null;if(k.drawImage(He,Me,We),Te(ke),he.length>=Ne)break;gt.disposalType===2&&k.clearRect(Me,We,Le,Ae),D&&k.putImageData(D,0,0)}}else if(be.type.startsWith("video")){let Oe=document.createElement("video"),ke=URL.createObjectURL(be);try{await new Promise((gt,Me)=>{Oe.onloadeddata=gt,Oe.onerror=Me,Oe.src=ke});let k=Ne-he.length;for(let gt=0;gt<k;gt++)await new Promise((Me,We)=>{Oe.onseeked=Me,Oe.onerror=We,Oe.currentTime=Oe.duration*(gt+.5)/k}),Te(Oe)}finally{URL.revokeObjectURL(ke)}}else{let Oe=await createImageBitmap(be);Te(Oe),Oe.close()}}J===U&&pe(he)}catch(be){J===U&&C(be.message||"No se pudo leer el archivo.")}};function ue(re){if(Ni(re),!["series","point"].includes(re.kind)||!["clock","custom"].includes(re.type)||!Array.isArray(re.points)||!re.points.length||re.points.length>97)throw Error();if(e(re),!Array.isArray(re.points)||!re.art||!Array.isArray(re.base)||!re.base.length)throw Error("Formato incompatible");L(re),F()}function Ce(){let re=JSON.parse(localStorage.getItem(E)||"[]");return ft("stored").replaceChildren(),re.forEach((J,G)=>{let X=document.createElement("button");X.textContent=J.name,X.onclick=()=>ue(J.data),ft("stored").append(X)}),re}ft("storeSeq").onclick=()=>{let re=prompt("Nombre de la secuencia");if(re)try{localStorage.setItem(E,JSON.stringify([{name:re,data:c},...Ce().filter(J=>J.name!==re)])),Ce()}catch{C("Sin espacio. Exporta el JSON.")}},ft("downloadSeq").onclick=()=>{let re=document.createElement("a");re.href=URL.createObjectURL(new Blob([JSON.stringify(c)],{type:"application/json"})),re.download="secuencia-solar.json",re.click(),setTimeout(()=>URL.revokeObjectURL(re.href),3e3)},ft("loadSeq").onchange=async re=>{try{ue(JSON.parse(await re.target.files[0].text()))}catch{C("Secuencia incompatible.")}re.target.value=""};try{Ce()}catch{}return ft("discard").onclick=()=>{O(),sessionStorage.removeItem(I),L(r())},ft("generate").onclick=async()=>{O();let re=U;try{Ni(c);let J=JSON.stringify(c);C("Calculando geometr\xEDa\u2026");let G=await t(Ei(c));if(re!==U)return;G&&JSON.stringify(c)===J?(b=!1,sessionStorage.removeItem(I),C("Modelo actualizado.")):C("Revisa los cambios pendientes.")}catch(J){C(J.message)}},{recover:L,refresh:R,pause:O,loadDraft:ue,snapshot(){return Ni(c),e(c),Ei(c)},profile(re){U++,O(),I="sunmagic.draft."+re,x=null,ee.hidden=!0}}}var rs=n=>nr({alt:1},n,!0)==="clear";function Bh(n,e,t,i,r,s,o){let a=.68/n,l=a*.96*i/100;if(r>0){let c=Math.max((r+.05)/a,(r+.05)/l);if(e=Math.max(e,o?(t+r)/a:0,c),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function kh(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let o=294/n.cols,a=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let l=n.frames[e]?.flat()||[];t.flux.forEach((c,u)=>{let h=10+u%n.cols*o,d=40+Math.floor(u/n.cols)*a;s.fillStyle=l[u]?"#f5da99":"#283537",s.fillRect(h,d,o*.92,a*.92),s.fillStyle=l[u]?c<.25?"#eb995e":"#72d9c3":c>=.25?"#ff6576":"#283537",s.fillRect(h+309,d,o*.92,a*.92)}),r.onclick=c=>{let u=r.getBoundingClientRect(),h=Math.floor(((c.clientX-u.left)*620/u.width%309-10)/o),d=Math.floor(((c.clientY-u.top)*r.height/u.height-40)/a);if(h<0||d<0||h>=n.cols||d>=n.rows)return;let f=document.getElementById("col");f.value=h+1,document.getElementById("row").value=d+1,f.closest("details").open=!0,i(),f.scrollIntoView({block:"center"})}}function zh(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div><div id="motion"></div></div>'),n("viewport").prepend(n("scene"));for(let o of["plus","minus","reset"])n("lens").append(n(o));for(let o of["spin","rays","explode"])n("motion").append(n(o));n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=n("receiver").value==="flat"};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var $m=0,Vh=1,jm=2;var qd=1,Zm=2,Vi=3,mr=0,Rn=1,Fn=2,fr=0,_s=1,Hh=2,Gh=3,Wh=4,Jm=5,zr=100,Km=101,Qm=102,eg=103,tg=104,ng=200,ig=201,rg=202,sg=203,cc=204,uc=205,og=206,ag=207,lg=208,cg=209,ug=210,hg=211,dg=212,fg=213,pg=214,hc=0,dc=1,fc=2,ws=3,pc=4,mc=5,gc=6,vc=7,Yd=0,mg=1,gg=2,pr=0,vg=1,xg=2,yg=3,Au=4,_g=5,bg=6,Mg=7;var $d=300,Es=301,As=302,xc=303,yc=304,qa=306,_c=1e3,Wi=1001,bc=1002,si=1003,Sg=1004;var Yo=1005;var mi=1006,Rl=1007;var Hr=1008;var Yi=1009,jd=1010,Zd=1011,mo=1012,Tu=1013,Gr=1014,Xi=1015,So=1016,Cu=1017,Ru=1018,Ts=1020,Jd=35902,Kd=1021,Qd=1022,gi=1023,ef=1024,tf=1025,bs=1026,Cs=1027,nf=1028,Pu=1029,rf=1030,Iu=1031;var Lu=1033,xa=33776,ya=33777,_a=33778,ba=33779,Mc=35840,Sc=35841,wc=35842,Ec=35843,Ac=36196,Tc=37492,Cc=37496,Rc=37808,Pc=37809,Ic=37810,Lc=37811,Dc=37812,Uc=37813,Nc=37814,Fc=37815,Oc=37816,Bc=37817,kc=37818,zc=37819,Vc=37820,Hc=37821,Ma=36492,Gc=36494,Wc=36495,sf=36283,Xc=36284,qc=36285,Yc=36286;var wa=2300,$c=2301,Pl=2302,Xh=2400,qh=2401,Yh=2402;var wg=3200,Eg=3201;var of=0,Ag=1,dr="",Jn="srgb",yr="srgb-linear",Du="display-p3",Ya="display-p3-linear",Ea="linear",$t="srgb",Aa="rec709",Ta="p3";var ss=7680;var $h=519,Tg=512,Cg=513,Rg=514,af=515,Pg=516,Ig=517,Lg=518,Dg=519,jh=35044;var Zh="300 es",qi=2e3,Ca=2001,gr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,jc=180/Math.PI;function wo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function Vn(n,e,t){return Math.max(e,Math.min(t,n))}function Ug(n,e){return(n%e+e)%e}function Ll(n,e,t){return(1-t)*n+t*e}function ro(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Rt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],x=r[0],p=r[3],m=r[6],w=r[1],b=r[4],E=r[7],U=r[2],I=r[5],C=r[8];return s[0]=o*x+a*w+l*U,s[3]=o*p+a*b+l*I,s[6]=o*m+a*E+l*C,s[1]=c*x+u*w+h*U,s[4]=c*p+u*b+h*I,s[7]=c*m+u*E+h*C,s[2]=d*x+f*w+g*U,s[5]=d*p+f*b+g*I,s[8]=d*m+f*E+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,g=t*h+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new Mt;function lf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ng(){let n=Ra("canvas");return n.style.display="block",n}var Jh={};function Sa(n){n in Jh||(Jh[n]=!0,console.warn(n))}function Fg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Og(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Kh=new Mt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Qh=new Mt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),so={[yr]:{transfer:Ea,primaries:Aa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Jn]:{transfer:$t,primaries:Aa,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ya]:{transfer:Ea,primaries:Ta,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Qh),fromReference:n=>n.applyMatrix3(Kh)},[Du]:{transfer:$t,primaries:Ta,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Qh),fromReference:n=>n.applyMatrix3(Kh).convertLinearToSRGB()}},kg=new Set([yr,Ya]),Bt={enabled:!0,_workingColorSpace:yr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!kg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=so[e].toReference,r=so[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return so[n].primaries},getTransfer:function(n){return n===dr?Ea:so[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(so[e].luminanceCoefficients)}};function Ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ul(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var os,Zc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{os===void 0&&(os=Ra("canvas")),os.width=e.width,os.height=e.height;let i=os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=os}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ms(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ms(t[i]/255)*255):t[i]=Ms(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zg=0,Pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=wo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Nl(r[o].image)):s.push(Nl(r[o]))}else s=Nl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vg=0,Kn=class n extends gr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wi,r=Wi,s=mi,o=Hr,a=gi,l=Yi,c=n.DEFAULT_ANISOTROPY,u=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=wo(),this.name="",this.source=new Pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _c:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _c:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=$d;Kn.DEFAULT_ANISOTROPY=1;var Ht=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,E=(f+1)/2,U=(m+1)/2,I=(u+d)/4,C=(h+x)/4,F=(g+p)/4;return b>E&&b>U?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=I/i,s=C/i):E>U?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=I/r,s=F/r):U<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),i=C/s,r=F/s),this.set(i,r,s,t),this}let w=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(h-x)/w,this.z=(d-u)/w,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends gr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Kn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Pa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$i=class extends Jc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ia=class extends Kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=si,this.minFilter=si,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends Kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=si,this.minFilter=si,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let p=1-a,m=l*d+c*f+u*g+h*x,w=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let U=Math.sqrt(b),I=Math.atan2(U,m*w);p=Math.sin(p*I)/U,a=Math.sin(a*I)/U}let E=a*w;if(l=l*p+d*E,c=c*p+f*E,u=u*p+g*E,h=h*p+x*E,p===1-a){let U=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=U,c*=U,u*=U,h*=U}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),d=l(i/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new $,ed=new vr,oi=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,di):di.fromBufferAttribute(s,o),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$o.copy(i.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),jo.subVectors(this.max,oo),as.subVectors(e.a,oo),ls.subVectors(e.b,oo),cs.subVectors(e.c,oo),or.subVectors(ls,as),ar.subVectors(cs,ls),Dr.subVectors(as,cs);let t=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Dr.z,Dr.y,or.z,0,-or.x,ar.z,0,-ar.x,Dr.z,0,-Dr.x,-or.y,or.x,0,-ar.y,ar.x,0,-Dr.y,Dr.x,0];return!Ol(t,as,ls,cs,jo)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,as,ls,cs,jo))?!1:(Zo.crossVectors(or,ar),t=[Zo.x,Zo.y,Zo.z],Ol(t,as,ls,cs,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Fi=[new $,new $,new $,new $,new $,new $,new $,new $],di=new $,$o=new oi,as=new $,ls=new $,cs=new $,or=new $,ar=new $,Dr=new $,oo=new $,jo=new $,Zo=new $,Ur=new $;function Ol(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ur.fromArray(n,s);let a=r.x*Math.abs(Ur.x)+r.y*Math.abs(Ur.y)+r.z*Math.abs(Ur.z),l=e.dot(Ur),c=t.dot(Ur),u=i.dot(Ur);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Hg=new oi,ao=new $,Bl=new $,Rs=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ao,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(Bl)),this.expandByPoint(ao.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new $,kl=new $,Jo=new $,lr=new $,zl=new $,Ko=new $,Vl=new $,go=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){kl.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),lr.copy(this.origin).sub(kl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Jo),a=lr.dot(this.direction),l=-lr.dot(Jo),c=lr.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=s*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(kl).addScaledVector(Jo,d),f}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),r=Oi.dot(Oi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,r,s){zl.subVectors(t,e),Ko.subVectors(i,e),Vl.crossVectors(zl,Ko);let o=this.direction.dot(Vl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;lr.subVectors(this.origin,e);let l=a*this.direction.dot(Ko.crossVectors(lr,Ko));if(l<0)return null;let c=a*this.direction.dot(zl.cross(lr));if(c<0||l+c>o)return null;let u=-a*lr.dot(Vl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class n{constructor(e,t,i,r,s,o,a,l,c,u,h,d,f,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,d,f,g,x,p)}set(e,t,i,r,s,o,a,l,c,u,h,d,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/us.setFromMatrixColumn(e,0).length(),s=1/us.setFromMatrixColumn(e,1).length(),o=1/us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gg,e,Wg)}lookAt(e,t,i){let r=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),cr.crossVectors(i,jn),cr.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),cr.crossVectors(i,jn)),cr.normalize(),Qo.crossVectors(jn,cr),r[0]=cr.x,r[4]=Qo.x,r[8]=jn.x,r[1]=cr.y,r[5]=Qo.y,r[9]=jn.y,r[2]=cr.z,r[6]=Qo.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],w=i[3],b=i[7],E=i[11],U=i[15],I=r[0],C=r[4],F=r[8],q=r[12],_=r[1],M=r[5],Y=r[9],R=r[13],L=r[2],O=r[6],z=r[10],se=r[14],ee=r[3],pe=r[7],ue=r[11],Ce=r[15];return s[0]=o*I+a*_+l*L+c*ee,s[4]=o*C+a*M+l*O+c*pe,s[8]=o*F+a*Y+l*z+c*ue,s[12]=o*q+a*R+l*se+c*Ce,s[1]=u*I+h*_+d*L+f*ee,s[5]=u*C+h*M+d*O+f*pe,s[9]=u*F+h*Y+d*z+f*ue,s[13]=u*q+h*R+d*se+f*Ce,s[2]=g*I+x*_+p*L+m*ee,s[6]=g*C+x*M+p*O+m*pe,s[10]=g*F+x*Y+p*z+m*ue,s[14]=g*q+x*R+p*se+m*Ce,s[3]=w*I+b*_+E*L+U*ee,s[7]=w*C+b*M+E*O+U*pe,s[11]=w*F+b*Y+E*z+U*ue,s[15]=w*q+b*R+E*se+U*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+s*l*h-r*c*h-s*a*d+i*c*d+r*a*f-i*l*f)+x*(+t*l*f-t*c*d+s*o*d-r*o*f+r*c*u-s*l*u)+p*(+t*c*h-t*a*f-s*o*h+i*o*f+s*a*u-i*c*u)+m*(-r*a*u-t*l*h+t*a*d+r*o*h-i*o*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],w=h*p*c-x*d*c+x*l*f-a*p*f-h*l*m+a*d*m,b=g*d*c-u*p*c-g*l*f+o*p*f+u*l*m-o*d*m,E=u*x*c-g*h*c+g*a*f-o*x*f-u*a*m+o*h*m,U=g*h*l-u*x*l-g*a*d+o*x*d+u*a*p-o*h*p,I=t*w+i*b+r*E+s*U;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/I;return e[0]=w*C,e[1]=(x*d*s-h*p*s-x*r*f+i*p*f+h*r*m-i*d*m)*C,e[2]=(a*p*s-x*l*s+x*r*c-i*p*c-a*r*m+i*l*m)*C,e[3]=(h*l*s-a*d*s-h*r*c+i*d*c+a*r*f-i*l*f)*C,e[4]=b*C,e[5]=(u*p*s-g*d*s+g*r*f-t*p*f-u*r*m+t*d*m)*C,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*m-t*l*m)*C,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*f+t*l*f)*C,e[8]=E*C,e[9]=(g*h*s-u*x*s-g*i*f+t*x*f+u*i*m-t*h*m)*C,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*m+t*a*m)*C,e[11]=(u*a*s-o*h*s-u*i*c+t*h*c+o*i*f-t*a*f)*C,e[12]=U*C,e[13]=(u*x*r-g*h*r+g*i*d-t*x*d-u*i*p+t*h*p)*C,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*p-t*a*p)*C,e[15]=(o*h*r-u*a*r+u*i*l-t*h*l-o*i*d+t*a*d)*C,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,g=s*h,x=o*u,p=o*h,m=a*h,w=l*c,b=l*u,E=l*h,U=i.x,I=i.y,C=i.z;return r[0]=(1-(x+m))*U,r[1]=(f+E)*U,r[2]=(g-b)*U,r[3]=0,r[4]=(f-E)*I,r[5]=(1-(d+m))*I,r[6]=(p+w)*I,r[7]=0,r[8]=(g+b)*C,r[9]=(p-w)*C,r[10]=(1-(d+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=us.set(r[0],r[1],r[2]).length(),o=us.set(r[4],r[5],r[6]).length(),a=us.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],fi.copy(this);let c=1/s,u=1/o,h=1/a;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=qi){let l=this.elements,c=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),f,g;if(a===qi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ca)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=qi){let l=this.elements,c=1/(t-e),u=1/(i-r),h=1/(o-s),d=(t+e)*c,f=(i+r)*u,g,x;if(a===qi)g=(o+s)*h,x=-2*h;else if(a===Ca)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},us=new $,fi=new Yt,Gg=new $(0,0,0),Wg=new $(1,1,1),cr=new $,Qo=new $,jn=new $,td=new Yt,nd=new vr,Ci=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Vn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xg=0,id=new $,hs=new vr,Bi=new Yt,ea=new $,lo=new $,qg=new $,Yg=new vr,rd=new $(1,0,0),sd=new $(0,1,0),od=new $(0,0,1),ad={type:"added"},$g={type:"removed"},ds={type:"childadded",child:null},Hl={type:"childremoved",child:null},Pn=class n extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new $,t=new Ci,i=new vr,r=new $(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Mt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(sd,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(sd,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ea.copy(e):ea.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(lo,ea,this.up):Bi.lookAt(ea,lo,this.up),this.quaternion.setFromRotationMatrix(Bi),r&&(Bi.extractRotation(r.matrixWorld),hs.setFromRotationMatrix(Bi),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ad),ds.child=e,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($g),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ad),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,qg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Pn.DEFAULT_UP=new $(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new $,ki=new $,Gl=new $,zi=new $,fs=new $,ps=new $,ld=new $,Wl=new $,Xl=new $,ql=new $,Yl=new Ht,$l=new Ht,jl=new Ht,Gi=class n{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),pi.subVectors(e,t),r.cross(pi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){pi.subVectors(r,t),ki.subVectors(i,t),Gl.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(ki),l=pi.dot(Gl),c=ki.dot(ki),u=ki.dot(Gl),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Yl.setScalar(0),$l.setScalar(0),jl.setScalar(0),Yl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,i),jl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Yl,s.x),o.addScaledVector($l,s.y),o.addScaledVector(jl,s.z),o}static isFrontFacing(e,t,i,r){return pi.subVectors(i,t),ki.subVectors(e,t),pi.cross(ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),pi.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;fs.subVectors(r,i),ps.subVectors(s,i),Wl.subVectors(e,i);let l=fs.dot(Wl),c=ps.dot(Wl);if(l<=0&&c<=0)return t.copy(i);Xl.subVectors(e,r);let u=fs.dot(Xl),h=ps.dot(Xl);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(fs,o);ql.subVectors(e,s);let f=fs.dot(ql),g=ps.dot(ql);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(ps,a);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return ld.subVectors(s,r),a=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(ld,a);let m=1/(p+x+d);return o=x*m,a=d*m,t.copy(i).addScaledVector(fs,o).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},ta={h:0,s:0,l:0};function Zl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Bt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Bt.workingColorSpace){if(e=Ug(e,1),t=Vn(t,0,1),i=Vn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Zl(o,s,e+1/3),this.g=Zl(o,s,e),this.b=Zl(o,s,e-1/3)}return Bt.toWorkingColorSpace(this,r),this}setStyle(e,t=Jn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){let i=cf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=Ul(e.r),this.g=Ul(e.g),this.b=Ul(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Bt.fromWorkingColorSpace(Cn.copy(this),e),Math.round(Vn(Cn.r*255,0,255))*65536+Math.round(Vn(Cn.g*255,0,255))*256+Math.round(Vn(Cn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.fromWorkingColorSpace(Cn.copy(this),t);let i=Cn.r,r=Cn.g,s=Cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Bt.workingColorSpace){return Bt.fromWorkingColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Jn){Bt.fromWorkingColorSpace(Cn.copy(this),e);let t=Cn.r,i=Cn.g,r=Cn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ur),this.setHSL(ur.h+e,ur.s+t,ur.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ur),e.getHSL(ta);let i=Ll(ur.h,ta.h,t),r=Ll(ur.s,ta.s,t),s=Ll(ur.l,ta.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Et;Et.NAMES=cf;var jg=0,xr=class extends gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=wo(),this.name="",this.type="Material",this.blending=_s,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=uc,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(i.blending=this.blending),this.side!==mr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==cc&&(i.blendSrc=this.blendSrc),this.blendDst!==uc&&(i.blendDst=this.blendDst),this.blendEquation!==zr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$h&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ai=class extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var an=new $,na=new Rt,Mn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jh,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ro(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ro(t,this.array)),t}setX(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ro(t,this.array)),t}setY(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ro(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ro(t,this.array)),t}setW(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),i=zn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),i=zn(i,this.array),r=zn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),i=zn(i,this.array),r=zn(r,this.array),s=zn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jh&&(e.usage=this.usage),e}};var La=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Da=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ln=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Zg=0,ri=new Yt,Jl=new Pn,ms=new $,Zn=new oi,co=new oi,mn=new $,In=class n extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=wo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lf(e)?Da:La)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Mt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ln(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];co.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Zn.min,co.min),Zn.expandByPoint(mn),mn.addVectors(Zn.max,co.max),Zn.expandByPoint(mn)):(Zn.expandByPoint(co.min),Zn.expandByPoint(co.max))}Zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)mn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(mn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)mn.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(e,c),mn.add(ms)),r=Math.max(r,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<i.count;F++)a[F]=new $,l[F]=new $;let c=new $,u=new $,h=new $,d=new Rt,f=new Rt,g=new Rt,x=new $,p=new $;function m(F,q,_){c.fromBufferAttribute(i,F),u.fromBufferAttribute(i,q),h.fromBufferAttribute(i,_),d.fromBufferAttribute(s,F),f.fromBufferAttribute(s,q),g.fromBufferAttribute(s,_),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let M=1/(f.x*g.y-g.x*f.y);isFinite(M)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(M),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(M),a[F].add(x),a[q].add(x),a[_].add(x),l[F].add(p),l[q].add(p),l[_].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,q=w.length;F<q;++F){let _=w[F],M=_.start,Y=_.count;for(let R=M,L=M+Y;R<L;R+=3)m(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new $,E=new $,U=new $,I=new $;function C(F){U.fromBufferAttribute(r,F),I.copy(U);let q=a[F];b.copy(q),b.sub(U.multiplyScalar(U.dot(q))).normalize(),E.crossVectors(I,q);let M=E.dot(l[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,M)}for(let F=0,q=w.length;F<q;++F){let _=w[F],M=_.start,Y=_.count;for(let R=M,L=M+Y;R<L;R+=3)C(e.getX(R+0)),C(e.getX(R+1)),C(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new $,s=new $,o=new $,a=new $,l=new $,c=new $,u=new $,h=new $;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new Mn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cd=new Yt,Nr=new go,ia=new Rs,ud=new $,ra=new $,sa=new $,oa=new $,Kl=new $,aa=new $,hd=new $,la=new $,kt=class extends Pn{constructor(e=new In,t=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){aa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Kl.fromBufferAttribute(h,e),o?aa.addScaledVector(Kl,u):aa.addScaledVector(Kl.sub(t),u))}t.add(aa)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(s),Nr.copy(e.ray).recast(e.near),!(ia.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(ia,ud)===null||Nr.origin.distanceToSquared(ud)>(e.far-e.near)**2))&&(cd.copy(s).invert(),Nr.copy(e.ray).applyMatrix4(cd),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],w=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let E=w,U=b;E<U;E+=3){let I=a.getX(E),C=a.getX(E+1),F=a.getX(E+2);r=ca(this,m,e,i,c,u,h,I,C,F),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let w=a.getX(p),b=a.getX(p+1),E=a.getX(p+2);r=ca(this,o,e,i,c,u,h,w,b,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],w=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let E=w,U=b;E<U;E+=3){let I=E,C=E+1,F=E+2;r=ca(this,m,e,i,c,u,h,I,C,F),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let w=p,b=p+1,E=p+2;r=ca(this,o,e,i,c,u,h,w,b,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Jg(n,e,t,i,r,s,o,a){let l;if(e.side===Rn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===mr,a),l===null)return null;la.copy(a),la.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(la);return c<t.near||c>t.far?null:{distance:c,point:la.clone(),object:n}}function ca(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,ra),n.getVertexPosition(l,sa),n.getVertexPosition(c,oa);let u=Jg(n,e,t,i,ra,sa,oa,hd);if(u){let h=new $;Gi.getBarycoord(hd,ra,sa,oa,h),r&&(u.uv=Gi.getInterpolatedAttribute(r,a,l,c,h,new Rt)),s&&(u.uv1=Gi.getInterpolatedAttribute(s,a,l,c,h,new Rt)),o&&(u.normal=Gi.getInterpolatedAttribute(o,a,l,c,h,new $),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new $,materialIndex:0};Gi.getNormal(ra,sa,oa,d.normal),u.face=d,u.barycoord=h}return u}var Wr=class n extends In{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(u,3)),this.setAttribute("uv",new ln(h,2));function g(x,p,m,w,b,E,U,I,C,F,q){let _=E/C,M=U/F,Y=E/2,R=U/2,L=I/2,O=C+1,z=F+1,se=0,ee=0,pe=new $;for(let ue=0;ue<z;ue++){let Ce=ue*M-R;for(let re=0;re<O;re++){let J=re*_-Y;pe[x]=J*w,pe[p]=Ce*b,pe[m]=L,c.push(pe.x,pe.y,pe.z),pe[x]=0,pe[p]=0,pe[m]=I>0?1:-1,u.push(pe.x,pe.y,pe.z),h.push(re/C),h.push(1-ue/F),se+=1}}for(let ue=0;ue<F;ue++)for(let Ce=0;Ce<C;Ce++){let re=d+Ce+O*ue,J=d+Ce+O*(ue+1),G=d+(Ce+1)+O*(ue+1),X=d+(Ce+1)+O*ue;l.push(re,J,X),l.push(J,G,X),ee+=6}a.addGroup(f,ee,q),f+=ee,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ps(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=Ps(n[t]);for(let r in i)e[r]=i[r]}return e}function Kg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function uf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}var Qg={clone:Ps,merge:Nn},e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ri=class extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=Kg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ua=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hr=new $,dd=new Rt,fd=new Rt,Hn=class extends Ua{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=jc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jc*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,t){return this.getViewBounds(e,dd,fd),t.subVectors(fd,dd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Il*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=-90,vs=1,Qc=class extends Pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Hn(gs,vs,e,t);r.layers=this.layers,this.add(r);let s=new Hn(gs,vs,e,t);s.layers=this.layers,this.add(s);let o=new Hn(gs,vs,e,t);o.layers=this.layers,this.add(o);let a=new Hn(gs,vs,e,t);a.layers=this.layers,this.add(a);let l=new Hn(gs,vs,e,t);l.layers=this.layers,this.add(l);let c=new Hn(gs,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===qi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Na=class extends Kn{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Es,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eu=class extends $i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Na(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wr(5,5,5),s=new Ri({name:"CubemapFromEquirect",uniforms:Ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:fr});s.uniforms.tEquirect.value=t;let o=new kt(r,s),a=t.minFilter;return t.minFilter===Hr&&(t.minFilter=mi),new Qc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ql=new $,n0=new $,i0=new Mt,Hi=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ql.subVectors(i,t).cross(n0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ql),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||i0.getNormalMatrix(e),r=this.coplanarPoint(Ql).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fr=new Rs,ua=new $,xo=class{constructor(e=new Hi,t=new Hi,i=new Hi,r=new Hi,s=new Hi,o=new Hi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qi){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],f=r[8],g=r[9],x=r[10],p=r[11],m=r[12],w=r[13],b=r[14],E=r[15];if(i[0].setComponents(l-s,d-c,p-f,E-m).normalize(),i[1].setComponents(l+s,d+c,p+f,E+m).normalize(),i[2].setComponents(l+o,d+u,p+g,E+w).normalize(),i[3].setComponents(l-o,d-u,p-g,E-w).normalize(),i[4].setComponents(l-a,d-h,p-x,E-b).normalize(),t===qi)i[5].setComponents(l+a,d+h,p+x,E+b).normalize();else if(t===Ca)i[5].setComponents(a,h,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(e){return Fr.center.set(0,0,0),Fr.radius=.7071067811865476,Fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ua.x=r.normal.x>0?e.max.x:e.min.x,ua.y=r.normal.y>0?e.max.y:e.min.y,ua.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hf(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function r0(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Is=class n extends In{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let w=m*d-o;for(let b=0;b<c;b++){let E=b*h-s;g.push(E,-w,0),x.push(0,0,1),p.push(b/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let b=w+c*m,E=w+c*(m+1),U=w+1+c*(m+1),I=w+1+c*m;f.push(b,E,I),f.push(E,U,I)}this.setIndex(f),this.setAttribute("position",new ln(g,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},s0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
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
#endif`,p0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,R0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`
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
}`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ev=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nv=`PhysicalMaterial material;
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
#endif`,iv=`struct PhysicalMaterial {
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
}`,rv=`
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
#endif`,sv=`#if defined( RE_IndirectDiffuse )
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
#endif`,ov=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,av=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pv=`#if defined( USE_POINTS_UV )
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
#endif`,mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`#ifdef USE_MORPHTARGETS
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
#endif`,bv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tv=`#ifdef USE_NORMALMAP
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
#endif`,Cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gv=`float getShadowMask() {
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
}`,Wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xv=`#ifdef USE_SKINNING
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
#endif`,qv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yv=`#ifdef USE_SKINNING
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
#endif`,$v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,Qv=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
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
}`,hx=`#if DEPTH_PACKING == 3200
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
}`,dx=`#define DISTANCE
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
}`,fx=`#define DISTANCE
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,_x=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,Mx=`#define MATCAP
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
}`,Sx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Ex=`#define NORMAL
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
}`,Ax=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Px=`#define TOON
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
}`,Ix=`#define TOON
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
}`,Lx=`uniform float size;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Nx=`uniform vec3 color;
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
}`,Fx=`uniform float rotation;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:s0,alphahash_pars_fragment:o0,alphamap_fragment:a0,alphamap_pars_fragment:l0,alphatest_fragment:c0,alphatest_pars_fragment:u0,aomap_fragment:h0,aomap_pars_fragment:d0,batching_pars_vertex:f0,batching_vertex:p0,begin_vertex:m0,beginnormal_vertex:g0,bsdfs:v0,iridescence_fragment:x0,bumpmap_pars_fragment:y0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:S0,color_fragment:w0,color_pars_fragment:E0,color_pars_vertex:A0,color_vertex:T0,common:C0,cube_uv_reflection_fragment:R0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:U0,colorspace_fragment:N0,colorspace_pars_fragment:F0,envmap_fragment:O0,envmap_common_pars_fragment:B0,envmap_pars_fragment:k0,envmap_pars_vertex:z0,envmap_physical_pars_fragment:J0,envmap_vertex:V0,fog_vertex:H0,fog_pars_vertex:G0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:j0,lights_pars_begin:Z0,lights_toon_fragment:K0,lights_toon_pars_fragment:Q0,lights_phong_fragment:ev,lights_phong_pars_fragment:tv,lights_physical_fragment:nv,lights_physical_pars_fragment:iv,lights_fragment_begin:rv,lights_fragment_maps:sv,lights_fragment_end:ov,logdepthbuf_fragment:av,logdepthbuf_pars_fragment:lv,logdepthbuf_pars_vertex:cv,logdepthbuf_vertex:uv,map_fragment:hv,map_pars_fragment:dv,map_particle_fragment:fv,map_particle_pars_fragment:pv,metalnessmap_fragment:mv,metalnessmap_pars_fragment:gv,morphinstance_vertex:vv,morphcolor_vertex:xv,morphnormal_vertex:yv,morphtarget_pars_vertex:_v,morphtarget_vertex:bv,normal_fragment_begin:Mv,normal_fragment_maps:Sv,normal_pars_fragment:wv,normal_pars_vertex:Ev,normal_vertex:Av,normalmap_pars_fragment:Tv,clearcoat_normal_fragment_begin:Cv,clearcoat_normal_fragment_maps:Rv,clearcoat_pars_fragment:Pv,iridescence_pars_fragment:Iv,opaque_fragment:Lv,packing:Dv,premultiplied_alpha_fragment:Uv,project_vertex:Nv,dithering_fragment:Fv,dithering_pars_fragment:Ov,roughnessmap_fragment:Bv,roughnessmap_pars_fragment:kv,shadowmap_pars_fragment:zv,shadowmap_pars_vertex:Vv,shadowmap_vertex:Hv,shadowmask_pars_fragment:Gv,skinbase_vertex:Wv,skinning_pars_vertex:Xv,skinning_vertex:qv,skinnormal_vertex:Yv,specularmap_fragment:$v,specularmap_pars_fragment:jv,tonemapping_fragment:Zv,tonemapping_pars_fragment:Jv,transmission_fragment:Kv,transmission_pars_fragment:Qv,uv_pars_fragment:ex,uv_pars_vertex:tx,uv_vertex:nx,worldpos_vertex:ix,background_vert:rx,background_frag:sx,backgroundCube_vert:ox,backgroundCube_frag:ax,cube_vert:lx,cube_frag:cx,depth_vert:ux,depth_frag:hx,distanceRGBA_vert:dx,distanceRGBA_frag:fx,equirect_vert:px,equirect_frag:mx,linedashed_vert:gx,linedashed_frag:vx,meshbasic_vert:xx,meshbasic_frag:yx,meshlambert_vert:_x,meshlambert_frag:bx,meshmatcap_vert:Mx,meshmatcap_frag:Sx,meshnormal_vert:wx,meshnormal_frag:Ex,meshphong_vert:Ax,meshphong_frag:Tx,meshphysical_vert:Cx,meshphysical_frag:Rx,meshtoon_vert:Px,meshtoon_frag:Ix,points_vert:Lx,points_frag:Dx,shadow_vert:Ux,shadow_frag:Nx,sprite_vert:Fx,sprite_frag:Ox},Xe={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Ai={basic:{uniforms:Nn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Nn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Et(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Nn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Nn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Nn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Et(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Nn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Nn([Xe.points,Xe.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Nn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Nn([Xe.common,Xe.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Nn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Nn([Xe.sprite,Xe.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:Nn([Xe.common,Xe.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:Nn([Xe.lights,Xe.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Ai.physical={uniforms:Nn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var ha={r:0,b:0,g:0},Or=new Ci,Bx=new Yt;function kx(n,e,t,i,r,s,o){let a=new Et(0),l=s===!0?0:1,c,u,h=null,d=0,f=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?t:e).get(b)),b}function x(w){let b=!1,E=g(w);E===null?m(a,l):E&&E.isColor&&(m(E,1),b=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(w,b){let E=g(b);E&&(E.isCubeTexture||E.mapping===qa)?(u===void 0&&(u=new kt(new Wr(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:Ps(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Or.copy(b.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(Or)),u.material.toneMapped=Bt.getTransfer(E.colorSpace)!==$t,(h!==E||d!==E.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,f=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new kt(new Is(2,2),new Ri({name:"BackgroundMaterial",uniforms:Ps(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Bt.getTransfer(E.colorSpace)!==$t,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,b){w.getRGB(ha,uf(n)),i.buffers.color.setClear(ha.r,ha.g,ha.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:x,addToRenderList:p}}function zx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(_,M,Y,R,L){let O=!1,z=h(R,Y,M);s!==z&&(s=z,c(s.object)),O=f(_,R,Y,L),O&&g(_,R,Y,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,E(_,M,Y,R),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function h(_,M,Y){let R=Y.wireframe===!0,L=i[_.id];L===void 0&&(L={},i[_.id]=L);let O=L[M.id];O===void 0&&(O={},L[M.id]=O);let z=O[R];return z===void 0&&(z=d(l()),O[R]=z),z}function d(_){let M=[],Y=[],R=[];for(let L=0;L<t;L++)M[L]=0,Y[L]=0,R[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:Y,attributeDivisors:R,object:_,attributes:{},index:null}}function f(_,M,Y,R){let L=s.attributes,O=M.attributes,z=0,se=Y.getAttributes();for(let ee in se)if(se[ee].location>=0){let ue=L[ee],Ce=O[ee];if(Ce===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(Ce=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(Ce=_.instanceColor)),ue===void 0||ue.attribute!==Ce||Ce&&ue.data!==Ce.data)return!0;z++}return s.attributesNum!==z||s.index!==R}function g(_,M,Y,R){let L={},O=M.attributes,z=0,se=Y.getAttributes();for(let ee in se)if(se[ee].location>=0){let ue=O[ee];ue===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor));let Ce={};Ce.attribute=ue,ue&&ue.data&&(Ce.data=ue.data),L[ee]=Ce,z++}s.attributes=L,s.attributesNum=z,s.index=R}function x(){let _=s.newAttributes;for(let M=0,Y=_.length;M<Y;M++)_[M]=0}function p(_){m(_,0)}function m(_,M){let Y=s.newAttributes,R=s.enabledAttributes,L=s.attributeDivisors;Y[_]=1,R[_]===0&&(n.enableVertexAttribArray(_),R[_]=1),L[_]!==M&&(n.vertexAttribDivisor(_,M),L[_]=M)}function w(){let _=s.newAttributes,M=s.enabledAttributes;for(let Y=0,R=M.length;Y<R;Y++)M[Y]!==_[Y]&&(n.disableVertexAttribArray(Y),M[Y]=0)}function b(_,M,Y,R,L,O,z){z===!0?n.vertexAttribIPointer(_,M,Y,L,O):n.vertexAttribPointer(_,M,Y,R,L,O)}function E(_,M,Y,R){x();let L=R.attributes,O=Y.getAttributes(),z=M.defaultAttributeValues;for(let se in O){let ee=O[se];if(ee.location>=0){let pe=L[se];if(pe===void 0&&(se==="instanceMatrix"&&_.instanceMatrix&&(pe=_.instanceMatrix),se==="instanceColor"&&_.instanceColor&&(pe=_.instanceColor)),pe!==void 0){let ue=pe.normalized,Ce=pe.itemSize,re=e.get(pe);if(re===void 0)continue;let J=re.buffer,G=re.type,X=re.bytesPerElement,oe=G===n.INT||G===n.UNSIGNED_INT||pe.gpuType===Tu;if(pe.isInterleavedBufferAttribute){let he=pe.data,Te=he.stride,Ne=pe.offset;if(he.isInstancedInterleavedBuffer){for(let be=0;be<ee.locationSize;be++)m(ee.location+be,he.meshPerAttribute);_.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let be=0;be<ee.locationSize;be++)p(ee.location+be);n.bindBuffer(n.ARRAY_BUFFER,J);for(let be=0;be<ee.locationSize;be++)b(ee.location+be,Ce/ee.locationSize,G,ue,Te*X,(Ne+Ce/ee.locationSize*be)*X,oe)}else{if(pe.isInstancedBufferAttribute){for(let he=0;he<ee.locationSize;he++)m(ee.location+he,pe.meshPerAttribute);_.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let he=0;he<ee.locationSize;he++)p(ee.location+he);n.bindBuffer(n.ARRAY_BUFFER,J);for(let he=0;he<ee.locationSize;he++)b(ee.location+he,Ce/ee.locationSize,G,ue,Ce*X,Ce/ee.locationSize*he*X,oe)}}else if(z!==void 0){let ue=z[se];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(ee.location,ue);break;case 3:n.vertexAttrib3fv(ee.location,ue);break;case 4:n.vertexAttrib4fv(ee.location,ue);break;default:n.vertexAttrib1fv(ee.location,ue)}}}}w()}function U(){F();for(let _ in i){let M=i[_];for(let Y in M){let R=M[Y];for(let L in R)u(R[L].object),delete R[L];delete M[Y]}delete i[_]}}function I(_){if(i[_.id]===void 0)return;let M=i[_.id];for(let Y in M){let R=M[Y];for(let L in R)u(R[L].object),delete R[L];delete M[Y]}delete i[_.id]}function C(_){for(let M in i){let Y=i[M];if(Y[_.id]===void 0)continue;let R=Y[_.id];for(let L in R)u(R[L].object),delete R[L];delete Y[_.id]}}function F(){q(),o=!0,s!==r&&(s=r,c(s.object))}function q(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:F,resetDefaultState:q,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function Vx(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,i,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x];for(let x=0;x<d.length;x++)t.update(g,i,d[x])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Hx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==gi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let F=C===So&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Yi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Xi&&!F)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let C=e.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:E,vertexTextures:U,maxSamples:I}}function Gx(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Hi,a=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let w=s?0:i,b=w*4,E=m.clippingState||null;l.value=E,E=u(g,d,b,f);for(let U=0;U!==b;++U)E[U]=t[U];m.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,E=f;b!==x;++b,E+=4)o.copy(h[b]).applyMatrix4(w,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Wx(n){let e=new WeakMap;function t(o,a){return a===xc?o.mapping=Es:a===yc&&(o.mapping=As),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===xc||a===yc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new eu(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ls=class extends Ua{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ys=4,pd=[.125,.215,.35,.446,.526,.582],Vr=20,ec=new Ls,md=new Et,tc=null,nc=0,ic=0,rc=!1,kr=(1+Math.sqrt(5))/2,xs=1/kr,gd=[new $(-kr,xs,0),new $(kr,xs,0),new $(-xs,0,kr),new $(xs,0,kr),new $(0,kr,-xs),new $(0,kr,xs),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],Ds=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=rc,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:So,format:gi,colorSpace:yr,depthBuffer:!1},r=vd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xx(s)),this._blurMaterial=qx(s,e,t)}return r}_compileMaterial(e){let t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,i,r){let a=new Hn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(md),u.toneMapping=pr,u.autoClear=!1;let f=new ai({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),g=new kt(new Wr,f),x=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(md),x=!0);for(let m=0;m<6;m++){let w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let b=this._cubeSize;da(r,w*b,m>2?b:0,b,b),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Es||e.mapping===As;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;da(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ec)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=gd[(r-s-1)%gd.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new kt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Vr-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Vr;p>Vr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Vr}`);let m=[],w=0;for(let C=0;C<Vr;++C){let F=C/x,q=Math.exp(-F*F/2);m.push(q),C===0?w+=q:C<p&&(w+=2*q)}for(let C=0;C<m.length;C++)m[C]=m[C]/w;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;let E=this._sizeLods[r],U=3*E*(r>b-ys?r-b+ys:0),I=4*(this._cubeSize-E);da(t,U,I,3*E,2*E),l.setRenderTarget(t),l.render(h,ec)}};function Xx(n){let e=[],t=[],i=[],r=n,s=n-ys+1+pd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-ys?l=pd[o-n+ys-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,p=2,m=1,w=new Float32Array(x*g*f),b=new Float32Array(p*g*f),E=new Float32Array(m*g*f);for(let I=0;I<f;I++){let C=I%3*2/3-1,F=I>2?0:-1,q=[C,F,0,C+2/3,F,0,C+2/3,F+1,0,C,F,0,C+2/3,F+1,0,C,F+1,0];w.set(q,x*g*I),b.set(d,p*g*I);let _=[I,I,I,I,I,I];E.set(_,m*g*I)}let U=new In;U.setAttribute("position",new Mn(w,x)),U.setAttribute("uv",new Mn(b,p)),U.setAttribute("faceIndex",new Mn(E,m)),e.push(U),r>ys&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vd(n,e,t){let i=new $i(n,e,t);return i.texture.mapping=qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function da(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function qx(n,e,t){let i=new Float32Array(Vr),r=new $(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:Vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function xd(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function yd(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Uu(){return`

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
	`}function Yx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===xc||l===yc,u=l===Es||l===As;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ds(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new Ds(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function $x(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Sa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function jx(n,e,t,i){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let x=f[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],n.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let w=f.array;x=f.version;for(let b=0,E=w.length;b<E;b+=3){let U=w[b+0],I=w[b+1],C=w[b+2];d.push(U,I,I,C,C,U)}}else if(g!==void 0){let w=g.array;x=g.version;for(let b=0,E=w.length/3-1;b<E;b+=3){let U=b+0,I=b+1,C=b+2;d.push(U,I,I,C,C,U)}}else return;let p=new(lf(d)?Da:La)(d,1);p.version=x;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Zx(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*o,g),t.update(f,i,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,i,1)}function h(d,f,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,g);let m=0;for(let w=0;w<g;w++)m+=f[w];for(let w=0;w<x.length;w++)t.update(m,i,x[w])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Jx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Kx(n,e,t){let i=new WeakMap,r=new Ht;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let q=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",q)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let E=a.attributes.position.count*b,U=1;E>e.maxTextureSize&&(U=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let I=new Float32Array(E*U*4*h),C=new Ia(I,E,U,h);C.type=Xi,C.needsUpdate=!0;let F=b*4;for(let _=0;_<h;_++){let M=p[_],Y=m[_],R=w[_],L=E*U*4*_;for(let O=0;O<M.count;O++){let z=O*F;f===!0&&(r.fromBufferAttribute(M,O),I[L+z+0]=r.x,I[L+z+1]=r.y,I[L+z+2]=r.z,I[L+z+3]=0),g===!0&&(r.fromBufferAttribute(Y,O),I[L+z+4]=r.x,I[L+z+5]=r.y,I[L+z+6]=r.z,I[L+z+7]=0),x===!0&&(r.fromBufferAttribute(R,O),I[L+z+8]=r.x,I[L+z+9]=r.y,I[L+z+10]=r.z,I[L+z+11]=R.itemSize===4?r.w:1)}}d={count:h,texture:C,size:new Rt(E,U)},i.set(a,d),a.addEventListener("dispose",q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Qx(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Fa=class extends Kn{constructor(e,t,i,r,s,o,a,l,c,u=bs){if(u!==bs&&u!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===bs&&(i=Gr),i===void 0&&u===Cs&&(i=Ts),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:si,this.minFilter=l!==void 0?l:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},df=new Kn,_d=new Fa(1,1),ff=new Ia,pf=new Kc,mf=new Na,bd=[],Md=[],Sd=new Float32Array(16),wd=new Float32Array(9),Ed=new Float32Array(4);function Os(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=bd[r];if(s===void 0&&(s=new Float32Array(r),bd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $a(n,e){let t=Md[e];t===void 0&&(t=new Int32Array(e),Md[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ey(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function ry(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;Ed.set(i),n.uniformMatrix2fv(this.addr,!1,Ed),fn(t,i)}}function sy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;wd.set(i),n.uniformMatrix3fv(this.addr,!1,wd),fn(t,i)}}function oy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,i))return;Sd.set(i),n.uniformMatrix4fv(this.addr,!1,Sd),fn(t,i)}}function ay(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function hy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function my(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(_d.compareFunction=af,s=_d):s=df,t.setTexture2D(e||s,r)}function gy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||pf,r)}function vy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||mf,r)}function xy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ff,r)}function yy(n){switch(n){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return ry;case 35675:return sy;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return uy;case 5125:return hy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return xy}}function _y(n,e){n.uniform1fv(this.addr,e)}function by(n,e){let t=Os(e,this.size,2);n.uniform2fv(this.addr,t)}function My(n,e){let t=Os(e,this.size,3);n.uniform3fv(this.addr,t)}function Sy(n,e){let t=Os(e,this.size,4);n.uniform4fv(this.addr,t)}function wy(n,e){let t=Os(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ey(n,e){let t=Os(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ay(n,e){let t=Os(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ty(n,e){n.uniform1iv(this.addr,e)}function Cy(n,e){n.uniform2iv(this.addr,e)}function Ry(n,e){n.uniform3iv(this.addr,e)}function Py(n,e){n.uniform4iv(this.addr,e)}function Iy(n,e){n.uniform1uiv(this.addr,e)}function Ly(n,e){n.uniform2uiv(this.addr,e)}function Dy(n,e){n.uniform3uiv(this.addr,e)}function Uy(n,e){n.uniform4uiv(this.addr,e)}function Ny(n,e,t){let i=this.cache,r=e.length,s=$a(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||df,s[o])}function Fy(n,e,t){let i=this.cache,r=e.length,s=$a(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||pf,s[o])}function Oy(n,e,t){let i=this.cache,r=e.length,s=$a(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||mf,s[o])}function By(n,e,t){let i=this.cache,r=e.length,s=$a(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ff,s[o])}function ky(n){switch(n){case 5126:return _y;case 35664:return by;case 35665:return My;case 35666:return Sy;case 35674:return wy;case 35675:return Ey;case 35676:return Ay;case 5124:case 35670:return Ty;case 35667:case 35671:return Cy;case 35668:case 35672:return Ry;case 35669:case 35673:return Py;case 5125:return Iy;case 36294:return Ly;case 36295:return Dy;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return By}}var tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yy(t.type)}},nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ky(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},sc=/(\w+)(\])?(\[|\.)?/g;function Ad(n,e){n.seq.push(e),n.map[e.id]=e}function zy(n,e,t){let i=n.name,r=i.length;for(sc.lastIndex=0;;){let s=sc.exec(i),o=sc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ad(t,c===void 0?new tu(a,n,e):new nu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new iu(a),Ad(t,h)),t=h}}}var Ss=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);zy(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Td(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Vy=37297,Hy=0;function Gy(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Wy(n){let e=Bt.getPrimaries(Bt.workingColorSpace),t=Bt.getPrimaries(n),i;switch(e===t?i="":e===Ta&&t===Aa?i="LinearDisplayP3ToLinearSRGB":e===Aa&&t===Ta&&(i="LinearSRGBToLinearDisplayP3"),n){case yr:case Ya:return[i,"LinearTransferOETF"];case Jn:case Du:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Cd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Gy(n.getShaderSource(e),o)}else return r}function Xy(n,e){let t=Wy(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function qy(n,e){let t;switch(e){case vg:t="Linear";break;case xg:t="Reinhard";break;case yg:t="Cineon";break;case Au:t="ACESFilmic";break;case bg:t="AgX";break;case Mg:t="Neutral";break;case _g:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fa=new $;function Yy(){Bt.getLuminanceCoefficients(fa);let n=fa.x.toFixed(4),e=fa.y.toFixed(4),t=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $y(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function jy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Zy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function fo(n){return n!==""}function Rd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(Jy,Qy)}var Ky=new Map;function Qy(n,e){let t=bt[e];if(t===void 0){let i=Ky.get(e);if(i!==void 0)t=bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ru(t)}var e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(n){return n.replace(e_,t_)}function t_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ld(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function n_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vi&&(e="SHADOWMAP_TYPE_VSM"),e}function i_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Es:case As:e="ENVMAP_TYPE_CUBE";break;case qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function r_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===As&&(e="ENVMAP_MODE_REFRACTION"),e}function s_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yd:e="ENVMAP_BLENDING_MULTIPLY";break;case mg:e="ENVMAP_BLENDING_MIX";break;case gg:e="ENVMAP_BLENDING_ADD";break}return e}function o_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function a_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=n_(t),c=i_(t),u=r_(t),h=s_(t),d=o_(t),f=$y(t),g=jy(s),x=r.createProgram(),p,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),m.length>0&&(m+=`
`)):(p=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),m=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pr?"#define TONE_MAPPING":"",t.toneMapping!==pr?bt.tonemapping_pars_fragment:"",t.toneMapping!==pr?qy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Xy("linearToOutputTexel",t.outputColorSpace),Yy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),o=ru(o),o=Rd(o,t),o=Pd(o,t),a=ru(a),a=Rd(a,t),a=Pd(a,t),o=Id(o),a=Id(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=w+p+o,E=w+m+a,U=Td(r,r.VERTEX_SHADER,b),I=Td(r,r.FRAGMENT_SHADER,E);r.attachShader(x,U),r.attachShader(x,I),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(M){if(n.debug.checkShaderErrors){let Y=r.getProgramInfoLog(x).trim(),R=r.getShaderInfoLog(U).trim(),L=r.getShaderInfoLog(I).trim(),O=!0,z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,U,I);else{let se=Cd(r,U,"vertex"),ee=Cd(r,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+Y+`
`+se+`
`+ee)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(R===""||L==="")&&(z=!1);z&&(M.diagnostics={runnable:O,programLog:Y,vertexShader:{log:R,prefix:p},fragmentShader:{log:L,prefix:m}})}r.deleteShader(U),r.deleteShader(I),F=new Ss(r,x),q=Zy(r,x)}let F;this.getUniforms=function(){return F===void 0&&C(this),F};let q;this.getAttributes=function(){return q===void 0&&C(this),q};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,Vy)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=I,this}var l_=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ou(e),t.set(e,i)),i}},ou=class{constructor(e){this.id=l_++,this.code=e,this.usedTimes=0}};function c_(n,e,t,i,r,s,o){let a=new vo,l=new su,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.reverseDepthBuffer,f=r.vertexTextures,g=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,M,Y,R,L){let O=R.fog,z=L.geometry,se=_.isMeshStandardMaterial?R.environment:null,ee=(_.isMeshStandardMaterial?t:e).get(_.envMap||se),pe=ee&&ee.mapping===qa?ee.image.height:null,ue=x[_.type];_.precision!==null&&(g=r.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let Ce=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,re=Ce!==void 0?Ce.length:0,J=0;z.morphAttributes.position!==void 0&&(J=1),z.morphAttributes.normal!==void 0&&(J=2),z.morphAttributes.color!==void 0&&(J=3);let G,X,oe,he;if(ue){let Xt=Ai[ue];G=Xt.vertexShader,X=Xt.fragmentShader}else G=_.vertexShader,X=_.fragmentShader,l.update(_),oe=l.getVertexShaderID(_),he=l.getFragmentShaderID(_);let Te=n.getRenderTarget(),Ne=L.isInstancedMesh===!0,be=L.isBatchedMesh===!0,Oe=!!_.map,ke=!!_.matcap,k=!!ee,gt=!!_.aoMap,Me=!!_.lightMap,We=!!_.bumpMap,Le=!!_.normalMap,Ae=!!_.displacementMap,He=!!_.emissiveMap,D=!!_.metalnessMap,S=!!_.roughnessMap,ie=_.anisotropy>0,ge=_.clearcoat>0,xe=_.dispersion>0,ve=_.iridescence>0,Ye=_.sheen>0,Re=_.transmission>0,ze=ie&&!!_.anisotropyMap,mt=ge&&!!_.clearcoatMap,Se=ge&&!!_.clearcoatNormalMap,Ie=ge&&!!_.clearcoatRoughnessMap,nt=ve&&!!_.iridescenceMap,Qe=ve&&!!_.iridescenceThicknessMap,Fe=Ye&&!!_.sheenColorMap,vt=Ye&&!!_.sheenRoughnessMap,je=!!_.specularMap,St=!!_.specularColorMap,H=!!_.specularIntensityMap,me=Re&&!!_.transmissionMap,j=Re&&!!_.thicknessMap,ae=!!_.gradientMap,_e=!!_.alphaMap,De=_.alphaTest>0,ot=!!_.alphaHash,ut=!!_.extensions,It=pr;_.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(It=n.toneMapping);let pt={shaderID:ue,shaderType:_.type,shaderName:_.name,vertexShader:G,fragmentShader:X,defines:_.defines,customVertexShaderID:oe,customFragmentShaderID:he,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:be,batchingColor:be&&L._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&L.instanceColor!==null,instancingMorph:Ne&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:yr,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:ke,envMap:k,envMapMode:k&&ee.mapping,envMapCubeUVHeight:pe,aoMap:gt,lightMap:Me,bumpMap:We,normalMap:Le,displacementMap:f&&Ae,emissiveMap:He,normalMapObjectSpace:Le&&_.normalMapType===Ag,normalMapTangentSpace:Le&&_.normalMapType===of,metalnessMap:D,roughnessMap:S,anisotropy:ie,anisotropyMap:ze,clearcoat:ge,clearcoatMap:mt,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ie,dispersion:xe,iridescence:ve,iridescenceMap:nt,iridescenceThicknessMap:Qe,sheen:Ye,sheenColorMap:Fe,sheenRoughnessMap:vt,specularMap:je,specularColorMap:St,specularIntensityMap:H,transmission:Re,transmissionMap:me,thicknessMap:j,gradientMap:ae,opaque:_.transparent===!1&&_.blending===_s&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:De,alphaHash:ot,combine:_.combine,mapUv:Oe&&p(_.map.channel),aoMapUv:gt&&p(_.aoMap.channel),lightMapUv:Me&&p(_.lightMap.channel),bumpMapUv:We&&p(_.bumpMap.channel),normalMapUv:Le&&p(_.normalMap.channel),displacementMapUv:Ae&&p(_.displacementMap.channel),emissiveMapUv:He&&p(_.emissiveMap.channel),metalnessMapUv:D&&p(_.metalnessMap.channel),roughnessMapUv:S&&p(_.roughnessMap.channel),anisotropyMapUv:ze&&p(_.anisotropyMap.channel),clearcoatMapUv:mt&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:vt&&p(_.sheenRoughnessMap.channel),specularMapUv:je&&p(_.specularMap.channel),specularColorMapUv:St&&p(_.specularColorMap.channel),specularIntensityMapUv:H&&p(_.specularIntensityMap.channel),transmissionMapUv:me&&p(_.transmissionMap.channel),thicknessMapUv:j&&p(_.thicknessMap.channel),alphaMapUv:_e&&p(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Le||ie),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Oe||_e),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:d,skinning:L.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:J,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&Y.length>0,shadowMapType:n.shadowMap.type,toneMapping:It,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&Bt.getTransfer(_.map.colorSpace)===$t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Fn,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ut&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&_.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function w(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let Y in _.defines)M.push(Y),M.push(_.defines[Y]);return _.isRawShaderMaterial===!1&&(b(M,_),E(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function b(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function E(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),_.push(a.mask)}function U(_){let M=x[_.type],Y;if(M){let R=Ai[M];Y=Qg.clone(R.uniforms)}else Y=_.uniforms;return Y}function I(_,M){let Y;for(let R=0,L=u.length;R<L;R++){let O=u[R];if(O.cacheKey===M){Y=O,++Y.usedTimes;break}}return Y===void 0&&(Y=new a_(n,M,_,s),u.push(Y)),Y}function C(_){if(--_.usedTimes===0){let M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),_.destroy()}}function F(_){l.remove(_)}function q(){l.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:U,acquireProgram:I,releaseProgram:C,releaseShaderCache:F,programs:u,dispose:q}}function u_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function h_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Dd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ud(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,f,g,x,p){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},n[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),e++,m}function a(h,d,f,g,x,p){let m=o(h,d,f,g,x,p);f.transmission>0?i.push(m):f.transparent===!0?r.push(m):t.push(m)}function l(h,d,f,g,x,p){let m=o(h,d,f,g,x,p);f.transmission>0?i.unshift(m):f.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||h_),i.length>1&&i.sort(d||Dd),r.length>1&&r.sort(d||Dd)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function d_(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Ud,n.set(i,[o])):r>=s.length?(o=new Ud,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function f_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new Et};break;case"SpotLight":t={position:new $,direction:new $,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function p_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var m_=0;function g_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function v_(n){let e=new f_,t=p_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);let r=new $,s=new Yt,o=new Yt;function a(c){let u=0,h=0,d=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,w=0,b=0,E=0,U=0,I=0,C=0;c.sort(g_);for(let q=0,_=c.length;q<_;q++){let M=c[q],Y=M.color,R=M.intensity,L=M.distance,O=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=Y.r*R,h+=Y.g*R,d+=Y.b*R;else if(M.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(M.sh.coefficients[z],R);C++}else if(M.isDirectionalLight){let z=e.get(M);if(z.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let se=M.shadow,ee=t.get(M);ee.shadowIntensity=se.intensity,ee.shadowBias=se.bias,ee.shadowNormalBias=se.normalBias,ee.shadowRadius=se.radius,ee.shadowMapSize=se.mapSize,i.directionalShadow[f]=ee,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=M.shadow.matrix,w++}i.directional[f]=z,f++}else if(M.isSpotLight){let z=e.get(M);z.position.setFromMatrixPosition(M.matrixWorld),z.color.copy(Y).multiplyScalar(R),z.distance=L,z.coneCos=Math.cos(M.angle),z.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),z.decay=M.decay,i.spot[x]=z;let se=M.shadow;if(M.map&&(i.spotLightMap[U]=M.map,U++,se.updateMatrices(M),M.castShadow&&I++),i.spotLightMatrix[x]=se.matrix,M.castShadow){let ee=t.get(M);ee.shadowIntensity=se.intensity,ee.shadowBias=se.bias,ee.shadowNormalBias=se.normalBias,ee.shadowRadius=se.radius,ee.shadowMapSize=se.mapSize,i.spotShadow[x]=ee,i.spotShadowMap[x]=O,E++}x++}else if(M.isRectAreaLight){let z=e.get(M);z.color.copy(Y).multiplyScalar(R),z.halfWidth.set(M.width*.5,0,0),z.halfHeight.set(0,M.height*.5,0),i.rectArea[p]=z,p++}else if(M.isPointLight){let z=e.get(M);if(z.color.copy(M.color).multiplyScalar(M.intensity),z.distance=M.distance,z.decay=M.decay,M.castShadow){let se=M.shadow,ee=t.get(M);ee.shadowIntensity=se.intensity,ee.shadowBias=se.bias,ee.shadowNormalBias=se.normalBias,ee.shadowRadius=se.radius,ee.shadowMapSize=se.mapSize,ee.shadowCameraNear=se.camera.near,ee.shadowCameraFar=se.camera.far,i.pointShadow[g]=ee,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=M.shadow.matrix,b++}i.point[g]=z,g++}else if(M.isHemisphereLight){let z=e.get(M);z.skyColor.copy(M.color).multiplyScalar(R),z.groundColor.copy(M.groundColor).multiplyScalar(R),i.hemi[m]=z,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xe.LTC_FLOAT_1,i.rectAreaLTC2=Xe.LTC_FLOAT_2):(i.rectAreaLTC1=Xe.LTC_HALF_1,i.rectAreaLTC2=Xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let F=i.hash;(F.directionalLength!==f||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==p||F.hemiLength!==m||F.numDirectionalShadows!==w||F.numPointShadows!==b||F.numSpotShadows!==E||F.numSpotMaps!==U||F.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=E+U-I,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,F.directionalLength=f,F.pointLength=g,F.spotLength=x,F.rectAreaLength=p,F.hemiLength=m,F.numDirectionalShadows=w,F.numPointShadows=b,F.numSpotShadows=E,F.numSpotMaps=U,F.numLightProbes=C,i.version=m_++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let b=c[m];if(b.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),h++}else if(b.isSpotLight){let E=i.spot[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(b.isRectAreaLight){let E=i.rectArea[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(b.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let E=i.hemi[x];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Nd(n){let e=new v_(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function x_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Nd(n),e.set(r,[a])):s>=o.length?(a=new Nd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var au=class extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lu=class extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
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
}`;function b_(n,e,t){let i=new xo,r=new Rt,s=new Rt,o=new Ht,a=new au({depthPacking:Eg}),l=new lu,c={},u=t.maxTextureSize,h={[mr]:Rn,[Rn]:mr,[Fn]:Fn},d=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:y_,fragmentShader:__}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new In;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qd;let m=this.type;this.render=function(I,C,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;let q=n.getRenderTarget(),_=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(fr),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let R=m!==Vi&&this.type===Vi,L=m===Vi&&this.type!==Vi;for(let O=0,z=I.length;O<z;O++){let se=I[O],ee=se.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;r.copy(ee.mapSize);let pe=ee.getFrameExtents();if(r.multiply(pe),s.copy(ee.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/pe.x),r.x=s.x*pe.x,ee.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/pe.y),r.y=s.y*pe.y,ee.mapSize.y=s.y)),ee.map===null||R===!0||L===!0){let Ce=this.type!==Vi?{minFilter:si,magFilter:si}:{};ee.map!==null&&ee.map.dispose(),ee.map=new $i(r.x,r.y,Ce),ee.map.texture.name=se.name+".shadowMap",ee.camera.updateProjectionMatrix()}n.setRenderTarget(ee.map),n.clear();let ue=ee.getViewportCount();for(let Ce=0;Ce<ue;Ce++){let re=ee.getViewport(Ce);o.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),Y.viewport(o),ee.updateMatrices(se,Ce),i=ee.getFrustum(),E(C,F,ee.camera,se,this.type)}ee.isPointLightShadow!==!0&&this.type===Vi&&w(ee,F),ee.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(q,_,M)};function w(I,C){let F=e.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new $i(r.x,r.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(C,null,F,d,x,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(C,null,F,f,x,null)}function b(I,C,F,q){let _=null,M=F.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(M!==void 0)_=M;else if(_=F.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Y=_.uuid,R=C.uuid,L=c[Y];L===void 0&&(L={},c[Y]=L);let O=L[R];O===void 0&&(O=_.clone(),L[R]=O,C.addEventListener("dispose",U)),_=O}if(_.visible=C.visible,_.wireframe=C.wireframe,q===Vi?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:h[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,F.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let Y=n.properties.get(_);Y.light=F}return _}function E(I,C,F,q,_){if(I.visible===!1)return;if(I.layers.test(C.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&_===Vi)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,I.matrixWorld);let R=e.update(I),L=I.material;if(Array.isArray(L)){let O=R.groups;for(let z=0,se=O.length;z<se;z++){let ee=O[z],pe=L[ee.materialIndex];if(pe&&pe.visible){let ue=b(I,pe,q,_);I.onBeforeShadow(n,I,C,F,R,ue,ee),n.renderBufferDirect(F,null,R,ue,I,ee),I.onAfterShadow(n,I,C,F,R,ue,ee)}}}else if(L.visible){let O=b(I,L,q,_);I.onBeforeShadow(n,I,C,F,R,O,null),n.renderBufferDirect(F,null,R,O,I,null),I.onAfterShadow(n,I,C,F,R,O,null)}}let Y=I.children;for(let R=0,L=Y.length;R<L;R++)E(Y[R],C,F,q,_)}function U(I){I.target.removeEventListener("dispose",U);for(let F in c){let q=c[F],_=I.target.uuid;_ in q&&(q[_].dispose(),delete q[_])}}}var M_={[hc]:dc,[fc]:gc,[pc]:vc,[ws]:mc,[dc]:hc,[gc]:fc,[vc]:pc,[mc]:ws};function S_(n){function e(){let H=!1,me=new Ht,j=null,ae=new Ht(0,0,0,0);return{setMask:function(_e){j!==_e&&!H&&(n.colorMask(_e,_e,_e,_e),j=_e)},setLocked:function(_e){H=_e},setClear:function(_e,De,ot,ut,It){It===!0&&(_e*=ut,De*=ut,ot*=ut),me.set(_e,De,ot,ut),ae.equals(me)===!1&&(n.clearColor(_e,De,ot,ut),ae.copy(me))},reset:function(){H=!1,j=null,ae.set(-1,0,0,0)}}}function t(){let H=!1,me=!1,j=null,ae=null,_e=null;return{setReversed:function(De){me=De},setTest:function(De){De?oe(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(De){j!==De&&!H&&(n.depthMask(De),j=De)},setFunc:function(De){if(me&&(De=M_[De]),ae!==De){switch(De){case hc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case fc:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case pc:n.depthFunc(n.EQUAL);break;case mc:n.depthFunc(n.GEQUAL);break;case gc:n.depthFunc(n.GREATER);break;case vc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=De}},setLocked:function(De){H=De},setClear:function(De){_e!==De&&(n.clearDepth(De),_e=De)},reset:function(){H=!1,j=null,ae=null,_e=null}}}function i(){let H=!1,me=null,j=null,ae=null,_e=null,De=null,ot=null,ut=null,It=null;return{setTest:function(pt){H||(pt?oe(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(pt){me!==pt&&!H&&(n.stencilMask(pt),me=pt)},setFunc:function(pt,Xt,xn){(j!==pt||ae!==Xt||_e!==xn)&&(n.stencilFunc(pt,Xt,xn),j=pt,ae=Xt,_e=xn)},setOp:function(pt,Xt,xn){(De!==pt||ot!==Xt||ut!==xn)&&(n.stencilOp(pt,Xt,xn),De=pt,ot=Xt,ut=xn)},setLocked:function(pt){H=pt},setClear:function(pt){It!==pt&&(n.clearStencil(pt),It=pt)},reset:function(){H=!1,me=null,j=null,ae=null,_e=null,De=null,ot=null,ut=null,It=null}}}let r=new e,s=new t,o=new i,a=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,d=[],f=null,g=!1,x=null,p=null,m=null,w=null,b=null,E=null,U=null,I=new Et(0,0,0),C=0,F=!1,q=null,_=null,M=null,Y=null,R=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,z=0,se=n.getParameter(n.VERSION);se.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(se)[1]),O=z>=1):se.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),O=z>=2);let ee=null,pe={},ue=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),re=new Ht().fromArray(ue),J=new Ht().fromArray(Ce);function G(H,me,j,ae){let _e=new Uint8Array(4),De=n.createTexture();n.bindTexture(H,De),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ot=0;ot<j;ot++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(me+ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return De}let X={};X[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),s.setFunc(ws),Me(!1),We(Vh),oe(n.CULL_FACE),k(fr);function oe(H){c[H]!==!0&&(n.enable(H),c[H]=!0)}function he(H){c[H]!==!1&&(n.disable(H),c[H]=!1)}function Te(H,me){return u[H]!==me?(n.bindFramebuffer(H,me),u[H]=me,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=me),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=me),!0):!1}function Ne(H,me){let j=d,ae=!1;if(H){j=h.get(me),j===void 0&&(j=[],h.set(me,j));let _e=H.textures;if(j.length!==_e.length||j[0]!==n.COLOR_ATTACHMENT0){for(let De=0,ot=_e.length;De<ot;De++)j[De]=n.COLOR_ATTACHMENT0+De;j.length=_e.length,ae=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,ae=!0);ae&&n.drawBuffers(j)}function be(H){return f!==H?(n.useProgram(H),f=H,!0):!1}let Oe={[zr]:n.FUNC_ADD,[Km]:n.FUNC_SUBTRACT,[Qm]:n.FUNC_REVERSE_SUBTRACT};Oe[eg]=n.MIN,Oe[tg]=n.MAX;let ke={[ng]:n.ZERO,[ig]:n.ONE,[rg]:n.SRC_COLOR,[cc]:n.SRC_ALPHA,[ug]:n.SRC_ALPHA_SATURATE,[lg]:n.DST_COLOR,[og]:n.DST_ALPHA,[sg]:n.ONE_MINUS_SRC_COLOR,[uc]:n.ONE_MINUS_SRC_ALPHA,[cg]:n.ONE_MINUS_DST_COLOR,[ag]:n.ONE_MINUS_DST_ALPHA,[hg]:n.CONSTANT_COLOR,[dg]:n.ONE_MINUS_CONSTANT_COLOR,[fg]:n.CONSTANT_ALPHA,[pg]:n.ONE_MINUS_CONSTANT_ALPHA};function k(H,me,j,ae,_e,De,ot,ut,It,pt){if(H===fr){g===!0&&(he(n.BLEND),g=!1);return}if(g===!1&&(oe(n.BLEND),g=!0),H!==Jm){if(H!==x||pt!==F){if((p!==zr||b!==zr)&&(n.blendEquation(n.FUNC_ADD),p=zr,b=zr),pt)switch(H){case _s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hh:n.blendFunc(n.ONE,n.ONE);break;case Gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}m=null,w=null,E=null,U=null,I.set(0,0,0),C=0,x=H,F=pt}return}_e=_e||me,De=De||j,ot=ot||ae,(me!==p||_e!==b)&&(n.blendEquationSeparate(Oe[me],Oe[_e]),p=me,b=_e),(j!==m||ae!==w||De!==E||ot!==U)&&(n.blendFuncSeparate(ke[j],ke[ae],ke[De],ke[ot]),m=j,w=ae,E=De,U=ot),(ut.equals(I)===!1||It!==C)&&(n.blendColor(ut.r,ut.g,ut.b,It),I.copy(ut),C=It),x=H,F=!1}function gt(H,me){H.side===Fn?he(n.CULL_FACE):oe(n.CULL_FACE);let j=H.side===Rn;me&&(j=!j),Me(j),H.blending===_s&&H.transparent===!1?k(fr):k(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),s.setFunc(H.depthFunc),s.setTest(H.depthTest),s.setMask(H.depthWrite),r.setMask(H.colorWrite);let ae=H.stencilWrite;o.setTest(ae),ae&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ae(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(H){q!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),q=H)}function We(H){H!==$m?(oe(n.CULL_FACE),H!==_&&(H===Vh?n.cullFace(n.BACK):H===jm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),_=H}function Le(H){H!==M&&(O&&n.lineWidth(H),M=H)}function Ae(H,me,j){H?(oe(n.POLYGON_OFFSET_FILL),(Y!==me||R!==j)&&(n.polygonOffset(me,j),Y=me,R=j)):he(n.POLYGON_OFFSET_FILL)}function He(H){H?oe(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function D(H){H===void 0&&(H=n.TEXTURE0+L-1),ee!==H&&(n.activeTexture(H),ee=H)}function S(H,me,j){j===void 0&&(ee===null?j=n.TEXTURE0+L-1:j=ee);let ae=pe[j];ae===void 0&&(ae={type:void 0,texture:void 0},pe[j]=ae),(ae.type!==H||ae.texture!==me)&&(ee!==j&&(n.activeTexture(j),ee=j),n.bindTexture(H,me||X[H]),ae.type=H,ae.texture=me)}function ie(){let H=pe[ee];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ge(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ye(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ze(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qe(H){re.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),re.copy(H))}function Fe(H){J.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),J.copy(H))}function vt(H,me){let j=l.get(me);j===void 0&&(j=new WeakMap,l.set(me,j));let ae=j.get(H);ae===void 0&&(ae=n.getUniformBlockIndex(me,H.name),j.set(H,ae))}function je(H,me){let ae=l.get(me).get(H);a.get(me)!==ae&&(n.uniformBlockBinding(me,ae,H.__bindingPointIndex),a.set(me,ae))}function St(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},ee=null,pe={},u={},h=new WeakMap,d=[],f=null,g=!1,x=null,p=null,m=null,w=null,b=null,E=null,U=null,I=new Et(0,0,0),C=0,F=!1,q=null,_=null,M=null,Y=null,R=null,re.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:oe,disable:he,bindFramebuffer:Te,drawBuffers:Ne,useProgram:be,setBlending:k,setMaterial:gt,setFlipSided:Me,setCullFace:We,setLineWidth:Le,setPolygonOffset:Ae,setScissorTest:He,activeTexture:D,bindTexture:S,unbindTexture:ie,compressedTexImage2D:ge,compressedTexImage3D:xe,texImage2D:Ie,texImage3D:nt,updateUBOMapping:vt,uniformBlockBinding:je,texStorage2D:mt,texStorage3D:Se,texSubImage2D:ve,texSubImage3D:Ye,compressedTexSubImage2D:Re,compressedTexSubImage3D:ze,scissor:Qe,viewport:Fe,reset:St}}function Fd(n,e,t,i){let r=w_(i);switch(t){case Kd:return n*e;case ef:return n*e;case tf:return n*e*2;case nf:return n*e/r.components*r.byteLength;case Pu:return n*e/r.components*r.byteLength;case rf:return n*e*2/r.components*r.byteLength;case Iu:return n*e*2/r.components*r.byteLength;case Qd:return n*e*3/r.components*r.byteLength;case gi:return n*e*4/r.components*r.byteLength;case Lu:return n*e*4/r.components*r.byteLength;case xa:case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _a:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:case Ec:return Math.max(n,16)*Math.max(e,8)/4;case Mc:case wc:return Math.max(n,8)*Math.max(e,8)/2;case Ac:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ma:case Gc:case Wc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sf:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qc:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w_(n){switch(n){case Yi:case jd:return{byteLength:1,components:1};case mo:case Zd:case So:return{byteLength:2,components:1};case Cu:case Ru:return{byteLength:2,components:4};case Gr:case Tu:case Xi:return{byteLength:4,components:1};case Jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function E_(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,S){return f?new OffscreenCanvas(D,S):Ra("canvas")}function x(D,S,ie){let ge=1,xe=He(D);if((xe.width>ie||xe.height>ie)&&(ge=ie/Math.max(xe.width,xe.height)),ge<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ve=Math.floor(ge*xe.width),Ye=Math.floor(ge*xe.height);h===void 0&&(h=g(ve,Ye));let Re=S?g(ve,Ye):h;return Re.width=ve,Re.height=Ye,Re.getContext("2d").drawImage(D,0,0,ve,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+ve+"x"+Ye+")."),Re}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),D;return D}function p(D){return D.generateMipmaps&&D.minFilter!==si&&D.minFilter!==mi}function m(D){n.generateMipmap(D)}function w(D,S,ie,ge,xe=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ve=S;if(S===n.RED&&(ie===n.FLOAT&&(ve=n.R32F),ie===n.HALF_FLOAT&&(ve=n.R16F),ie===n.UNSIGNED_BYTE&&(ve=n.R8)),S===n.RED_INTEGER&&(ie===n.UNSIGNED_BYTE&&(ve=n.R8UI),ie===n.UNSIGNED_SHORT&&(ve=n.R16UI),ie===n.UNSIGNED_INT&&(ve=n.R32UI),ie===n.BYTE&&(ve=n.R8I),ie===n.SHORT&&(ve=n.R16I),ie===n.INT&&(ve=n.R32I)),S===n.RG&&(ie===n.FLOAT&&(ve=n.RG32F),ie===n.HALF_FLOAT&&(ve=n.RG16F),ie===n.UNSIGNED_BYTE&&(ve=n.RG8)),S===n.RG_INTEGER&&(ie===n.UNSIGNED_BYTE&&(ve=n.RG8UI),ie===n.UNSIGNED_SHORT&&(ve=n.RG16UI),ie===n.UNSIGNED_INT&&(ve=n.RG32UI),ie===n.BYTE&&(ve=n.RG8I),ie===n.SHORT&&(ve=n.RG16I),ie===n.INT&&(ve=n.RG32I)),S===n.RGB_INTEGER&&(ie===n.UNSIGNED_BYTE&&(ve=n.RGB8UI),ie===n.UNSIGNED_SHORT&&(ve=n.RGB16UI),ie===n.UNSIGNED_INT&&(ve=n.RGB32UI),ie===n.BYTE&&(ve=n.RGB8I),ie===n.SHORT&&(ve=n.RGB16I),ie===n.INT&&(ve=n.RGB32I)),S===n.RGBA_INTEGER&&(ie===n.UNSIGNED_BYTE&&(ve=n.RGBA8UI),ie===n.UNSIGNED_SHORT&&(ve=n.RGBA16UI),ie===n.UNSIGNED_INT&&(ve=n.RGBA32UI),ie===n.BYTE&&(ve=n.RGBA8I),ie===n.SHORT&&(ve=n.RGBA16I),ie===n.INT&&(ve=n.RGBA32I)),S===n.RGB&&ie===n.UNSIGNED_INT_5_9_9_9_REV&&(ve=n.RGB9_E5),S===n.RGBA){let Ye=xe?Ea:Bt.getTransfer(ge);ie===n.FLOAT&&(ve=n.RGBA32F),ie===n.HALF_FLOAT&&(ve=n.RGBA16F),ie===n.UNSIGNED_BYTE&&(ve=Ye===$t?n.SRGB8_ALPHA8:n.RGBA8),ie===n.UNSIGNED_SHORT_4_4_4_4&&(ve=n.RGBA4),ie===n.UNSIGNED_SHORT_5_5_5_1&&(ve=n.RGB5_A1)}return(ve===n.R16F||ve===n.R32F||ve===n.RG16F||ve===n.RG32F||ve===n.RGBA16F||ve===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function b(D,S){let ie;return D?S===null||S===Gr||S===Ts?ie=n.DEPTH24_STENCIL8:S===Xi?ie=n.DEPTH32F_STENCIL8:S===mo&&(ie=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Gr||S===Ts?ie=n.DEPTH_COMPONENT24:S===Xi?ie=n.DEPTH_COMPONENT32F:S===mo&&(ie=n.DEPTH_COMPONENT16),ie}function E(D,S){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==si&&D.minFilter!==mi?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function U(D){let S=D.target;S.removeEventListener("dispose",U),C(S),S.isVideoTexture&&u.delete(S)}function I(D){let S=D.target;S.removeEventListener("dispose",I),q(S)}function C(D){let S=i.get(D);if(S.__webglInit===void 0)return;let ie=D.source,ge=d.get(ie);if(ge){let xe=ge[S.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&F(D),Object.keys(ge).length===0&&d.delete(ie)}i.remove(D)}function F(D){let S=i.get(D);n.deleteTexture(S.__webglTexture);let ie=D.source,ge=d.get(ie);delete ge[S.__cacheKey],o.memory.textures--}function q(D){let S=i.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(S.__webglFramebuffer[ge]))for(let xe=0;xe<S.__webglFramebuffer[ge].length;xe++)n.deleteFramebuffer(S.__webglFramebuffer[ge][xe]);else n.deleteFramebuffer(S.__webglFramebuffer[ge]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ge])}else{if(Array.isArray(S.__webglFramebuffer))for(let ge=0;ge<S.__webglFramebuffer.length;ge++)n.deleteFramebuffer(S.__webglFramebuffer[ge]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ge=0;ge<S.__webglColorRenderbuffer.length;ge++)S.__webglColorRenderbuffer[ge]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ge]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ie=D.textures;for(let ge=0,xe=ie.length;ge<xe;ge++){let ve=i.get(ie[ge]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(ie[ge])}i.remove(D)}let _=0;function M(){_=0}function Y(){let D=_;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),_+=1,D}function R(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function L(D,S){let ie=i.get(D);if(D.isVideoTexture&&Le(D),D.isRenderTargetTexture===!1&&D.version>0&&ie.__version!==D.version){let ge=D.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(ie,D,S);return}}t.bindTexture(n.TEXTURE_2D,ie.__webglTexture,n.TEXTURE0+S)}function O(D,S){let ie=i.get(D);if(D.version>0&&ie.__version!==D.version){J(ie,D,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ie.__webglTexture,n.TEXTURE0+S)}function z(D,S){let ie=i.get(D);if(D.version>0&&ie.__version!==D.version){J(ie,D,S);return}t.bindTexture(n.TEXTURE_3D,ie.__webglTexture,n.TEXTURE0+S)}function se(D,S){let ie=i.get(D);if(D.version>0&&ie.__version!==D.version){G(ie,D,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture,n.TEXTURE0+S)}let ee={[_c]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[bc]:n.MIRRORED_REPEAT},pe={[si]:n.NEAREST,[Sg]:n.NEAREST_MIPMAP_NEAREST,[Yo]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[Rl]:n.LINEAR_MIPMAP_NEAREST,[Hr]:n.LINEAR_MIPMAP_LINEAR},ue={[Tg]:n.NEVER,[Dg]:n.ALWAYS,[Cg]:n.LESS,[af]:n.LEQUAL,[Rg]:n.EQUAL,[Lg]:n.GEQUAL,[Pg]:n.GREATER,[Ig]:n.NOTEQUAL};function Ce(D,S){if(S.type===Xi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===mi||S.magFilter===Rl||S.magFilter===Yo||S.magFilter===Hr||S.minFilter===mi||S.minFilter===Rl||S.minFilter===Yo||S.minFilter===Hr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,ee[S.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,ee[S.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,ee[S.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,pe[S.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,pe[S.minFilter]),S.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ue[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===si||S.minFilter!==Yo&&S.minFilter!==Hr||S.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function re(D,S){let ie=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",U));let ge=S.source,xe=d.get(ge);xe===void 0&&(xe={},d.set(ge,xe));let ve=R(S);if(ve!==D.__cacheKey){xe[ve]===void 0&&(xe[ve]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),xe[ve].usedTimes++;let Ye=xe[D.__cacheKey];Ye!==void 0&&(xe[D.__cacheKey].usedTimes--,Ye.usedTimes===0&&F(S)),D.__cacheKey=ve,D.__webglTexture=xe[ve].texture}return ie}function J(D,S,ie){let ge=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ge=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ge=n.TEXTURE_3D);let xe=re(D,S),ve=S.source;t.bindTexture(ge,D.__webglTexture,n.TEXTURE0+ie);let Ye=i.get(ve);if(ve.version!==Ye.__version||xe===!0){t.activeTexture(n.TEXTURE0+ie);let Re=Bt.getPrimaries(Bt.workingColorSpace),ze=S.colorSpace===dr?null:Bt.getPrimaries(S.colorSpace),mt=S.colorSpace===dr||Re===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Se=x(S.image,!1,r.maxTextureSize);Se=Ae(S,Se);let Ie=s.convert(S.format,S.colorSpace),nt=s.convert(S.type),Qe=w(S.internalFormat,Ie,nt,S.colorSpace,S.isVideoTexture);Ce(ge,S);let Fe,vt=S.mipmaps,je=S.isVideoTexture!==!0,St=Ye.__version===void 0||xe===!0,H=ve.dataReady,me=E(S,Se);if(S.isDepthTexture)Qe=b(S.format===Cs,S.type),St&&(je?t.texStorage2D(n.TEXTURE_2D,1,Qe,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,Qe,Se.width,Se.height,0,Ie,nt,null));else if(S.isDataTexture)if(vt.length>0){je&&St&&t.texStorage2D(n.TEXTURE_2D,me,Qe,vt[0].width,vt[0].height);for(let j=0,ae=vt.length;j<ae;j++)Fe=vt[j],je?H&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Fe.width,Fe.height,Ie,nt,Fe.data):t.texImage2D(n.TEXTURE_2D,j,Qe,Fe.width,Fe.height,0,Ie,nt,Fe.data);S.generateMipmaps=!1}else je?(St&&t.texStorage2D(n.TEXTURE_2D,me,Qe,Se.width,Se.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se.width,Se.height,Ie,nt,Se.data)):t.texImage2D(n.TEXTURE_2D,0,Qe,Se.width,Se.height,0,Ie,nt,Se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){je&&St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Qe,vt[0].width,vt[0].height,Se.depth);for(let j=0,ae=vt.length;j<ae;j++)if(Fe=vt[j],S.format!==gi)if(Ie!==null)if(je){if(H)if(S.layerUpdates.size>0){let _e=Fd(Fe.width,Fe.height,S.format,S.type);for(let De of S.layerUpdates){let ot=Fe.data.subarray(De*_e/Fe.data.BYTES_PER_ELEMENT,(De+1)*_e/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,De,Fe.width,Fe.height,1,Ie,ot,0,0)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Fe.width,Fe.height,Se.depth,Ie,Fe.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Qe,Fe.width,Fe.height,Se.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Fe.width,Fe.height,Se.depth,Ie,nt,Fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,Qe,Fe.width,Fe.height,Se.depth,0,Ie,nt,Fe.data)}else{je&&St&&t.texStorage2D(n.TEXTURE_2D,me,Qe,vt[0].width,vt[0].height);for(let j=0,ae=vt.length;j<ae;j++)Fe=vt[j],S.format!==gi?Ie!==null?je?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,Fe.width,Fe.height,Ie,Fe.data):t.compressedTexImage2D(n.TEXTURE_2D,j,Qe,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?H&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Fe.width,Fe.height,Ie,nt,Fe.data):t.texImage2D(n.TEXTURE_2D,j,Qe,Fe.width,Fe.height,0,Ie,nt,Fe.data)}else if(S.isDataArrayTexture)if(je){if(St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Qe,Se.width,Se.height,Se.depth),H)if(S.layerUpdates.size>0){let j=Fd(Se.width,Se.height,S.format,S.type);for(let ae of S.layerUpdates){let _e=Se.data.subarray(ae*j/Se.data.BYTES_PER_ELEMENT,(ae+1)*j/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,Se.width,Se.height,1,Ie,nt,_e)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ie,nt,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Qe,Se.width,Se.height,Se.depth,0,Ie,nt,Se.data);else if(S.isData3DTexture)je?(St&&t.texStorage3D(n.TEXTURE_3D,me,Qe,Se.width,Se.height,Se.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ie,nt,Se.data)):t.texImage3D(n.TEXTURE_3D,0,Qe,Se.width,Se.height,Se.depth,0,Ie,nt,Se.data);else if(S.isFramebufferTexture){if(St)if(je)t.texStorage2D(n.TEXTURE_2D,me,Qe,Se.width,Se.height);else{let j=Se.width,ae=Se.height;for(let _e=0;_e<me;_e++)t.texImage2D(n.TEXTURE_2D,_e,Qe,j,ae,0,Ie,nt,null),j>>=1,ae>>=1}}else if(vt.length>0){if(je&&St){let j=He(vt[0]);t.texStorage2D(n.TEXTURE_2D,me,Qe,j.width,j.height)}for(let j=0,ae=vt.length;j<ae;j++)Fe=vt[j],je?H&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Ie,nt,Fe):t.texImage2D(n.TEXTURE_2D,j,Qe,Ie,nt,Fe);S.generateMipmaps=!1}else if(je){if(St){let j=He(Se);t.texStorage2D(n.TEXTURE_2D,me,Qe,j.width,j.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ie,nt,Se)}else t.texImage2D(n.TEXTURE_2D,0,Qe,Ie,nt,Se);p(S)&&m(ge),Ye.__version=ve.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function G(D,S,ie){if(S.image.length!==6)return;let ge=re(D,S),xe=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+ie);let ve=i.get(xe);if(xe.version!==ve.__version||ge===!0){t.activeTexture(n.TEXTURE0+ie);let Ye=Bt.getPrimaries(Bt.workingColorSpace),Re=S.colorSpace===dr?null:Bt.getPrimaries(S.colorSpace),ze=S.colorSpace===dr||Ye===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let mt=S.isCompressedTexture||S.image[0].isCompressedTexture,Se=S.image[0]&&S.image[0].isDataTexture,Ie=[];for(let ae=0;ae<6;ae++)!mt&&!Se?Ie[ae]=x(S.image[ae],!0,r.maxCubemapSize):Ie[ae]=Se?S.image[ae].image:S.image[ae],Ie[ae]=Ae(S,Ie[ae]);let nt=Ie[0],Qe=s.convert(S.format,S.colorSpace),Fe=s.convert(S.type),vt=w(S.internalFormat,Qe,Fe,S.colorSpace),je=S.isVideoTexture!==!0,St=ve.__version===void 0||ge===!0,H=xe.dataReady,me=E(S,nt);Ce(n.TEXTURE_CUBE_MAP,S);let j;if(mt){je&&St&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,vt,nt.width,nt.height);for(let ae=0;ae<6;ae++){j=Ie[ae].mipmaps;for(let _e=0;_e<j.length;_e++){let De=j[_e];S.format!==gi?Qe!==null?je?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e,0,0,De.width,De.height,Qe,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e,vt,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e,0,0,De.width,De.height,Qe,Fe,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e,vt,De.width,De.height,0,Qe,Fe,De.data)}}}else{if(j=S.mipmaps,je&&St){j.length>0&&me++;let ae=He(Ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,vt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Se){je?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ie[ae].width,Ie[ae].height,Qe,Fe,Ie[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,vt,Ie[ae].width,Ie[ae].height,0,Qe,Fe,Ie[ae].data);for(let _e=0;_e<j.length;_e++){let ot=j[_e].image[ae].image;je?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e+1,0,0,ot.width,ot.height,Qe,Fe,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e+1,vt,ot.width,ot.height,0,Qe,Fe,ot.data)}}else{je?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Qe,Fe,Ie[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,vt,Qe,Fe,Ie[ae]);for(let _e=0;_e<j.length;_e++){let De=j[_e];je?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e+1,0,0,Qe,Fe,De.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e+1,vt,Qe,Fe,De.image[ae])}}}p(S)&&m(n.TEXTURE_CUBE_MAP),ve.__version=xe.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function X(D,S,ie,ge,xe,ve){let Ye=s.convert(ie.format,ie.colorSpace),Re=s.convert(ie.type),ze=w(ie.internalFormat,Ye,Re,ie.colorSpace);if(!i.get(S).__hasExternalTextures){let Se=Math.max(1,S.width>>ve),Ie=Math.max(1,S.height>>ve);xe===n.TEXTURE_3D||xe===n.TEXTURE_2D_ARRAY?t.texImage3D(xe,ve,ze,Se,Ie,S.depth,0,Ye,Re,null):t.texImage2D(xe,ve,ze,Se,Ie,0,Ye,Re,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),We(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,xe,i.get(ie).__webglTexture,0,Me(S)):(xe===n.TEXTURE_2D||xe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ge,xe,i.get(ie).__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(D,S,ie){if(n.bindRenderbuffer(n.RENDERBUFFER,D),S.depthBuffer){let ge=S.depthTexture,xe=ge&&ge.isDepthTexture?ge.type:null,ve=b(S.stencilBuffer,xe),Ye=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=Me(S);We(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,ve,S.width,S.height):ie?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,ve,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ve,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ye,n.RENDERBUFFER,D)}else{let ge=S.textures;for(let xe=0;xe<ge.length;xe++){let ve=ge[xe],Ye=s.convert(ve.format,ve.colorSpace),Re=s.convert(ve.type),ze=w(ve.internalFormat,Ye,Re,ve.colorSpace),mt=Me(S);ie&&We(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,ze,S.width,S.height):We(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,ze,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ze,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),L(S.depthTexture,0);let ge=i.get(S.depthTexture).__webglTexture,xe=Me(S);if(S.depthTexture.format===bs)We(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0);else if(S.depthTexture.format===Cs)We(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Te(D){let S=i.get(D),ie=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let ge=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ge){let xe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ge.removeEventListener("dispose",xe)};ge.addEventListener("dispose",xe),S.__depthDisposeCallback=xe}S.__boundDepthTexture=ge}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");he(S.__webglFramebuffer,D)}else if(ie){S.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ge]),S.__webglDepthbuffer[ge]===void 0)S.__webglDepthbuffer[ge]=n.createRenderbuffer(),oe(S.__webglDepthbuffer[ge],D,!1);else{let xe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=S.__webglDepthbuffer[ge];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,ve)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),oe(S.__webglDepthbuffer,D,!1);else{let ge=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(D,S,ie){let ge=i.get(D);S!==void 0&&X(ge.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ie!==void 0&&Te(D)}function be(D){let S=D.texture,ie=i.get(D),ge=i.get(S);D.addEventListener("dispose",I);let xe=D.textures,ve=D.isWebGLCubeRenderTarget===!0,Ye=xe.length>1;if(Ye||(ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture()),ge.__version=S.version,o.memory.textures++),ve){ie.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(S.mipmaps&&S.mipmaps.length>0){ie.__webglFramebuffer[Re]=[];for(let ze=0;ze<S.mipmaps.length;ze++)ie.__webglFramebuffer[Re][ze]=n.createFramebuffer()}else ie.__webglFramebuffer[Re]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Re=0;Re<S.mipmaps.length;Re++)ie.__webglFramebuffer[Re]=n.createFramebuffer()}else ie.__webglFramebuffer=n.createFramebuffer();if(Ye)for(let Re=0,ze=xe.length;Re<ze;Re++){let mt=i.get(xe[Re]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&We(D)===!1){ie.__webglMultisampledFramebuffer=n.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Re=0;Re<xe.length;Re++){let ze=xe[Re];ie.__webglColorRenderbuffer[Re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ie.__webglColorRenderbuffer[Re]);let mt=s.convert(ze.format,ze.colorSpace),Se=s.convert(ze.type),Ie=w(ze.internalFormat,mt,Se,ze.colorSpace,D.isXRRenderTarget===!0),nt=Me(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,Ie,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,ie.__webglColorRenderbuffer[Re])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(ie.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(ie.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,ge.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,S);for(let Re=0;Re<6;Re++)if(S.mipmaps&&S.mipmaps.length>0)for(let ze=0;ze<S.mipmaps.length;ze++)X(ie.__webglFramebuffer[Re][ze],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze);else X(ie.__webglFramebuffer[Re],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);p(S)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Re=0,ze=xe.length;Re<ze;Re++){let mt=xe[Re],Se=i.get(mt);t.bindTexture(n.TEXTURE_2D,Se.__webglTexture),Ce(n.TEXTURE_2D,mt),X(ie.__webglFramebuffer,D,mt,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,0),p(mt)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Re=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Re=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Re,ge.__webglTexture),Ce(Re,S),S.mipmaps&&S.mipmaps.length>0)for(let ze=0;ze<S.mipmaps.length;ze++)X(ie.__webglFramebuffer[ze],D,S,n.COLOR_ATTACHMENT0,Re,ze);else X(ie.__webglFramebuffer,D,S,n.COLOR_ATTACHMENT0,Re,0);p(S)&&m(Re),t.unbindTexture()}D.depthBuffer&&Te(D)}function Oe(D){let S=D.textures;for(let ie=0,ge=S.length;ie<ge;ie++){let xe=S[ie];if(p(xe)){let ve=D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ye=i.get(xe).__webglTexture;t.bindTexture(ve,Ye),m(ve),t.unbindTexture()}}}let ke=[],k=[];function gt(D){if(D.samples>0){if(We(D)===!1){let S=D.textures,ie=D.width,ge=D.height,xe=n.COLOR_BUFFER_BIT,ve=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ye=i.get(D),Re=S.length>1;if(Re)for(let ze=0;ze<S.length;ze++)t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let ze=0;ze<S.length;ze++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(xe|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(xe|=n.STENCIL_BUFFER_BIT)),Re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[ze]);let mt=i.get(S[ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,ie,ge,0,0,ie,ge,xe,n.NEAREST),l===!0&&(ke.length=0,k.length=0,ke.push(n.COLOR_ATTACHMENT0+ze),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ke.push(ve),k.push(ve),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Re)for(let ze=0;ze<S.length;ze++){t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[ze]);let mt=i.get(S[ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,mt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let S=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Me(D){return Math.min(r.maxSamples,D.samples)}function We(D){let S=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Le(D){let S=o.render.frame;u.get(D)!==S&&(u.set(D,S),D.update())}function Ae(D,S){let ie=D.colorSpace,ge=D.format,xe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ie!==yr&&ie!==dr&&(Bt.getTransfer(ie)===$t?(ge!==gi||xe!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),S}function He(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=M,this.setTexture2D=L,this.setTexture2DArray=O,this.setTexture3D=z,this.setTextureCube=se,this.rebindTextures=Ne,this.setupRenderTarget=be,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=X,this.useMultisampledRTT=We}function A_(n,e){function t(i,r=dr){let s,o=Bt.getTransfer(r);if(i===Yi)return n.UNSIGNED_BYTE;if(i===Cu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jd)return n.BYTE;if(i===Zd)return n.SHORT;if(i===mo)return n.UNSIGNED_SHORT;if(i===Tu)return n.INT;if(i===Gr)return n.UNSIGNED_INT;if(i===Xi)return n.FLOAT;if(i===So)return n.HALF_FLOAT;if(i===Kd)return n.ALPHA;if(i===Qd)return n.RGB;if(i===gi)return n.RGBA;if(i===ef)return n.LUMINANCE;if(i===tf)return n.LUMINANCE_ALPHA;if(i===bs)return n.DEPTH_COMPONENT;if(i===Cs)return n.DEPTH_STENCIL;if(i===nf)return n.RED;if(i===Pu)return n.RED_INTEGER;if(i===rf)return n.RG;if(i===Iu)return n.RG_INTEGER;if(i===Lu)return n.RGBA_INTEGER;if(i===xa||i===ya||i===_a||i===ba)if(o===$t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===Sc||i===wc||i===Ec)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Tc||i===Cc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ac||i===Tc)return o===$t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Cc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===kc||i===zc||i===Vc||i===Hc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Rc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ic)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ma||i===Gc||i===Wc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ma)return o===$t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sf||i===Xc||i===qc||i===Yc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ma)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var cu=class extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ti=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},T_={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ti;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Kn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ri({vertexShader:C_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new Is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends gr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=new uu,p=t.getContextAttributes(),m=null,w=null,b=[],E=[],U=new Rt,I=null,C=new Hn;C.layers.enable(1),C.viewport=new Ht;let F=new Hn;F.layers.enable(2),F.viewport=new Ht;let q=[C,F],_=new cu;_.layers.enable(1),_.layers.enable(2);let M=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let X=b[G];return X===void 0&&(X=new po,b[G]=X),X.getTargetRaySpace()},this.getControllerGrip=function(G){let X=b[G];return X===void 0&&(X=new po,b[G]=X),X.getGripSpace()},this.getHand=function(G){let X=b[G];return X===void 0&&(X=new po,b[G]=X),X.getHandSpace()};function R(G){let X=E.indexOf(G.inputSource);if(X===-1)return;let oe=b[X];oe!==void 0&&(oe.update(G.inputSource,G.frame,c||o),oe.dispatchEvent({type:G.type,data:G.inputSource}))}function L(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",O);for(let G=0;G<b.length;G++){let X=E[G];X!==null&&(E[G]=null,b[G].disconnect(X))}M=null,Y=null,x.reset(),e.setRenderTarget(m),f=null,d=null,h=null,r=null,w=null,J.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",L),r.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(U),r.renderState.layers===void 0){let X={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,X),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new $i(f.framebufferWidth,f.framebufferHeight,{format:gi,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let X=null,oe=null,he=null;p.depth&&(he=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=p.stencil?Cs:bs,oe=p.stencil?Ts:Gr);let Te={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(Te),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new $i(d.textureWidth,d.textureHeight,{format:gi,type:Yi,depthTexture:new Fa(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),J.setContext(r),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(G){for(let X=0;X<G.removed.length;X++){let oe=G.removed[X],he=E.indexOf(oe);he>=0&&(E[he]=null,b[he].disconnect(oe))}for(let X=0;X<G.added.length;X++){let oe=G.added[X],he=E.indexOf(oe);if(he===-1){for(let Ne=0;Ne<b.length;Ne++)if(Ne>=E.length){E.push(oe),he=Ne;break}else if(E[Ne]===null){E[Ne]=oe,he=Ne;break}if(he===-1)break}let Te=b[he];Te&&Te.connect(oe)}}let z=new $,se=new $;function ee(G,X,oe){z.setFromMatrixPosition(X.matrixWorld),se.setFromMatrixPosition(oe.matrixWorld);let he=z.distanceTo(se),Te=X.projectionMatrix.elements,Ne=oe.projectionMatrix.elements,be=Te[14]/(Te[10]-1),Oe=Te[14]/(Te[10]+1),ke=(Te[9]+1)/Te[5],k=(Te[9]-1)/Te[5],gt=(Te[8]-1)/Te[0],Me=(Ne[8]+1)/Ne[0],We=be*gt,Le=be*Me,Ae=he/(-gt+Me),He=Ae*-gt;if(X.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(He),G.translateZ(Ae),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Te[10]===-1)G.projectionMatrix.copy(X.projectionMatrix),G.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let D=be+Ae,S=Oe+Ae,ie=We-He,ge=Le+(he-He),xe=ke*Oe/S*D,ve=k*Oe/S*D;G.projectionMatrix.makePerspective(ie,ge,xe,ve,D,S),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function pe(G,X){X===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(X.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let X=G.near,oe=G.far;x.texture!==null&&(x.depthNear>0&&(X=x.depthNear),x.depthFar>0&&(oe=x.depthFar)),_.near=F.near=C.near=X,_.far=F.far=C.far=oe,(M!==_.near||Y!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,Y=_.far);let he=G.parent,Te=_.cameras;pe(_,he);for(let Ne=0;Ne<Te.length;Ne++)pe(Te[Ne],he);Te.length===2?ee(_,C,F):_.projectionMatrix.copy(C.projectionMatrix),ue(G,_,he)};function ue(G,X,oe){oe===null?G.matrix.copy(X.matrixWorld):(G.matrix.copy(oe.matrixWorld),G.matrix.invert(),G.matrix.multiply(X.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(X.projectionMatrix),G.projectionMatrixInverse.copy(X.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=jc*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let Ce=null;function re(G,X){if(u=X.getViewerPose(c||o),g=X,u!==null){let oe=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let he=!1;oe.length!==_.cameras.length&&(_.cameras.length=0,he=!0);for(let Ne=0;Ne<oe.length;Ne++){let be=oe[Ne],Oe=null;if(f!==null)Oe=f.getViewport(be);else{let k=h.getViewSubImage(d,be);Oe=k.viewport,Ne===0&&(e.setRenderTargetTextures(w,k.colorTexture,d.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(w))}let ke=q[Ne];ke===void 0&&(ke=new Hn,ke.layers.enable(Ne),ke.viewport=new Ht,q[Ne]=ke),ke.matrix.fromArray(be.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(be.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Ne===0&&(_.matrix.copy(ke.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),he===!0&&_.cameras.push(ke)}let Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let Ne=h.getDepthInformation(oe[0]);Ne&&Ne.isValid&&Ne.texture&&x.init(e,Ne,r.renderState)}}for(let oe=0;oe<b.length;oe++){let he=E[oe],Te=b[oe];he!==null&&Te!==void 0&&Te.update(he,X,c||o)}Ce&&Ce(G,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),g=null}let J=new hf;J.setAnimationLoop(re),this.setAnimationLoop=function(G){Ce=G},this.dispose=function(){}}},Br=new Ci,P_=new Yt;function I_(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,uf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,w,b,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,E)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,w,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=e.get(m),b=w.envMap,E=w.envMapRotation;b&&(p.envMap.value=b,Br.copy(E),Br.x*=-1,Br.y*=-1,Br.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),p.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(Br)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let w=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function L_(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let E=b.program;i.uniformBlockBinding(w,E)}function c(w,b){let E=r[w.id];E===void 0&&(g(w),E=u(w),r[w.id]=E,w.addEventListener("dispose",p));let U=b.program;i.updateUBOMapping(w,U);let I=e.render.frame;s[w.id]!==I&&(d(w),s[w.id]=I)}function u(w){let b=h();w.__bindingPointIndex=b;let E=n.createBuffer(),U=w.__size,I=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,U,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,E),E}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let b=r[w.id],E=w.uniforms,U=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let I=0,C=E.length;I<C;I++){let F=Array.isArray(E[I])?E[I]:[E[I]];for(let q=0,_=F.length;q<_;q++){let M=F[q];if(f(M,I,q,U)===!0){let Y=M.__offset,R=Array.isArray(M.value)?M.value:[M.value],L=0;for(let O=0;O<R.length;O++){let z=R[O],se=x(z);typeof z=="number"||typeof z=="boolean"?(M.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,Y+L,M.__data)):z.isMatrix3?(M.__data[0]=z.elements[0],M.__data[1]=z.elements[1],M.__data[2]=z.elements[2],M.__data[3]=0,M.__data[4]=z.elements[3],M.__data[5]=z.elements[4],M.__data[6]=z.elements[5],M.__data[7]=0,M.__data[8]=z.elements[6],M.__data[9]=z.elements[7],M.__data[10]=z.elements[8],M.__data[11]=0):(z.toArray(M.__data,L),L+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,b,E,U){let I=w.value,C=b+"_"+E;if(U[C]===void 0)return typeof I=="number"||typeof I=="boolean"?U[C]=I:U[C]=I.clone(),!0;{let F=U[C];if(typeof I=="number"||typeof I=="boolean"){if(F!==I)return U[C]=I,!0}else if(F.equals(I)===!1)return F.copy(I),!0}return!1}function g(w){let b=w.uniforms,E=0,U=16;for(let C=0,F=b.length;C<F;C++){let q=Array.isArray(b[C])?b[C]:[b[C]];for(let _=0,M=q.length;_<M;_++){let Y=q[_],R=Array.isArray(Y.value)?Y.value:[Y.value];for(let L=0,O=R.length;L<O;L++){let z=R[L],se=x(z),ee=E%U,pe=ee%se.boundary,ue=ee+pe;E+=pe,ue!==0&&U-ue<se.storage&&(E+=U-ue),Y.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=E,E+=se.storage}}}let I=E%U;return I>0&&(E+=U-I),w.__size=E,w.__cache={},this}function x(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function p(w){let b=w.target;b.removeEventListener("dispose",p);let E=o.indexOf(b.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function m(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Oa=class{constructor(e={}){let{canvas:t=Ng(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jn,this.toneMapping=pr,this.toneMappingExposure=1;let b=this,E=!1,U=0,I=0,C=null,F=-1,q=null,_=new Ht,M=new Ht,Y=null,R=new Et(0),L=0,O=t.width,z=t.height,se=1,ee=null,pe=null,ue=new Ht(0,0,O,z),Ce=new Ht(0,0,O,z),re=!1,J=new xo,G=!1,X=!1,oe=new Yt,he=new Yt,Te=new $,Ne=new Ht,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return C===null?se:1}let k=i;function gt(T,Z){return t.getContext(T,Z)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",De,!1),k===null){let Z="webgl2";if(k=gt(Z,T),k===null)throw gt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Me,We,Le,Ae,He,D,S,ie,ge,xe,ve,Ye,Re,ze,mt,Se,Ie,nt,Qe,Fe,vt,je,St,H;function me(){Me=new $x(k),Me.init(),je=new A_(k,Me),We=new Hx(k,Me,e,je),Le=new S_(k),We.reverseDepthBuffer&&Le.buffers.depth.setReversed(!0),Ae=new Jx(k),He=new u_,D=new E_(k,Me,Le,He,We,je,Ae),S=new Wx(b),ie=new Yx(b),ge=new r0(k),St=new zx(k,ge),xe=new jx(k,ge,Ae,St),ve=new Qx(k,xe,ge,Ae),Qe=new Kx(k,We,D),Se=new Gx(He),Ye=new c_(b,S,ie,Me,We,St,Se),Re=new I_(b,He),ze=new d_,mt=new x_(Me),nt=new kx(b,S,ie,Le,ve,d,l),Ie=new b_(b,ve,We),H=new L_(k,Ae,We,Le),Fe=new Vx(k,Me,Ae),vt=new Zx(k,Me,Ae),Ae.programs=Ye.programs,b.capabilities=We,b.extensions=Me,b.properties=He,b.renderLists=ze,b.shadowMap=Ie,b.state=Le,b.info=Ae}me();let j=new hu(b,k);this.xr=j,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=Me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(T){T!==void 0&&(se=T,this.setSize(O,z,!1))},this.getSize=function(T){return T.set(O,z)},this.setSize=function(T,Z,le=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,z=Z,t.width=Math.floor(T*se),t.height=Math.floor(Z*se),le===!0&&(t.style.width=T+"px",t.style.height=Z+"px"),this.setViewport(0,0,T,Z)},this.getDrawingBufferSize=function(T){return T.set(O*se,z*se).floor()},this.setDrawingBufferSize=function(T,Z,le){O=T,z=Z,se=le,t.width=Math.floor(T*le),t.height=Math.floor(Z*le),this.setViewport(0,0,T,Z)},this.getCurrentViewport=function(T){return T.copy(_)},this.getViewport=function(T){return T.copy(ue)},this.setViewport=function(T,Z,le,ce){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,Z,le,ce),Le.viewport(_.copy(ue).multiplyScalar(se).round())},this.getScissor=function(T){return T.copy(Ce)},this.setScissor=function(T,Z,le,ce){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,Z,le,ce),Le.scissor(M.copy(Ce).multiplyScalar(se).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(T){Le.setScissorTest(re=T)},this.setOpaqueSort=function(T){ee=T},this.setTransparentSort=function(T){pe=T},this.getClearColor=function(T){return T.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(T=!0,Z=!0,le=!0){let ce=0;if(T){let te=!1;if(C!==null){let Ue=C.texture.format;te=Ue===Lu||Ue===Iu||Ue===Pu}if(te){let Ue=C.texture.type,$e=Ue===Yi||Ue===Gr||Ue===mo||Ue===Ts||Ue===Cu||Ue===Ru,et=nt.getClearColor(),it=nt.getClearAlpha(),lt=et.r,dt=et.g,st=et.b;$e?(f[0]=lt,f[1]=dt,f[2]=st,f[3]=it,k.clearBufferuiv(k.COLOR,0,f)):(g[0]=lt,g[1]=dt,g[2]=st,g[3]=it,k.clearBufferiv(k.COLOR,0,g))}else ce|=k.COLOR_BUFFER_BIT}Z&&(ce|=k.DEPTH_BUFFER_BIT,k.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),le&&(ce|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ze.dispose(),mt.dispose(),He.dispose(),S.dispose(),ie.dispose(),ve.dispose(),St.dispose(),H.dispose(),Ye.dispose(),j.dispose(),j.removeEventListener("sessionstart",wn),j.removeEventListener("sessionend",ti),En.stop()};function ae(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=Ae.autoReset,Z=Ie.enabled,le=Ie.autoUpdate,ce=Ie.needsUpdate,te=Ie.type;me(),Ae.autoReset=T,Ie.enabled=Z,Ie.autoUpdate=le,Ie.needsUpdate=ce,Ie.type=te}function De(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ot(T){let Z=T.target;Z.removeEventListener("dispose",ot),ut(Z)}function ut(T){It(T),He.remove(T)}function It(T){let Z=He.get(T).programs;Z!==void 0&&(Z.forEach(function(le){Ye.releaseProgram(le)}),T.isShaderMaterial&&Ye.releaseShaderCache(T))}this.renderBufferDirect=function(T,Z,le,ce,te,Ue){Z===null&&(Z=be);let $e=te.isMesh&&te.matrixWorld.determinant()<0,et=ul(T,Z,le,ce,te);Le.setMaterial(ce,$e);let it=le.index,lt=1;if(ce.wireframe===!0){if(it=xe.getWireframeAttribute(le),it===void 0)return;lt=2}let dt=le.drawRange,st=le.attributes.position,Ct=dt.start*lt,Vt=(dt.start+dt.count)*lt;Ue!==null&&(Ct=Math.max(Ct,Ue.start*lt),Vt=Math.min(Vt,(Ue.start+Ue.count)*lt)),it!==null?(Ct=Math.max(Ct,0),Vt=Math.min(Vt,it.count)):st!=null&&(Ct=Math.max(Ct,0),Vt=Math.min(Vt,st.count));let Gt=Vt-Ct;if(Gt<0||Gt===1/0)return;St.setup(te,ce,et,le,it);let Un,Lt=Fe;if(it!==null&&(Un=ge.get(it),Lt=vt,Lt.setIndex(Un)),te.isMesh)ce.wireframe===!0?(Le.setLineWidth(ce.wireframeLinewidth*ke()),Lt.setMode(k.LINES)):Lt.setMode(k.TRIANGLES);else if(te.isLine){let Je=ce.linewidth;Je===void 0&&(Je=1),Le.setLineWidth(Je*ke()),te.isLineSegments?Lt.setMode(k.LINES):te.isLineLoop?Lt.setMode(k.LINE_LOOP):Lt.setMode(k.LINE_STRIP)}else te.isPoints?Lt.setMode(k.POINTS):te.isSprite&&Lt.setMode(k.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)Lt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))Lt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Je=te._multiDrawStarts,un=te._multiDrawCounts,Pt=te._multiDrawCount,An=it?ge.get(it).bytesPerElement:1,er=He.get(ce).currentProgram.getUniforms();for(let yn=0;yn<Pt;yn++)er.setValue(k,"_gl_DrawID",yn),Lt.render(Je[yn]/An,un[yn])}else if(te.isInstancedMesh)Lt.renderInstances(Ct,Gt,te.count);else if(le.isInstancedBufferGeometry){let Je=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,un=Math.min(le.instanceCount,Je);Lt.renderInstances(Ct,Gt,un)}else Lt.render(Ct,Gt)};function pt(T,Z,le){T.transparent===!0&&T.side===Fn&&T.forceSinglePass===!1?(T.side=Rn,T.needsUpdate=!0,Sr(T,Z,le),T.side=mr,T.needsUpdate=!0,Sr(T,Z,le),T.side=Fn):Sr(T,Z,le)}this.compile=function(T,Z,le=null){le===null&&(le=T),p=mt.get(le),p.init(Z),w.push(p),le.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),T!==le&&T.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),p.setupLights();let ce=new Set;return T.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ue=te.material;if(Ue)if(Array.isArray(Ue))for(let $e=0;$e<Ue.length;$e++){let et=Ue[$e];pt(et,le,te),ce.add(et)}else pt(Ue,le,te),ce.add(Ue)}),w.pop(),p=null,ce},this.compileAsync=function(T,Z,le=null){let ce=this.compile(T,Z,le);return new Promise(te=>{function Ue(){if(ce.forEach(function($e){He.get($e).currentProgram.isReady()&&ce.delete($e)}),ce.size===0){te(T);return}setTimeout(Ue,10)}Me.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Xt=null;function xn(T){Xt&&Xt(T)}function wn(){En.stop()}function ti(){En.start()}let En=new hf;En.setAnimationLoop(xn),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(T){Xt=T,j.setAnimationLoop(T),T===null?En.stop():En.start()},j.addEventListener("sessionstart",wn),j.addEventListener("sessionend",ti),this.render=function(T,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(Z),Z=j.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,Z,C),p=mt.get(T,w.length),p.init(Z),w.push(p),he.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),J.setFromProjectionMatrix(he),X=this.localClippingEnabled,G=Se.init(this.clippingPlanes,X),x=ze.get(T,m.length),x.init(),m.push(x),j.enabled===!0&&j.isPresenting===!0){let Ue=b.xr.getDepthSensingMesh();Ue!==null&&_i(Ue,Z,-1/0,b.sortObjects)}_i(T,Z,0,b.sortObjects),x.finish(),b.sortObjects===!0&&x.sort(ee,pe),Oe=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Oe&&nt.addToRenderList(x,T),this.info.render.frame++,G===!0&&Se.beginShadows();let le=p.state.shadowsArray;Ie.render(le,T,Z),G===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=x.opaque,te=x.transmissive;if(p.setupLights(),Z.isArrayCamera){let Ue=Z.cameras;if(te.length>0)for(let $e=0,et=Ue.length;$e<et;$e++){let it=Ue[$e];bi(ce,te,T,it)}Oe&&nt.render(T);for(let $e=0,et=Ue.length;$e<et;$e++){let it=Ue[$e];On(x,T,it,it.viewport)}}else te.length>0&&bi(ce,te,T,Z),Oe&&nt.render(T),On(x,T,Z);C!==null&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(b,T,Z),St.resetDefaultState(),F=-1,q=null,w.pop(),w.length>0?(p=w[w.length-1],G===!0&&Se.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function _i(T,Z,le,ce){if(T.visible===!1)return;if(T.layers.test(Z.layers)){if(T.isGroup)le=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Z);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||J.intersectsSprite(T)){ce&&Ne.setFromMatrixPosition(T.matrixWorld).applyMatrix4(he);let $e=ve.update(T),et=T.material;et.visible&&x.push(T,$e,et,le,Ne.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||J.intersectsObject(T))){let $e=ve.update(T),et=T.material;if(ce&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ne.copy(T.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),Ne.copy($e.boundingSphere.center)),Ne.applyMatrix4(T.matrixWorld).applyMatrix4(he)),Array.isArray(et)){let it=$e.groups;for(let lt=0,dt=it.length;lt<dt;lt++){let st=it[lt],Ct=et[st.materialIndex];Ct&&Ct.visible&&x.push(T,$e,Ct,le,Ne.z,st)}}else et.visible&&x.push(T,$e,et,le,Ne.z,null)}}let Ue=T.children;for(let $e=0,et=Ue.length;$e<et;$e++)_i(Ue[$e],Z,le,ce)}function On(T,Z,le,ce){let te=T.opaque,Ue=T.transmissive,$e=T.transparent;p.setupLightsView(le),G===!0&&Se.setGlobalState(b.clippingPlanes,le),ce&&Le.viewport(_.copy(ce)),te.length>0&&ni(te,Z,le),Ue.length>0&&ni(Ue,Z,le),$e.length>0&&ni($e,Z,le),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function bi(T,Z,le,ce){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ce.id]===void 0&&(p.state.transmissionRenderTarget[ce.id]=new $i(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?So:Yi,minFilter:Hr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Bt.workingColorSpace}));let Ue=p.state.transmissionRenderTarget[ce.id],$e=ce.viewport||_;Ue.setSize($e.z,$e.w);let et=b.getRenderTarget();b.setRenderTarget(Ue),b.getClearColor(R),L=b.getClearAlpha(),L<1&&b.setClearColor(16777215,.5),b.clear(),Oe&&nt.render(le);let it=b.toneMapping;b.toneMapping=pr;let lt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),p.setupLightsView(ce),G===!0&&Se.setGlobalState(b.clippingPlanes,ce),ni(T,le,ce),D.updateMultisampleRenderTarget(Ue),D.updateRenderTargetMipmap(Ue),Me.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let st=0,Ct=Z.length;st<Ct;st++){let Vt=Z[st],Gt=Vt.object,Un=Vt.geometry,Lt=Vt.material,Je=Vt.group;if(Lt.side===Fn&&Gt.layers.test(ce.layers)){let un=Lt.side;Lt.side=Rn,Lt.needsUpdate=!0,Ws(Gt,le,ce,Un,Lt,Je),Lt.side=un,Lt.needsUpdate=!0,dt=!0}}dt===!0&&(D.updateMultisampleRenderTarget(Ue),D.updateRenderTargetMipmap(Ue))}b.setRenderTarget(et),b.setClearColor(R,L),lt!==void 0&&(ce.viewport=lt),b.toneMapping=it}function ni(T,Z,le){let ce=Z.isScene===!0?Z.overrideMaterial:null;for(let te=0,Ue=T.length;te<Ue;te++){let $e=T[te],et=$e.object,it=$e.geometry,lt=ce===null?$e.material:ce,dt=$e.group;et.layers.test(le.layers)&&Ws(et,Z,le,it,lt,dt)}}function Ws(T,Z,le,ce,te,Ue){T.onBeforeRender(b,Z,le,ce,te,Ue),T.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),te.onBeforeRender(b,Z,le,ce,T,Ue),te.transparent===!0&&te.side===Fn&&te.forceSinglePass===!1?(te.side=Rn,te.needsUpdate=!0,b.renderBufferDirect(le,Z,ce,te,T,Ue),te.side=mr,te.needsUpdate=!0,b.renderBufferDirect(le,Z,ce,te,T,Ue),te.side=Fn):b.renderBufferDirect(le,Z,ce,te,T,Ue),T.onAfterRender(b,Z,le,ce,te,Ue)}function Sr(T,Z,le){Z.isScene!==!0&&(Z=be);let ce=He.get(T),te=p.state.lights,Ue=p.state.shadowsArray,$e=te.state.version,et=Ye.getParameters(T,te.state,Ue,Z,le),it=Ye.getProgramCacheKey(et),lt=ce.programs;ce.environment=T.isMeshStandardMaterial?Z.environment:null,ce.fog=Z.fog,ce.envMap=(T.isMeshStandardMaterial?ie:S).get(T.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&T.envMap===null?Z.environmentRotation:T.envMapRotation,lt===void 0&&(T.addEventListener("dispose",ot),lt=new Map,ce.programs=lt);let dt=lt.get(it);if(dt!==void 0){if(ce.currentProgram===dt&&ce.lightsStateVersion===$e)return Do(T,et),dt}else et.uniforms=Ye.getUniforms(T),T.onBeforeCompile(et,b),dt=Ye.acquireProgram(et,it),lt.set(it,dt),ce.uniforms=et.uniforms;let st=ce.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(st.clippingPlanes=Se.uniform),Do(T,et),ce.needsLights=dl(T),ce.lightsStateVersion=$e,ce.needsLights&&(st.ambientLightColor.value=te.state.ambient,st.lightProbe.value=te.state.probe,st.directionalLights.value=te.state.directional,st.directionalLightShadows.value=te.state.directionalShadow,st.spotLights.value=te.state.spot,st.spotLightShadows.value=te.state.spotShadow,st.rectAreaLights.value=te.state.rectArea,st.ltc_1.value=te.state.rectAreaLTC1,st.ltc_2.value=te.state.rectAreaLTC2,st.pointLights.value=te.state.point,st.pointLightShadows.value=te.state.pointShadow,st.hemisphereLights.value=te.state.hemi,st.directionalShadowMap.value=te.state.directionalShadowMap,st.directionalShadowMatrix.value=te.state.directionalShadowMatrix,st.spotShadowMap.value=te.state.spotShadowMap,st.spotLightMatrix.value=te.state.spotLightMatrix,st.spotLightMap.value=te.state.spotLightMap,st.pointShadowMap.value=te.state.pointShadowMap,st.pointShadowMatrix.value=te.state.pointShadowMatrix),ce.currentProgram=dt,ce.uniformsList=null,dt}function Qi(T){if(T.uniformsList===null){let Z=T.currentProgram.getUniforms();T.uniformsList=Ss.seqWithValue(Z.seq,T.uniforms)}return T.uniformsList}function Do(T,Z){let le=He.get(T);le.outputColorSpace=Z.outputColorSpace,le.batching=Z.batching,le.batchingColor=Z.batchingColor,le.instancing=Z.instancing,le.instancingColor=Z.instancingColor,le.instancingMorph=Z.instancingMorph,le.skinning=Z.skinning,le.morphTargets=Z.morphTargets,le.morphNormals=Z.morphNormals,le.morphColors=Z.morphColors,le.morphTargetsCount=Z.morphTargetsCount,le.numClippingPlanes=Z.numClippingPlanes,le.numIntersection=Z.numClipIntersection,le.vertexAlphas=Z.vertexAlphas,le.vertexTangents=Z.vertexTangents,le.toneMapping=Z.toneMapping}function ul(T,Z,le,ce,te){Z.isScene!==!0&&(Z=be),D.resetTextureUnits();let Ue=Z.fog,$e=ce.isMeshStandardMaterial?Z.environment:null,et=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:yr,it=(ce.isMeshStandardMaterial?ie:S).get(ce.envMap||$e),lt=ce.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,dt=!!le.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),st=!!le.morphAttributes.position,Ct=!!le.morphAttributes.normal,Vt=!!le.morphAttributes.color,Gt=pr;ce.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Gt=b.toneMapping);let Un=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Lt=Un!==void 0?Un.length:0,Je=He.get(ce),un=p.state.lights;if(G===!0&&(X===!0||T!==q)){let Bn=T===q&&ce.id===F;Se.setState(ce,T,Bn)}let Pt=!1;ce.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==un.state.version||Je.outputColorSpace!==et||te.isBatchedMesh&&Je.batching===!1||!te.isBatchedMesh&&Je.batching===!0||te.isBatchedMesh&&Je.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&Je.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&Je.instancing===!1||!te.isInstancedMesh&&Je.instancing===!0||te.isSkinnedMesh&&Je.skinning===!1||!te.isSkinnedMesh&&Je.skinning===!0||te.isInstancedMesh&&Je.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Je.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Je.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Je.instancingMorph===!1&&te.morphTexture!==null||Je.envMap!==it||ce.fog===!0&&Je.fog!==Ue||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Se.numPlanes||Je.numIntersection!==Se.numIntersection)||Je.vertexAlphas!==lt||Je.vertexTangents!==dt||Je.morphTargets!==st||Je.morphNormals!==Ct||Je.morphColors!==Vt||Je.toneMapping!==Gt||Je.morphTargetsCount!==Lt)&&(Pt=!0):(Pt=!0,Je.__version=ce.version);let An=Je.currentProgram;Pt===!0&&(An=Sr(ce,Z,te));let er=!1,yn=!1,Xs=!1,Kt=An.getUniforms(),Mi=Je.uniforms;if(Le.useProgram(An.program)&&(er=!0,yn=!0,Xs=!0),ce.id!==F&&(F=ce.id,yn=!0),er||q!==T){We.reverseDepthBuffer?(oe.copy(T.projectionMatrix),Og(oe),Bg(oe),Kt.setValue(k,"projectionMatrix",oe)):Kt.setValue(k,"projectionMatrix",T.projectionMatrix),Kt.setValue(k,"viewMatrix",T.matrixWorldInverse);let Bn=Kt.map.cameraPosition;Bn!==void 0&&Bn.setValue(k,Te.setFromMatrixPosition(T.matrixWorld)),We.logarithmicDepthBuffer&&Kt.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Kt.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,yn=!0,Xs=!0)}if(te.isSkinnedMesh){Kt.setOptional(k,te,"bindMatrix"),Kt.setOptional(k,te,"bindMatrixInverse");let Bn=te.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Kt.setValue(k,"boneTexture",Bn.boneTexture,D))}te.isBatchedMesh&&(Kt.setOptional(k,te,"batchingTexture"),Kt.setValue(k,"batchingTexture",te._matricesTexture,D),Kt.setOptional(k,te,"batchingIdTexture"),Kt.setValue(k,"batchingIdTexture",te._indirectTexture,D),Kt.setOptional(k,te,"batchingColorTexture"),te._colorsTexture!==null&&Kt.setValue(k,"batchingColorTexture",te._colorsTexture,D));let wr=le.morphAttributes;if((wr.position!==void 0||wr.normal!==void 0||wr.color!==void 0)&&Qe.update(te,le,An),(yn||Je.receiveShadow!==te.receiveShadow)&&(Je.receiveShadow=te.receiveShadow,Kt.setValue(k,"receiveShadow",te.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Mi.envMap.value=it,Mi.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&Z.environment!==null&&(Mi.envMapIntensity.value=Z.environmentIntensity),yn&&(Kt.setValue(k,"toneMappingExposure",b.toneMappingExposure),Je.needsLights&&hl(Mi,Xs),Ue&&ce.fog===!0&&Re.refreshFogUniforms(Mi,Ue),Re.refreshMaterialUniforms(Mi,ce,se,z,p.state.transmissionRenderTarget[T.id]),Ss.upload(k,Qi(Je),Mi,D)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Ss.upload(k,Qi(Je),Mi,D),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Kt.setValue(k,"center",te.center),Kt.setValue(k,"modelViewMatrix",te.modelViewMatrix),Kt.setValue(k,"normalMatrix",te.normalMatrix),Kt.setValue(k,"modelMatrix",te.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let Bn=ce.uniformsGroups;for(let ts=0,fl=Bn.length;ts<fl;ts++){let Uo=Bn[ts];H.update(Uo,An),H.bind(Uo,An)}}return An}function hl(T,Z){T.ambientLightColor.needsUpdate=Z,T.lightProbe.needsUpdate=Z,T.directionalLights.needsUpdate=Z,T.directionalLightShadows.needsUpdate=Z,T.pointLights.needsUpdate=Z,T.pointLightShadows.needsUpdate=Z,T.spotLights.needsUpdate=Z,T.spotLightShadows.needsUpdate=Z,T.rectAreaLights.needsUpdate=Z,T.hemisphereLights.needsUpdate=Z}function dl(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,Z,le){He.get(T.texture).__webglTexture=Z,He.get(T.depthTexture).__webglTexture=le;let ce=He.get(T);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=le===void 0,ce.__autoAllocateDepthBuffer||Me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,Z){let le=He.get(T);le.__webglFramebuffer=Z,le.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(T,Z=0,le=0){C=T,U=Z,I=le;let ce=!0,te=null,Ue=!1,$e=!1;if(T){let it=He.get(T);if(it.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(k.FRAMEBUFFER,null),ce=!1;else if(it.__webglFramebuffer===void 0)D.setupRenderTarget(T);else if(it.__hasExternalTextures)D.rebindTextures(T,He.get(T.texture).__webglTexture,He.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let st=T.depthTexture;if(it.__boundDepthTexture!==st){if(st!==null&&He.has(st)&&(T.width!==st.image.width||T.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(T)}}let lt=T.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&($e=!0);let dt=He.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(dt[Z])?te=dt[Z][le]:te=dt[Z],Ue=!0):T.samples>0&&D.useMultisampledRTT(T)===!1?te=He.get(T).__webglMultisampledFramebuffer:Array.isArray(dt)?te=dt[le]:te=dt,_.copy(T.viewport),M.copy(T.scissor),Y=T.scissorTest}else _.copy(ue).multiplyScalar(se).floor(),M.copy(Ce).multiplyScalar(se).floor(),Y=re;if(Le.bindFramebuffer(k.FRAMEBUFFER,te)&&ce&&Le.drawBuffers(T,te),Le.viewport(_),Le.scissor(M),Le.setScissorTest(Y),Ue){let it=He.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Z,it.__webglTexture,le)}else if($e){let it=He.get(T.texture),lt=Z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,it.__webglTexture,le||0,lt)}F=-1},this.readRenderTargetPixels=function(T,Z,le,ce,te,Ue,$e){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&$e!==void 0&&(et=et[$e]),et){Le.bindFramebuffer(k.FRAMEBUFFER,et);try{let it=T.texture,lt=it.format,dt=it.type;if(!We.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=T.width-ce&&le>=0&&le<=T.height-te&&k.readPixels(Z,le,ce,te,je.convert(lt),je.convert(dt),Ue)}finally{let it=C!==null?He.get(C).__webglFramebuffer:null;Le.bindFramebuffer(k.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(T,Z,le,ce,te,Ue,$e){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&$e!==void 0&&(et=et[$e]),et){let it=T.texture,lt=it.format,dt=it.type;if(!We.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=T.width-ce&&le>=0&&le<=T.height-te){Le.bindFramebuffer(k.FRAMEBUFFER,et);let st=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,st),k.bufferData(k.PIXEL_PACK_BUFFER,Ue.byteLength,k.STREAM_READ),k.readPixels(Z,le,ce,te,je.convert(lt),je.convert(dt),0);let Ct=C!==null?He.get(C).__webglFramebuffer:null;Le.bindFramebuffer(k.FRAMEBUFFER,Ct);let Vt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Fg(k,Vt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,st),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ue),k.deleteBuffer(st),k.deleteSync(Vt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,Z=null,le=0){T.isTexture!==!0&&(Sa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,T=arguments[1]);let ce=Math.pow(2,-le),te=Math.floor(T.image.width*ce),Ue=Math.floor(T.image.height*ce),$e=Z!==null?Z.x:0,et=Z!==null?Z.y:0;D.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,le,0,0,$e,et,te,Ue),Le.unbindTexture()},this.copyTextureToTexture=function(T,Z,le=null,ce=null,te=0){T.isTexture!==!0&&(Sa("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,T=arguments[1],Z=arguments[2],te=arguments[3]||0,le=null);let Ue,$e,et,it,lt,dt;le!==null?(Ue=le.max.x-le.min.x,$e=le.max.y-le.min.y,et=le.min.x,it=le.min.y):(Ue=T.image.width,$e=T.image.height,et=0,it=0),ce!==null?(lt=ce.x,dt=ce.y):(lt=0,dt=0);let st=je.convert(Z.format),Ct=je.convert(Z.type);D.setTexture2D(Z,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);let Vt=k.getParameter(k.UNPACK_ROW_LENGTH),Gt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Un=k.getParameter(k.UNPACK_SKIP_PIXELS),Lt=k.getParameter(k.UNPACK_SKIP_ROWS),Je=k.getParameter(k.UNPACK_SKIP_IMAGES),un=T.isCompressedTexture?T.mipmaps[te]:T.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,un.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,un.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,et),k.pixelStorei(k.UNPACK_SKIP_ROWS,it),T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,te,lt,dt,Ue,$e,st,Ct,un.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,te,lt,dt,un.width,un.height,st,un.data):k.texSubImage2D(k.TEXTURE_2D,te,lt,dt,Ue,$e,st,Ct,un),k.pixelStorei(k.UNPACK_ROW_LENGTH,Vt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Gt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Un),k.pixelStorei(k.UNPACK_SKIP_ROWS,Lt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Je),te===0&&Z.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),Le.unbindTexture()},this.copyTextureToTexture3D=function(T,Z,le=null,ce=null,te=0){T.isTexture!==!0&&(Sa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ce=arguments[1]||null,T=arguments[2],Z=arguments[3],te=arguments[4]||0);let Ue,$e,et,it,lt,dt,st,Ct,Vt,Gt=T.isCompressedTexture?T.mipmaps[te]:T.image;le!==null?(Ue=le.max.x-le.min.x,$e=le.max.y-le.min.y,et=le.max.z-le.min.z,it=le.min.x,lt=le.min.y,dt=le.min.z):(Ue=Gt.width,$e=Gt.height,et=Gt.depth,it=0,lt=0,dt=0),ce!==null?(st=ce.x,Ct=ce.y,Vt=ce.z):(st=0,Ct=0,Vt=0);let Un=je.convert(Z.format),Lt=je.convert(Z.type),Je;if(Z.isData3DTexture)D.setTexture3D(Z,0),Je=k.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)D.setTexture2DArray(Z,0),Je=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);let un=k.getParameter(k.UNPACK_ROW_LENGTH),Pt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),An=k.getParameter(k.UNPACK_SKIP_PIXELS),er=k.getParameter(k.UNPACK_SKIP_ROWS),yn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Gt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Gt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,it),k.pixelStorei(k.UNPACK_SKIP_ROWS,lt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,dt),T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Je,te,st,Ct,Vt,Ue,$e,et,Un,Lt,Gt.data):Z.isCompressedArrayTexture?k.compressedTexSubImage3D(Je,te,st,Ct,Vt,Ue,$e,et,Un,Gt.data):k.texSubImage3D(Je,te,st,Ct,Vt,Ue,$e,et,Un,Lt,Gt),k.pixelStorei(k.UNPACK_ROW_LENGTH,un),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,An),k.pixelStorei(k.UNPACK_SKIP_ROWS,er),k.pixelStorei(k.UNPACK_SKIP_IMAGES,yn),te===0&&Z.generateMipmaps&&k.generateMipmap(Je),Le.unbindTexture()},this.initRenderTarget=function(T){He.get(T).__webglFramebuffer===void 0&&D.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?D.setTextureCube(T,0):T.isData3DTexture?D.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?D.setTexture2DArray(T,0):D.setTexture2D(T,0),Le.unbindTexture()},this.resetState=function(){U=0,I=0,C=null,Le.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Du?"display-p3":"srgb",t.unpackColorSpace=Bt.workingColorSpace===Ya?"display-p3":"srgb"}};var Us=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ns=class extends xr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ba=new $,ka=new $,Od=new Yt,uo=new go,pa=new Rs,oc=new $,Bd=new $,yo=class extends Pn{constructor(e=new In,t=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ba.fromBufferAttribute(t,r-1),ka.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ba.distanceTo(ka);e.setAttribute("lineDistance",new ln(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),pa.radius+=s,e.ray.intersectsSphere(pa)===!1)return;Od.copy(r).invert(),uo.copy(e.ray).applyMatrix4(Od);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){let m=u.getX(x),w=u.getX(x+1),b=ma(this,e,uo,l,m,w);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(g-1),p=u.getX(f),m=ma(this,e,uo,l,x,p);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){let m=ma(this,e,uo,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=ma(this,e,uo,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ma(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(Ba.fromBufferAttribute(o,r),ka.fromBufferAttribute(o,s),t.distanceSqToSegment(Ba,ka,oc,Bd)>i)return;oc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(oc);if(!(l<e.near||l>e.far))return{distance:l,point:Bd.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var kd=new $,zd=new $,du=class extends yo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)kd.fromBufferAttribute(t,r),zd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+kd.distanceTo(zd);e.setAttribute("lineDistance",new ln(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _o=class extends Kn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var za=class n extends In{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new $,d=new $,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let w=[],b=m/i,E=0;m===0&&o===0?E=.5/t:m===i&&l===Math.PI&&(E=-.5/t);for(let U=0;U<=t;U++){let I=U/t;h.x=-e*Math.cos(r+I*s)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(r+I*s)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(I+E,1-b),w.push(c++)}u.push(w)}for(let m=0;m<i;m++)for(let w=0;w<t;w++){let b=u[m][w+1],E=u[m][w],U=u[m+1][w],I=u[m+1][w+1];(m!==0||o>0)&&f.push(b,E,I),(m!==i-1||l<Math.PI)&&f.push(E,U,I)}this.setIndex(f),this.setAttribute("position",new ln(g,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xr=class extends xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=of,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ga(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function D_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fu=class extends Fs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:s=e,a=2*t-i;break;case Yh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:o=e,l=2*i-t;break;case Yh:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,w=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-f)*p+(1.5+f)*x+.5*g,E=f*p-f*x;for(let U=0;U!==a;++U)s[U]=m*o[u+U]+w*o[c+U]+b*o[l+U]+E*o[h+U];return s}},pu=class extends Fs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},mu=class extends Fs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ga(t,this.TimeBufferType),this.values=ga(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ga(e.times,Array),values:ga(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case $c:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&D_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Pl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=$c;var qr=class extends vi{constructor(e,t,i){super(e,t,i)}};qr.prototype.ValueTypeName="bool";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=wa;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends vi{};gu.prototype.ValueTypeName="color";var vu=class extends vi{};vu.prototype.ValueTypeName="number";var xu=class extends Fs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)vr.slerpFlat(s,0,o,c-a,o,c,l);return s}},Va=class extends vi{InterpolantFactoryMethodLinear(e){return new xu(this.times,this.values,this.getValueSize(),e)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends vi{constructor(e,t,i){super(e,t,i)}};Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=wa;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends vi{};yu.prototype.ValueTypeName="vector";var _u=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},U_=new _u,bu=class{constructor(e){this.manager=e!==void 0?e:U_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bu.DEFAULT_MATERIAL_NAME="__DEFAULT";var bo=class extends Pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ha=class extends bo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ac=new Yt,Vd=new $,Hd=new $,Ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vd),Hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hd),t.updateMatrixWorld(),ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Gd=new Yt,ho=new $,lc=new $,Mu=class extends Ga{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Ht(2,1,1,1),new Ht(0,1,1,1),new Ht(3,1,1,1),new Ht(1,1,1,1),new Ht(3,0,1,1),new Ht(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ho.setFromMatrixPosition(e.matrixWorld),i.position.copy(ho),lc.copy(i.position),lc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(lc),i.updateMatrixWorld(),r.makeTranslation(-ho.x,-ho.y,-ho.z),Gd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gd)}},Wa=class extends bo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Su=class extends Ga{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new Su}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Nu="\\[\\]\\.:\\/",N_=new RegExp("["+Nu+"]","g"),Fu="[^"+Nu+"]",F_="[^"+Nu.replace("\\.","")+"]",O_=/((?:WC+[\/:])*)/.source.replace("WC",Fu),B_=/(WCOD+)?/.source.replace("WCOD",F_),k_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),V_=new RegExp("^"+O_+B_+k_+z_+"$"),H_=["material","materials","bones","map"],wu=class{constructor(e,t,i){let r=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(N_,"")}static parseTrackName(e){let t=V_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);H_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=wu;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $b=new Float32Array(1);var Wd=new Yt,$r=class{constructor(e,t,i=0,r=1/0){this.ray=new go(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wd),this}intersectObject(e,t=!0,i=[]){return Eu(e,this,i,t),i.sort(Xd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Eu(e[r],this,i,t);return i.sort(Xd),i}};function Xd(n,e){return n.distance-e.distance}function Eu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Eu(s[o],e,t,!0)}}var va=new oi,Xa=class extends du{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new In;s.setIndex(new Mn(i,1)),s.setAttribute("position",new Mn(r,3)),super(s,new Ns({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&va.setFromObject(this.object),va.isEmpty())return;let t=va.min,i=va.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Bs=(n,e,t)=>no(n,e,Object.entries(t)),jr=Math.PI/180,ks=n=>+n.toFixed(3),G_=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),Zr=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function Ou(){let n=_t("date"),e=Date.parse(_t("fromDay")),t=Date.parse(_t("toDay"));if(_t("period")==="day")return[n];if(_t("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function W_(n,e,t,i){let[r,s,o]=n.local,a=s*s+o*o;if(a<1e-8||n.alt<=0||s<=0)return null;let l=(i*o+Math.sqrt(Math.max(0,i*i*o*o+a*(e*e-i*i))))/a;return[t-r*l,Math.atan2(i-o*l,s*l)/jr]}function X_({m:n,times:e,position:t,mode:i}){let r=Math.max(nn("radius"),Math.ceil(n.radius+3)),s=nn("margin"),o=[],a=i==="calendar"?[720]:e;for(let h of Ou())for(let d of a){let f=t(d,Zt(h));for(let g of[-1,1])for(let x=-6;x<=6;x++){let p=W_(f,r,g*(n.cols*n.axial/2),x/6*n.rows*n.pitch/2);p&&o.push(p)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let l=Math.min(354,Math.ceil(o.reduce((h,d)=>Math.max(h,Math.abs(d[1])*2),15)+2*s/r/jr)),c=Array.from({length:41},(h,d)=>{let f=(d/40-.5)*l,g=o.filter(m=>Math.abs(f-m[1])<l/40+8+s/r/jr);g.length||(g=[o.reduce((m,w)=>Math.abs(m[1]-f)<Math.abs(w[1]-f)?m:w)]);let x=g.reduce((m,w)=>Math.min(m,w[0]),1/0)-s,p=g.reduce((m,w)=>Math.max(m,w[0]),-1/0)+s;return[ks((x+p)/2),ks(Math.max(n.length*.55,p-x))]}),u=Math.max(...c.map(([h,d])=>2*Math.abs(h)+d));if(u>nn("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");Ge("radius").value=r,Ge("aperture").value=l;for(let h of["rx","ry","rz","tilt"])Ge(h).value=0;return["orbit","sella","petal","double"].includes(_t("receiver"))||(Ge("receiver").value="orbit"),Ge("envelope").value=JSON.stringify({rows:c,width:u}),o.length+" puntos \xB7 "+Ou().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function Bu(n,{position:e}){let t=n.width,i=n.height,r=_t("date").slice(0,4),s=_t("date"),o={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},a=(g,x,p)=>o.signature.push({x:g,y:x,t:p}),l=(g,x)=>{x.length>1&&o[g].push(x)};function c(g,x){let p=e(g,Zt(x));if(p.alt<=0)return null;let m=n.trace(new $,new $(...p.world).negate());return m?.face.materialIndex===0?[ks(m.uv.x*t),ks((1-m.uv.y)*i)]:null}function u(g,x){let p=[];for(let m of x)(!m||p.length&&Math.abs(p.at(-1)[1]-m[1])>i*.55)&&(l(g,p),p=[]),m&&p.push(m);l(g,p)}let h=Math.max(1,nn("spacing"));if(_t("grid")==="polar"){for(let g=0;g<360;g+=30)l("grid",[[t/2,i/2],[t/2+Math.min(t,i)*.47*Math.cos(g*jr),i/2+Math.min(t,i)*.47*Math.sin(g*jr)]]);for(let g=h;g<Math.min(t,i)/2;g+=h)l("grid",Array.from({length:73},(x,p)=>[t/2+g*Math.cos(p*5*jr),i/2+g*Math.sin(p*5*jr)]))}else if(_t("grid")!=="off"){for(let g=h;g<t;g+=h)l("grid",[[g,0],[g,i]]);for(let g=h;g<i;g+=h)l("grid",[[0,g],[t,g]])}let d=Array.from({length:12},(g,x)=>r+"-"+String(x+1).padStart(2,"0")+"-21"),f=[r+"-12-21",r+"-03-20",r+"-06-21"];if(_t("lines")!=="off"){for(let g of _t("lines")==="monthly"?d:[s,...f])u("tracks",Array.from({length:73},(x,p)=>c(360+p*10,g)));for(let g=360;g<=1080;g+=Math.max(1,nn("hourStep")))u("hours",Array.from({length:13},(x,p)=>c(g,new Date(Date.UTC(+r,5,21+p*15)).toISOString().slice(0,10)))),g%60===0&&_t("lines")==="monthly"&&u("analemmas",[...d,d[0]].map(x=>{let p=Js(x,g,nn("lon"),_t("zone")).match(/(\d\d):(\d\d)/);if(!p)return null;let m=60*+p[1]+ +p[2]-g;return m-=1440*Math.round(m/1440),c(g-m,x)}))}if(_t("border")!=="off")for(let g of _t("border")==="two"?[.6,1.2]:[.6])l("frame",[[g,g],[t-g,g],[t-g,i-g],[g,i-g],[g,g]]);return _t("importArt")&&(o.external=JSON.parse(_t("importArt")).map(g=>g.map(([x,p])=>[x*t,p*i]))),_t("legendText")&&a(nn("tx"),nn("ty"),_t("legendText")),_t("coords")==="yes"&&a(2,i-2,_t("lat")+"\xB0  "+_t("lon")+"\xB0  "+_t("elev")+" m"),{layers:o,w:t,h:i,stroke:nn("stroke"),font:nn("letterSize"),exclusion:nn("reserve"),color:_t("inkColor")}}function Eo(n,e,t){let{w:i,h:r,layers:s,color:o,font:a,stroke:l,exclusion:c}=n;if(!/^#[a-f0-9]{6}$/i.test(o)||![i,r,l,a,c].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-c)/2+" 0h"+c+"v"+r+"h-"+c+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-c)/2,0,c,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=l,e.font=a+"px Georgia");for(let[h,d]of Object.entries(s))if(!(!/^[a-z]+$/.test(h)||t&&t!==h)){u+='<g id="'+h+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+l+'" fill="none">';for(let f of d){if(f.t!=null){if(![f.x,f.y].every(Number.isFinite))continue;e?.fillText(f.t,f.x,f.y),u+='<text x="'+f.x+'" y="'+f.y+'" font-size="'+a+'" font-family="Georgia" stroke="none" fill="'+o+'">'+G_(f.t)+"</text>";continue}let g="M"+f.map(x=>x.map(ks).join(" ")).join("L");e&&e.stroke(new Path2D(g)),u+='<path d="'+g+'"/>'}u+="</g>"}return e&&e.restore(),Zr(i,r,u)}function vf(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))Ge("receiver").add(new Option(e,n));Ge("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art">'+Bs("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+ii("margin","Margen \xB7 mm",3,0,25)+ii("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),Ge("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+Bs("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+Bs("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+Bs("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+Bs("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+Bs("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+ii("spacing","Paso \xB7 mm",5,1,50)+ii("stroke","Trazo \xB7 mm",.12,.02,1)+ii("letterSize","Texto \xB7 mm",2,.5,8)+ii("reserve","Franja libre \xB7 mm",0,0,100)+ii("tx","X \xB7 mm",2,0,600)+ii("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function xf(n,e,t,i){Ge("emptyLines").onclick=()=>{Ge("importArt").value="",Ge("applyArt").click()},Ge("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),l=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!l||l.length!==4||!l.every(Number.isFinite)||l[2]<=0||l[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let c=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let h=u.localName==="line"?["x1","y1","x2","y2"].map(d=>u.getAttribute(d)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!h||/[^0-9ML., +\s-]/.test(h))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let d of h.split("M").filter(Boolean)){let f=d.trim().split(/[ ,L\s]+/).map(Number);if(f.length<4||f.length%2||!f.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");c.push(Array.from({length:f.length/2},(g,x)=>[(f[2*x]-l[0])/l[2],(f[2*x+1]-l[1])/l[3]]))}}if(!c.length)throw Error("No hay trayectorias lineales.");Ge("importArt").value=JSON.stringify(c),Ge("applyArt").click()}catch(o){Ge("artInfo").textContent=o.message}finally{s.target.value=""}},Ge("adapt").onclick=async()=>{let s=Ge("adaptInfo");try{let o=X_(n());Ge("art").value="",e(!1);let{m:a,viewer:l,times:c,position:u,mode:h}=n(),d=l.receiver,f=h==="calendar"?[720]:c,g=Ou(),x=Ge("cover"),p=x.getContext("2d");x.hidden=!1,p.clearRect(0,0,480,180);let m=0,w=0;for(let[b,E]of g.entries()){if(l.receiver!==d)return;for(let[U,I]of f.entries()){let C=i(d,a,u(I,Zt(E)));p.fillStyle=C.open?C.hits===C.open?"#479f83":C.hits?"#d19a41":"#c55043":"#566465",p.fillRect(480*U/f.length,180*b/g.length,480/f.length-1,180/g.length-1),m+=C.open,w+=C.hits}s.textContent=o+" "+w+"/"+m+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=n().viewer.receiver;if(!s){Ge("artInfo").textContent="Activa primero un receptor.";return}return Bu(s,n())}Ge("applyArt").onclick=()=>{let s=r();s&&(Ge("art").value=JSON.stringify(s),e(!1),Ge("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},Ge("clearArt").onclick=()=>{Ge("art").value="",e(!1)},Ge("svgArt").onclick=()=>{let s=r();s&&t("svg",Eo(s),"inscripciones")}}function yf(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,o=t.H+i.radius+55,a=t.foot+15,l=i.radius+25,c=ks,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',h=(L,O,z,se)=>u+='<rect x="'+L+'" y="'+O+'" width="'+z+'" height="'+se+'"/>';h(a+t.B,l-i.radius*.58,i.length,i.radius),h(a-5,l+18,10,r),h(a-t.foot,l+t.H,2*t.foot,7),h(a-6,l-6,12,24),h(a+4,l-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+l+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(l+t.H+12)+"M6 "+l+"H"+(s-6)+'"/></g>';let d=(L,O,z)=>'<text x="'+L+'" y="'+O+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+z+"</text>";u+=d(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+d(a+t.B,l-i.radius*.58-3,"L "+c(i.length)+" \xD7 R "+i.radius)+d(a+8,l+18,"Eje \xD84 \xB7 Z")+d(a+8,l+20+r/2,"\xD810 \xD7 "+r)+d(a-t.foot,l+t.H+13,"\xD8"+c(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let f={"planos/alzado.svg":Zr(s,o,u)};if(!n)return f;f["receptor/completo.svg"]=Eo(e);for(let L of Object.keys(e.layers))f["receptor/"+L+".svg"]=Eo(e,null,L);let{o:g,width:x,height:p}=n,m=["orbit","petal","double"].includes(g.kind),w=Array.from({length:121},(L,O)=>m?n.section(O/120):[0,x]),b=Math.min(...w.map(([L,O])=>L-O/2)),E=Math.max(...w.map(([L,O])=>L+O/2));function U([L,O]){let[z,se]=m?n.section(Math.max(0,Math.min(1,O/p))):[0,x];return[c(z-b+(L/x-.5)*se),c(O)]}let I=[...w.map((L,O)=>U([0,p*O/120])),...w.map((L,O)=>U([x,p*O/120])).reverse()],C=["sphere","sella","spiral"].includes(g.kind),F=C?"receptor/mapa-uv":"receptor/desarrollo-interior";I.push(I[0]);let q=[[C?"UV":"CUT",I]];for(let[L,O]of Object.entries(e.layers))for(let z of O)if(Array.isArray(z)){let se=[];for(let ee=1;ee<z.length;ee++){let[pe,ue]=z[ee-1],[Ce,re]=z[ee],J=Math.min(240,Math.max(1,Math.ceil(Math.hypot(Ce-pe,re-ue))));for(let G=0;G<=J;G++){let X=[pe+(Ce-pe)*G/J,ue+(re-ue)*G/J];e.exclusion>0&&Math.abs(X[0]-x/2)<e.exclusion/2?(se.length>1&&q.push([L,se]),se=[]):se.push(U(X))}}se.length>1&&q.push([L,se])}let _=q.map(([L,O])=>'<polyline data-layer="'+L+'" stroke="'+(L==="CUT"?"#d02824":"#175791")+'" points="'+O.map(z=>z.join(",")).join(" ")+'"/>'),M=L=>Zr(c(E-b),c(p),'<g fill="none" stroke-width="'+e.stroke+'">'+L+"</g>");f[F+".svg"]=M(_.join("")),f[F+"-contorno.svg"]=M(_[0]);let Y=["0","SECTION","2","ENTITIES"];for(let[L,O]of q)for(let z=1;z<O.length;z++){let[se,ee]=O[z-1],[pe,ue]=O[z];(se!==pe||ee!==ue)&&Y.push(0,"LINE",8,L,10,c(se),20,c(p-ee),30,0,11,c(pe),21,c(p-ue),31,0)}f[F+".dxf"]=Y.concat(0,"ENDSEC",0,"EOF","").join(`
`);let R=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let L=0;L<=12;L++){let O=0;for(let se=0;se<80;se++)O+=n.point(se/80,L/12).distanceTo(n.point((se+1)/80,L/12));let z=w[L*10][1];R.push([c(L/12),c(z),c(O),c(O-z)].join(";"))}return f["receptor/deformacion.csv"]=R.join(`
`),f}var _f={magic:"0.12.0-dev.1",dial:"0.2.0-dev.1",digital:"0.9.0",video:"0.7.0",picture:"0.7.0",poem:"0.7.0",calendar:"0.7.0",ring:"0.9.0",engine:"0.6.0",custom:"0.7.0",planar:"0.9.0",shadow:"0.3.0"};function bf(n){let e=new TextEncoder,t=[],i=[],r=(...a)=>{let l=new Uint8Array(a.reduce((h,d)=>h+(Array.isArray(d)?4:2),0)),c=new DataView(l.buffer),u=0;for(let h of a)Array.isArray(h)?(c.setUint32(u,h[0],!0),u+=4):(c.setUint16(u,h,!0),u+=2);return l},s=0,o=0;for(let[a,l]of Object.entries(n)){let c=e.encode(a),u=typeof l=="string"?e.encode(l):new Uint8Array(l),h=-1;for(let x of u){h^=x;for(let p=0;p<8;p++)h=h>>>1^(h&1?3988292384:0)}let d=[20,2048,0,0,33,[~h],[u.length],[u.length],c.length,0],f=r([67324752],...d),g=r([33639248],20,...d,0,0,0,[0],[s]);t.push(f,c,u),i.push(g,c),s+=f.length+c.length+u.length,o+=g.length+c.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[o],[s],0)],{type:"application/zip"})}var Wt=n=>+n.toFixed(3),Mf=Math.PI/180;function Pi(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function ku(n,e,t,i,r,s=0,o=!0,a=0){let l=n.Manifold,c=[],u=q=>(c.push(q),q),h=(q,_,M,Y)=>u(q.translate([_,M,Y])),d=(q,_,M,Y,R,L)=>h(u(l.cube([Y,R,L],!0)),q,_,M),f=(q,_,M=0,Y=0,R=0,L=2,O=72)=>{let z=u(l.cylinder(_,q,q,O,!0));return L!==2&&(z=u(z.rotate(L===0?[0,90,0]:[-90,0,0]))),h(z,M,Y,R)},g=(...q)=>u(l.difference(q)),x=(...q)=>u(l.union(q)),p=e.radius,m=e.length,w=19+p*.67,b=i+18,E=Math.max(32,p*1.54+6),U=Math.min(3.2,p*.185),I=[],C=[];function F(q,_,M,Y,R,L=!1){if(M.status()!=="NoError"||M.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+q);let O=L?u(M.rotate([0,0,r])):M,z=O.getMesh(),se={vertices:Pi(z.vertProperties),faces:Pi(z.triVerts)};return I.push({name:q,material:_,mesh:se,note:Y,dir:R,volume:Wt(O.volume())}),M}try{let _=function(be,Oe){let ke=be+Oe*(U-2)/2,k=g(f(p+t+1,U+2,ke,q,0,0),d(ke,q-p-2,0,U+4,2*p+2,2*p+8)),gt=f(p+t,U+1,be+Oe*(U+1)/2,q,0,0);return g(k,gt,d(be+Oe*(U+1)/2,q-p,0,U+1,2*p,2*p+6))},q=-p*.42,M=u(l.hull([d(14,0,0,1,6,9),d(w-1.6,0,0,1.3,Math.max(3,p*.65),p*1.35)])),Y=g(x(f(5.8,11.8),d(8,0,0,13,6,9),M,_(w,1)),f(3.025,14)),R=h(u(u(l.sphere(p,64)).scale([.68,1,1])),w+m+1,q,0),L=u(l.intersection([R,d(w+m+1+p/2,q+p/2,0,p,p,2*p+2)])),O=x(_(w+m,-1),L);F("01-portacartucho","Aluminio",Y,"Cajera R"+Wt(p+t)+" \xB7 fondo 2 \xB7 alojamiento \xD86,05",[-1,0,0],!0),F("02-nariz","Resina opaca",O,"Cajera R"+Wt(p+t)+" \xB7 fondo 2 \xB7 labio "+Wt(U),[2,0,0],!0);let z=g(x(d(-9,-15.9,0,9,4.2,12),d(-13,-7,0,5,17,12),f(4,27,-24.5,0,0,0),...[-1,1].map(be=>x(d(0,-7,be*7.8,12,14,3.6),f(6,3.6,0,0,be*7.8))),d(0,-15.9,0,12,4.2,19.2)),f(2.15,24),f(1.05,12,-27,0,0,2),f(1.05,12,-27,0,0,1));F("03-horquilla","Aluminio",z,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let se=g(f(3,11.7),f(2.05,14));F("04-casquillo","Bronce",se,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let ee=(be,Oe,ke,k)=>h(u(u(l.cylinder(ke,be,Oe,96,!0)).rotate([-90,0,0])),0,k+ke/2,0),pe=E*.88,ue=i-12,Ce=x(ee(pe,pe,3,-b),ee(pe,pe*.95,ue*.49,-b+2),ee(pe*.95,10,ue*.51+1,-b+2+ue*.49),ee(10,8,7,-27.5),f(6,4,0,-20,0,1)),re=g(ee(pe-3,6,ue,-b-.1),f(6,i+1,0,-b+i/2,0,1)),J=g(Ce,re,f(1.65,14,0,-24,0,1),f(1.65,14,0,-b+6,0,1));F("05-pedestal","Aluminio",J,"Campana \xD8"+Wt(2*pe)+" \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let G=g(x(f(E,5,0,-b-4.5,0,1),ee(E,E-2,2,-b-2)),f(2.2,10,0,-b-3,0,1),f(4,5,0,-b-5.3,0,1));F("06-base","Lat\xF3n",G,"\xD8"+Wt(2*E)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),F("07-apoyo","Elast\xF3mero",g(f(E-1,1,0,-b-7.5,0,1),f(5,3,0,-b-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let X=g(f(13,.8,0,0,-10),f(2.25,2,0,0,-10));F("08-limbo","Lat\xF3n",X,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),F("09-eje","Acero",x(f(2,25,0,0,2.1),f(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),F("10-tuerca","Acero",g(f(4.04,3.2,0,0,11.2,2,6),f(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let oe=(be,Oe,ke)=>x(f(3.5,ke,0,be+Oe*ke/2,0,1),f(1.63,12.1,0,be-Oe*5.95,0,1));F("11-fijacion-superior","Acero",f(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),F("12-fijacion-inferior","Acero",oe(-b-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let he=u(f(4.075,65,0,0,0,0).rotate([0,0,s])),Te=(be,Oe)=>u(u(f(be,Oe).rotate([a,0,0])).rotate([0,0,s])),Ne=g(x(u(f(9,18,0,0,0,0).rotate([0,0,s])),f(5,15,0,-10.5,0,1)),he,Te(1.1,28),f(1.65,10,0,-14,0,1));F("14-cojinete-polar","Bronce",Ne,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),F("15-pasador","Acero",Te(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Wt(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let be of o?[...new Set([...Array.from({length:61},(Oe,ke)=>ke-30),r])]:[]){let Oe=u(Y.rotate([0,0,be])),ke=u(l.intersection([Oe,z])).volume();C.push([be,Wt(ke)])}return{parts:I,tests:C,B:w,H:b,y:q,angle:r,foot:E,gap:t}}finally{c.reverse().forEach(q=>q.delete())}}function Ef(n,e,t,i,r){let s=i.forward([-27,0,0]),o=s.map(l=>-l),a=(l,c)=>l.map((u,h)=>u+c[h]);n.center=a(t.forward([n.B+e.length/2,n.y,0]),o);for(let l of n.parts){let c=parseInt(l.name),u=c<=2?t.forward:[3,4,8,9,10].includes(c)?i.forward:null;u&&(l.mesh.vertices=l.mesh.vertices.map(h=>a(u(h),o)),l.dir=u(l.dir))}return n.lat=r,n}function ja(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function Af(n,e,t){let i=n.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(ja(n,t.mesh)),l=s(a.translate(e.center));if(l.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let c=[.22,.78,.5,.38,.62].flatMap(d=>Array.from({length:15},(f,g)=>t.point(d,.15+.05*g,t.o.thick).toArray().map((x,p)=>x+e.center[p]))).sort((d,f)=>d[1]-f[1]),u=[],h=0;for(let[d,f,g]of c){if(f-o<12||Math.hypot(d,g)<e.foot+8||u.some(C=>Math.hypot(C[0]-d,C[1]-g)<18))continue;if(++h>24)break;let x=(C,F,q)=>s(s(i.cylinder(F,C,C,32)).rotate([-90,0,0])).translate([d,q,g]),p=s(x(2.5,f-o+10,o)),m=s(x(7,3,o)),w=s(x(1.25,10,o-1)),U=s(i.difference([s(i.union([p,m])),w,l])).decompose().map(s).find(C=>C.boundingBox().min[1]<o+.01);if(!U||U.boundingBox().max[1]>f+9.99)continue;let I=U.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:U.volume(),mesh:{vertices:Pi(I.vertProperties),faces:Pi(I.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Wt(d)+" Z "+Wt(g)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([d,g]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function Y_(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=ja(n,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let l=0;l<t.length-1;l++){let c=t[l],u=c.boundingBox();if(o.some((d,f)=>d>=u.max[f]-1e-5||a[f]<=u.min[f]+1e-5))continue;let h=n.Manifold.intersection([s,c]);try{if(h.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let d=h.volume();d>1e-4&&i.push([e[l].name,r.name,d.toFixed(5)].join(";"))}finally{h.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function Sf(n,e,t,i){let r=(l,c)=>[Wt(13+c*Math.sin(l*Mf)),Wt(13-c*Math.cos(l*Mf))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',o="";function a(l,c,u){let[h,d]=r(l,12-c),[f,g]=r(l,12);if(s+='<path d="M'+h+" "+d+"L"+f+" "+g+'"/>',u!=null){let[x,p]=r(l,9.3);o+='<text x="'+x+'" y="'+p+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(n==="calendar")for(let l=1;l<=12;l++){let c=Zt(_t("date").slice(0,4)+"-"+String(l).padStart(2,"0")+"-21"),u=t==="digital"?Ir(c,Math.min(330,i)):c,h=r(u,12),d=l<7?1.8:24.2,f=5+(l-1)%6*3;s+='<path d="M'+h.join(" ")+"L"+d+" "+f+'"/>',o+='<text x="'+(d-1)+'" y="'+f+'">'+l+"</text>"}else if(n==="vernier")for(let l=0;l<=10;l++)a(l*.9,l%5?1:2,l%5?null:l);else for(let l=-90;l<=90;l+=e)a(l,l%10===0?2:l%5===0?1.4:.75,l%10?null:l);return Zr(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+o+"</g>")}function wf({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let h=0;h<=e.cols-i;h++){let d=e.columns.slice(h,h+i).reduce((f,g)=>f+g.cuts.length,0);d>s&&(s=d,r=h)}let o=(e.columns[r].x+e.columns[r+i-1].x)/2,a=ja(n,{vertices:Pi(t.points),faces:Pi(t.indices)}),l=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),c=l.translate([o,0,0]),u=n.Manifold.intersection([a,c]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let h=u.getMesh();return{first:r+1,count:i,mesh:{vertices:Pi(h.vertProperties).map(([d,f,g])=>[d-o,-g,f]),faces:Pi(h.triVerts)}}}finally{for(let h of[u,c,l,a])h.delete()}}function Tf(){Ge("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),Ge("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function Cf(n,e){let t;function i(){let{m:s,mesh:o,lib:a,valid:l,viewer:c}=n();if(!l)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...c.kit,parts:[...c.kit.parts]};u.tests=ku(a,s,u.gap,u.H-18,-nn("trim"),nn("lat")).tests;let h={vertices:Pi(o.points).map(([U,I,C])=>n().sun.forward([U,I,C]).map((F,q)=>F+u.center[q])),faces:Pi(o.indices)};u.parts.unshift({name:"00-matriz",mesh:h,volume:o.volume,material:_t("process")==="filament"?"Filamento opaco":_t("process")==="own"?"Material personalizado":"Resina opaca",note:"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],c.receiver&&t.push({name:"13-receptor",mesh:{vertices:c.receiver.mesh.vertices.map(U=>U.map((I,C)=>I+u.center[C])),faces:c.receiver.mesh.faces},material:_t("surface"),note:"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=Y_(a,t);let d=u.tests.some(U=>U[1]>1e-4),f=s.axial-s.slot,g=h.vertices.reduce((U,I)=>Math.min(U,I[1]),1/0)+u.H+8;Ge("measures").textContent="Barrido terminal / horquilla \xB7 "+(d?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Wt(f)+" mm"+(f<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Wt(g)+" mm"+(g<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let x={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2},p=0,m=0,w=0;u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm"];for(let U of t){let{vertices:I,faces:C}=U.mesh,F=0,q=0,_=0;for(let[O,z,se]of C){let[ee,pe,ue]=I[O],[Ce,re,J]=I[z],[G,X,oe]=I[se],he=ee*(re*oe-J*X)-pe*(Ce*oe-J*G)+ue*(Ce*X-re*G);F+=he,q+=he*(ee+Ce+G),_+=he*(ue+J+oe)}if(Math.abs(F)<1e-8)throw Error("Volumen nulo \xB7 "+U.name);let M=x[U.material]||1,Y=M*Math.abs(F)/6e3,R=q/(4*F),L=_/(4*F);u.mass.push([U.name,M,Wt(Y),Wt(R),Wt(L)].join(";")),p+=Y,m+=Y*R,w+=Y*L}let b=u.foot-1-Math.hypot(m,w)/p;u.balance="Masa estimada "+Wt(p)+" g \xB7 margen est\xE1tico "+Wt(b)+" mm sobre el apoyo. "+(b<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",Ge("measures").textContent+=" "+u.balance+(c.receiver?" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. "+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let E=Ge("parts");E.replaceChildren();for(let U of t){let I=document.createElement("button");I.textContent=U.name+" \xB7 STL",I.onclick=()=>e("stl",wi(U.mesh),U.name);let C=document.createElement("p");C.textContent=U.note,E.append(I,C)}return u}function r(s){try{s()}catch(o){Ge("measures").textContent=o.message,console.error(o)}}return Ge("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let o=wf(s);e("stl",wi(o.mesh),"probeta-"+o.first+"-"+(o.first+o.count-1))}),Ge("inspect").onclick=()=>r(i),Ge("collection").onchange=()=>{let[s,o,a,l]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][Ge("collection").selectedIndex];Ge("finish").value=s,Ge("surface").value=o,Ge("sheen").value=a,Ge("inkColor").value=l},Ge("scale").onclick=()=>e("svg",Sf("angular",nn("tick")),"limbo"),Ge("exportKit").onclick=()=>{Ge("files").close(),Ge("machine").open=!0,Ge("machine").scrollIntoView(),Ge("package").click()},Ge("package").onclick=()=>r(()=>{let s=i(),o=n(),a=o.viewer.receiver,l={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:_f},null,2)},c=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[h,d]of t.entries()){let f=(h===0||d.name==="02-nariz"?"aditiva/":h===7?"corte/":h>=9&&h<=12?"comerciales/":d.name.startsWith("13-")?"receptor/":d.name.startsWith("15-")?"comerciales/":"cnc/")+d.name;l[f+".stl"]=wi(d.mesh),d.mesh.faces.length<=35e3&&(l[f+".step"]=Lr(d.mesh)),c.push([d.name,1,d.material,d.note].join(";")),u.push('color("'+(h===0?"DimGray":h%2?"Goldenrod":"Silver")+'") import("'+f+'.stl");')}if(a){let h=(s.mounts||[]).map(([d,f])=>'<circle cx="'+Wt(d+300)+'" cy="'+Wt(f+300)+'" r="1.7"/>').join("");l["planos/anclajes.svg"]=Zr(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+h+"</g>"),l["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}try{let h=wf(o);l["control/probeta.stl"]=wi(h.mesh),l["control/probeta.txt"]="Columnas "+h.first+" a "+(h.first+h.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(h){l["control/probeta.txt"]=h.message}l["solapes.csv"]=s.clashes.join(`
`),l["ajustes.csv"]=`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,l["masas.csv"]=s.mass.join(`
`),l["equilibrio.txt"]=s.balance,l["limites-de-fabricacion.txt"]=Ge("buildAdvice").textContent+`
`+Ge("measures").textContent,l["origen.txt"]="Referencia de proporciones y principio \xF3ptico: Digital Sundial, Mojoptix, https://www.thingiverse.com/thing:1068443 \xB7 Creative Commons Attribution. Geometr\xEDa param\xE9trica nueva, cartucho, articulaci\xF3n y base propios de SunMagic.",l["bom.csv"]=c.join(`
`),l["montaje.scad"]=u.join(`
`),l["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(h=>h.join(";")).join(`
`),l["montaje.txt"]=["Prototipo \xB7 mm. STEP facetado hasta 35 000 caras. Roscas indicadas en BOM, sin h\xE9lice. Los v\xE1stagos de las fijaciones se representan por el n\xFAcleo, no son planos de torniller\xEDa.","1. Comprobar el di\xE1metro impreso y ensayar el juego radial de "+s.gap+" mm antes del acabado. Fijar portacartucho y nariz con adhesivo compatible en los labios. Cambiar el cartucho completo retirando la tuerca y el eje M4. Evitar el campo de canales.","2. Escariar el alojamiento del casquillo a 6,05 y comprobar el paso del eje. Centrar con adhesivo sin invadir el interior. El eje M4 representado es una envolvente. Elegir un tramo liso sobre el cojinete.","3. Roscar pedestal M4 en ambos extremos. Unir la base desde abajo y el cojinete con esp\xE1rrago desde arriba antes de insertar el terminal. Pegar el apoyo al final.","4. Adherir limbo, centrar el terminal, insertar el eje y ajustar la tuerca. Comprobar fricci\xF3n y movimiento antes de soltar la carga. Verificar la necesidad de calces y retenci\xF3n.","5. Comprobar soporte del receptor y estabilidad antes del montaje.","6. Introducir el mu\xF1\xF3n en el cojinete y retener con pasador. Retirar antes de girar 90\xB0 y reinsertar. Prever bloqueo angular adicional. Solapes CSV eval\xFAa el montaje actual. El barrido solo incluye terminal y horquilla.","7. Los desarrollos interiores son geom\xE9tricos, sin compensaci\xF3n de plegado o fibra neutra. DXF en mm sin texto. Los mapas UV no son contornos de corte. El CSV compara las secciones transversales.","8. No hay certificaci\xF3n de tolerancias ISO, resistencia ni validaci\xF3n f\xEDsica."].join(`
`);for(let h of["angular","calendar","vernier"])l["escalas/"+h+".svg"]=Sf(h,nn("tick"),o.mode,(nn("count")-1)*o.step/2);Object.assign(l,yf(a,a?Bu(a,o):null,s,o.m,s.H-18)),l["planos/alzado.svg"]=$_(o.lib,t),e("zip",bf(l),"fabricacion")}),()=>{Ge("parts").replaceChildren(),Ge("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function $_(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,o=[];for(let c of e){let u=ja(n,c.mesh);try{let h=u.project();try{let d="";for(let f of h.toPolygons()){for(let[g,[x,p]]of f.entries())t=Math.min(t,x),i=Math.max(i,x),r=Math.min(r,p),s=Math.max(s,p),d+=(g?"L":"M")+Wt(x)+" "+Wt(-p);d+="Z"}o.push('<path id="p-'+c.name+'" d="'+d+'"/>')}finally{h.delete()}}finally{u.delete()}}let a=Wt(i-t),l=Wt(s-r);return Zr(Math.max(110,a+16),l+26,'<g transform="translate('+Wt(8-t)+" "+Wt(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(l+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+l+" mm \xB7 1:1</text>")}var zu=Math.PI/180,Gn=(...n)=>new $(...n);function Rf(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art"),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),engrave:n("marking")}}function Za(n,e,t){let{kind:i,r,arc:s,thick:o}=n;if(i==="off")return null;let a=i==="flat"||i==="axial",l=i==="sphere",c=i==="spiral",u=["orbit","sella","petal","double"].includes(i),h=u?n.profile:null,d=s*zu,f=h?.width||e.length+6,g=Math.min(2.6,f/r),[x,p,m]=i==="cylinder"||i==="flat"?[Gn(0,1,0),Gn(-1,0,0),Gn(0,0,1)]:[Gn(...t.forward([1,0,0])),Gn(...t.forward([0,1,0])),Gn(...t.forward([0,0,1]))];p.applyAxisAngle(x,n.tilt*zu),m.applyAxisAngle(x,n.tilt*zu);let w=Gn(n.x,n.y,n.z),b=s===360&&!a&&!c,E=l?32:i==="sella"?12:1,U=a?1:Math.max(8,Math.ceil(s/3)),I=l?r*g:f,C=a?f:r*d*(c?1.2:1);function F(X){let oe=h?.rows.length-1,he=Math.floor(X*oe),Te=X*oe-he,[Ne,be]=h?h.rows[he].map((ke,k)=>ke*(1-Te)+h.rows[Math.min(he+1,oe)][k]*Te):[0,f],Oe=i==="double"?1+.15*Math.sin(2*Math.PI*X)**2:i==="petal"?1+.12*Math.sin(Math.PI*X):1;return[Ne,be*Oe]}function q(X,oe,he=0){let Te=(oe-.5)*d,Ne=(X-.5)*g,be=r*(c?1+.4*oe:i==="sella"?1+.12*((2*X-1)**2-Math.sin(Math.PI*oe)**2):1)+he,Oe=be*(l?Math.cos(Ne):1),[ke,k]=F(oe);return w.clone().addScaledVector(x,l?be*Math.sin(Ne):ke+(X-.5)*k).addScaledVector(p,a?-be:-Oe*Math.cos(Te)).addScaledVector(m,a?(oe-.5)*f:Oe*Math.sin(Te))}let _=[],M=[],Y=[],R=[],L=[];for(let X=0;X<2;X++)for(let oe=0;oe<=U;oe++)for(let he=0;he<=E;he++)_.push(q(he/E,oe/U,X*o).toArray()),Y.push(he/E,1-oe/U);let O=(E+1)*(U+1);function z(X,oe,he,Te,Ne){X.push([oe,he,Te],[oe,Te,Ne])}for(let X=0;X<U;X++)for(let oe=0;oe<E;oe++){let he=X*(E+1)+oe,Te=he+1,Ne=Te+E+1,be=Ne-1;z(R,he,be,Ne,Te),z(L,he+O,Te+O,Ne+O,be+O),oe===0&&z(L,he,he+O,be+O,be),oe===E-1&&z(L,Te,Ne,Ne+O,Te+O),!b&&X===0&&z(L,he,Te,Te+O,he+O),!b&&X===U-1&&z(L,be,be+O,Ne+O,Ne)}let se=new Map,ee=[],pe=_.map((X,oe)=>{let he=b&&oe%O>=O-(E+1)?oe-U*(E+1):oe;return se.has(he)||(se.set(he,ee.length),ee.push(_[he])),se.get(he)});for(let X of[...R,...L])M.push(X.map(oe=>pe[oe]));let ue=new In;ue.setAttribute("position",new ln(_.flat(),3)),ue.setAttribute("uv",new ln(Y,2)),ue.setIndex([...R,...L].flat()),ue.addGroup(0,R.length*3,0),ue.addGroup(R.length*3,L.length*3,1),ue.computeVertexNormals();let Ce=new ai({side:Fn}),re=new kt(ue,[Ce,Ce]),J=Math.min(..._.map(X=>X[1]));function G(X,oe){return new $r(X,oe,.001).intersectObject(re,!1)[0]}return{point:q,section:F,width:I,height:C,minY:J,g:ue,trace:G,inner:R,vertices:_,mesh:{vertices:ee,faces:M},o:n,dispose(){ue.dispose(),Ce.dispose()}}}function j_(n,e,t,i,r){let s=Gn(...e).normalize(),o=Gn(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/i);let a=s.clone().cross(o),l=r/2-t.dot(o),c=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:h,indices:d}of n){let f=new Float32Array(h.length),g=Gn();for(let x=0;x<h.length;x+=3)g.fromArray(h,x),f[x]=g.dot(o)+l,f[x+1]=g.dot(a)+c,f[x+2]=g.dot(s);for(let x=0;x<d.length;x+=3){let p=3*d[x],m=3*d[x+1],w=3*d[x+2];f[p+1]>f[m+1]&&([p,m]=[m,p]),f[m+1]>f[w+1]&&([m,w]=[w,m]),f[p+1]>f[m+1]&&([p,m]=[m,p]);let b=f[p+1],E=f[m+1],U=f[w+1];for(let I=Math.max(0,Math.ceil(b-.5));I<Math.min(r,U-.5);I++){let C=I+.5,F=C<E?p:m,q=C<E?m:w,_=(C-b)/(U-b),M=(C-f[F+1])/(f[q+1]-f[F+1]),Y=f[p]+(f[w]-f[p])*_,R=f[F]+(f[q]-f[F])*M,L=f[p+2]+(f[w+2]-f[p+2])*_,O=f[F+2]+(f[q+2]-f[F+2])*M;Y>R&&([Y,R]=[R,Y],[L,O]=[O,L]);let z=(O-L)/(R-Y);for(let se=Math.max(0,Math.ceil(Y-.5));se<Math.min(r,R-.5);se++){let ee=I*r+se;u[ee]=Math.max(u[ee],L+(se+.5-Y)*z)}}}}return(h,d)=>{let f=Math.floor(h.dot(o)+l),g=Math.floor(h.dot(a)+c);return f>=0&&f<r&&g>=0&&g<r&&u[g*r+f]>h.dot(s)+d}}function Pf(n,e,t,i,r,s){let o=r.width,a=r.height,l=r.getContext("2d"),c=l.createImageData(o,a),u=c.data,h=2.1*Math.max(...n.vertices.map(m=>Gn(...m).length())),d=1024,f=Pr(t.world,s?1:7),g=new Uint8Array(o*a),x=Gn();if(!n.coords){let m=n.coords=new Float32Array(o*a*3);for(let w=0;w<a;w++)for(let b=0;b<o;b++)n.point((b+.5)/o,(w+.5)/a).toArray(m,3*(w*o+b))}if(t.alt>0)for(let m of f){if(m[1]<=0)continue;let w=j_(e,m,i,h,d);for(let b=0;b<g.length;b++)w(x.fromArray(n.coords,3*b).add(i),h/d*1.6)||g[b]++}let p={Cer\u00E1mica:[247,229,193],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230]}[n.o.material];for(let m=0;m<g.length;m++){let w=.17+.83*g[m]/f.length;for(let b=0;b<3;b++)u[4*m+b]=p[b]*w;u[4*m+3]=255}if(l.putImageData(c,0,0),n.o.art&&Eo(JSON.parse(n.o.art),l),n.o.engrave!=="Ninguno"){l.fillStyle="#765235";for(let m=0;m<=20;m++)l.fillRect(0,m*(a-2)/20,m%5?7:15,2);n.o.engrave==="Escala y nombre"&&(l.font="bold 14px Georgia",l.fillText("SunMagic",20,18))}}function zs(n,e,t,i=!1){let r=0,s=0,o=0,a=0,l=Gn(...t.world).normalize(),c=l.clone().negate();if(t.alt>0)for(let u of e.cells){if(!to(e,u,t.local).open)continue;r++;let h=Gn(...t.forward([u.x,0,u.z])),d=n.trace(h,c);if(!(!d||d.face.materialIndex!==0)){if(n.trace(h,l)){o++;continue}s++,a+=1-Math.abs(d.face.normal.dot(l))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=f=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[f]+"</svg>",i=["digital","planar","shadow","ring","dial"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=f=>f==="custom"?n[f]:"Sun"+n[f];function a(f){try{return localStorage.getItem("solar.nav."+f)}catch{}}function l(f,g){try{localStorage.setItem("solar.nav."+f,g)}catch{}}function c(f){let g=a(f);return r.includes(g)?g:"digital"}function u(f,g){return"#"+(f==="ring"?"ring":(f==="planar"?"planar/":"")+g)}function h(){let f=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||a("last")||"digital",[g,x]=f.split("/"),p=g==="planar"||g==="lab"?"planar":g==="ring"?"ring":"digital",m=p==="planar"||x&&g==="digital"?x:g;return{family:p,mode:r.includes(m)?m:c(p)}}function d(f,g=!1,x=!1){let p=L=>document.querySelector(L),m=g?"lab":f,w=document.createElement("style");w.textContent=`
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
`,document.head.append(w);let b=document.createElement("button"),E=matchMedia("(prefers-color-scheme: light)");b.id="tone",p("#help").before(b);let U="auto";try{U=localStorage.getItem("solar.theme")||U}catch{}function I(){document.documentElement.dataset.theme=U==="auto"?E.matches?"light":"dark":U;let L=z=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+z+"</svg>";b.innerHTML=L({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[U]);let O=p("button#reset[aria-label*=Restablecer]");O&&(O.innerHTML=L('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),b.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[U]+" \xB7 Cambiar",b.setAttribute("aria-label",b.title)}b.onclick=()=>{U={auto:"light",light:"dark",dark:"auto"}[U];try{localStorage.setItem("solar.theme",U)}catch{}I()},E.addListener(I),I(),document.addEventListener("DOMContentLoaded",I),addEventListener("storage",L=>{L.key==="solar.theme"&&(U=L.newValue||"auto",I())}),p("header").id="bar",p("#brand").href="/sunmagic/",p("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",p("#help").textContent=x?"Taller":"Manual";let C=p("nav");C.id="tools",C.setAttribute("aria-label","Instrumentos");let F=p("h1");F.className="instrument",w.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let q=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,_={};for(let L of i){let O=_[L]=document.createElement("a");O.innerHTML=t(L)+"<span>"+o(L)+"</span>",O.onclick=z=>{z.ctrlKey||z.metaKey||z.shiftKey||z.altKey||(L==="shadow"||L==="dial")&&f!==L||(q&&L!=="ring"?(z.preventDefault(),parent.postMessage({sunFamily:L},location.origin)):!x&&O.hasAttribute("aria-current")&&z.preventDefault())},C.append(O)}let M=p("link[rel=icon]")||document.createElement("link");M.rel="icon",document.head.append(M);function Y(L,O,z=""){let se=L==="ring";!x&&L!=="shadow"&&L!=="dial"&&(l("last",u(L,O).slice(1)),se||l(L,O));for(let pe of i){let ue=_[pe];ue.removeAttribute("aria-current"),pe===L&&ue.setAttribute("aria-current","page"),ue.href=pe==="dial"||pe==="shadow"?"/sunmagic/"+pe+"/":(x||se||f==="shadow"||f==="dial"?"/sunmagic/":"")+u(pe,c(pe)),q&&(ue.target="_top")}F.innerHTML="";let ee=se?"ring":O;if(x)F.innerHTML=t(ee)+"Manual \xB7 "+(L==="planar"?"SunPlanar \xB7 ":"")+o(ee);else if(L==="dial"){F.innerHTML=t("dial")+"SunDial \xB7 Libra";let pe=document.createElement("span");pe.className="caption",pe.textContent=z,F.append(pe)}else{let pe=document.createElement("label"),ue=document.createElement("select");pe.innerHTML=t(ee),ue.id="variant",ue.setAttribute("aria-label","Modo de "+o(L));for(let re of se?Object.keys(s):r)ue.add(new Option(se?s[re]:o(re),re));ue.value=O,ue.onchange=()=>{se?p('#forms [data-mode="'+ue.value+'"]')?.click():location.hash=u(L,ue.value)},pe.append(ue),F.append(pe);let Ce=document.createElement("span");Ce.className="caption",Ce.textContent=z,F.append(Ce)}M.href="data:image/svg+xml,"+encodeURIComponent(t(L).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=Y,Y(f==="dial"?"dial":f==="shadow"?"shadow":f==="ring"?"ring":g?"planar":"digital",f==="ring"?"movil1":f),p("#brand").href="/sunmagic/changelog.html#magic",p("#brand").title="Versiones e historial de SunMagic",x&&q&&(p("#help").href="./")}globalThis.SunIdentity={mount:d,icon:t,route:h,last:c,hash:u,label:o}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["Dos luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Resolver restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
`,document.head.append(e);function t(r){let s=document.createElement("button"),o=document.createElement("dialog");s.type="button",s.className="modeOpen",s.setAttribute("aria-haspopup","dialog"),o.className="modeMenu",o.setAttribute("aria-label","Elegir modalidad"),document.body.append(o),r.after(s),r.classList.add("enhanced"),r.tabIndex=-1,r.setAttribute("aria-hidden","true");let a=u=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="'+n[u.value][1]+'"/></svg>';function l(){let u=r.selectedOptions[0];!u||!n[u.value]||(s.innerHTML=a(u),s.append(u.text+" \u25BE"),s.setAttribute("aria-label","Modo \xB7 "+u.text))}r.addEventListener("change",()=>queueMicrotask(l)),r.syncMenu=l,l(),s.onclick=u=>{u.preventDefault(),o.replaceChildren();for(let d of r.options){let f=document.createElement("button"),g=document.createElement("span"),x=document.createElement("strong");f.innerHTML=a(d),x.textContent=d.text,g.append(x,n[d.value][0]),f.append(g),f.setAttribute("aria-pressed",d.selected),f.onclick=()=>{o.close(),r.value!==d.value&&(r.value=d.value,r.dispatchEvent(new Event("change",{bubbles:!0})))},o.append(f)}let h=document.createElement("button");h.textContent="Cerrar",h.onclick=()=>o.close(),o.append(h),o.showModal(),o.querySelector("[aria-pressed=true]")?.focus()},o.onclick=u=>{u.target===o&&o.close()};let c=new MutationObserver(()=>{r.isConnected||(o.remove(),c.disconnect())});c.observe(r.closest("h1")||r.parentNode,{childList:!0,subtree:!0})}function i(){for(let r of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))r.options.length&&[...r.options].every(s=>n[s.value])&&t(r)}addEventListener("DOMContentLoaded",()=>{i(),new MutationObserver(i).observe(document.body,{childList:!0,subtree:!0})})})();var rn=n=>document.getElementById(n),Vu=()=>Rf(n=>rn(n).value);function If({receptor:n,height:e,check:t},i){rn("scene").hidden=i,rn("unfold").hidden=!i,rn("surfaceInfo").hidden=!n,rn("controls").hidden=rn("flat").hidden=rn("wallFormats").hidden=!n,rn("follow").hidden=!!n,rn("aperture").closest("label").hidden=["axial","flat"].includes(n?.o.kind),rn("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?" La elevaci\xF3n extra se suma a la holgura autom\xE1tica.":" Elige la geometr\xEDa del receptor."),n&&(rn("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",rn("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 "))}function Lf({refresh:n,save:e,viewer:t,get:i,stop:r}){rn("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),l=o.width,c=o.height,u=o.o.engrave==="Ninguno"?"":Array.from({length:21},(d,f)=>'<path d="M0 '+f*c/20+"h"+(f%5?7:15)*l/512+'"/>').join(""),h='<svg xmlns="http://www.w3.org/2000/svg" width="'+l+'mm" height="'+c+'mm" viewBox="0 0 '+l+" "+c+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+l+'" height="'+c+'"/>'+u+"</g>"+(o.o.engrave==="Escala y nombre"?'<text x="'+20*l/512+'" y="'+18*c/512+'" font-size="'+14*c/512+'">SunMagic</text>':"")+"</svg>";e(a,a==="svg"?h:a==="step"?Lr(o.mesh):wi(o.mesh),"receptor")},rn("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:l}=i();if(!s)return;r();let c,u=rn("searchResult");rn("searchWall").disabled=!0;try{let h=o.filter((d,f)=>f%Math.ceil(o.length/7)===0);for(let d of["coax","cylinder","sphere","spiral","flat"])for(let f of[1.6,2.1,2.7].map(g=>Math.ceil(g*s.radius))){let g={...Vu(),kind:d,r:f,arc:d==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(f<10||f>180)continue;let x=Za(g,s,a(o[0])),p=0,m=0,w=0;for(let b of h){let E=zs(x,s,a(b));m+=E.hits,w+=E.open,p+=(E.hits*(1-.35*E.stretch)-E.blocked)/(E.open||1)}if(p=p/h.length-8e-4*(2*f+Math.max(0,-x.minY)),x.dispose(),w&&m&&(!c||c.score<p)&&(c={o:g,score:p,hits:m,total:w}),u.textContent="Comparando "+d+" \xB7 "+f+" mm\u2026",await new Promise(b=>setTimeout(b,0)),l!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!c){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}rn("receiver").value=c.o.kind,rn("radius").value=c.o.r,rn("aperture").value=c.o.arc;for(let d of["rx","ry","rz","tilt"])rn(d).value=0;n(),u.textContent=c.hits+"/"+c.total+" rayos sobre "+h.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{rn("searchWall").disabled=!1}}}async function Z_(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:v}=await import("node:module");var o=v(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function v(N,W,de=(Ee=>Ee)){if(W)for(let Ee of W)N.push_back(de(Ee));return N}function y(N=0){return typeof N!="object"&&(N={segments:N}),{...t._DefaultCircularQuality(),...N}}t.segmentsFor=function(N,W){return t._SegmentsFor(y(W),N)},t.forDivisions=function(N,W){return t._ForDivisions(N,W)};function A(N,W=(de=>de)){let de=[],Ee=N.size();for(let Be=0;Be<Ee;Be++)de.push(W(N.get(Be)));return de}function P(N,W,de){let Ee={failed:!1,failure:void 0},Be=oh(N(Ee),W),rt;try{rt=de(Be)}finally{ah(Be)}if(Ee.failed)throw rt.delete(),Ee.failure;return rt}function V(N){return N._IsEmpty()?N.status():"NoError"}function K(N){let W=V(N);if(W!=="NoError")throw new t.ManifoldError(W)}function ne(N){for(let W of N){let de=V(W);if(de!=="NoError"){for(let Ee of N)Ee.delete();throw new t.ManifoldError(de)}}return N}function Q(N){return ne([N])[0]}function fe(N){return typeof N?.[0]=="number"||typeof N?.x=="number"}function ye(N){let W=Array.isArray(N)?N:[...N];if(W.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};fe(W[0])&&(W=[W]);let de=W.length,Ee=0,Be=W!==N;for(let tn=0;tn<de;tn++){let Yn=W[tn];Array.isArray(Yn)||(Be||(W=W.slice(),Be=!0),Yn=[...Yn],W[tn]=Yn),Ee+=Yn.length}let rt=new Float64Array(Ee*2),Nt=new Uint32Array(de+1),yt=0,qt=0;for(let tn=0;tn<de;tn++){let Yn=W[tn],jt=Yn.length;for(let Ys=0;Ys<jt;Ys++){let $s=Yn[Ys];Array.isArray($s)?(rt[yt++]=$s[0],rt[yt++]=$s[1]):(rt[yt++]=$s.x,rt[yt++]=$s.y)}qt+=jt,Nt[tn+1]=qt}return{points:rt,offsets:Nt}}function we(N){return N[0]instanceof Array?{x:N[0][0],y:N[0][1]}:typeof N[0]=="number"?{x:N[0],y:N[1]??0}:N[0]}function Pe(N){return N[0]instanceof Array?{x:N[0][0],y:N[0][1],z:N[0][2]}:typeof N[0]=="number"?{x:N[0],y:N[1]??0,z:N[2]??0}:N[0]}function qe(N){if(N==="Square")return 0;if(N==="Round")return 1;if(N==="Miter")return 2;if(N==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ze(N,W){if(N.length!==W)throw new TypeError(`Expected matrix with ${W} elements`)}let tt=t.CrossSection;function at(N,W){if(N instanceof tt)return W(N);let de=new t.CrossSection(N);try{return W(de)}finally{de.delete()}}t.CrossSection.prototype.translate=function(...N){return this._Translate(we(N))},t.CrossSection.prototype.scale=function(N){return typeof N=="number"?this._Scale({x:N,y:N}):this._Scale(we([N]))},t.CrossSection.prototype.transform=function(N){return Ze(N,9),this._Transform(N)},t.CrossSection.prototype.mirror=function(N){return this._Mirror(we([N]))},t.CrossSection.prototype.warp=function(N){return P(W=>function(de){if(!W.failed)try{let Ee=Ae(de,"double"),Be=Ae(de+8,"double"),rt=[Ee,Be];N(rt),D(de,rt[0],"double"),D(de+8,rt[1],"double")}catch(Ee){W.failed=!0,W.failure=Ee}},"vi",W=>this._Warp(W))},t.CrossSection.prototype.warpBatch=function(N){return P(W=>function(de,Ee){if(!W.failed)try{let Be=t.HEAPF64??O;if(!Be)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let rt=new Float64Array(Be.buffer,de,Ee*2).slice();N(rt,Ee);let Nt=t.HEAPF64??O;new Float64Array(Nt.buffer,de,Ee*2).set(rt)}catch(Be){W.failed=!0,W.failure=Be}},"vii",W=>this._WarpBatch(W))},t.CrossSection.prototype.decompose=function(){let N=this._Decompose(),W=A(N);return N.delete(),W},t.CrossSection.prototype.bounds=function(){let N=this._Bounds();return{min:["x","y"].map(W=>N.min[W]),max:["x","y"].map(W=>N.max[W])}},t.CrossSection.prototype.windingNumber=function(N){let W=new t.Vector_vec2;for(let Be of N)W.push_back(we([Be]));let de=this._WindingNumber(W);W.delete();let Ee=A(de);return de.delete(),Ee},t.CrossSection.prototype.offset=function(N,W="Round",de=2,Ee=0){return this._Offset(N,qe(W),de,y(Ee))},t.CrossSection.prototype.simplify=function(N=0){return this._Simplify(N)},t.CrossSection.prototype.extrude=function(N,W=0,de=0,Ee=[1,1],Be=!1){typeof Ee=="number"&&(Ee=[Ee,Ee]),Ee=we([Ee]);let rt=this._ToPolygons(),Nt=t._Extrude(rt,N,W,de,Ee);rt.delete();let yt=Q(Nt);if(!Be)return yt;let qt=yt._Translate({x:0,y:0,z:-N/2});return yt.delete(),qt},t.CrossSection.prototype.revolve=function(N=0,W=360){let de=this._ToPolygons(),Ee=t._Revolve(de,y(N),W);return de.delete(),Q(Ee)},t.CrossSection.prototype.add=function(N){return at(N,W=>this._add(W))},t.CrossSection.prototype.subtract=function(N){return at(N,W=>this._subtract(W))},t.CrossSection.prototype.intersect=function(N){return at(N,W=>this._intersect(W))},t.CrossSection.prototype.toPolygons=function(){let{points:N,offsets:W}=this._ToPolygonsPacked(),de=W.length-1,Ee=new Array(de);for(let Be=0;Be<de;Be++){let rt=W[Be],Nt=W[Be+1],yt=new Array(Nt-rt);for(let qt=rt,tn=0;qt<Nt;qt++,tn++)yt[tn]=[N[qt*2],N[qt*2+1]];Ee[Be]=yt}return Ee},t.Manifold.prototype.warp=function(N){let W=P(de=>function(Ee){if(!de.failed)try{let Be=Ae(Ee,"double"),rt=Ae(Ee+8,"double"),Nt=Ae(Ee+16,"double"),yt=[Be,rt,Nt];N(yt),D(Ee,yt[0],"double"),D(Ee+8,yt[1],"double"),D(Ee+16,yt[2],"double")}catch(Be){de.failed=!0,de.failure=Be}},"vi",de=>this._Warp(de));return Q(W)},t.Manifold.prototype.warpBatch=function(N){let W=P(de=>function(Ee,Be){if(!de.failed)try{let rt=t.HEAPF64??O;if(!rt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Nt=new Float64Array(rt.buffer,Ee,Be*3).slice();N(Nt,Be);let yt=t.HEAPF64??O;new Float64Array(yt.buffer,Ee,Be*3).set(Nt)}catch(rt){de.failed=!0,de.failure=rt}},"vii",de=>this._WarpBatch(de));return Q(W)};for(let N of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let W=t.Manifold.prototype["_"+N[0].toUpperCase()+N.slice(1)];t.Manifold.prototype[N]=function(...de){return Q(W.apply(this,de))}}t.Manifold.prototype.asOriginal=function(N=-1){return Q(this._AsOriginal(N))};for(let N of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let W=t.Manifold.prototype["_"+N[0].toUpperCase()+N.slice(1)];t.Manifold.prototype[N]=function(...de){return K(this),W.apply(this,de)}}t.Manifold.prototype.getPrecision=function(){let N=this._GetPrecision();return K(this),N},t.Manifold.prototype.minGap=function(N,W){return K(this),K(N),this._MinGap(N,W)},t.Manifold.prototype.calculateNormals=function(N=52.5){return Q(this._CalculateNormals(N))},t.Manifold.prototype.smoothByNormals=function(){return Q(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(N,W){let de=this._NumProp(),Ee=P(Be=>function(rt,Nt,yt){if(!Be.failed)try{let qt=[];for(let jt=0;jt<N;++jt)qt[jt]=Ae(rt+8*jt,"double");let tn=[];for(let jt=0;jt<3;++jt)tn[jt]=Ae(Nt+8*jt,"double");let Yn=[];for(let jt=0;jt<de;++jt)Yn[jt]=Ae(yt+8*jt,"double");W(qt,tn,Yn);for(let jt=0;jt<N;++jt)D(rt+8*jt,qt[jt],"double")}catch(qt){Be.failed=!0,Be.failure=qt}},"viii",Be=>this._SetProperties(N,Be));return Q(Ee)},t.Manifold.prototype.translate=function(...N){return this._Translate(Pe(N))},t.Manifold.prototype.rotate=function(N,W,de){return Array.isArray(N)?this._Rotate(...N):this._Rotate(N,W??0,de??0)},t.Manifold.prototype.scale=function(N){return typeof N=="number"?this._Scale({x:N,y:N,z:N}):this._Scale(Pe([N]))},t.Manifold.prototype.transform=function(N){return Ze(N,16),this._Transform(N)},t.Manifold.prototype.mirror=function(N){return this._Mirror(Pe([N]))},t.Manifold.prototype.trimByPlane=function(N,W=0){return this._TrimByPlane(Pe([N]),W)},t.Manifold.prototype.slice=function(N=0){K(this);let W=this._Slice(N),de=new tt(W);return W.delete(),de},t.Manifold.prototype.project=function(){K(this);let N=this._Project(),W=new tt(N);return N.delete(),W},t.Manifold.prototype.windingNumber=function(N){K(this);let W=new t.Vector_vec3;for(let Be of N)W.push_back(Pe([Be]));let de=this._WindingNumber(W);W.delete();let Ee=A(de);return de.delete(),Ee},t.Manifold.prototype.rayCast=function(N,W){K(this);let de=this._RayCast(Pe([N]),Pe([W])),Ee=A(de,Be=>({originalID:Be.originalID,faceID:Be.faceID,distance:Be.distance,position:["x","y","z"].map(rt=>Be.position[rt]),normal:["x","y","z"].map(rt=>Be.normal[rt]),crossing:Be.crossing}));return de.delete(),Ee},t.Manifold.prototype.split=function(N){let W=this._Split(N),de=A(W);return W.delete(),ne(de)},t.Manifold.prototype.splitByPlane=function(N,W=0){let de=this._SplitByPlane(Pe([N]),W),Ee=A(de);return de.delete(),ne(Ee)},t.Manifold.prototype.decompose=function(){let N=this._Decompose(),W=A(N);return N.delete(),ne(W)},t.Manifold.prototype.boundingBox=function(){K(this);let N=this._boundingBox();return{min:["x","y","z"].map(W=>N.min[W]),max:["x","y","z"].map(W=>N.max[W])}},t.Manifold.prototype.simplify=function(N=0){return Q(this._Simplify(N))};class ht{constructor(W,{numProp:de=3,triVerts:Ee=new Uint32Array,vertProperties:Be=new W,mergeFromVert:rt=new Uint32Array,mergeToVert:Nt=new Uint32Array,runIndex:yt=new Uint32Array,runOriginalID:qt=new Uint32Array,faceID:tn=new Uint32Array,halfedgeTangent:Yn=new W,runTransform:jt=new W,runFlags:Ys=new Uint8Array}={}){this.numProp=de,this.triVerts=Ee,this.vertProperties=Be,this.mergeFromVert=rt,this.mergeToVert=Nt,this.runIndex=yt,this.runOriginalID=qt,this.faceID=tn,this.halfedgeTangent=Yn,this.runTransform=jt,this.runFlags=Ys}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(W){return this.triVerts.subarray(3*W,3*(W+1))}position(W){return this.vertProperties.subarray(this.numProp*W,this.numProp*W+3)}extras(W){return this.vertProperties.subarray(this.numProp*W+3,this.numProp*(W+1))}tangent(W){return this.halfedgeTangent.subarray(4*W,4*(W+1))}transform(W){let de=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(W>=0&&12*(W+1)<=(this.runTransform?.length??0)))return de;for(let Ee of[0,1,2,3])for(let Be of[0,1,2])de[4*Ee+Be]=this.runTransform[12*W+3*Ee+Be];return de}backside(W){return this.runFlags!=null&&W<this.runFlags.length&&(this.runFlags[W]&1)!==0}hasNormals(W){return this.runFlags!=null&&W<this.runFlags.length&&(this.runFlags[W]&2)!==0}}class xt extends ht{constructor(W){super(Float32Array,W)}merge(W=0){return new xt(t._Merge(this,W))}}class Ft extends ht{constructor(W){super(Float64Array,W)}merge(W=0){return new Ft(t._Merge64(this,W))}}let Ot=Symbol.for("manifold-3d.Mesh64");Ft.prototype[Ot]=!0,t.Mesh=xt,t.Mesh64=Ft,t.Manifold.prototype.getMesh=function(){return K(this),new xt(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return K(this),new Ft(this._GetMesh64JS())},t.ManifoldError=function(W,...de){let Ee=t._ErrorMessage(t.status[W]?.value??-1),Be=Error.apply(this,[Ee,...de]);Be.name=this.name="ManifoldError",this.message=Be.message,this.stack=Be.stack,this.code=W},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(N){let{points:W,offsets:de}=ye(N);return t._OfPolygonsPacked(W,de)},t.CrossSection.evenOdd=function(N){let{points:W,offsets:de}=ye(N);return t._EvenOdd(W,de)},t.CrossSection.nonZero=function(N){let{points:W,offsets:de}=ye(N);return t._NonZero(W,de)},t.CrossSection.square=function(...N){let W;N.length==0?W={x:1,y:1}:typeof N[0]=="number"?W={x:N[0],y:N[0]}:W=we(N);let de=N[1]||!1;return t._Square(W,de)},t.CrossSection.circle=function(N,W=0){return t._Circle(N,y(W))};function pn(N){return function(...W){W.length==1&&(W=W[0]);let de=new t.Vector_crossSection;for(let Be of W)at(Be,rt=>de.push_back(rt));let Ee=t["_crossSection"+N](de);return de.delete(),Ee}}t.CrossSection.union=pn("UnionN"),t.CrossSection.difference=pn("DifferenceN"),t.CrossSection.intersection=pn("IntersectionN");function hn(N,W){v(N,W,de=>de instanceof Array?{x:de[0],y:de[1]}:de)}t.CrossSection.hull=function(...N){N.length==1&&(N=N[0]);let W=new t.Vector_vec2;for(let Ee of N)if(Ee instanceof tt)t._crossSectionCollectVertices(W,Ee);else if(fe(Ee))hn(W,[Ee]);else{let Be=fe(Ee[0])?[Ee]:Ee;for(let rt of Be)hn(W,rt)}let de=t._crossSectionHullPoints(W);return W.delete(),de},t.CrossSection.prototype=Object.create(tt.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>N=>N instanceof tt});let _n=t.Manifold;t.Manifold=function(N){return Q(N?.[Ot]?t._FromMesh64(N):t._FromMesh(N))},t.Manifold.tetrahedron=function(){return Q(t._Tetrahedron())},t.Manifold.cube=function(...N){let W;N.length==0?W={x:1,y:1,z:1}:typeof N[0]=="number"?W={x:N[0],y:N[0],z:N[0]}:W=Pe(N);let de=N[1]||!1;return Q(t._Cube(W,de))},t.Manifold.cylinder=function(N,W,de=-1,Ee=0,Be=!1){return Q(t._Cylinder(N,W,de,y(Ee),Be))},t.Manifold.sphere=function(N,W=0){return Q(t._Sphere(N,y(W)))},t.Manifold.extrude=function(N,W,de=0,Ee=0,Be=[1,1],rt=!1){return at(N,Nt=>Nt.extrude(W,de,Ee,Be,rt))},t.Manifold.revolve=function(N,W=0,de=360){return at(N,Ee=>Ee.revolve(W,de))},t.Manifold.reserveIDs=function(N){return t._ReserveIDs(N)};function bn(N){return function(...W){W.length==1&&(W=W[0]);let de=new t.Vector_manifold;for(let Be of W)de.push_back(Be);let Ee=t["_manifold"+N+"N"](de);return de.delete(),Ee}}t.Manifold.union=bn("Union"),t.Manifold.difference=bn("Difference"),t.Manifold.intersection=bn("Intersection");function kn(N,W,de){return P(Ee=>function(Be){if(Ee.failed)return W-1;try{let rt=Ae(Be,"double"),Nt=Ae(Be+8,"double"),yt=Ae(Be+16,"double");return N([rt,Nt,yt])}catch(rt){return Ee.failed=!0,Ee.failure=rt,W-1}},"di",de)}t.Manifold.levelSet=function(N,W,de,Ee=0,Be=-1){let rt={min:{x:W.min[0],y:W.min[1],z:W.min[2]},max:{x:W.max[0],y:W.max[1],z:W.max[2]}};return Q(kn(N,Ee,Nt=>t._LevelSet(Nt,rt,de,Ee,Be)))},t.ExecutionContext.prototype.fromMesh=function(N){return Q(N?.[Ot]?this._FromMesh64(N):this._FromMesh(N))},t.ExecutionContext.prototype.levelSet=function(N,W,de,Ee=0,Be=-1){let rt={min:{x:W.min[0],y:W.min[1],z:W.min[2]},max:{x:W.max[0],y:W.max[1],z:W.max[2]}};return Q(kn(N,Ee,Nt=>this._LevelSet(Nt,rt,de,Ee,Be)))};function qn(N,W){v(N,W,de=>de instanceof Array?{x:de[0],y:de[1],z:de[2]}:de)}t.Manifold.hull=function(...N){N.length==1&&(N=N[0]);let W=[],de=new t.Vector_vec3;for(let yt of N)yt instanceof _n?W.push(yt):fe(yt)?qn(de,[yt]):qn(de,yt);if(de.size()==0){let yt=new t.Vector_manifold;v(yt,W),de.delete();let qt=t._manifoldHull(yt);return yt.delete(),Q(qt)}let Ee=1/0;for(let yt of W){let qt=V(yt);if(qt!=="NoError")throw de.delete(),new t.ManifoldError(qt);t._manifoldCollectVertices(de,yt),yt._IsEmpty()||(Ee=Math.min(Ee,yt._GetPrecision()))}let Be=t._manifoldHullPoints(de);if(de.delete(),!isFinite(Ee)||Ee==Be._GetPrecision())return Q(Be);let rt=Be._WithPrecision(Ee);Be.delete();let Nt=rt._Hull();return rt.delete(),Q(Nt)},t.Manifold.prototype=Object.create(_n.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>N=>N instanceof _n}),t.triangulate=function(N,W=-1,de=!0){let{points:Ee,offsets:Be}=ye(N),rt=t._Triangulate(Ee,Be,W,de),Nt=rt.length/3,yt=new Array(Nt);for(let qt=0,tn=0;qt<Nt;qt++,tn+=3)yt[qt]=[rt[tn],rt[tn+1],rt[tn+2]];return yt},t.version=function(){let N=t._Version();return[N[0],N[1],N[2]]}};var l=[],c="./this.program",u=(v,y)=>{throw y},h=document.currentScript.src,d="";function f(v){return t.locateFile?t.locateFile(v,d):d+v}var g,x;if(s){var p=o("node:fs");h.startsWith("file:")&&(d=o("node:path").dirname(o("node:url").fileURLToPath(h))+"/"),x=v=>{v=U(v)?new URL(v):v;var y=p.readFileSync(v);return y},g=async(v,y=!0)=>{v=U(v)?new URL(v):v;var A=p.readFileSync(v,y?void 0:"utf8");return A},process.argv.length>1&&(c=process.argv[1].replace(/\\/g,"/")),l=process.argv.slice(2),u=(v,y)=>{throw process.exitCode=v,y}}else if(i||r){try{d=new URL(".",h).href}catch{}r&&(x=v=>{var y=new XMLHttpRequest;return y.open("GET",v,!1),y.responseType="arraybuffer",y.send(null),new Uint8Array(y.response)}),g=async v=>{if(U(v))return new Promise((A,P)=>{var V=new XMLHttpRequest;V.open("GET",v,!0),V.responseType="arraybuffer",V.onload=()=>{if(V.status==200||V.status==0&&V.response){A(V.response);return}P(V.status)},V.onerror=P,V.send(null)});var y=await fetch(v,{credentials:"same-origin"});if(y.ok)return y.arrayBuffer();throw new Error(y.status+" : "+y.url)}}var m=console.log.bind(console),w=console.error.bind(console),b,E=!1,U=v=>v.startsWith("file://"),I,C,F,q,_,M,Y,R,L,O,z,se,ee=!1;function pe(){var v=No.buffer;F=new Int8Array(v),_=new Int16Array(v),q=new Uint8Array(v),M=new Uint16Array(v),Y=new Int32Array(v),R=new Uint32Array(v),L=new Float32Array(v),O=new Float64Array(v),z=new BigInt64Array(v),se=new BigUint64Array(v)}function ue(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Le(t.preRun.shift());k(We)}function Ce(){ee=!0,Tr.K()}function re(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Me(t.postRun.shift());k(gt)}function J(v){t.onAbort?.(v),v="Aborted("+v+")",w(v),E=!0,v+=". Build with -sASSERTIONS for more info.";var y=new WebAssembly.RuntimeError(v);throw C?.(y),y}var G;function X(){return t.locateFile?f("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function oe(v){if(v==G&&b)return new Uint8Array(b);if(x)return x(v);throw"both async and sync fetching of the wasm failed"}async function he(v){if(!b)try{var y=await g(v);return new Uint8Array(y)}catch{}return oe(v)}async function Te(v,y){try{var A=await he(v),P=await WebAssembly.instantiate(A,y);return P}catch(V){w(`failed to asynchronously prepare wasm: ${V}`),J(V)}}async function Ne(v,y,A){if(!v&&!U(y)&&!s)try{var P=fetch(y,{credentials:"same-origin"}),V=await WebAssembly.instantiateStreaming(P,A);return V}catch(K){w(`wasm streaming compile failed: ${K}`),w("falling back to ArrayBuffer instantiation")}return Te(y,A)}function be(){var v={a:jp};return v}async function Oe(){function v(K,ne){return Tr=K.exports,Tr=Zp(Tr),$p(Tr),pe(),Tr}function y(K){return v(K.instance)}var A=be();if(t.instantiateWasm)return new Promise((K,ne)=>{t.instantiateWasm(A,(Q,fe)=>{K(v(Q,fe))})});G??(G=X());var P=await Ne(b,G,A),V=y(P);return V}class ke{constructor(y){uh(this,"name","ExitStatus");this.message=`Program terminated with exit(${y})`,this.status=y}}var k=v=>{for(;v.length>0;)v.shift()(t)},gt=[],Me=v=>gt.push(v),We=[],Le=v=>We.push(v);function Ae(v,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":return F[v>>>0];case"i8":return F[v>>>0];case"i16":return _[v>>>1>>>0];case"i32":return Y[v>>>2>>>0];case"i64":return z[v>>>3>>>0];case"float":return L[v>>>2>>>0];case"double":return O[v>>>3>>>0];case"*":return R[v>>>2>>>0];default:J(`invalid type for getValue: ${y}`)}}var He=!0;function D(v,y,A="i8"){switch(A.endsWith("*")&&(A="*"),A){case"i1":F[v>>>0]=y;break;case"i8":F[v>>>0]=y;break;case"i16":_[v>>>1>>>0]=y;break;case"i32":Y[v>>>2>>>0]=y;break;case"i64":z[v>>>3>>>0]=BigInt(y);break;case"float":L[v>>>2>>>0]=y;break;case"double":O[v>>>3>>>0]=y;break;case"*":R[v>>>2>>>0]=y;break;default:J(`invalid type for setValue: ${A}`)}}class S{constructor(y){this.excPtr=y,this.ptr=y-24}set_type(y){R[this.ptr+4>>>2>>>0]=y}get_type(){return R[this.ptr+4>>>2>>>0]}set_destructor(y){R[this.ptr+8>>>2>>>0]=y}get_destructor(){return R[this.ptr+8>>>2>>>0]}set_caught(y){y=y?1:0,F[this.ptr+12>>>0]=y}get_caught(){return F[this.ptr+12>>>0]!=0}set_rethrown(y){y=y?1:0,F[this.ptr+13>>>0]=y}get_rethrown(){return F[this.ptr+13>>>0]!=0}init(y,A){this.set_adjusted_ptr(0),this.set_type(y),this.set_destructor(A)}set_adjusted_ptr(y){R[this.ptr+16>>>2>>>0]=y}get_adjusted_ptr(){return R[this.ptr+16>>>2>>>0]}}var ie=0,ge=0;function xe(v,y,A){v>>>=0,y>>>=0,A>>>=0;var P=new S(v);throw P.init(y,A),ie=v,ge++,ie}var ve=()=>J(""),Ye={},Re=v=>{for(;v.length;){var y=v.pop(),A=v.pop();A(y)}};function ze(v){return this.fromWireType(R[v>>>2>>>0])}var mt={},Se={},Ie={},nt=class extends Error{constructor(y){super(y),this.name="InternalError"}},Qe=v=>{throw new nt(v)},Fe=(v,y,A)=>{v.forEach(Q=>Ie[Q]=y);function P(Q){var fe=A(Q);fe.length!==v.length&&Qe("Mismatched type converter count");for(var ye=0;ye<v.length;++ye)j(v[ye],fe[ye])}var V=new Array(y.length),K=[],ne=0;for(let[Q,fe]of y.entries())Se.hasOwnProperty(fe)?V[Q]=Se[fe]:(K.push(fe),mt.hasOwnProperty(fe)||(mt[fe]=[]),mt[fe].push(()=>{V[Q]=Se[fe],++ne,ne===K.length&&P(V)}));K.length===0&&P(V)},vt=function(v){v>>>=0;var y=Ye[v];delete Ye[v];var A=y.rawConstructor,P=y.rawDestructor,V=y.fields,K=V.map(ne=>ne.getterReturnType).concat(V.map(ne=>ne.setterArgumentType));Fe([v],K,ne=>{var Q={};for(var[fe,ye]of V.entries()){let we=ne[fe],Pe=ye.getter,qe=ye.getterContext,Ze=ne[fe+V.length],tt=ye.setter,at=ye.setterContext;Q[ye.fieldName]={read:ht=>we.fromWireType(Pe(qe,ht)),write:(ht,xt)=>{var Ft=[];tt(at,ht,Ze.toWireType(Ft,xt)),Re(Ft)},optional:we.optional}}return[{name:y.name,fromWireType:we=>{var Pe={};for(var qe in Q)Pe[qe]=Q[qe].read(we);return P(we),Pe},toWireType:(we,Pe)=>{for(var qe in Q)if(!(qe in Pe)&&!Q[qe].optional)throw new TypeError(`Missing field: "${qe}"`);var Ze=A();for(qe in Q)Q[qe].write(Ze,Pe[qe]);return we!==null&&we.push(P,Ze),Ze},readValueFromPointer:ze,destructorFunction:P}]})},je=v=>{v>>>=0;for(var y="";;){var A=q[v++>>>0];if(!A)return y;y+=String.fromCharCode(A)}},St=class extends Error{constructor(y){super(y),this.name="BindingError"}},H=v=>{throw new St(v)};function me(v,y,A={}){var P=y.name;if(v||H(`type "${P}" must have a positive integer typeid pointer`),Se.hasOwnProperty(v)){if(A.ignoreDuplicateRegistrations)return;H(`Cannot register type '${P}' twice`)}if(Se[v]=y,delete Ie[v],mt.hasOwnProperty(v)){var V=mt[v];delete mt[v],V.forEach(K=>K())}}function j(v,y,A={}){return me(v,y,A)}var ae=(v,y,A)=>{switch(y){case 1:return A?P=>F[P>>>0]:P=>q[P>>>0];case 2:return A?P=>_[P>>>1>>>0]:P=>M[P>>>1>>>0];case 4:return A?P=>Y[P>>>2>>>0]:P=>R[P>>>2>>>0];case 8:return A?P=>z[P>>>3>>>0]:P=>se[P>>>3>>>0];default:throw new TypeError(`invalid integer width (${y}): ${v}`)}},_e=function(v,y,A,P,V){v>>>=0,y>>>=0,A>>>=0,y=je(y);let K=P===0n,ne=Q=>Q;if(K){let Q=A*8;ne=fe=>BigInt.asUintN(Q,fe),V=ne(V)}j(v,{name:y,fromWireType:ne,toWireType:(Q,fe)=>(typeof fe=="number"&&(fe=BigInt(fe)),fe),readValueFromPointer:ae(y,A,!K),destructorFunction:null})};function De(v,y,A,P){v>>>=0,y>>>=0,y=je(y),j(v,{name:y,fromWireType:function(V){return!!V},toWireType:function(V,K){return K?A:P},readValueFromPointer:function(V){return this.fromWireType(q[V>>>0])},destructorFunction:null})}var ot=v=>({count:v.count,deleteScheduled:v.deleteScheduled,preservePointerOnDelete:v.preservePointerOnDelete,ptr:v.ptr,ptrType:v.ptrType,smartPtr:v.smartPtr,smartPtrType:v.smartPtrType}),ut=v=>{function y(A){return A.$$.ptrType.registeredClass.name}H(y(v)+" instance already deleted")},It=!1,pt=v=>{},Xt=v=>{v.smartPtr?v.smartPtrType.rawDestructor(v.smartPtr):v.ptrType.registeredClass.rawDestructor(v.ptr)},xn=v=>{v.count.value-=1;var y=v.count.value===0;y&&Xt(v)},wn=v=>globalThis.FinalizationRegistry?(It=new FinalizationRegistry(y=>{xn(y.$$)}),wn=y=>{var A=y.$$,P=!!A.smartPtr;if(P){var V={$$:A};It.register(y,V,y)}return y},pt=y=>It.unregister(y),wn(v)):(wn=y=>y,v),ti=[],En=()=>{for(;ti.length;){var v=ti.pop();v.$$.deleteScheduled=!1,v.delete()}},_i,On=()=>{let v=bi.prototype;Object.assign(v,{isAliasOf(A){if(!(this instanceof bi)||!(A instanceof bi))return!1;var P=this.$$.ptrType.registeredClass,V=this.$$.ptr;A.$$=A.$$;for(var K=A.$$.ptrType.registeredClass,ne=A.$$.ptr;P.baseClass;)V=P.upcast(V),P=P.baseClass;for(;K.baseClass;)ne=K.upcast(ne),K=K.baseClass;return P===K&&V===ne},clone(){if(this.$$.ptr||ut(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var A=wn(Object.create(Object.getPrototypeOf(this),{$$:{value:ot(this.$$)}}));return A.$$.count.value+=1,A.$$.deleteScheduled=!1,A},delete(){this.$$.ptr||ut(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&H("Object already scheduled for deletion"),pt(this),xn(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ut(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&H("Object already scheduled for deletion"),ti.push(this),ti.length===1&&_i&&_i(En),this.$$.deleteScheduled=!0,this}});let y=Symbol.dispose;y&&(v[y]=v.delete)};function bi(){}var ni=(v,y)=>Object.defineProperty(y,"name",{value:v}),Ws={},Sr=(v,y,A)=>{if(v[y].overloadTable===void 0){var P=v[y];v[y]=function(...V){return v[y].overloadTable.hasOwnProperty(V.length)||H(`Function '${A}' called with an invalid number of arguments (${V.length}) - expects one of (${v[y].overloadTable})!`),v[y].overloadTable[V.length].apply(this,V)},v[y].overloadTable=[],v[y].overloadTable[P.argCount]=P}},Qi=(v,y,A)=>{t.hasOwnProperty(v)?((A===void 0||t[v].overloadTable!==void 0&&t[v].overloadTable[A]!==void 0)&&H(`Cannot register public name '${v}' twice`),Sr(t,v,v),t[v].overloadTable.hasOwnProperty(A)&&H(`Cannot register multiple overloads of a function with the same number of arguments (${A})!`),t[v].overloadTable[A]=y):(t[v]=y,t[v].argCount=A)},Do=48,ul=57,hl=v=>{v=v.replace(/[^a-zA-Z0-9_]/g,"$");var y=v.charCodeAt(0);return y>=Do&&y<=ul?`_${v}`:v};function dl(v,y,A,P,V,K,ne,Q){this.name=v,this.constructor=y,this.instancePrototype=A,this.rawDestructor=P,this.baseClass=V,this.getActualType=K,this.upcast=ne,this.downcast=Q,this.pureVirtualFunctions=[]}var T=(v,y,A)=>{for(;y!==A;)y.upcast||H(`Expected null or instance of ${A.name}, got an instance of ${y.name}`),v=y.upcast(v),y=y.baseClass;return v},Z=v=>{if(v===null)return"null";var y=typeof v;return y==="object"||y==="array"||y==="function"?v.toString():""+v};function le(v,y){if(y===null)return this.isReference&&H(`null is not a valid ${this.name}`),0;y.$$||H(`Cannot pass "${Z(y)}" as a ${this.name}`),y.$$.ptr||H(`Cannot pass deleted object as a pointer of type ${this.name}`);var A=y.$$.ptrType.registeredClass,P=T(y.$$.ptr,A,this.registeredClass);return P}function ce(v,y){var A;if(y===null)return this.isReference&&H(`null is not a valid ${this.name}`),this.isSmartPointer?(A=this.rawConstructor(),v!==null&&v.push(this.rawDestructor,A),A):0;(!y||!y.$$)&&H(`Cannot pass "${Z(y)}" as a ${this.name}`),y.$$.ptr||H(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&y.$$.ptrType.isConst&&H(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);var P=y.$$.ptrType.registeredClass;if(A=T(y.$$.ptr,P,this.registeredClass),this.isSmartPointer)switch(y.$$.smartPtr===void 0&&H("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:y.$$.smartPtrType===this?A=y.$$.smartPtr:H(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:A=y.$$.smartPtr;break;case 2:if(y.$$.smartPtrType===this)A=y.$$.smartPtr;else{var V=y.clone();A=this.rawShare(A,sn.toHandle(()=>V.delete())),v!==null&&v.push(this.rawDestructor,A)}break;default:H("Unsupported sharing policy")}return A}function te(v,y){if(y===null)return this.isReference&&H(`null is not a valid ${this.name}`),0;y.$$||H(`Cannot pass "${Z(y)}" as a ${this.name}`),y.$$.ptr||H(`Cannot pass deleted object as a pointer of type ${this.name}`),y.$$.ptrType.isConst&&H(`Cannot convert argument of type ${y.$$.ptrType.name} to parameter type ${this.name}`);var A=y.$$.ptrType.registeredClass,P=T(y.$$.ptr,A,this.registeredClass);return P}var Ue=(v,y,A)=>{if(y===A)return v;if(A.baseClass===void 0)return null;var P=Ue(v,y,A.baseClass);return P===null?null:A.downcast(P)},$e={},et=(v,y)=>{for(y===void 0&&H("ptr should not be undefined");v.baseClass;)y=v.upcast(y),v=v.baseClass;return y},it=(v,y)=>(y=et(v,y),$e[y]),lt=(v,y)=>{(!y.ptrType||!y.ptr)&&Qe("makeClassHandle requires ptr and ptrType");var A=!!y.smartPtrType,P=!!y.smartPtr;return A!==P&&Qe("Both smartPtrType and smartPtr must be specified"),y.count={value:1},wn(Object.create(v,{$$:{value:y,writable:!0}}))};function dt(v){var y=this.getPointee(v);if(!y)return this.destructor(v),null;var A=it(this.registeredClass,y);if(A!==void 0){if(A.$$.count.value===0)return A.$$.ptr=y,A.$$.smartPtr=v,A.clone();var P=A.clone();return this.destructor(v),P}function V(){return this.isSmartPointer?lt(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:y,smartPtrType:this,smartPtr:v}):lt(this.registeredClass.instancePrototype,{ptrType:this,ptr:v})}var K=this.registeredClass.getActualType(y),ne=Ws[K];if(!ne)return V.call(this);var Q;this.isConst?Q=ne.constPointerType:Q=ne.pointerType;var fe=Ue(y,this.registeredClass,Q.registeredClass);return fe===null?V.call(this):this.isSmartPointer?lt(Q.registeredClass.instancePrototype,{ptrType:Q,ptr:fe,smartPtrType:this,smartPtr:v}):lt(Q.registeredClass.instancePrototype,{ptrType:Q,ptr:fe})}var st=()=>{Object.assign(Ct.prototype,{getPointee(v){return this.rawGetPointee&&(v=this.rawGetPointee(v)),v},destructor(v){this.rawDestructor?.(v)},readValueFromPointer:ze,fromWireType:dt})};function Ct(v,y,A,P,V,K,ne,Q,fe,ye,we){this.name=v,this.registeredClass=y,this.isReference=A,this.isConst=P,this.isSmartPointer=V,this.pointeeType=K,this.sharingPolicy=ne,this.rawGetPointee=Q,this.rawConstructor=fe,this.rawShare=ye,this.rawDestructor=we,!V&&y.baseClass===void 0?P?(this.toWireType=le,this.destructorFunction=null):(this.toWireType=te,this.destructorFunction=null):this.toWireType=ce}var Vt=(v,y,A)=>{t.hasOwnProperty(v)||Qe("Replacing nonexistent public symbol"),t[v].overloadTable!==void 0&&A!==void 0?t[v].overloadTable[A]=y:(t[v]=y,t[v].argCount=A)},Gt=v=>qs.get(v),Un=(v,y,A=[],P=!1)=>{var V=Gt(y),K=V(...A);function ne(Q){return v[0]=="p"?Q>>>0:Q}return ne(K)},Lt=(v,y,A=!1)=>(...P)=>Un(v,y,P,A),Je=(v,y,A=!1)=>{v=je(v);function P(){if(v.includes("p"))return Lt(v,y,A);var K=Gt(y);return K}var V=P();return typeof V!="function"&&H(`unknown function pointer with signature ${v}: ${y}`),V};class un extends Error{}var Pt=v=>{var y=lh(v),A=je(y);return Ui(y),A},An=(v,y)=>{var A=[],P={};function V(K){if(!P[K]&&!Se[K]){if(Ie[K]){Ie[K].forEach(V);return}A.push(K),P[K]=!0}}throw y.forEach(V),new un(`${v}: `+A.map(Pt).join([", "]))};function er(v,y,A,P,V,K,ne,Q,fe,ye,we,Pe,qe){v>>>=0,y>>>=0,A>>>=0,P>>>=0,V>>>=0,K>>>=0,ne>>>=0,Q>>>=0,fe>>>=0,ye>>>=0,we>>>=0,Pe>>>=0,qe>>>=0,we=je(we),K=Je(V,K),Q&&(Q=Je(ne,Q)),ye&&(ye=Je(fe,ye)),qe=Je(Pe,qe);var Ze=hl(we);Qi(Ze,function(){An(`Cannot construct ${we} due to unbound types`,[P])}),Fe([v,y,A],P?[P]:[],tt=>{var bn;tt=tt[0];var at,ht;P?(at=tt.registeredClass,ht=at.instancePrototype):ht=bi.prototype;var xt=ni(we,function(...kn){if(Object.getPrototypeOf(this)!==Ft)throw new St(`Use 'new' to construct ${we}`);if(Ot.constructor_body===void 0)throw new St(`${we} has no accessible constructor`);var qn=Ot.constructor_body[kn.length];if(qn===void 0)throw new St(`Tried to invoke ctor of ${we} with invalid number of parameters (${kn.length}) - expected (${Object.keys(Ot.constructor_body).toString()}) parameters instead!`);return qn.apply(this,kn)}),Ft=Object.create(ht,{constructor:{value:xt}});xt.prototype=Ft;var Ot=new dl(we,xt,Ft,qe,at,K,Q,ye);Ot.baseClass&&((bn=Ot.baseClass).__derivedClasses??(bn.__derivedClasses=[]),Ot.baseClass.__derivedClasses.push(Ot));var pn=new Ct(we,Ot,!0,!1,!1),hn=new Ct(we+"*",Ot,!1,!1,!1),_n=new Ct(we+" const*",Ot,!1,!0,!1);return Ws[v]={pointerType:hn,constPointerType:_n},Vt(Ze,xt),[pn,hn,_n]})}var yn=(v,y)=>{for(var A=[],P=0;P<v;P++)A.push(R[y+P*4>>>2>>>0]);return A};function Xs(v){for(var y=1;y<v.length;++y)if(v[y]!==null&&v[y].destructorFunction===void 0)return!0;return!1}var Kt={ftfn:function(y,A,P,V,K,ne,Q,fe){return function(ye){var we=fe(null,ye),Pe=P(V,we),qe=ne(Pe);return qe}},ftf:function(y,A,P,V,K,ne,Q){return function(){var fe=P(V),ye=ne(fe);return ye}},tffn:function(y,A,P,V,K,ne,Q){return function(){var fe=Q(null,this);P(V,fe)}},ttfn:function(y,A,P,V,K,ne,Q){return function(){var fe=Q(null,this),ye=P(V,fe),we=ne(ye);return we}},ttfnn:function(y,A,P,V,K,ne,Q,fe){return function(ye){var we=Q(null,this),Pe=fe(null,ye),qe=P(V,we,Pe),Ze=ne(qe);return Ze}},ttfnntnnn:function(y,A,P,V,K,ne,Q,fe,ye,we,Pe,qe,Ze){return function(tt,at,ht,xt,Ft){var Ot=Q(null,this),pn=fe(null,tt),hn=ye(null,at),_n=we(null,ht),bn=Pe(null,xt),kn=qe(null,Ft),qn=P(V,Ot,pn,hn,_n,bn,kn);Ze(hn);var N=ne(qn);return N}},tffnt:function(y,A,P,V,K,ne,Q,fe,ye){return function(we){var Pe=Q(null,this),qe=fe(null,we);P(V,Pe,qe),ye(qe)}},tffnnt:function(y,A,P,V,K,ne,Q,fe,ye,we){return function(Pe,qe){var Ze=Q(null,this),tt=fe(null,Pe),at=ye(null,qe);P(V,Ze,tt,at),we(at)}},ttfnnt:function(y,A,P,V,K,ne,Q,fe,ye,we){return function(Pe,qe){var Ze=Q(null,this),tt=fe(null,Pe),at=ye(null,qe),ht=P(V,Ze,tt,at);we(at);var xt=ne(ht);return xt}},tffnn:function(y,A,P,V,K,ne,Q,fe){return function(ye){var we=Q(null,this),Pe=fe(null,ye);P(V,we,Pe)}},tffnnn:function(y,A,P,V,K,ne,Q,fe,ye){return function(we,Pe){var qe=Q(null,this),Ze=fe(null,we),tt=ye(null,Pe);P(V,qe,Ze,tt)}},ttfnnn:function(y,A,P,V,K,ne,Q,fe,ye){return function(we,Pe){var qe=Q(null,this),Ze=fe(null,we),tt=ye(null,Pe),at=P(V,qe,Ze,tt),ht=ne(at);return ht}},ttfnt:function(y,A,P,V,K,ne,Q,fe,ye){return function(we){var Pe=Q(null,this),qe=fe(null,we),Ze=P(V,Pe,qe);ye(qe);var tt=ne(Ze);return tt}},ttfnnnnt:function(y,A,P,V,K,ne,Q,fe,ye,we,Pe,qe){return function(Ze,tt,at,ht){var xt=Q(null,this),Ft=fe(null,Ze),Ot=ye(null,tt),pn=we(null,at),hn=Pe(null,ht),_n=P(V,xt,Ft,Ot,pn,hn);qe(hn);var bn=ne(_n);return bn}},ftfnn:function(y,A,P,V,K,ne,Q,fe,ye){return function(we,Pe){var qe=fe(null,we),Ze=ye(null,Pe),tt=P(V,qe,Ze),at=ne(tt);return at}},ftftn:function(y,A,P,V,K,ne,Q,fe,ye,we){return function(Pe,qe){var Ze=fe(null,Pe),tt=ye(null,qe),at=P(V,Ze,tt);we(Ze);var ht=ne(at);return ht}},ftfnt:function(y,A,P,V,K,ne,Q,fe,ye,we){return function(Pe,qe){var Ze=fe(null,Pe),tt=ye(null,qe),at=P(V,Ze,tt);we(tt);var ht=ne(at);return ht}},fffnn:function(y,A,P,V,K,ne,Q,fe,ye){return function(we,Pe){var qe=fe(null,we),Ze=ye(null,Pe);P(V,qe,Ze)}},ttfntn:function(y,A,P,V,K,ne,Q,fe,ye,we){return function(Pe,qe){var Ze=Q(null,this),tt=fe(null,Pe),at=ye(null,qe),ht=P(V,Ze,tt,at);we(tt);var xt=ne(ht);return xt}},ttfnnnn:function(y,A,P,V,K,ne,Q,fe,ye,we){return function(Pe,qe,Ze){var tt=Q(null,this),at=fe(null,Pe),ht=ye(null,qe),xt=we(null,Ze),Ft=P(V,tt,at,ht,xt),Ot=ne(Ft);return Ot}},ttfntt:function(y,A,P,V,K,ne,Q,fe,ye,we,Pe){return function(qe,Ze){var tt=Q(null,this),at=fe(null,qe),ht=ye(null,Ze),xt=P(V,tt,at,ht);we(at),Pe(ht);var Ft=ne(xt);return Ft}},ftfnnntn:function(y,A,P,V,K,ne,Q,fe,ye,we,Pe,qe,Ze){return function(tt,at,ht,xt,Ft){var Ot=fe(null,tt),pn=ye(null,at),hn=we(null,ht),_n=Pe(null,xt),bn=qe(null,Ft),kn=P(V,Ot,pn,hn,_n,bn);Ze(_n);var qn=ne(kn);return qn}},ftfnnnnt:function(y,A,P,V,K,ne,Q,fe,ye,we,Pe,qe,Ze){return function(tt,at,ht,xt,Ft){var Ot=fe(null,tt),pn=ye(null,at),hn=we(null,ht),_n=Pe(null,xt),bn=qe(null,Ft),kn=P(V,Ot,pn,hn,_n,bn);Ze(bn);var qn=ne(kn);return qn}},ftfnnnn:function(y,A,P,V,K,ne,Q,fe,ye,we,Pe){return function(qe,Ze,tt,at){var ht=fe(null,qe),xt=ye(null,Ze),Ft=we(null,tt),Ot=Pe(null,at),pn=P(V,ht,xt,Ft,Ot),hn=ne(pn);return hn}},ftfntn:function(y,A,P,V,K,ne,Q,fe,ye,we,Pe){return function(qe,Ze,tt){var at=fe(null,qe),ht=ye(null,Ze),xt=we(null,tt),Ft=P(V,at,ht,xt);Pe(ht);var Ot=ne(Ft);return Ot}},ftfntnnn:function(y,A,P,V,K,ne,Q,fe,ye,we,Pe,qe,Ze){return function(tt,at,ht,xt,Ft){var Ot=fe(null,tt),pn=ye(null,at),hn=we(null,ht),_n=Pe(null,xt),bn=qe(null,Ft),kn=P(V,Ot,pn,hn,_n,bn);Ze(pn);var qn=ne(kn);return qn}},fff:function(y,A,P,V,K,ne,Q){return function(){P(V)}}};function Mi(v,y,A,P){let V=[y?"t":"f",A?"t":"f",P?"t":"f"];for(let K=y?1:2;K<v.length;++K){let ne=v[K],Q="";ne.destructorFunction===void 0?Q="u":ne.destructorFunction===null?Q="n":Q="t",V.push(Q)}return V.join("")}function wr(v,y,A,P,V,K){var ne=y.length;ne<2&&H("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var Q=y[1]!==null&&A!==null,fe=Xs(y),ye=!y[0].isVoid,we=y[0],Pe=y[1],qe=[v,H,P,V,Re,we.fromWireType.bind(we),Pe?.toWireType.bind(Pe)],Ze=2;Ze<ne;++Ze){var tt=y[Ze];qe.push(tt.toWireType.bind(tt))}if(!fe)for(var Ze=Q?1:2;Ze<y.length;++Ze)y[Ze].destructorFunction!==null&&qe.push(y[Ze].destructorFunction);var at=Mi(y,Q,ye,K),ht=Kt[at](...qe);return ni(v,ht)}var Bn=function(v,y,A,P,V,K){v>>>=0,A>>>=0,P>>>=0,V>>>=0,K>>>=0;var ne=yn(y,A);V=Je(P,V),Fe([],[v],Q=>{Q=Q[0];var fe=`constructor ${Q.name}`;if(Q.registeredClass.constructor_body===void 0&&(Q.registeredClass.constructor_body=[]),Q.registeredClass.constructor_body[y-1]!==void 0)throw new St(`Cannot register multiple constructors with identical number of parameters (${y-1}) for class '${Q.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return Q.registeredClass.constructor_body[y-1]=()=>{An(`Cannot construct ${Q.name} due to unbound types`,ne)},Fe([],ne,ye=>(ye.splice(1,0,null),Q.registeredClass.constructor_body[y-1]=wr(fe,ye,null,V,K),[])),[]})},ts=v=>{v=v.trim();let y=v.indexOf("(");return y===-1?v:v.slice(0,y)},fl=function(v,y,A,P,V,K,ne,Q,fe,ye){v>>>=0,y>>>=0,P>>>=0,V>>>=0,K>>>=0,ne>>>=0;var we=yn(A,P);y=je(y),y=ts(y),K=Je(V,K,fe),Fe([],[v],Pe=>{Pe=Pe[0];var qe=`${Pe.name}.${y}`;y.startsWith("@@")&&(y=Symbol[y.substring(2)]),Q&&Pe.registeredClass.pureVirtualFunctions.push(y);function Ze(){An(`Cannot call ${qe} due to unbound types`,we)}var tt=Pe.registeredClass.instancePrototype,at=tt[y];return at===void 0||at.overloadTable===void 0&&at.className!==Pe.name&&at.argCount===A-2?(Ze.argCount=A-2,Ze.className=Pe.name,tt[y]=Ze):(Sr(tt,y,qe),tt[y].overloadTable[A-2]=Ze),Fe([],we,ht=>{var xt=wr(qe,ht,Pe,K,ne,fe);return tt[y].overloadTable===void 0?(xt.argCount=A-2,tt[y]=xt):tt[y].overloadTable[A-2]=xt,[]}),[]})},Uo=function(v,y,A){v>>>=0,y>>>=0,v=je(v),Fe([],[y],P=>(P=P[0],t[v]=P.fromWireType(A),[]))},Ju=[],Er=[0,1,,1,null,1,!0,1,!1,1];function pl(v){v>>>=0,v>9&&--Er[v+1]===0&&(Er[v]=void 0,Ju.push(v))}var sn={toValue:v=>(v||H(`Cannot use deleted val. handle = ${v}`),Er[v]),toHandle:v=>{switch(v){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let y=Ju.pop()||Er.length;return Er[y]=v,Er[y+1]=1,y}}}},Ku={name:"emscripten::val",fromWireType:v=>{var y=sn.toValue(v);return pl(v),y},toWireType:(v,y)=>sn.toHandle(y),readValueFromPointer:ze,destructorFunction:null};function $f(v){return v>>>=0,j(v,Ku)}var ml=(v,y,A)=>{switch(y){case 1:return A?function(P){return this.fromWireType(F[P>>>0])}:function(P){return this.fromWireType(q[P>>>0])};case 2:return A?function(P){return this.fromWireType(_[P>>>1>>>0])}:function(P){return this.fromWireType(M[P>>>1>>>0])};case 4:return A?function(P){return this.fromWireType(Y[P>>>2>>>0])}:function(P){return this.fromWireType(R[P>>>2>>>0])};default:throw new TypeError(`invalid integer width (${y}): ${v}`)}};function jf(v){return v===0?"object":v===1?"number":"string"}function Zf(v,y,A,P,V){v>>>=0,y>>>=0,A>>>=0,y=je(y);let K=jf(V);switch(K){case"object":{let ye=function(){};ye.values={},j(v,{name:y,constructor:ye,valueType:K,fromWireType:function(we){return this.constructor.values[we]},toWireType:(we,Pe)=>Pe.value,readValueFromPointer:ml(y,A,P),destructorFunction:null}),Qi(y,ye);break}case"number":{var ne={};j(v,{name:y,keysMap:ne,valueType:K,fromWireType:ye=>ye,toWireType:(ye,we)=>we,readValueFromPointer:ml(y,A,P),destructorFunction:null}),Qi(y,ne),delete t[y].argCount;break}case"string":{var Q={},fe={},ne={};j(v,{name:y,valuesMap:Q,reverseMap:fe,keysMap:ne,valueType:K,fromWireType:function(we){return this.reverseMap[we]},toWireType:function(we,Pe){return this.valuesMap[Pe]},readValueFromPointer:ml(y,A,P),destructorFunction:null}),Qi(y,ne),delete t[y].argCount;break}}}var Qu=(v,y)=>{var A=Se[v];return A===void 0&&H(`${y} has unknown type ${Pt(v)}`),A};function Jf(v,y,A){v>>>=0,y>>>=0;var P=Qu(v,"enum");switch(y=je(y),P.valueType){case"object":{var V=P.constructor,K=Object.create(P.constructor.prototype,{value:{value:A},constructor:{value:ni(`${P.name}_${y}`,function(){})}});V.values[A]=K,V[y]=K;break}case"number":{P.keysMap[y]=A;break}case"string":{P.valuesMap[y]=A,P.reverseMap[A]=y,P.keysMap[y]=y;break}}}var Kf=(v,y)=>{switch(y){case 4:return function(A){return this.fromWireType(L[A>>>2>>>0])};case 8:return function(A){return this.fromWireType(O[A>>>3>>>0])};default:throw new TypeError(`invalid float width (${y}): ${v}`)}},Qf=function(v,y,A){v>>>=0,y>>>=0,A>>>=0,y=je(y),j(v,{name:y,fromWireType:P=>P,toWireType:(P,V)=>V,readValueFromPointer:Kf(y,A),destructorFunction:null})};function ep(v,y,A,P,V,K,ne,Q){v>>>=0,A>>>=0,P>>>=0,V>>>=0,K>>>=0;var fe=yn(y,A);v=je(v),v=ts(v),V=Je(P,V,ne),Qi(v,function(){An(`Cannot call ${v} due to unbound types`,fe)},y-1),Fe([],fe,ye=>{var we=[ye[0],null].concat(ye.slice(1));return Vt(v,wr(v,we,null,V,K,ne),y-1),[]})}var tp=function(v,y,A,P,V){v>>>=0,y>>>=0,A>>>=0,y=je(y);let K=P===0,ne=fe=>fe;if(K){var Q=32-8*A;ne=fe=>fe<<Q>>>Q,V=ne(V)}j(v,{name:y,fromWireType:ne,toWireType:(fe,ye)=>ye,readValueFromPointer:ae(y,A,P!==0),destructorFunction:null})},np=(v,y,A)=>{let P=(V,K)=>{let ne=0;return{next(){if(ne>=V)return{done:!0};let Q=ne;return ne++,{value:K(Q),done:!1}},[Symbol.iterator](){return this}}};v[Symbol.iterator]||(v[Symbol.iterator]=function(){let V=this[y]();return P(V,K=>this[A](K))})},ip=function(v,y,A,P){v>>>=0,y>>>=0,A>>>=0,P>>>=0,A=je(A),P=je(P),Fe([],[v,y],V=>{let K=V[0];return np(K.registeredClass.instancePrototype,A,P),[]})};function rp(v,y,A){v>>>=0,A>>>=0;var P=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],V=P[y];function K(ne){var Q=R[ne>>>2>>>0],fe=R[ne+4>>>2>>>0];return new V(F.buffer,fe,Q)}A=je(A),j(v,{name:A,fromWireType:K,readValueFromPointer:K},{ignoreDuplicateRegistrations:!0})}var sp=Object.assign({optional:!0},Ku);function op(v,y){v>>>=0,y>>>=0,j(v,sp)}var ap=(v,y,A,P)=>{if(A>>>=0,!(P>0))return 0;for(var V=A,K=A+P-1,ne=0;ne<v.length;++ne){var Q=v.codePointAt(ne);if(Q<=127){if(A>=K)break;y[A++>>>0]=Q}else if(Q<=2047){if(A+1>=K)break;y[A++>>>0]=192|Q>>6,y[A++>>>0]=128|Q&63}else if(Q<=65535){if(A+2>=K)break;y[A++>>>0]=224|Q>>12,y[A++>>>0]=128|Q>>6&63,y[A++>>>0]=128|Q&63}else{if(A+3>=K)break;y[A++>>>0]=240|Q>>18,y[A++>>>0]=128|Q>>12&63,y[A++>>>0]=128|Q>>6&63,y[A++>>>0]=128|Q&63,ne++}}return y[A>>>0]=0,A-V},lp=(v,y,A)=>ap(v,q,y,A),cp=v=>{for(var y=0,A=0;A<v.length;++A){var P=v.charCodeAt(A);P<=127?y++:P<=2047?y+=2:P>=55296&&P<=57343?(y+=4,++A):y+=3}return y},eh=globalThis.TextDecoder&&new TextDecoder,th=(v,y,A,P)=>{var V=y+A;if(P)return V;for(;v[y]&&!(y>=V);)++y;return y},up=(v,y=0,A,P)=>{y>>>=0;var V=th(v,y,A,P);if(V-y>16&&v.buffer&&eh)return eh.decode(v.subarray(y,V));for(var K="";y<V;){var ne=v[y++];if(!(ne&128)){K+=String.fromCharCode(ne);continue}var Q=v[y++]&63;if((ne&224)==192){K+=String.fromCharCode((ne&31)<<6|Q);continue}var fe=v[y++]&63;if((ne&240)==224?ne=(ne&15)<<12|Q<<6|fe:ne=(ne&7)<<18|Q<<12|fe<<6|v[y++]&63,ne<65536)K+=String.fromCharCode(ne);else{var ye=ne-65536;K+=String.fromCharCode(55296|ye>>10,56320|ye&1023)}}return K},hp=(v,y,A)=>(v>>>=0,v?up(q,v,y,A):"");function dp(v,y){v>>>=0,y>>>=0,y=je(y);var A=!0;j(v,{name:y,fromWireType(P){var V=R[P>>>2>>>0],K=P+4,ne;if(A)ne=hp(K,V,!0);else{ne="";for(var Q=0;Q<V;++Q)ne+=String.fromCharCode(q[K+Q>>>0])}return Ui(P),ne},toWireType(P,V){V instanceof ArrayBuffer&&(V=new Uint8Array(V));var K,ne=typeof V=="string";ne||ArrayBuffer.isView(V)&&V.BYTES_PER_ELEMENT==1||H("Cannot pass non-string to std::string"),A&&ne?K=cp(V):K=V.length;var Q=yl(4+K+1),fe=Q+4;if(R[Q>>>2>>>0]=K,ne)if(A)lp(V,fe,K+1);else for(var ye=0;ye<K;++ye){var we=V.charCodeAt(ye);we>255&&(Ui(Q),H("String has UTF-16 code units that do not fit in 8 bits")),q[fe+ye>>>0]=we}else q.set(V,fe>>>0);return P!==null&&P.push(Ui,Q),Q},readValueFromPointer:ze,destructorFunction(P){Ui(P)}})}var nh=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,fp=(v,y,A)=>{var P=v>>>1,V=th(M,P,y/2,A);if(V-P>16&&nh)return nh.decode(M.subarray(P>>>0,V>>>0));for(var K="",ne=P;ne<V;++ne){var Q=M[ne>>>0];K+=String.fromCharCode(Q)}return K},pp=(v,y,A)=>{if(A??(A=2147483647),A<2)return 0;A-=2;for(var P=y,V=A<v.length*2?A/2:v.length,K=0;K<V;++K){var ne=v.charCodeAt(K);_[y>>>1>>>0]=ne,y+=2}return _[y>>>1>>>0]=0,y-P},mp=v=>v.length*2,gp=(v,y,A)=>{for(var P="",V=v>>>2,K=0;!(K>=y/4);K++){var ne=R[V+K>>>0];if(!ne&&!A)break;P+=String.fromCodePoint(ne)}return P},vp=(v,y,A)=>{if(y>>>=0,A??(A=2147483647),A<4)return 0;for(var P=y,V=P+A-4,K=0;K<v.length;++K){var ne=v.codePointAt(K);if(ne>65535&&K++,Y[y>>>2>>>0]=ne,y+=4,y+4>V)break}return Y[y>>>2>>>0]=0,y-P},xp=v=>{for(var y=0,A=0;A<v.length;++A){var P=v.codePointAt(A);P>65535&&A++,y+=4}return y};function yp(v,y,A){v>>>=0,y>>>=0,A>>>=0,A=je(A);var P,V,K;y===2?(P=fp,V=pp,K=mp):(P=gp,V=vp,K=xp),j(v,{name:A,fromWireType:ne=>{var Q=R[ne>>>2>>>0],fe=P(ne+4,Q*y,!0);return Ui(ne),fe},toWireType:(ne,Q)=>{typeof Q!="string"&&H(`Cannot pass non-string to C++ string type ${A}`);var fe=K(Q),ye=yl(4+fe+y);return R[ye>>>2>>>0]=fe/y,V(Q,ye+4,fe+y),ne!==null&&ne.push(Ui,ye),ye},readValueFromPointer:ze,destructorFunction(ne){Ui(ne)}})}function _p(v,y,A,P,V,K){v>>>=0,y>>>=0,A>>>=0,P>>>=0,V>>>=0,K>>>=0,Ye[v]={name:je(y),rawConstructor:Je(A,P),rawDestructor:Je(V,K),fields:[]}}function bp(v,y,A,P,V,K,ne,Q,fe,ye){v>>>=0,y>>>=0,A>>>=0,P>>>=0,V>>>=0,K>>>=0,ne>>>=0,Q>>>=0,fe>>>=0,ye>>>=0,Ye[v].fields.push({fieldName:je(y),getterReturnType:A,getter:Je(P,V),getterContext:K,setterArgumentType:ne,setter:Je(Q,fe),setterContext:ye})}var Mp=function(v,y){v>>>=0,y>>>=0,y=je(y),j(v,{isVoid:!0,name:y,fromWireType:()=>{},toWireType:(A,P)=>{}})};function Sp(v,y){v>>>=0,y>>>=0,v=sn.toValue(v),y=sn.toValue(y),v.set(y)}var gl=[],wp=v=>{var y=gl.length;return gl.push(v),y},Ep=(v,y)=>{for(var A=new Array(v),P=0;P<v;++P)A[P]=Qu(R[y+P*4>>>2>>>0],`parameter ${P}`);return A},Ap=(v,y,A)=>{var P=[],V=v(P,A);return P.length&&(R[y>>>2>>>0]=sn.toHandle(P)),V},Tp={},ih=v=>{var y=Tp[v];return y===void 0?je(v):y},Cp=function(v,y,A){y>>>=0;var P=8,[V,...K]=Ep(v,y),ne=V.toWireType.bind(V),Q=K.map(Pe=>Pe.readValueFromPointer.bind(Pe));v--;var fe=new Array(v),ye=(Pe,qe,Ze,tt)=>{for(var at=0,ht=0;ht<v;++ht)fe[ht]=Q[ht](tt+at),at+=P;var xt;switch(A){case 0:xt=sn.toValue(Pe).apply(null,fe);break;case 2:xt=Reflect.construct(sn.toValue(Pe),fe);break;case 3:xt=fe[0];break;case 1:xt=sn.toValue(Pe)[ih(qe)](...fe);break}return Ap(ne,Ze,xt)},we=`methodCaller<(${K.map(Pe=>Pe.name)}) => ${V.name}>`;return wp(ni(we,ye))};function Rp(v,y){return v>>>=0,y>>>=0,v=sn.toValue(v),y=sn.toValue(y),v==y}function Pp(v,y){return v>>>=0,y>>>=0,v=sn.toValue(v),y=sn.toValue(y),sn.toHandle(v[y])}function Ip(v){v>>>=0,v>9&&(Er[v+1]+=1)}function Lp(v,y,A,P,V){return v>>>=0,y>>>=0,A>>>=0,P>>>=0,V>>>=0,gl[v](y,A,P,V)}function Dp(v){return v>>>=0,sn.toHandle(ih(v))}function Up(){return sn.toHandle({})}function Np(v){v>>>=0;var y=sn.toValue(v);Re(y),pl(v)}function Fp(v,y,A){v>>>=0,y>>>=0,A>>>=0,v=sn.toValue(v),y=sn.toValue(y),A=sn.toValue(A),v[y]=A}var Op=()=>4294901760,Bp=(v,y)=>Math.ceil(v/y)*y,kp=v=>{var y=No.buffer.byteLength,A=(v-y+65535)/65536|0;try{return No.grow(A),pe(),1}catch{}};function zp(v){v>>>=0;var y=q.length,A=Op();if(v>A)return!1;for(var P=1;P<=4;P*=2){var V=y*(1+.2/P);V=Math.min(V,v+100663296);var K=Math.min(A,Bp(Math.max(v,V),65536)),ne=kp(K);if(ne)return!0}return!1}var Vp=(v,y)=>{if(Ar)for(var A=v;A<v+y;A++){var P=Gt(A);P&&Ar.set(P,A)}},Ar,Hp=v=>(Ar||(Ar=new WeakMap,Vp(0,qs.length)),Ar.get(v)||0),vl=[],Gp=()=>vl.length?vl.pop():qs.grow(1),xl=(v,y)=>qs.set(v,y),rh=v=>{let y=v.length;return[y%128|128,y>>7,...v]},Wp={i:127,p:127,j:126,f:125,d:124,e:111},sh=v=>rh(Array.from(v,y=>{var A=Wp[y];return A})),Xp=(v,y)=>{var A=Uint8Array.of(0,97,115,109,1,0,0,0,1,...rh([1,96,...sh(y.slice(1)),...sh(y[0]==="v"?"":y[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),P=new WebAssembly.Module(A),V=new WebAssembly.Instance(P,{e:{f:v}}),K=V.exports.f;return K},oh=(v,y)=>{var A=Hp(v);if(A)return A;var P=Gp();try{xl(P,v)}catch(K){if(!(K instanceof TypeError))throw K;var V=Xp(v,y);xl(P,V)}return Ar.set(v,P),P},ah=v=>{Ar.delete(Gt(v)),xl(v,null),vl.push(v)};if(On(),st(),t.noExitRuntime&&(He=t.noExitRuntime),t.print&&(m=t.print),t.printErr&&(w=t.printErr),t.wasmBinary&&(b=t.wasmBinary),t.arguments&&(l=t.arguments),t.thisProgram&&(c=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=oh,t.removeFunction=ah;var lh,yl,Ui,qp,Yp,No,qs;function $p(v){lh=v.L,yl=v.N,Ui=v.O,qp=No=v.J,Yp=qs=v.M}var jp={q:xe,C:ve,l:vt,x:_e,F:De,i:er,k:Bn,a:fl,I:Uo,D:$f,A:Zf,z:Jf,w:Qf,c:ep,j:tp,n:ip,d:rp,o:op,E:dp,s:yp,m:_p,h:bp,G:Mp,r:Sp,g:Cp,b:pl,p:Rp,H:Pp,y:Ip,f:Lp,t:Dp,u:Up,e:Np,v:Fp,B:zp};function Zp(v){v=Object.assign({},v);var y=P=>V=>P(V)>>>0,A=P=>()=>P()>>>0;return v.L=y(v.L),v.N=y(v.N),v._emscripten_stack_alloc=y(v._emscripten_stack_alloc),v.emscripten_stack_get_current=A(v.emscripten_stack_get_current),v}function Jp(){ue();function v(){t.calledRun=!0,!E&&(Ce(),I?.(t),t.onRuntimeInitialized?.(),re())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),v()},1)):v()}var Tr;return Tr=await Oe(),Jp(),ee?e=t:e=new Promise((v,y)=>{I=v,C=y}),e}var Df=Z_;var Ja=class extends Us{constructor(){super();let e=new Wr;e.deleteAttribute("uv");let t=new Xr({side:Rn}),i=new Xr,r=new Wa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new kt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new kt(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new kt(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new kt(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new kt(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new kt(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new kt(e,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let d=new kt(e,Vs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new kt(e,Vs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new kt(e,Vs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new kt(e,Vs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let p=new kt(e,Vs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new kt(e,Vs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Vs(n){let e=new ai;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function o(c,u){n.dispatchEvent(new PointerEvent(c,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:c==="pointerdown"?1:0,bubbles:!0}))}function a(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let c of e.values())c.sent||(c.sent=!0,o("pointerdown",c.start))}}function l(c){if(c.pointerType!=="touch"||!c.isTrusted)return;let u=c.pointerId,h=e.get(u);if(c.type==="pointerdown"){c.stopImmediatePropagation(),e.set(u,{start:c}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(a,350)):e.size===2&&a();return}if((!h||!h.sent)&&c.stopImmediatePropagation(),!!h){if(c.type==="pointermove"){if(!i&&Math.hypot(c.clientX-h.start.clientX,c.clientY-h.start.clientY)>7){if(!r&&Math.abs(c.clientX-h.start.clientX)>1.4*Math.abs(c.clientY-h.start.clientY)){a();return}clearTimeout(t),n.classList.remove("touchPending"),r=!0}return}clearTimeout(t),!i&&!r&&c.type==="pointerup"&&(o("pointerdown",h.start),o("pointerup",c)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let c of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(c,l,!0);n.addEventListener("touchmove",c=>{i&&c.cancelable&&c.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",c=>c.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let c of e.values())c.sent&&o("pointercancel",c.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarFrame=function(n,e,t,i,r=1.12){return Math.max(1,i,t*e/Math.max(1,n))*r};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:r=8,low:s=-1.5,high:o=1.5,joint:a,home:l,begin:c,drag:u,finish:h,interrupt:d,pan:f=!0,anchor:g,direction:x=1}={}){let p=(J,G,X)=>Math.max(G,Math.min(J,X)),m=e.active,w=!1,b,E,U,I=0,C=0,F,q=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",_=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function M(){I||(I=requestAnimationFrame(()=>{I=0,t()}))}function Y(J,G){if(!f)return;let X=n.clientWidth,oe=n.clientHeight;e.panX=p(e.panX+J,-X*.95,X*.95),e.panY=p(e.panY+G,-oe*.95,oe*.95)}function R(J,G,X){let oe=n.getBoundingClientRect(),he=p(J,i,r),Te=he/e.magnify,[Ne,be]=g?.()||[oe.width/2,oe.height/2];Y((G-oe.left-Ne-e.panX)*(1-Te),(X-oe.top-be-e.panY)*(1-Te)),e.magnify=he}function L(){clearTimeout(F),cancelAnimationFrame(C),C=0,e.wheeling=!1}e.cancelCamera=L;function O(){let[J,G]=m.values();return{x:(J.x+G.x)/2,y:(J.y+G.y)/2,d:Math.hypot(J.x-G.x,J.y-G.y)}}function z(){U!=null&&h?.(U),U=null}function se(){L(),z(),w=!1,m.clear(),E=b=null,n.style.cursor=q()?"move":"grab",M()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",J=>{if(!(J.button===2||m.size>=2)){if(L(),d?.(),J.pointerType!=="touch"&&n.setPointerCapture(J.pointerId),m.set(J.pointerId,{x:J.clientX,y:J.clientY}),n.style.cursor="grabbing",m.size===2){w=!0,b=E=null,z(),n.dispatchEvent(new Event("panning"));return}b={x:J.clientX,y:J.clientY,t:J.timeStamp,button:J.button},!q()&&J.button===0&&(U=c?.(J))}}),n.addEventListener("pointermove",J=>{let G=m.get(J.pointerId);if(!G)return;let X=m.size===2?O():null,oe=J.clientX,he=J.clientY,Te=oe-G.x,Ne=he-G.y;if(m.set(J.pointerId,{x:oe,y:he}),w){if(!X)return;let be=O();Y(be.x-X.x,be.y-X.y),X.d>=10&&be.d>=10&&R(e.magnify*be.d/X.d,be.x,be.y)}else{if(!b)return;Math.hypot(oe-b.x,he-b.y)>5&&(b.moved=!0,E=null);let be=q()||b.button===1,Oe=be?null:a?.();if(U!=null&&!be){u?.(U,Te,Ne,J);return}if(Oe&&Oe!=="camera"){let ke=document.querySelector('[data-joint="'+Oe+'"]');ke&&(ke.value=String(+ke.value+(Te-Ne)*.5),ke.dispatchEvent(new Event("input",{bubbles:!0})))}else if(f&&(be||J.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),Y(Te,Ne);else{let ke=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=x*Te*ke,e.pitch=p(e.pitch+Ne*ke,s,o)}}M()});function ee(J){m.delete(J.pointerId)&&(!w&&b&&!b.moved&&b.button===0&&J.type==="pointerup"&&J.timeStamp-b.t<260&&Math.hypot(J.clientX-b.x,J.clientY-b.y)<7?E&&J.timeStamp-E.t<320&&Math.hypot(b.x-E.x,b.y-E.y)<24?(l?.(),E=null):E=b:E=null,b=null,z(),m.size||(w=!1,n.style.cursor=q()?"move":"grab"),M())}for(let J of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(J,ee);window.addEventListener("blur",se);let pe,ue,Ce;function re(){let J=Math.log(pe/e.magnify),G=_()||Math.abs(J)<.002;R(G?pe:e.magnify*Math.exp(.46*J),ue,Ce),C=G?0:requestAnimationFrame(re),t()}return n.addEventListener("wheel",J=>{if(J.preventDefault(),m.size)return;d?.();let G=J.deltaY*(J.deltaMode===1?16:J.deltaMode===2?n.clientHeight:1);pe=p((C?pe:e.magnify)*Math.exp(-p(G,-300,300)*.0015),i,r),ue=J.clientX,Ce=J.clientY,C||(C=requestAnimationFrame(re)),e.wheeling=!0,clearTimeout(F),F=setTimeout(()=>{e.wheeling=!1,M()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(M),e.observer.observe(n)):window.addEventListener("resize",M),e};function Uf(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{t.cancelCamera?.(),Object.assign(t,{yaw:-.77,pitch:.92,magnify:1,panX:0,panY:0}),i()},t.home(),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home,anchor:()=>[(n.clientWidth-Math.min(48,n.clientWidth*.15))/2,n.clientHeight/2]}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}var li=n=>new $(...n),LM=new $(0,1,0),DM=2*Math.PI,Nf=(n,e,t)=>Math.max(e,Math.min(n,t));function J_(n,e,t,i,r,s,o){let a=Pr(e,o),l=new Uint8Array(t*t),c=new Uint8Array(t*t),u=t/i;for(let[h,d,f]of a){if(d<=0){for(let g=0;g<l.length;g++)l[g]++;continue}c.fill(0);for(let{points:g,indices:x}of n){let p=new Float32Array(g.length);for(let m=0;m<g.length;m+=3)p[m]=(g[m]-g[m+1]*h/d-r)*u+t/2,p[m+1]=(g[m+2]-g[m+1]*f/d-s)*u+t/2;for(let m=0;m<x.length;m+=3){let w=3*x[m],b=3*x[m+1],E=3*x[m+2];p[w+1]>p[b+1]&&([w,b]=[b,w]),p[b+1]>p[E+1]&&([b,E]=[E,b]),p[w+1]>p[b+1]&&([w,b]=[b,w]);let U=p[w+1],I=p[b+1],C=p[E+1];if(!(C<=0||U>=t||U===C))for(let F=Math.max(0,Math.ceil(U-.5));F<Math.min(t,C-.5);F++){let q=F+.5,_=q<I?w:b,M=q<I?b:E,Y=p[w]+(q-U)*(p[E]-p[w])/(C-U),R=p[_]+(q-p[_+1])*(p[M]-p[_])/(p[M+1]-p[_+1]),L=Math.max(0,Math.ceil(Math.min(Y,R)-.5)),O=Math.min(t,Math.ceil(Math.max(Y,R)-.5));L<O&&c.fill(1,F*t+L,F*t+O)}}}for(let g=0;g<l.length;g++)l[g]+=c[g]}return l}function Hu(n,e=.34,t=.76){return new Xr({color:n,roughness:e,metalness:t,side:Fn})}function Gu(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function Ka(n,e,t,i){let r=new kt(e,t);return r.position.copy(li(i)),n.add(r),r}function K_(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}function Ff(n){let e=new Us,t=new Ls(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new Oa({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let Me=new Ja,We=new Ds(i);e.environment=We.fromScene(Me,.04).texture,Me.dispose(),We.dispose(),e.environmentIntensity=.75,i.toneMapping=Au,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new Ha(16775404,9008482,.9),o=new Mo(16770747,3),a=new Mo(13891327,2.4);a.position.set(-1,1,-2);let l=new Ti,c=new Ti,u=new Ti;e.add(l,c,u,s,o,a);let h=document.createElement("canvas");h.width=h.height=512;let d=new _o(h);d.colorSpace=Jn;let f=new ai({map:d,side:Fn,toneMapped:!1}),g=Hu(8873025),x,p,m,w=!1,b=document.createElement("canvas"),E=b.getContext("2d"),U=n.clientWidth<500?1152:1536,I=U;b.width=b.height=I;let C=new _o(b);C.colorSpace=Jn,C.anisotropy=4;let F=Ka(e,new Is(1,1),new ai({map:C,toneMapped:!1,side:Fn}),[0,0,0]);F.rotation.x=-Math.PI/2,e.background=new Et(1449504);let q=Uf(n,gt),_=new Xa(l,14920258);_.visible=!1,e.add(_);let M=-1,Y=-1;function R(Me){if(Me===Y)return;Y=Me;let We=[l,p,c][Me];_.visible=!!We,We&&_.setFromObject(We),gt()}n.addEventListener("part",Me=>R(Me.detail<0?M:Me.detail)),n.addEventListener("pick",Me=>{M=Me.detail,R(M)}),n.addEventListener("pointerleave",()=>R(M)),n.addEventListener("pointermove",Me=>{if(Me.buttons||Me.pointerType!=="mouse")return;let We=n.getBoundingClientRect(),Le=new $r;Le.setFromCamera(new Rt(2*(Me.clientX-We.left)/We.width-1,1-2*(Me.clientY-We.top)/We.height),t);let Ae=Le.intersectObjects([l,p,c].filter(He=>He?.visible),!0)[0]?.object;for(;Ae&&![l,p,c].includes(Ae);)Ae=Ae.parent;R(Ae?[l,p,c].indexOf(Ae):M)});let L;n.addEventListener("pointerdown",Me=>L=q.active.size>1?null:[Me.clientX,Me.clientY]),n.addEventListener("pointerup",Me=>{if(!L||Math.hypot(Me.clientX-L[0],Me.clientY-L[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let We=n.getBoundingClientRect(),Le=new $r;Le.setFromCamera(new Rt(2*(Me.clientX-We.left)/We.width-1,1-2*(Me.clientY-We.top)/We.height),t);let Ae=Le.intersectObjects([l,p,c].filter(He=>He?.visible),!0)[0];Ae&&n.dispatchEvent(new CustomEvent("pick",{detail:Ae.object===p?1:Ae.object.parent===l?0:2}))});let O,z,se,ee,pe,ue="scene",Ce=[],re=new $,J=150,G,X,oe,he,Te=!1,Ne,be=12683846,Oe=1516327;function ke(Me,We,Le){se=Me,ee=We,Ne=Le,Gu(l);let Ae=new In;Ae.setAttribute("position",new Mn(We.points,3)),Ae.setIndex(new Mn(We.indices,1));let He=Ae.toNonIndexed();He.computeVertexNormals(),Ae.dispose();let D=new Et(Le),S=[],ie=He.attributes.position;for(let xe=0;xe<ie.count;xe+=3){let ve=Me.planar||[xe,xe+1,xe+2].every(Re=>Math.hypot(ie.getY(Re),ie.getZ(Re))>Me.radius*.998)||[xe,xe+1,xe+2].every(Re=>Math.abs(ie.getX(Re))>Me.length/2-.001)||[xe,xe+1,xe+2].every(Re=>ie.getY(Re)<.001),Ye=D.clone().multiplyScalar(ve?1.38:.055);for(let Re=0;Re<3;Re++)S.push(Ye.r,Ye.g,Ye.b)}He.setAttribute("color",new ln(S,3));let ge=Hu(16777215,.34,.54);ge.vertexColors=!0,ge.envMapIntensity=.48,Ka(l,He,ge,[0,0,0]),Me.planar&&(He.userData.assembled=ie.array.slice())}function k(Me,We,Le,Ae){(We!==ee||Ne!==Ae.finish)&&ke(Me,We,Ae.finish),pe=Le,pe.references=Ae.references,ue=Ae.view,q.fixed=ue==="shadow"||ue==="sun",Te=Ae.explode,Gu(u);let He=Me.radius,D=Me.length,S=[[1,0,0],[0,1,0],[0,0,1]].map(me=>li(Le.forward(me)));l.quaternion.setFromRotationMatrix(new Yt().makeBasis(...S));let ie=S[0].y>=0?-1:1,ge=Math.min(...[0,1].map(me=>me*S[1].y))-Math.abs(S[2].y),xe=JSON.stringify([Ae.receiver,S,D]);if(w=Ae.follow,m!==xe&&(p&&e.remove(p),x?.dispose(),p=null,x=Za(Ae.receiver,Me,Le),m=xe,x)){let me=ae=>Le.inverse(ae);(x.vertices.some(ae=>{let[_e,De,ot]=me(ae);return Math.abs(_e)<D/2&&De>=0&&Math.hypot(De,ot)<He})||Ae.receiver.r<=He&&["coax","spiral"].includes(Ae.receiver.kind))&&(x.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),p=new kt(x.g,[f,g]),e.add(p),g.color.set({Cer\u00E1mica:15851448,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388}[Ae.receiver.material]),g.transparent=f.transparent=Ae.receiver.finish==="Transl\xFAcido",g.opacity=f.opacity=g.transparent?.65:1,g.roughness=Ae.receiver.finish==="Mate"?.84:.32,g.metalness=Ae.receiver.material==="Cer\xE1mica"?.05:.52}let ve=JSON.stringify([Me.planar,Me.separation,S,D,He,Ae.post,Ae.gap,Ae.lift,Ae.lat,Ae.polar.forward([1,0,0]),Ae.receiver,Ae.mounts,Ae.indexAngle,Te]);if(ve!==z){if(Gu(c),O=Me.planar?{H:Math.hypot(He,D/2,Me.separation+Me.thickness)+Ae.lift,center:[0,0,0],parts:[]}:Ef(ku(Ae.lib,Me,Ae.gap,Ae.post+Ae.lift,0,Ae.lat,!1,Ae.indexAngle),Me,Le,Ae.polar,Ae.lat),!Me.planar&&x&&Ae.mounts){try{Af(Ae.lib,O,x)}catch(me){O.mountError=me.message}O.mounts?.length!==2&&(x.warning="Apoyos incompletos. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.")}for(let me of O.parts){let j=new In;j.setAttribute("position",new ln(me.mesh.vertices.flat(),3)),j.setIndex(me.mesh.faces.flat());let ae=j.toNonIndexed();ae.computeVertexNormals(),j.dispose();let _e={Lat\u00F3n:be,Aluminio:2372408,"Resina opaca":2372408,Bronce:11959875,Acero:11188412}[me.material]||Oe;Ka(c,ae,Hu(_e),me.dir.map(De=>Te?De*9:0))}z=ve}let Ye=li([0,O.H+8,0]);c.position.copy(Ye),X=Ye.clone().add(li(O.center));let Re=X.y;if(l.position.copy(X),p&&(p.position.copy(X),Te&&(p.position.z+=He*2)),Me.planar){let me=l.children[0].geometry,j=me.attributes.position;if(me.userData.expanded!==Te){let ae=me.userData.assembled;for(let _e=1;_e<ae.length;_e+=3)j.array[_e]=ae[_e]+(Te&&ae[_e]>Me.separation/2+Me.thickness/2?He*.7:0);j.needsUpdate=!0,me.computeBoundingSphere(),me.userData.expanded=Te}}else Te&&l.position.addScaledVector(S[0],10);if(o.position.copy(li(Le.world)).multiplyScalar(200),o.intensity=Le.alt>0?3.5:0,e.updateMatrixWorld(!0),Ce=[...l.children,...c.children].map(K_),p){let me=p.geometry.attributes.position.clone().applyMatrix4(p.matrixWorld).array;Ce.push({points:me,indices:p.geometry.index.array,color:g.color,wall:!0}),Pf(x,Ce,Le,X,h,Ae.fast),d.needsUpdate=!0}let ze=li(Le.world),mt=me=>me.clone().addScaledVector(ze,-me.y/ze.y);G=Le.alt>.5?mt(X):new $;let Se=new oi;for(let me of[X,G,new $,Ye])Se.expandByPoint(me);let Ie=new oi;for(let me of[-D/2,D/2])for(let j of[-He,He]){let ae=X.clone().addScaledVector(S[0],me).addScaledVector(S[2],j);Se.expandByPoint(ae),Se.expandByPoint(ae.clone().addScaledVector(S[1],He)),Le.alt>2&&Ie.expandByPoint(mt(ae))}Le.alt>2&&Se.union(Ie),re=Se.getCenter(new $);let nt=Se.getSize(new $);if(J=Math.max(nt.x,nt.z,nt.y,D)*1.09,ue==="detail"&&(re=X.clone().addScaledVector(S[1],He*.4),J=D*1.1),ue==="shadow"&&Le.alt>2){re=G.clone();let me=Ie.getSize(new $);J=Math.max(me.x,me.z,He*2)*1.12}if(he=re.clone(),he.y=0,oe=J*2.45,ue==="scene"&&(re=X.clone().multiplyScalar(.5),J=Math.max(D*2,Re*2),he=re.clone(),he.y=0,oe=Math.max(J*3.2,...Le.references.filter(me=>me.alt>=12).map(me=>2.35*(Re+D/2+He)/me.world[1]))),ue==="scene"&&w&&!p&&Le.alt>0&&(he.copy(G).multiplyScalar(.5),he.y=0,oe=Math.max(oe,2.4*G.length()+D*2),J=Math.max(J,G.length())),ue==="scene"&&p&&(oe=Math.max(oe,Math.max(...x.vertices.map(me=>li(me).length()))*3)),Ae.rays&&Le.alt>0&&!Te){let me=0,j=0;for(let ae of Me.cells){let _e=is(Me,ae,Le.local);if(_e.open?me>=16:j>=5)continue;_e.open?me++:j++;let De=X.clone().add(li(Le.forward([ae.x,0,ae.z]))),ot=_e.open&&x?.trace(De.clone().sub(X),ze.clone().negate()),ut=ot?ot.point.clone().add(X):_e.open?mt(De):De,It=De.clone().addScaledVector(ze,_e.open?He*2.35:_e.end/Math.max(.001,Le.local[1])),pt=new yo(new In().setFromPoints([It,ut]),new Ns({color:_e.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));pt.renderOrder=5,u.add(pt),_e.open&&Ka(u,new za(.31,8,6),new ai({color:16757557}),ut)}}let Qe=Ae.fast;I=Qe?Math.round(U*2/3):U,b.width!==I&&(C.dispose(),b.width=b.height=I);let Fe=Qe?1:7,vt=Le.alt>0?J_(Ce,Le.world,I,oe,he.x,he.z,Fe):null,je=E.createImageData(I,I),St=je.data,H=327;for(let me=0;me<I*I;me++){let j=me%I/I-.5,ae=Math.floor(me/I)/I-.5;H=H*16807%2147483647;let _e=(H/2147483647*7-3.5)*Nf((.5-Math.max(Math.abs(j),Math.abs(ae)))*22,0,1),De=vt?1-vt[me]/Fe:0,ot=(vt?1:0)+Nf((.5-Math.max(Math.abs(j),Math.abs(ae)))*22,0,1)*(De-(vt?1:0)+.012*Math.sin(75*j+12*ae));St[4*me]=38+190*ot+_e,St[4*me+1]=42+171*ot+_e,St[4*me+2]=41+143*ot+_e,St[4*me+3]=255}return E.putImageData(je,0,0),C.wrapS=C.wrapT=Wi,F.position.copy(he),F.scale.set(oe,oe,1),e.background.set(Le.alt>0?14996920:2501161),C.needsUpdate=!0,gt(),{receptor:x,height:Re,check:x&&!Ae.fast?zs(x,Me,Le):null}}function gt(){if(_.visible&&[l,p,c][Y]&&_.setFromObject([l,p,c][Y]),!se||!n.clientWidth||!n.clientHeight)return;if(ue==="flat"&&x){let Ie=document.getElementById("unfold");Ie.width=h.width,Ie.height=h.height,Ie.getContext("2d").drawImage(h,0,0),Ie.style.aspectRatio=x.width+"/"+x.height;return}let Me=n.clientWidth,We=n.clientHeight,Le=Me/We,{yaw:Ae,pitch:He}=q,D=new $(Math.sin(Ae)*Math.cos(He),Math.sin(He),Math.cos(Ae)*Math.cos(He));ue==="shadow"&&D.set(0,1,1e-5),ue==="sun"&&(D=li(pe.world)),F.visible=ue!=="sun",t.up.set(0,1,0),ue==="shadow"&&t.up.set(...se.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(re).addScaledVector(D,J*3),t.lookAt(re),t.updateMatrixWorld();let S=new oi,ie=new $,ge=li(pe.world),xe=Ie=>S.expandByPoint(Ie.clone().applyMatrix4(t.matrixWorldInverse));for(let Ie of Ce.slice(0,ue==="detail"||ue==="shadow"?1:Ce.length)){let nt=Ie.points;for(let Qe=0;Qe<nt.length;Qe+=3)ie.fromArray(nt,Qe),ue!=="shadow"&&xe(ie),ue==="scene"&&w&&!p&&pe.alt>2&&xe(ie.clone().addScaledVector(ge,-ie.y/ge.y)),ue==="shadow"&&pe.alt>2&&xe(ie.addScaledVector(ge,-ie.y/ge.y))}if(ue==="scene"&&!p)for(let Ie of w?[pe]:pe.references.slice(0,1)){if(Ie.alt<=(w?0:12))continue;let nt=li(Ie.world),Qe=Ce[0].points;for(let Fe=0;Fe<Qe.length;Fe+=3)ie.fromArray(Qe,Fe),xe(ie.addScaledVector(nt,-ie.y/Math.max(nt.y,.045)))}S.isEmpty()&&xe(re);let ve=S.getSize(new $),Ye=S.getCenter(new $),Re=Math.min(48,Me*.15),ze=globalThis.solarFrame(Me-Re,We,ve.x,Math.max(se.radius*1.6,ve.y),1.12)/q.magnify,mt=Ye.x-(q.panX-Re/2)*ze/We,Se=Ye.y+q.panY*ze/We;if(Object.assign(t,{left:mt-ze*Le/2,right:mt+ze*Le/2,top:Se+ze/2,bottom:Se-ze/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),p&&(p.visible=ue!=="shadow"),l.visible=c.visible=ue!=="shadow",u.visible=ue==="scene",i)i.setPixelRatio(q.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(Me,We,!1),i.render(e,t);else{n.width=Me,n.height=We;let Ie=j=>{let ae=j.project(t);return[(1+ae.x)*Me/2,(1-ae.y)*We/2,ae.z]},nt=(j,ae)=>Ie(he.clone().add(new $(j,0,ae))),[Qe,Fe]=nt(-oe/2,-oe/2),[vt,je]=nt(oe/2,-oe/2),[St,H]=nt(-oe/2,oe/2);if(r.fillStyle=pe.alt>0?"#e4d5b8":"#262a29",r.fillRect(0,0,Me,We),r.save(),r.setTransform(vt-Qe,je-Fe,St-Qe,H-Fe,Qe,Fe),F.visible&&r.drawImage(b,0,0,1,1),r.restore(),ue==="shadow")return;let me=[];for(let{points:j,indices:ae,color:_e,wall:De}of Ce){let ot=[];for(let ut=0;ut<j.length;ut+=3)ot.push(Ie(new $().fromArray(j,ut)));for(let ut=0;ut<ae.length;ut+=3){let[It,pt,Xt]=[ot[ae[ut]],ot[ae[ut+1]],ot[ae[ut+2]]];if((pt[0]-It[0])*(Xt[1]-It[1])>(Xt[0]-It[0])*(pt[1]-It[1]))continue;let xn=new Gi(...[0,1,2].map(wn=>new $().fromArray(j,ae[ut+wn]*3))).getNormal(new $);if(De&&ut<x.inner.length*3){let wn=x.g.attributes.uv,ti=[ae[ut],ae[ut+1],ae[ut+2]].map(En=>[wn.getX(En)*512,(1-wn.getY(En))*512]);me.push([It,pt,Xt,It[2]+pt[2]+Xt[2],ti]);continue}me.push([It,pt,Xt,It[2]+pt[2]+Xt[2],(j===Ce[0].points?new Et(Ne):_e.clone()).multiplyScalar(.45+Math.max(0,xn.dot(li(pe.world)))).getStyle()])}}for(let[j,ae,_e,,De]of me.sort((ot,ut)=>ut[3]-ot[3])){if(Array.isArray(De)){let ti=function(On){let bi=((ae[On]-j[On])*(xn-ut)-(_e[On]-j[On])*(pt-ut))/wn,ni=((_e[On]-j[On])*(It-ot)-(ae[On]-j[On])*(Xt-ot))/wn;return[bi,ni,j[On]-bi*ot-ni*ut]},[[ot,ut],[It,pt],[Xt,xn]]=De,wn=(It-ot)*(xn-ut)-(Xt-ot)*(pt-ut),En=ti(0),_i=ti(1);r.save(),r.beginPath(),r.moveTo(j[0],j[1]),r.lineTo(ae[0],ae[1]),r.lineTo(_e[0],_e[1]),r.closePath(),r.clip(),r.setTransform(En[0],_i[0],En[1],_i[1],En[2],_i[2]),r.drawImage(h,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=De,r.lineWidth=.55,r.beginPath(),r.moveTo(...j.slice(0,2)),r.lineTo(...ae.slice(0,2)),r.lineTo(..._e.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let j of u.children.filter(ae=>ae.isLine)){let ae=j.geometry.attributes.position;r.strokeStyle=j.material.color.getStyle(),r.beginPath();for(let _e=0;_e<2;_e++)r.lineTo(...Ie(new $().fromBufferAttribute(ae,_e)).slice(0,2));r.stroke()}}}return{update:k,state:q,draw:gt,webgl:!!i,get kit(){return O},get receiver(){return x},surface:h}}var Qa,Of,B=n=>document.getElementById(n),zf=n=>document.querySelector(n),Wn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Bf=n=>Math.round(n*100)+" %",Q_=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function eb(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=Q_[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function tb(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function el(n,e,t,i){if(i?.startsWith("Micro"))return bl(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,l)=>Array.from({length:e},(c,u)=>+(o[4*(l*e+u)+3]>85)))}var Yu=n=>n.map(e=>B("font").value==="Digital"?eb(Wn(e)):B("font").value==="Typewriter"?tb(Wn(e)):el(Wn(e),31,13,B("font").value)),Li=SunIdentity,tl=Li.route(),Tt=tl.family==="ring"?Li.last("digital"):tl.mode,At=tl.family==="planar",To=!1,ct=n=>Number(B(n).value),cl=new URL(".",document.currentScript.src);Li.mount(Tt,At);B("date").value=new Date().toISOString().slice(0,10);Eh();vf();Tf();zh(B);dh(B);B("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="40" value="4" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="3" value=".1" required></label><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');B("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var nl=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),es=()=>Object.fromEntries(nl.map(n=>[n.id,n.value])),kf=es(),il,rl;function xi(n){for(let e of nl)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var nb=["lat","lon","city","zone","date","locality","elev"],Vf=()=>(At?"planar.":"")+Tt;function Hf(){il=(At?"sunmagic.planar.3.":"sunmagic.3.")+Tt;let n=Tt==="digital";xi(kf),B("font").value=Tt==="poem"?"MicroPlus":At||Tt==="custom"?"Micro":"Digital",B("count").value=n?19:Tt==="video"?7:3,B("center").value=n?"13:00":"12:00",B("width").value=At?.24:n?.66:Tt==="calendar"?.64:.52,B("webMin").value=n&&!At?kf.webMin:.4,B("program").value="custom",rl=es();try{xi(JSON.parse(localStorage.getItem(il))),xi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}document.body.dataset.family=At?"planar":"digital";let e={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},t=B("defaults");Li.refresh(document.body.dataset.family,Tt,e[Tt]),t.textContent="Restaurar modelo",B("variant").parentElement.after(t),document.title=(At?"SunPlanar \xB7 ":"")+Li.label(Tt)+" \xB7 Taller solar"}Hf();function Gf(){try{let n=JSON.parse(localStorage.getItem(il))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var gn=Ff(B("scene"));B("render").textContent=gn.webgl?"WebGL 2":"Canvas 3D";var Ut,Co=0,$u=[],Ro,Ke,ui,ji,yi,zt,Ii,Sn,sl,ol,cn=!1,Qt=Gf(),Ki="scene",en=0,Wu="",Ln,Po,Kr=n=>B(n).getAttribute("aria-pressed")==="true",ei=(n,e)=>B(n).setAttribute("aria-pressed",String(e));function Dn(){clearTimeout(sl),sl=null,B("play").textContent="\u25B6 Simular"}function Gs(){cancelAnimationFrame(ol),ol=null,ei("spin",!1)}function Io(n){cn=!1,Co++,Dn(),B("status").hidden=!1,B("status").textContent=n,B("scene").hidden=!ui,ui&&(B("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),B("fit").disabled=!0,B("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])B(e).disabled=!0}var Di=()=>B("program")?.value==="dual",br=()=>({m:Ke,mesh:ui,frames:ji,times:Di()&&zt?[...zt.slice(0,-1),...zt.map(n=>n+360)]:zt,position:hi,target:Hs,lib:Ro,sun:Ln,viewer:gn,valid:cn,minute:Sn,mode:Tt,center:yi,step:Ii});xf(br,vn,Ji,zs);var ib=Cf(br,Ji),rb=Ah(br,vn),Dt,Zi,Qr;function Jr(){if(B("sequenceData").value)return JSON.parse(B("sequenceData").value);let n=B("date").value,e=n.slice(0,4),t=ct("count"),i=parseInt(B("interval").value),r=Array.from({length:t},(o,a)=>B("center").valueAsNumber/6e4+(a-(t-1)/2)*i),s=Tt==="digital"?Yu(r):Tt==="poem"?Oo[0].split(`
`).map(o=>el(o,48,14,"MicroPlus")):Tt==="calendar"?["-23","0","+23"].map(o=>el(o,17,5,"Micro")):Tt==="custom"?[bl("SOL",!1)]:r.map((o,a)=>Bo(Tt,0,a/Math.max(1,t-1)));return{date:n,n:t,step:i,center:B("center").value,kind:Tt==="calendar"?"point":"series",type:Tt==="digital"?"clock":"custom",preset:B("program").value,font:B("font").value,base:s,art:{},points:Tt==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:n,hour:B("center").value,duration:0}]}}function Xu(n,e=0){let t=Ni(n),i=B("font").value;B("font").value=n.font;let r=n.type==="clock"?Yu(t.map(u=>u.t+e)):n.base;B("font").value=i;let s=t.map((u,h)=>!e&&n.art[h]||r[h%r.length]),o=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,a=B("resolution").value==="native",l=a?Math.max(...s.map(u=>u[0].length)):ct("mx"),c=a?Math.max(...s.map(u=>u.length)):ct("my");if(!(l>=2&&l<=256&&c>=2&&c<=64))throw Error("Revisa la resoluci\xF3n");if(o&&s.some((u,h)=>n.texts[h]!=null&&(u.length>c||u[0].length>l)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,h)=>a||o&&n.texts[h]!=null?hh(u,l,c):Uh(u,l,c))}function ju(n){let e=qo(n,ct("lat"));B("sequenceData").value=JSON.stringify(n),B("program").value=e.point?"custom":n.preset,B("font").value=n.font,B("center").value=Wn(e.center),B("count").value=e.slots.length,B("interval").value=n.step+" min",B("designDelta").value=e.slots[0].delta.toFixed(3)}function Wf(n){cn&&(Dn(),n.date!==B("date").value?(B("date").value=n.date,Sn=n.t,vn(!1)):Xn(n.t))}var _r=Oh(Vf(),Xu,async n=>{let e=es(),t=Qt;ju(n),B("date").value=Ni(n)[0].date,Qt=-1;let i=en+1;if(await vn(),en!==i)return!1;if(!cn){let r=B("status").textContent;throw xi(e),Qt=t,await vn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},Wf,Jr,(n,e)=>el(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function Lo(n=!1){let e=Jr();ju(e),_r.recover(e,n)}Lo(!0);function Zu(){Zi?.terminate(),Zi=null,Qr?.(Error("C\xE1lculo cancelado")),Qr=null}var Qn=Ml(Tt,cl,()=>{++en,Zu(),vn(!1,!0)},()=>{cn&&Xn(Sn)});function sb(n){return new Promise((e,t)=>{Zi??(Zi=new Worker(new URL("worker.js?v=070",cl))),Qr=t,Zi.onmessage=({data:i})=>{Qr=null,i.error?t(Error(i.error)):e(i.mesh)},Zi.onerror=i=>{Qr=null,Zi.terminate(),Zi=null,t(Error(i.message||"Motor no disponible"))},Zi.postMessage(n)})}async function vn(n=!0,e=!1){if(!Ro)return;B("fit").disabled=!1;let t=++en;if(Qr&&Zu(),Qn.idle(),e){if(!Qa){Io("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),B("generate").disabled=!1;return}xi(Qa),Qt=Of}Dn(),clearTimeout(Po),B("report").textContent="";try{for(let u of nl)u.removeAttribute("aria-invalid");let i=nl.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=Jr();Dt=qo(r,ct("lat")),yi=Dt.center,To=Dt.calendar,Ii=+r.step,zt=Dt.slots.map(u=>u.t);let s=zt.length;if(!Dt.point&&(s-1)*Ii>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(Dt.point&&Dt.slots.some((u,h)=>Dt.slots.slice(0,h).some(d=>Math.hypot(u.delta-d.delta,(u.t-d.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(B("tracking").value==="auto"&&(B("trim").value=(Dt.point?Dt.tilt:Ir(Zt(B("date").value),(s-1)*Ii/2)).toFixed(2)),Js(B("date").value,yi,ct("lon"),B("zone").value),ji=Xu(r),Di()){let u=Xu(r,360);ji=ji.map((h,d)=>h.map((f,g)=>[...f,0,0,...u[d][g]]))}Qn.dimensions(ji[0]);let o=ct("webMin"),a=B("lockD").value==="yes",l=At?{d:ct("diam"),w:ct("width")}:Bh(ji[0].length,ct("diam"),ct("width"),ct("ratio"),o,a,B("lockW").value==="yes");if(a&&l.d>ct("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(l.d*100)/100+" mm o reduce filas.");a||(B("diam").value=Math.ceil(l.d*1e4)/1e4),B("width").value=Math.max(.05,l.w),Qn.dimensions(ji[0]);let c=JSON.stringify([o,ji,Dt.slots,Dt.point,At,ct("separation"),ct("foil"),ct("diam"),ct("width"),Ii,Qt,ct("ratio"),ct("designDelta")]);if(c!==Wu){let u=wl(ji,ct("diam")/2,ct("width"),Ii,To,Qt);if(At)Sh(u,Dt,ct("separation"),ct("foil"),o);else{Dt.point?Fh(u,Dt):El(u,Dt.slots[0].delta,Ii),u.seasonal=To;let d=ct("ratio")/100;u.axial*=d,u.slot=Math.min(u.slot*d,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let f of u.columns)f.x*=d;for(let f of u.cells)f.x*=d;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((d,f)=>d+f.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");cn=!1;for(let d of["play","save","export","generate","fit","auto","audit","minute"])B(d).disabled=!0;Qn.busy(At?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((d,f)=>d+f.cuts.length,0)+" conductos");let h=await sb(u);if(t!==en)return;ui=h,Ke=u,Wu=c}for(let[u,h]of[["col",Ke.cols],["row",Ke.rows]])B(u).max=h,B(u).value=Math.max(1,Math.min(h,Math.round(ct(u))||1));Ut=yh(ct("lat"),Zt(B("date").value)),B("minute").min=Ut.start,B("minute").max=Ut.end,B("rise").textContent=Ut.kind==="normal"?"\u2191 "+Wn(Ut.start):Ut.kind==="day"?"D\xEDa polar":"Noche polar",B("set").textContent=(Ut.kind==="normal"?"\u2193 ":"")+Wn(Ut.end),B("minute").disabled=B("play").disabled=!1,B("strip").replaceChildren();for(let[u,h]of br().times.entries()){let d=document.createElement("button");d.textContent=(Dt.point?Dt.slots[u].date.slice(5)+" \xB7 ":"")+Wn(h),d.disabled=!Dt.point&&(h<Ut.start||h>Ut.end||Ut.kind==="night"),d.onclick=()=>{Dn(),Dt.point?Wf(Dt.slots[u]):Xn(h)},B("strip").append(d)}B("span").textContent=Ke.cols+" \xD7 "+Ke.rows+" celdas \xB7 "+Wn(zt[0])+" \u2013 "+Wn(zt[s-1]+(Di()?360:0)),B("size").textContent=B("dimensions").textContent=Ke.length.toFixed(1)+" \xD7 "+(2*Ke.radius).toFixed(1)+" \xD7 "+(At?Ke.separation+Ke.thickness:Ke.radius).toFixed(2)+" mm \xB7 Tabique "+(At?Ke.web:Ke.axial-Ke.slot).toFixed(2)+" mm \xB7 "+(ui.volume/1e3).toFixed(1)+" cm\xB3",B("status").textContent="",B("status").hidden=!0,B("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])B(u).disabled=!1;if(cn=!0,rb(),_r.refresh(),Qn.sync(Ke),At){let u=[Ke.web<ct("wallLimit")?"tabique fino":"",Ke.width<ct("detailLimit")?"abertura peque\xF1a":"",Ke.merged?Ke.merged+" ventanas unidas":""].filter(Boolean);B("risk").textContent=u.length?"\u26A0 Revisar \xB7 "+u.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",B("buildAdvice").textContent=B("exportAdvice").textContent="Dos l\xE1minas de "+Ke.thickness+" mm. Hueco libre "+(Ke.separation-Ke.thickness).toFixed(3)+" mm. Abertura "+Ke.width+" mm. Tabique m\xEDnimo de dise\xF1o "+Ke.web.toFixed(3)+" mm. Comprueba el ancho de corte y las fugas antes de fabricar."}else fh(B,Ke);ib(),$u=[],lb(++Co),Xn(n?zt[Dt.point?0:Math.floor(s/2)]:Sn??yi),Qa=es(),Of=Qt;try{localStorage.setItem(il,JSON.stringify({...es(),blocked:Qt})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(nb.map(u=>[u,B(u).value]))))}catch{}}catch(i){if(t!==en)return;Io(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===en&&(Qn.idle(),B("generate").disabled=!1,B("fit").disabled=!cn)}}var hi=(n,e)=>Rr(ct("lat"),e,n,yi+(Di()&&n>=720?360:0),ct("trim"),To,ct("offset")),Hs=(n,e)=>Dt.point?Nh(Dt,n,e):To?e<-11.72?0:e>11.72?2:1:Math.round((n-(Di()&&n>=720?360:0)-zt[0])/Ii);function ob(n=!1){if(cn){Ki==="flat"&&B("receiver").value==="off"&&(Ki="scene",ei("flat",!1),ei("sceneView",!0)),B("scene").hidden=!1;let e=gn.update(Ke,ui,Ln,{receiver:Vu(),indexAngle:-(yi-720)/4+ct("offset"),mounts:B("mounts").value==="yes",lib:Ro,lat:ct("lat"),post:ct("post"),gap:ct("clearance"),polar:Rr(ct("lat"),0,720,yi+(Di()&&Sn>=720?360:0),0,!1,ct("offset")),follow:Kr("follow"),view:Ki,references:[720,yi].map(t=>hi(t,Zt(B("date").value))),fast:n,rays:Kr("rays"),explode:Kr("explode"),lift:ct("lift"),finish:B("finish").value});If(e,Ki==="flat")}}function Xn(n,e=!1){if(!cn)return;Sn=n=Math.min(Ut.end,Math.max(Ut.start,Math.round(n))),B("minute").value=n;let t=B("date").value,i=Zt(t);Ln=hi(n,i);let r=Xf(n,i),s=$n(Ke,Ln,r,!e);kh(Ke,r,s,qu),B("state").textContent=ab[nr(Ln,s,r>=0)],ll(),zf("output").textContent=Wn(n),Di()&&(B("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),B("civil").textContent=Js(t,n,ct("lon"),B("zone").value),B("metrics").innerHTML=["Altura "+Ln.alt.toFixed(1)+"\xB0","Se\xF1al "+Bf(s.signal),"Fuga "+Bf(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),B("notice").textContent=[gn.kit&&gn.receiver&&gn.kit.center[1]+gn.kit.H+8+gn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",Ln.alt<=0?"Sol bajo el horizonte":Ln.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Ke.axial-Ke.slot<.35?"Tabiques menores de 0,35 mm":"",Kr("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",Qt>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(B("strip").children).forEach((a,l)=>a.setAttribute("aria-pressed",String(br().times[l]===n&&(!Dt.point||l===r))));let o=B("strip").querySelector('[aria-pressed="true"]');if(o){let a=B("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}ob(e),qu()}var al=()=>Ke.cells[(ct("row")-1)*Ke.cols+ct("col")-1];function qu(){if(!cn||!al())return;let n=B("cut").getContext("2d"),e=al(),t=Ke.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),At){let s=is(Ke,e,Ln.local);n.fillStyle="#223535";let o=560/Ke.pitch;for(let[a,l]of[[265,Ke.front],[60,Ke.back]]){n.fillRect(20,a,560,12),n.save(),n.fillStyle="#efe5cd";for(let c of l)e.x+Ke.length/2>=c.x&&e.x+Ke.length/2<=c.x+c.w&&Math.abs(c.y+c.h/2-Ke.height/2-e.z)<Ke.pitch/2&&n.fillRect(300+o*(c.y-Ke.height/2-e.z),a,c.h*o,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+o*s.end*Ln.local[2]/Math.max(1e-4,Ln.local[1]),277-217*s.end/Ke.separation),n.lineWidth=4,n.strokeStyle=s.open?"#168459":"#b65229",n.stroke(),B("probe").textContent=(Ln.alt<=0?"Noche":s.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+Ke.separation+" mm",B("block").textContent=Qt>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";for(let{z:s,slope:o}of Ke.columns[e.col].cuts)n.beginPath(),n.moveTo(s-Ke.width/2,0),n.lineTo(s+Ke.width/2,0),n.lineTo(s+Ke.width/2+o*t,t),n.lineTo(s-Ke.width/2+o*t,t),n.fill();n.restore();let r=is(Ke,e,Ln.local);n.lineWidth=3/i,n.strokeStyle=r.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+r.end*Ln.local[2]/Math.max(Ln.local[1],1e-8),r.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),B("probe").textContent=Ln.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",B("block").textContent=Qt>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}B("block").onclick=()=>{al()&&(Qt=Qt>=0?-1:al().id,vn(!1))};B("date").onchange=()=>vn(!1);zf("aside").onchange=n=>{if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&Tt==="digital"){let e=(ct("count")-1)*Ii/2;B("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(B("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(B("city").value="Personalizada"),["row","col"].includes(n.target.id))return qu();["count","center","interval","font"].includes(n.target.id)&&(Qt=-1),vn(["count","center","interval","program"].includes(n.target.id))}};B("align").onclick=()=>{B("tracking").value="auto",vn(!1)};B("auto").onclick=async()=>{if(Dn(),B("lockW").value==="yes"){B("notice").textContent="Libera la ranura para optimizar.";return}let n=++en,e=Zt(B("date").value),t=Math.min(6,Ke.pitch*.89,Ke.pitch-ct("webMin"),Ke.radius*Math.tan(Ii*Math.PI/720)*1.32),i=-1/0,r=Ke.width;B("auto").disabled=!0,B("audit").disabled=!0,B("fit").disabled=!0;let s=Math.max(1,Math.ceil((zt[zt.length-1]-zt[0])*Ke.cells.length*zt.length/18e4));for(let o=4;o<=13;o++){if(B("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(h=>setTimeout(h,0)),n!==en)return;let a={...Ke,width:Math.max(.05,o*t/13)},l=0,c=new Set(br().times);for(let h=zt[0];h<=zt[zt.length-1];h+=s)c.add(h);let u=Dt.point?Dt.slots:[...c].map(h=>({t:h,delta:e}));for(let{t:h,delta:d}of u){let f=$n(a,hi(h,d),Hs(h,d),!0);l+=(zt.includes(h)?3:1)*((rs(f)?1:0)+f.signal*.1-f.leak*.25)}l>i&&(i=l,r=a.width)}B("width").value=r.toFixed(3),await vn(!1),!(!cn||en!==n+1)&&(B("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};B("minute").oninput=n=>{Dn(),Xn(+n.target.value,!0),clearTimeout(Po),Po=setTimeout(()=>Xn(Sn),160)};B("play").onclick=()=>{if(ei("explode",!1),clearTimeout(Po),sl){Dn(),Xn(Sn);return}Sn>=Ut.end&&Xn(Ut.start,!0),B("play").textContent="\u2161 Pausa";let n=performance.now(),e=Sn>=Ut.end?Ut.start:Sn;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*ct("speed"),n=i,e>=Ut.end){Dn(),Xn(Ut.end);return}Math.floor(e)!==Sn&&Xn(Math.floor(e),!0),sl=setTimeout(t,32)}t()};B("scene").addEventListener("pointerdown",Gs);document.addEventListener("visibilitychange",()=>{document.hidden&&(Dn(),Gs())});function Mr(n){Ki=n;for(let e of["sceneView","shadow","sun","detail","flat"])ei(e,(e==="sceneView"?"scene":e)===Ki);n!=="scene"&&(Gs(),ei("explode",!1),ei("rays",!1)),gn.state.home(),Xn(Sn)}B("flat").onclick=()=>Mr("flat");B("follow").onclick=()=>{ei("follow",!Kr("follow")),Xn(Sn)};B("sceneView").onclick=()=>Mr("scene");B("detail").onclick=()=>Mr("detail");B("shadow").onclick=()=>Mr("shadow");B("sun").onclick=()=>Mr("sun");for(let n of["rays","explode"])B(n).onclick=()=>{Dn();let e=Kr(n);Ki!=="scene"&&Mr("scene"),ei(n,!e),ei(n==="rays"?"explode":"rays",!1),Xn(Sn)};B("spin").onclick=()=>{if(ol)return Gs();Ki!=="scene"&&Mr("scene"),ei("spin",!0);function n(){gn.state.yaw+=.009,gn.draw(),ol=requestAnimationFrame(n)}n()};B("reset").onclick=()=>{Gs(),ei("explode",!1),ei("rays",!1),Mr("scene")};for(let n of["minus","plus"])B(n).onclick=()=>{gn.state.cancelCamera(),gn.state.magnify=Math.max(.32,Math.min(8,gn.state.magnify*(n==="plus"?1.25:.8))),gn.draw()};B("audit").onclick=async()=>{if(Dt.point){let h=0,d=++en;for(let[f,g]of Dt.slots.entries()){if(await new Promise(p=>setTimeout(p,0)),en!==d)return;let x=hi(g.t,g.delta);x.alt>0&&rs($n(Ke,x,f,!0))&&h++}B("report").textContent=h+" de "+Dt.slots.length+" fechas con lectura clara";return}let n=++en,e=+B("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=rs,r=br().times,s=[],o=0,a=0,l=0;B("audit").disabled=!0,B("auto").disabled=!0,B("fit").disabled=!0;let c=()=>new Promise(h=>setTimeout(h,0));for(let h=0;h<t;h++){if(h%8===0&&(B("report").textContent="D\xEDa "+(h+1)+" de "+t,await c(),n!==en))return;let d=Zt(new Date(Date.UTC(e,0,h+1)).toISOString().slice(0,10));i($n(Ke,hi(yi,d),Hs(yi,d),!1))&&o++}let u=Zt(B("date").value);for(let h=r[0];h<=r[r.length-1];h++){if(h%5===0&&(B("report").textContent="Comprobando "+Wn(h),await c(),n!==en))return;let d=i($n(Ke,hi(h,u),Hs(h,u),!0));d||a++,r.includes(h)&&(d?l++:s.push(Wn(h)))}B("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+l+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",B("audit").disabled=!1,B("auto").disabled=!1,B("fit").disabled=!1};function Ji(n,e,t="gnomon"){if(!cn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:Tt,planar:At,releases:Si})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(At?"sunplanar-":"sun")+Tt+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}B("help").onclick=()=>{Dn(),location.href=new URL("guia.html?instrument="+Tt+(At?"&family=planar":""),cl)};B("export").onclick=()=>B("files").showModal();B("save").onclick=()=>Ji("json",JSON.stringify({mode:Tt,planar:At,version:3,releases:Si,values:es(),blocked:Qt}));B("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!cn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return B("save").click();if(e==="png")return gn.draw(),(Ki==="flat"?gn.surface:B("scene")).toBlob(r=>Ji(e,r));if(At&&["stl","step","svg"].includes(e)){let r=B("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return Ji(e,wh(Ke,r),s);let o=Al(Ke,r,Ke.thickness);return e==="step"&&o.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):Ji(e,(e==="step"?Lr:wi)(o),s)}if(e==="step"&&ui.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<ui.points.length;r+=3)t.push(Array.from(ui.points.subarray(r,r+3)));for(let r=0;r<ui.indices.length;r+=3)i.push(Array.from(ui.indices.subarray(r,r+3)));if(e==="openscad")return Ji("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");Ji(e,(e==="step"?Lr:wi)({vertices:t,faces:i}))};B("load").onchange=async n=>{let e=es(),t=Qt;try{let i=n.target.files[0];if(!i||i.size>3e6)throw Error();let r=JSON.parse(await i.text());if(r.mode!==Tt||r.version!==2&&!!r.planar!==At||![2,3].includes(r.version)||typeof r.values!="object"||(xi(rl),r.version===2&&(At?(r.values.gap&&(r.values.separation=r.values.gap),r.values.slit&&(r.values.width=r.values.slit),r.values.thickness&&(r.values.foil=r.values.thickness)):delete r.values.width,xi(rl)),r.values.designDelta||(B("designDelta").value=0),xi(r.values),Qt=Number.isInteger(r.blocked)?r.blocked:-1,Lo(),await vn(),!cn))throw Error();r.version===2&&alert("Se recuperaron los par\xE1metros comunes. Conserva el archivo original para repetir un corte de la versi\xF3n 2.")}catch{xi(e),Qt=t,Lo(),await vn(),alert("Proyecto incompatible. Se conserva el dise\xF1o anterior.")}n.target.value=""};B("defaults").onclick=()=>{Dn(),_r.pause(),Qn.profile(Tt,At);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(e=>B(e)).map(e=>[e,B(e).value]));xi(rl),xi(n),Kr("pan")&&B("pan").click(),Qt=-1,Lo(),vn(),B("reset").click()};B("tone").addEventListener("click",()=>{cn&&ll()});var ab={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},Xf=(n,e)=>Dt.point?Hs(n,e):n<zt[0]||n>zt[zt.length-1]+(Di()?360:0)?-1:Hs(n,e);function ll(){let n=B("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=l=>i*(l-Ut.start)/Math.max(1,Ut.end-Ut.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(zt[0]),0,s(zt[zt.length-1]+(Di()?360:0))-s(zt[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[l,c,u,h,d]of $u)t.fillStyle=a[h],t.fillRect(s(l),109,Math.ceil(s(l+d)-s(l)),10),t.fillStyle="#81d6bc",t.fillRect(s(l),104-c*96,Math.ceil(s(l+d)-s(l)),c*96),t.fillStyle="#ff857c",u&&t.fillRect(s(l),104-u*96,Math.ceil(s(l+d)-s(l)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let l=0;l<1440;l+=120)s(l)>29&&s(l)<i-29&&t.fillText(Wn(l),s(l),145);Number.isFinite(Sn)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(Sn)),0,3,118))}async function lb(n){let e=Zt(B("date").value),t=Math.max(1,Math.ceil((Ut.end-Ut.start)/350));B("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...br().times.filter(a=>a>=Ut.start&&a<=Ut.end),Ut.end])];for(let a=Ut.start;a<Ut.end;a+=t)i.push(a);let r=[...new Set(i)].sort((a,l)=>a-l),s=0,o=performance.now();for(let[a,l]of r.entries()){if(n!==Co)return;let c=hi(l,e),u=Xf(l,e),h=$n(Ke,c,u,!1),d=nr(c,h,u>=0);$u.push([l,h.signal,h.leak,d,(r[a+1]??l+1)-l]),d==="clear"&&s++,performance.now()-o>14&&(ll(),await new Promise(f=>setTimeout(f,10)),o=performance.now())}n===Co&&(ll(),B("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}B("curve").onclick=n=>{if(!cn)return;Dn();let e=n.target.getBoundingClientRect();Xn(Ut.start+(Ut.end-Ut.start)*(n.clientX-e.left)/e.width)};B("six").hidden=Tt!=="digital";B("six").onclick=()=>{B("program").value="custom",B("center").value="13:00",B("count").value=1+360/parseInt(B("interval").value),Qt=-1,B("lockW").value!=="yes"&&(B("width").value=(.66*ct("diam")/30).toFixed(3)),B("designDelta").value=Zt(B("date").value).toFixed(2),B("align").click()};B("fit").onclick=async()=>{if(!cn)return;if(Dt.point||Jr().type!=="clock"||Object.keys(Jr().art).length||B("lockW").value==="yes"){B("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Di()||B("resolution").value!=="native"||ct("webMin")){B("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Dn();let n=++en,e=Zt(B("date").value),t=(zt[zt.length-1]-zt[0])/2,i=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];B("fit").disabled=!0,B("auto").disabled=B("audit").disabled=!0;try{for(let o of i){let a=Array.from({length:1+2*t/o},(c,u)=>yi-t+u*o),l=Yu(a);if(!(l.flat(2).reduce((c,u)=>c+u,0)>8500))for(let c of[...new Set(B("lockD").value==="yes"?[ct("diam")]:[18,24,30,40,ct("diam")])]){let u=wl(l,c/2,.5,o,!1,Qt);El(u,ct("designDelta"),o);let h=ct("ratio")/100;if(u.slot*=h,u.axial*=h,!(u.axial-u.slot<.35)){for(let d of B("lockW").value==="yes"?[ct("width")]:[.32,.48,.66,.72,1.05]){if(d>=u.pitch*.9)continue;u.width=d;let f=0,g=0,x=Math.ceil(a.length/13),p=0;for(let m=0;m<a.length;m+=x){let w=$n(u,hi(a[m],e),m,!1),b=rs(w);if(b&&g++,f+=Number(b)+w.signal*.3-w.leak*.45,p++,m+1<a.length){let E=$n(u,hi(a[m]+o*.35,e),m,!1);f+=.2*E.signal-.15*E.leak}}f=f/p-.003*c-.003*o,s.push({score:f,diameter:c,width:d,interval:o,count:a.length,clear:g,n:p,base:{...u},seq:a})}if(B("notice").textContent="Comparando \xD8 "+c+" mm \xB7 "+o+" min\u2026",await new Promise(d=>setTimeout(d,0)),n!==en)return}}}for(let o of s.sort((a,l)=>l.score-a.score).slice(0,4)){let a=0;for(let[c,u]of o.seq.entries()){let h=$n(o.base,hi(u,e),c,!0);if(rs(h)&&a++,c%3===0&&(B("notice").textContent="Validando finalistas \xB7 "+Wn(u),await new Promise(d=>setTimeout(d,0)),n!==en))return}let l=o.score+2*a/o.count;(!r||l>r.score)&&(r={...o,score:l,clear:a,n:o.count})}if(!r){B("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}B("diam").value=r.diameter,B("width").value=r.width,B("count").value=r.count,B("interval").value=r.interval+" min",ju({...Jr(),n:r.count,step:r.interval,preset:"custom"}),_r.recover(Jr()),await vn(!1),B("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{cn&&(B("fit").disabled=B("audit").disabled=B("auto").disabled=!1)}};Lf({refresh:()=>vn(!1),save:Ji,viewer:gn,get:()=>({m:Ke,times:zt,position:n=>hi(n,Zt(B("date").value)),token:en}),stop:Dn});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=B(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=en;Qn.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===en&&await t(i)}finally{r===en&&Qn.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=B(n).onclick;e&&(B(n).onclick=async t=>{Qn.busy(B(n).title||B(n).textContent);try{await e(t)}finally{Qr||Qn.idle()}})}B("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');B("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');B("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');function qf(){Qn.profile(Tt,At),B("sheetLabel").hidden=B("laser").hidden=!At,B("files").querySelector("h2").textContent=At?"Exportar SunPlanar":"Exportar gnomon",B("sheetLabel").previousElementSibling.textContent=At?"L\xE1minas independientes":"Gnomon",B("formats").nextElementSibling.hidden=At,B("transfer").textContent="Copiar a "+(At?"SunDigital":"SunPlanar"),B("generate").textContent=At?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",B("width").closest("label").firstChild.textContent=At?"Abertura \xB7 mm":"Ranura \xB7 mm",B("six").hidden=At||Tt!=="digital",B("mounts").closest("label").hidden=At,At&&(B("mounts").value="no")}var Ao,ci;B("transfer").onclick=()=>{try{let n=At?"digital":"planar",e=(At?"":"planar.")+Tt,t=_r.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;Ao={dest:n,mode:Tt,draft:t},location.hash=Li.hash(n,Tt)}catch(n){B("pending").textContent=n.message}};function Yf(){let n=Li.route();++en,++Co,Dn(),Gs(),_r.pause(),clearTimeout(Po),Zu(),Qn.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(ci)return;ci=document.createElement("iframe"),ci.title="SunRing",ci.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",ci.src="/sunring-design/?v="+encodeURIComponent(Si.ring),document.body.append(ci);return}if(ci){ci.remove(),ci=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(Tt=n.mode,At=n.family==="planar",Qt=-1,Qa=null,Wu="",ui=null,Ke=null,cn=!1,Hf(),Qt=Gf(),qf(),_r.profile(Vf()),Lo(!0),Ao?.dest===n.family&&Ao.mode===Tt)try{_r.loadDraft(Ao.draft),B("sequence").open=!0,B("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){B("pending").textContent=e.message}Ao=null,B("reset").click(),Io("Preparando "+Li.label(n.family)+"\u2026"),vn()}addEventListener("message",n=>{if(n.origin!==location.origin||!ci||n.source!==ci.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=Li.hash(e,Li.last(e)))});addEventListener("hashchange",Yf);qf();tl.family==="ring"&&(history.replaceState(null,"","#ring"),Yf());Io("Preparando geometr\xEDa\u2026");Df({locateFile:()=>new URL("geometry.wasm",cl).href}).then(n=>{Ro=n,Ro.setup(),ci||vn()}).catch(n=>{Io("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
