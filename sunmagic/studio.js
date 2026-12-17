(()=>{var Bp=Object.create;var fl=Object.defineProperty;var kp=Object.getOwnPropertyDescriptor;var zp=Object.getOwnPropertyNames;var Vp=Object.getPrototypeOf,Hp=Object.prototype.hasOwnProperty;var Gp=(n,e,t)=>e in n?fl(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Wp=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var $r=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Xp=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of zp(e))!Hp.call(n,r)&&r!==t&&fl(n,r,{get:()=>e[r],enumerable:!(i=kp(e,r))||i.enumerable});return n};var eh=(n,e,t)=>(t=n!=null?Bp(Vp(n)):{},Xp(e||!n||!n.__esModule?fl(t,"default",{value:n,enumerable:!0}):t,n));var th=(n,e,t)=>Gp(n,typeof e!="symbol"?e+"":e,t);var yl=$r(Zi=>{"use strict";Object.defineProperty(Zi,"__esModule",{value:!0});Zi.loop=Zi.conditional=Zi.parse=void 0;var im=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(o){return n(e,o,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};Zi.parse=im;var rm=function(e,t){return function(i,r,s,o){t(i,r,s)&&o(i,e,r,s)}};Zi.conditional=rm;var sm=function(e,t){return function(i,r,s,o){for(var a=[],l=i.pos;t(i,r,s);){var c={};if(o(i,e,r,c),i.pos===l)break;l=i.pos,a.push(c)}return a}};Zi.loop=sm});var xl=$r(rn=>{"use strict";Object.defineProperty(rn,"__esModule",{value:!0});rn.readBits=rn.readArray=rn.readUnsigned=rn.readString=rn.peekBytes=rn.readBytes=rn.peekByte=rn.readByte=rn.buildStream=void 0;var om=function(e){return{data:e,pos:0}};rn.buildStream=om;var mh=function(){return function(e){return e.data[e.pos++]}};rn.readByte=mh;var am=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};rn.peekByte=am;var Io=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};rn.readBytes=Io;var lm=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};rn.peekBytes=lm;var cm=function(e){return function(t){return Array.from(Io(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};rn.readString=cm;var um=function(e){return function(t){var i=Io(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};rn.readUnsigned=um;var hm=function(e,t){return function(i,r,s){for(var o=typeof t=="function"?t(i,r,s):t,a=Io(e),l=new Array(o),c=0;c<o;c++)l[c]=a(i);return l}};rn.readArray=hm;var dm=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},fm=function(e){return function(t){for(var i=mh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(o,a){var l=e[a];return l.length?o[a]=dm(r,l.index,l.length):o[a]=r[l.index],o},{})}};rn.readBits=fm});var gh=$r(Do=>{"use strict";Object.defineProperty(Do,"__esModule",{value:!0});Do.default=void 0;var Ji=yl(),bt=xl(),Lo={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,o=(0,bt.readByte)()(e);o!==t&&o;o=(0,bt.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;i.push((0,bt.readBytes)(a)(e)),s+=a;break}i.push((0,bt.readBytes)(o)(e)),s+=o}for(var l=new Uint8Array(s),c=0,u=0;u<i.length;u++)l.set(i[u],c),c+=i[u].length;return l}},pm=(0,Ji.conditional)({gce:[{codes:(0,bt.readBytes)(2)},{byteSize:(0,bt.readByte)()},{extras:(0,bt.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,bt.readUnsigned)(!0)},{transparentColorIndex:(0,bt.readByte)()},{terminator:(0,bt.readByte)()}]},function(n){var e=(0,bt.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),mm=(0,Ji.conditional)({image:[{code:(0,bt.readByte)()},{descriptor:[{left:(0,bt.readUnsigned)(!0)},{top:(0,bt.readUnsigned)(!0)},{width:(0,bt.readUnsigned)(!0)},{height:(0,bt.readUnsigned)(!0)},{lct:(0,bt.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,Ji.conditional)({lct:(0,bt.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,bt.readByte)()},Lo]}]},function(n){return(0,bt.peekByte)()(n)===44}),gm=(0,Ji.conditional)({text:[{codes:(0,bt.readBytes)(2)},{blockSize:(0,bt.readByte)()},{preData:function(e,t,i){return(0,bt.readBytes)(i.text.blockSize)(e)}},Lo]},function(n){var e=(0,bt.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),vm=(0,Ji.conditional)({application:[{codes:(0,bt.readBytes)(2)},{blockSize:(0,bt.readByte)()},{id:function(e,t,i){return(0,bt.readString)(i.blockSize)(e)}},Lo]},function(n){var e=(0,bt.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),ym=(0,Ji.conditional)({comment:[{codes:(0,bt.readBytes)(2)},Lo]},function(n){var e=(0,bt.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),xm=[{header:[{signature:(0,bt.readString)(3)},{version:(0,bt.readString)(3)}]},{lsd:[{width:(0,bt.readUnsigned)(!0)},{height:(0,bt.readUnsigned)(!0)},{gct:(0,bt.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,bt.readByte)()},{pixelAspectRatio:(0,bt.readByte)()}]},(0,Ji.conditional)({gct:(0,bt.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,Ji.loop)([pm,vm,ym,mm,gm],function(n){var e=(0,bt.peekByte)()(n);return e===33||e===44})}],_m=xm;Do.default=_m});var vh=$r(Uo=>{"use strict";Object.defineProperty(Uo,"__esModule",{value:!0});Uo.deinterlace=void 0;var Mm=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(d,f){var g=e.slice(f*t,(f+1)*t);i.splice.apply(i,[d*t,t].concat(g))},o=[0,4,2,1],a=[8,8,4,2],l=0,c=0;c<4;c++)for(var u=o[c];u<r;u+=a[c])s(u,l),l++;return i};Uo.deinterlace=Mm});var yh=$r(No=>{"use strict";Object.defineProperty(No,"__esModule",{value:!0});No.lzw=void 0;var bm=function(e,t,i){var r=4096,s=-1,o=i,a,l,c,u,h,d,f,C,g,x,N,p,F,Y,b,_,m=new Array(i),w=new Array(r),M=new Array(r),E=new Array(r+1);for(p=e,l=1<<p,h=l+1,a=l+2,f=s,u=p+1,c=(1<<u)-1,g=0;g<l;g++)w[g]=0,M[g]=g;var N,C,R,F,Y,_,b;for(N=C=R=F=Y=_=b=0,x=0;x<o;){if(Y===0){if(C<u){N+=t[b]<<C,C+=8,b++;continue}if(g=N&c,N>>=u,C-=u,g>a||g==h)break;if(g==l){u=p+1,c=(1<<u)-1,a=l+2,f=s;continue}if(f==s){E[Y++]=M[g],f=g,F=g;continue}for(d=g,g==a&&(E[Y++]=F,g=f);g>l;)E[Y++]=M[g],g=w[g];F=M[g]&255,E[Y++]=F,a<r&&(w[a]=f,M[a]=F,a++,(a&c)===0&&a<r&&(u++,c+=a)),f=d}Y--,m[_++]=E[Y],x++}for(x=_;x<o;x++)m[x]=0;return m};No.lzw=bm});var _h=$r(Ki=>{"use strict";Object.defineProperty(Ki,"__esModule",{value:!0});Ki.decompressFrames=Ki.decompressFrame=Ki.parseGIF=void 0;var Sm=Cm(gh()),wm=yl(),Em=xl(),Am=vh(),Tm=yh();function Cm(n){return n&&n.__esModule?n:{default:n}}var Rm=function(e){var t=new Uint8Array(e);return(0,wm.parse)((0,Em.buildStream)(t),Sm.default)};Ki.parseGIF=Rm;var Pm=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];i[s]=a[0],i[s+1]=a[1],i[s+2]=a[2],i[s+3]=o!==e.transparentIndex?255:0}return i},xh=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,Tm.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,Am.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),i&&(a.patch=Pm(a)),a};Ki.decompressFrame=xh;var Im=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return xh(i,e.gct,t)})};Ki.decompressFrames=Im});var qp={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},Yp={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function nh(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&Yp[r],o=s?5:3,a=s||qp[r];if(!a)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(a,l=>Array.from({length:o},(c,u)=>+l>>o-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(o=>[...o[s],0]).slice(0,-1))}function ih(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,o)=>Array.from({length:e},(a,l)=>n[o-r]?.[l-i]||0))}function $p(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),o=[],a=u=>u.toFixed(3)+" mm";i<e-1e-8&&o.push("Tabique axial "+a(i)),r<e-1e-8&&o.push("Tabique transversal "+a(r)),s<t-1e-8&&o.push("Abertura peque\xF1a "+a(s));let l=0,c=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let h=1;h<=16;h++){let d=n.radius*h/17,f=Math.sqrt(n.radius**2-d**2),g=u.cuts.filter(x=>Math.abs((x.axialSlope||0)*d)<=n.slot/2).map(x=>x.z+d*x.slope).filter(x=>Math.abs(x)<f+n.width/2).sort((x,p)=>x-p);for(let x=1;x<g.length;x++){let p=g[x]-g[x-1]-n.width;p>1e-6&&(c++,p<e-1e-8&&l++)}}return l&&o.push("Secciones interiores bajo el l\xEDmite en "+l+" de "+c+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&o.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||o.push("Matriz sin perforaciones"),{messages:o,thin:l,axial:i,transverse:r,detail:s}}function rh(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let e={resin:[.4,.35],filament:[.8,.8]}[n("process").value];e&&([n("wallLimit").value,n("detailLimit").value]=e)};for(let e of["wallLimit","detailLimit"])n(e).onchange=()=>n("process").value="own";n("views").insertAdjacentHTML("afterend",'<details id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function sh(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:o}=$p(e,t,i),a=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=a,n("buildReport").classList.toggle("warning",!!r.length);let l=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+o.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=l,n("exportAdvice").textContent=a+". "+l}var Ai={magic:"0.6.0",digital:"0.6.0",video:"0.6.0",picture:"0.6.0",poem:"0.6.0",calendar:"0.6.0",ring:"0.5.0",engine:"0.5.0"};var Zp={magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},je=n=>document.getElementById(n),Jp={magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},oh=n=>Jp[n]||"Sun"+n[0].toUpperCase()+n.slice(1),ah=[[/matriz|medidas/i,"El di\xE1metro fija el paso entre filas. M\xE1s filas reducen el espacio disponible. El tabique m\xEDnimo limita la abertura y puede exigir mayor di\xE1metro."],[/evaluar|diagnóstico/i,"Compara el objetivo y la luz que alcanza cada celda. El rojo identifica luz par\xE1sita y el naranja, se\xF1al insuficiente."],[/receptor/i,"El radio y la altura cambian d\xF3nde se recoge la proyecci\xF3n. Comprueba los rayos perdidos y la luz bloqueada antes de grabar."],[/mecánica/i,"Elige piezas y holguras para el montaje. Comprueba los ajustes en despiece y contrasta las medidas con una probeta."],[/secuenciador/i,"Secuencia reparte los estados alrededor de la hora central. Puntual asigna una fecha y una hora solar a cada dibujo. Aplica para perforar la matriz."],[/biblioteca|archivo/i,"Guarda los par\xE1metros antes de experimentar. Importar recupera el dise\xF1o y los dibujos. Un JSON de secuencia solo contiene el programa."],[/lugar|ubicación|sol y ubicación/i,"La latitud cambia la trayectoria. Longitud, fecha y huso horario determinan la diferencia entre hora civil y solar."],[/canal/i,"Selecciona fila y columna para examinar los t\xFAneles. Cegar una salida permite localizar su contribuci\xF3n a la imagen."],[/inscrip|trazado|grabado/i,"Ajusta l\xEDneas, textos y marcas sobre la superficie de lectura. Revisa la escala y las interferencias en el desarrollo plano."],[/óptica|aro/i,"El orificio define el haz. Una abertura grande facilita encontrarlo y ensancha el punto. La posici\xF3n estacional desplaza la lectura."]],Kp=`
[hidden]{display:none!important}
body :is(button,input,select,textarea,summary,a):is(:hover,:focus-visible),body .lit{outline:2px solid var(--gold)!important;outline-offset:-2px}
body :is(input,textarea,select).modified{border-left:3px solid var(--gold)!important}
body [aria-invalid=true],body input:invalid{outline:2px solid #e86c55!important}
body :disabled{opacity:.55}
body summary{position:relative;padding-right:42px!important}
body .infoBtn{position:absolute;right:0;top:50%;transform:translateY(-50%);border:none!important;background:transparent!important;color:var(--gold)!important;min-width:36px;min-height:36px;font:italic bold 21px Georgia;margin:0!important;padding:0!important}
#infobox{max-width:min(440px,93vw);max-height:85vh;overflow:auto;border:1px solid var(--line);border-radius:16px;padding:24px}
#infobox::backdrop{background:#08131399}
#infobox svg{max-width:100%;color:var(--gold)}
#pan[aria-pressed=true],body #timeline button[aria-pressed=true]{color:#111!important;background:#edc489!important}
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
#axes svg{display:block;width:170px;height:49px;color:var(--gold)}
#matrix .pair,#sequence .pair{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px}#seriesFields .pair label:first-child{grid-column:span 2}#sequence :is(input,textarea,select,label){min-width:0;max-width:100%;width:100%}#matrix .pair:empty{display:none}#matrix .lock[aria-pressed=true]{background:#e8bc78!important;color:#163037!important}#pending{color:var(--gold)}#frameLabel,#rangeInfo{display:block;margin:10px 0}#matrix .actions button{font-size:21px;min-width:50px}#sequence #generate{width:100%;margin-bottom:6px}#sequence summary{cursor:pointer}
#matrix label{min-width:0}#matrix button.lock{padding:2px;min-width:31px;min-height:28px;float:right;color:var(--gold)}
#history{display:flex;flex-wrap:wrap;align-items:center}#history button{font-size:12px;min-height:34px;padding:5px;border:0;background:transparent}
`;function Qp(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector("aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let l=()=>r?n.querySelector("aside").offsetWidth:t.offsetHeight;function c(h,d=!0){let f=Math.round(Math.max(r?310:240,Math.min(h,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",f+"px"):t.style.setProperty("height",f+"px","important"),s.setAttribute("aria-valuenow",f),d&&localStorage.setItem(a,f)}let u=()=>{+localStorage.getItem(a)&&c(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=h=>{if(h.target!==s)return;h.preventDefault(),s.setPointerCapture(h.pointerId);let d=l(),f=r?h.clientX:h.clientY;s.onpointermove=g=>c(d+(r?f-g.clientX:g.clientY-f)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=h=>{h.key.startsWith("Arrow")&&(h.preventDefault(),c(l()+(/Left|Down/.test(h.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function pl(n,e,t,i){let r=n==="ring",s=je(r?"stage":"viewport"),o=je(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:Kp})),Qp(document.querySelector(r?".workspace":"main"),s,r?s:o),je("reset").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 12V5a1.5 1.5 0 013 0v6-8a1.5 1.5 0 013 0v8-6a1.5 1.5 0 013 0v7-4a1.5 1.5 0 013 0v8q0 6-7 6-4 0-6-4l-4-7q1-3 5 1Z"/></svg></button>');function a(){je("follow")?.getAttribute("aria-pressed")==="true"&&je("follow").click()}je("pan").onclick=()=>{let _=je("pan").getAttribute("aria-pressed")!=="true";je("pan").setAttribute("aria-pressed",_),o.style.cursor=_?"move":"grab",_&&a()},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let l=je("infobox"),c=je("working");c.querySelector("button").onclick=t;function u(_,b){l.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+b,l.querySelector("h2").textContent=_,l.querySelector("button").onclick=()=>l.close(),l.showModal()}let h=r?"guia.html":new URL("guia.html?instrument="+n,e).href;function d(){for(let _ of document.querySelectorAll("aside summary,#orn summary")){if(_.querySelector(".infoBtn"))continue;let b=_.textContent.trim(),k=document.createElement("button");k.className="infoBtn",k.textContent="\u24D8",k.setAttribute("aria-label","Informaci\xF3n \xB7 "+b),k.onclick=z=>{z.preventDefault(),z.stopPropagation();let H=[..._.parentNode.querySelectorAll("label")].filter(ne=>!ne.closest("[hidden]")).map(ne=>ne.firstChild?.textContent.trim()).filter(Boolean).slice(0,6),K=ah.findIndex(([ne])=>ne.test(b));u(b,'<svg viewBox="0 0 300 108" fill="none" stroke="currentColor" stroke-width="2"><path d="'+(K===2?"M85 34Q150 134 215 34":K===9?"M100 48a50 43 0 1 1 100 0a50 43 0 1 1-100 0":"M100 21h100v42H100z M120 21v42M140 21v42M160 21v42M180 21v42")+'"/><path stroke-dasharray="4 4" d="M40 95H260"/><path d="M100 1L190 95" stroke-width="4"><animateTransform attributeName="transform" type="rotate" values="-20 150 51;25 150 51;-20 150 51" dur="5s" repeatCount="indefinite"/></path></svg><p></p><small></small><p><a href="'+h+'">Manual \xB7 '+oh(n)+"</a></p>"),l.querySelector("p").textContent=ah[K]?.[1]||"Ajusta los par\xE1metros y comprueba su efecto en el modelo antes de exportar.",l.querySelector("small").textContent=H.join(" \xB7 ")},_.append(k)}}d(),new MutationObserver(d).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",_=>_.target.classList.add("modified"));let f=document.createElement("div");f.id="history",(r?document.querySelector(".left"):je("render").parentElement).append(f);for(let _ of["magic",n,...r?[]:["engine"]]){let b=document.createElement("button"),k="read."+_,z=oh(_)+" "+Ai[_];b.textContent=z+(localStorage.getItem(k)===Ai[_]?"":" \u2022"),b.onclick=()=>{localStorage.setItem(k,Ai[_]),b.textContent=z,u(z,"<p>"+(Ai[_]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+Zp[_]+"</p><a href='"+new URL("changelog.html#"+_,e)+"'>Historial completo</a>")},f.append(b)}fetch(new URL("version.json",e),{cache:"no-store"}).then(_=>_.json()).then(_=>{if(_[n]!==Ai[n]){let b=document.createElement("button");b.textContent="Actualizar a "+_[n],b.onclick=()=>location.reload(),f.append(b)}}).catch(()=>{});let g=document.createElement("a");if(g.textContent="Cuaderno de uso \xB7 PDF",g.href=h+"#pdf",r?je("outputs").before(g):je("files").append(g),r)return;let x=_=>je(_).closest("label");for(let _ of["editFrame","finish","lockD","lockW","tracking","trim","offset","lift"])x(_).hidden=!0;for(let _ of["editorInfo","pixelBoard","dial"])je(_).hidden=!0;je("applyPixels").parentElement.hidden=!0,je("matrix").lastElementChild.previousElementSibling.hidden=!0;let p=document.createElement("div");p.className="pair",je("matrix").querySelector("summary").after(p),p.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(x)),p.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let m=!1,w=!1,M=1;function E(_,b){let k=document.createElement("button");k.className="lock",k.type="button";function z(){let H=b?je(b).value==="yes":_==="lengthMm"?m:w;k.title=(H?"Desbloquear ":"Bloquear ")+(_==="mx"?"proporciones":x(_).firstChild.textContent),k.setAttribute("aria-label",k.title),k.setAttribute("aria-pressed",H),k.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="'+(_==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3M8 16l8-8":"M5 10H19V21H5ZM8 10V7a4 4 0 018 0"+(H?"v3":"")+"M12 14v4")+'"/></svg>'}return k.onclick=H=>{H.preventDefault(),b?je(b).value=je(b).value==="yes"?"no":"yes":_==="lengthMm"?m=!m:(w=!w,M=+je("mx").value/+je("my").value),z(),b&&je(b).dispatchEvent(new Event("change",{bubbles:!0}))},je(_).before(k),z(),z}let N=[E("diam","lockD"),E("width","lockW"),E("lengthMm"),E("mx")];for(let _ of["mx","my"])je(_).addEventListener("change",()=>{w&&(_==="mx"?je("my").value=Math.round(je("mx").value/M):je("mx").value=Math.round(je("my").value*M))},!0);je("lengthMm").onchange=()=>{m=!0,N[2]()},je("ratio").step="any",je("trim").disabled=!1;let C=je("align").parentElement;je("matrix").append(C);for(let[_,b]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let k=je(_);k.hidden=!1,k.title=k.textContent,k.setAttribute("aria-label",k.title),k.textContent=b}s.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Ejes y cotas</summary><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');function R(){je("needle").setAttribute("transform","rotate("+je("trim").value+" 85 42)"),je("tiltAuto").setAttribute("aria-pressed",je("tracking").value==="auto");for(let _ of["trim","offset","lift"]){let b=je(_).value;je(_+"Range").value=b,je(_+"Num").textContent=b+(_==="lift"?" mm":"\xB0")+(_==="offset"?" \xB7 "+(+b*4).toFixed(1)+" min":"")}}for(let[_,b]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let k=je(_);je("axes").insertAdjacentHTML("beforeend","<label>"+b+' <b id="'+_+'Num"></b><input type="range" min="'+k.min+'" max="'+k.max+'" step="'+(_==="lift"?1:.1)+'" id="'+_+'Range"></label>');let z=je(_+"Range");z.oninput=()=>{k.value=z.value,_==="trim"&&(je("tracking").value="manual"),R(),i()},z.onchange=()=>k.dispatchEvent(new Event("change",{bubbles:!0}))}je("tiltAuto").onclick=()=>je("align").click(),document.querySelector("aside").prepend(je("matrix"),je("sequence"));let F=[je("matrix"),je("panel"),document.querySelector("#matrix")];F[2]=[...document.querySelectorAll("aside details")].find(_=>/Mecánica/.test(_.querySelector("summary")?.textContent))||F[0],F.forEach((_,b)=>{for(let k of["pointerenter","pointerleave"])_.addEventListener(k,()=>o.dispatchEvent(new CustomEvent("part",{detail:k==="pointerenter"?b:-1})))}),o.addEventListener("pick",_=>{let b=F[_.detail];b.open=!0,b.scrollIntoView({block:"nearest"}),b.classList.add("lit"),setTimeout(()=>b.classList.remove("lit"),1300)});let Y;return{dimensions(_){if(m){let b=+je("diam").value,k=(je("lengthMm").value-.22*b)*100*_.length/(_[0].length*b*.68*.96);if(k<45||k>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");je("ratio").value=k}},sync(_){N.forEach(b=>b()),R(),je("resolution").value==="native"&&(je("mx").value=_.cols,je("my").value=_.rows),je("lengthMm").value=_.length.toFixed(5),je("dims").textContent=" \xD8 "+_.radius*2+" \xD7 "+_.length.toFixed(1)+" mm",je("dimensions").textContent+=" \xB7 Paso "+_.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(_.pitch-_.width).toFixed(3)+" mm"},busy(_,b=!0){c.querySelector("button").hidden=!b,clearInterval(Y);let k=performance.now();c.hidden=!1;function z(){c.firstChild.textContent=_+" \xB7 "+((performance.now()-k)/1e3).toFixed(1)+" s"}z(),Y=setInterval(z,200)},idle(){clearInterval(Y),c.hidden=!0}}}je("stage")&&je("canvas")&&pl("ring",new URL("/sunmagic/",location.href));var em=Math.PI/180,{sin:Xs,cos:qs,tan:eM,atan2:tM,asin:nM,max:iM,min:rM,abs:sM}=Math;function Lt(n){let e=Date.parse(n+"T12:00Z"),t=new Date(e).getUTCFullYear(),i=Date.UTC(t,0,1,12),r=2*Math.PI*(e-i)/(Date.UTC(t+1,0,1,12)-i);return(.006918-.399912*qs(r)+.070257*Xs(r)-.006758*qs(2*r)+907e-6*Xs(2*r)-.002697*qs(3*r)+.00148*Xs(3*r))/em}function Ys(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(n+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),l=229.18*(75e-6+.001868*qs(a)-.032077*Xs(a)-.014615*qs(2*a)-.040849*Xs(2*a)),c=new Date(o+Math.round(e-4*t-l)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(c)}var $i=Math.PI/180,{sin:$s,cos:js,tan:tm,sqrt:lh,abs:ml,min:Zs,max:Sr}=Math;function Co(n,e,t){let i=t*$i,r=js(i),s=$s(i),o=(e+1)%3,a=(e+2)%3,l=[...n];return l[o]=r*n[o]-s*n[a],l[a]=s*n[o]+r*n[a],l}function wr(n,e,t,i,r,s=!1,o=0){let a=(t-720)/4,l=e*$i,c=Co(Co([$s(l),js(l),0],0,-a),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+o],[2,n]],h=f=>u.reduce((g,[x,p])=>Co(g,x,p),f),d=f=>u.reduceRight((g,[x,p])=>Co(g,x,-p),f);return{world:c,forward:h,inverse:d,local:d(c),alt:Math.asin(Zs(1,Sr(-1,c[1])))/$i}}function gl(n,e,t,i,r=!1,s=-1){let o=n[0].length,a=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(g=>g.length!==o||g.some(x=>x.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let l=e*1.36/o,c=l*.96,u=c*.85,h=a*c+e*.44,d=Array.from({length:a},(g,x)=>({x:(x-(a-1)/2)*c,cuts:[]})),f=[];for(let g=0;g<o;g++)for(let x=0;x<a;x++){let p=d[x],m=(g-(o-1)/2)*l,w=g*a+x;f.push({id:w,x:p.x,z:m,col:x}),w!==s&&n.forEach((M,E)=>{M[g][x]&&p.cuts.push({z:m,slope:tm((E-(n.length-1)/2)*(r?23.44:-i/4)*$i),id:w,k:E})})}return{rows:o,cols:a,columns:d,cells:f,radius:e,width:t,slot:u,length:h,pitch:l,axial:c,frames:n,block:s}}function Er(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,l=(lh((1+o*o)*n.radius*n.radius-a*a)-o*a)/(1+o*o);if(n.directions)return nm(n,e.x+i,a,s,o,l);let c=ml(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/ml(s),u=0,h=[];for(let f of n.columns[e.col].cuts){let g=o-f.slope,x=f.z-a-n.width/2,p=x+n.width;if(ml(g)<1e-10){x<=0&&p>=0&&h.push([0,l]);continue}let m=Zs(x/g,p/g),w=Sr(x/g,p/g);w>=0&&m<=l&&h.push([m,w])}h.sort((f,g)=>f[0]-g[0]);for(let[f,g]of h)if(f>u+1e-8||(u=Sr(u,g),u>=l))break;let d=Zs(l,c,u);return{open:d>=l-1e-8,end:d}}function nm(n,e,t,i,r,s){let o=[];for(let l of n.columns)for(let c of l.cuts){let u=0,h=s,d=i-c.axialSlope,f=r-c.slope,g=l.x-e,x=c.z-t;if(Math.abs(d)<1e-10){if(Math.abs(g)>n.slot/2)continue}else{let p=g/d,m=n.slot/2/Math.abs(d);if(u=Sr(u,p-m),h=Zs(h,p+m),u>h)continue}if(Math.abs(f)<1e-10){if(Math.abs(x)>n.width/2)continue}else{let p=x/f,m=n.width/2/Math.abs(f);if(u=Sr(u,p-m),h=Zs(h,p+m),u>h)continue}if(u===0&&h>=s)return{open:!0,end:s};o.push([u,h])}o.sort((l,c)=>l[0]-c[0]);let a=0;for(let[l,c]of o){if(l>a+1e-8)break;a=Sr(a,c)}return{open:a>=s-1e-8,end:a}}function ch(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,o]=e[i.k];i.slope=o/s,i.axialSlope=r/s}return n.directions=e,n}function Js(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,o=[0,r/s,-i/s],a=[-s,t*i/s,t*r/s];return Array.from({length:e},(l,c)=>{let u=2.39996323*c,h=Math.tan(.266*$i)*lh(c/e);return n.map((d,f)=>d+h*(o[f]*js(u)+a[f]*$s(u)))})}function Wn(n,e,t,i=!0){let r=Js(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,l=0,c=0,u=0,h=n.frames[t]?.flat()??[];return{flux:n.cells.map(f=>{let g=0;if(e.alt>0)for(let p of r)for(let[m,w]of s)Er(n,f,p,m*n.slot,w*n.width).open&&g++;let x=g/(r.length*s.length);return h[f.id]?(o++,a+=x,x<.25&&c++):(l=Sr(l,x),x>=.25&&u++),x}),signal:a/(o||1),leak:l,ghosts:u,lost:c}}function uh(n,e){let t=n*$i,i=e*$i,r=$s(t)*$s(i),s=js(t)*js(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/$i*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function ji(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}function mi(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function vl(n,e,t){let i=(n.frames.length-1)/2,r=mi(e,i*t),s=n.frames.map((o,a)=>{let[l,c,u]=wr(0,e,720+(a-i)*t,720,r).local;return u/c});for(let o of n.columns)for(let a of o.cuts)a.slope=s[a.k];return n}var me=n=>document.getElementById(n),st=n=>me(n).value,Rt=n=>+st(n),jr=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",Jn=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',Ro=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`],hh={video:["Vuelo","Flor","Latido","Eclipse","\xD3rbita"],picture:["Sierra","Ori\xF3n","Gato","Lunas","Pino"],poem:["Agua","Ventana","Reloj","Acertijo","Luz"],calendar:["Declinaci\xF3n","Estaciones","Solsticios"],digital:["Digital","Serif","Sans","M\xE1quina"]};function Po(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let l=(a-11.5)/8,c=(7.5-s)/8,u=Math.hypot(l,c),h=l+.85-1.7*t;return n==="video"?+[Math.abs(c-Math.abs(h)*Math.cos(i))<.13&&Math.abs(h)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(c,l))),(l*l+c*c-.26-.09*Math.sin(i))**3<l*l*c*c*c,u<.75&&Math.hypot(h,c)>.62,u<.23||Math.hypot(l-Math.cos(i),c-.7*Math.sin(i))<.19][e]:+[Math.abs(c-(.67-Math.min(Math.abs(l-.42),Math.abs(l+.6))*1.6-.2*t))<.14||Math.hypot(h,c-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([d,f])=>Math.hypot(l-d,c-f)<.1+.05*t),(u<.61||Math.abs(l)>.28&&Math.abs(l)<.57&&c<.85&&c>0&&c<Math.abs(l)*1.6)&&Math.hypot(Math.abs(l)-.27,c-.12)>.12,u<.74&&Math.hypot(l-1.8*t,c)>.65,Math.abs(l)<(.9-c)*(.35+.1*t)&&c>-.5||Math.abs(l)<.1&&c<0][e]}))}function dh(n,e,t,i){let r=Rt("example"),s=Rt("mx"),o=Rt("my");r>=0&&["picture","video"].includes(e)&&(n=t.map((a,l)=>Po(e,r,l/(t.length-1)))),r>0&&e==="calendar"&&(n=(r===1?["INV","EQ","VER"]:["DIC","MAR","JUN"]).map(a=>i(a,26,13,"Sans"))),st("resolution")!=="native"&&(n=n.map(a=>Array.from({length:o},(l,c)=>Array.from({length:s},(u,h)=>+!!a[Math.floor((c+.5)*a.length/o)][Math.floor((h+.5)*a[0].length/s)]))));for(let[a,l]of Object.entries(JSON.parse(st("patches")||"{}"))){let[c,u,h]=a.split(",").map(Number);n[c]?.[u]?.[h]!=null&&(n[c][u][h]=+!!l)}return n}function fh(n){let e=(t,i)=>me(t).insertAdjacentHTML("beforebegin",i);e("custom",jr("example","Biblioteca",[[-1,"Original / archivos"],...hh[n].map((t,i)=>[i,t])])+'<div id="samples"></div>'),e("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+Jn("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),e("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+jr("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(t=>[t,t])])+'<div class="pair">'+Jn("mx","Columnas",24,2,128,1)+Jn("my","Filas",16,2,64,1)+'</div><input type="hidden" id="patches" value="{}"><label>Fotograma<input id="editFrame" type="range" min="0" max="4" value="0"></label><small id="editorInfo"></small><canvas id="pixelBoard" width="600" height="360"></canvas><div class="actions"><button id="applyPixels">Aplicar</button><button id="resetPixels">Borrar retoques</button></div><p>Los retoques se guardan al aplicar. Cambiar de resoluci\xF3n o ejemplo los descarta.</p></details>'),e("designLabel",jr("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),me("trim").closest("label").insertAdjacentHTML("afterend",jr("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),e("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function ph(n,e,t){let i=n==="calendar",r=["picture","video"].includes(n);function s(){me("patches").value="{}"}me("resolution").onchange=()=>{s(),st("resolution").includes("\xD7")&&([me("mx").value,me("my").value]=st("resolution").split("\xD7")),o()};function o(){st("lockW")!=="yes"&&st("resolution")!=="native"&&(me("width").value=Math.max(.05,Math.min(Rt("width"),Rt("diam")*.42/Rt("my"))).toFixed(3))}for(let h of["mx","my"])me(h).onchange=()=>{me("resolution").value="Personalizada",s(),o()};me("example").onchange=()=>{s();let h=Rt("example");h<0||(n==="poem"&&(me("verses").value=Ro[h]),n==="digital"&&(me("font").selectedIndex=h,st("lockW")!=="yes"&&(me("width").value=h?.58:.66)),r&&(me("pixels").value="[]"))},r&&(me("source").addEventListener("change",()=>{me("example").value=-1,s()}),me("clearMedia").addEventListener("click",()=>{me("example").value=-1,s(),t(!1)}));for(let[h,d]of hh[n].entries()){let p=function(m){x.clearRect(0,0,72,48),x.fillStyle="#ce9343",r?Po(n,h,m).forEach((w,M)=>w.forEach((E,N)=>{E&&x.fillRect(N*3,M*3,2.7,2.7)})):(x.font=n==="digital"&&h===3?"bold 14px monospace":"14px Georgia",x.fillText(n==="poem"?Ro[h].split(`
`)[0]:n==="digital"?"12:40":d,2,28,68))},f=document.createElement("button"),g=document.createElement("canvas");g.width=72,g.height=48,f.title=d;let x=g.getContext("2d");if(p(.5),f.append(g,d),me("samples").append(f),f.onclick=()=>{me("example").value=h,me("example").dispatchEvent(new Event("change",{bubbles:!0}))},r){let m;f.onpointerenter=()=>{clearInterval(m);let w=0;m=setInterval(()=>p(++w%8/7),160)},f.onpointerleave=()=>clearInterval(m)}}function a(){if(i||st("tracking")==="manual"||!st("date"))return;let h=Lt(st("date")),d=(Rt("count")-1)*parseInt(st("interval"))/2;me("trim").value=(n==="digital"?mi(h,d):h).toFixed(2)}if(!i){me("trim").onchange=()=>me("tracking").value="manual",me("tracking").onchange=a,me("date").addEventListener("change",a,!0),me("program").onchange=()=>{let h=st("program");if(h!=="custom"){if(me("center").value=h==="am"||h==="dual"?"09:00":h==="pm"?"15:00":"12:00",me("interval").value="20 min",me("count").value=h==="full"?35:19,h==="full"&&st("lockW")!=="yes"&&st("font")==="Digital"&&st("resolution")==="native"){let d=Math.abs(Lt(st("date")));me("width").value=Math.min(6,Rt("diam")*(d<2?.02:.016)).toFixed(3)}h==="dual"&&(me("resolution").value="native"),n==="digital"&&(me("designDelta").value=Lt(st("date")).toFixed(2)),s(),a()}};for(let h of["count","interval","center"])me(h).addEventListener("change",()=>{me("program").value="custom",s()})}let l={};function c(){let{frames:h}=e();if(!h)return;me("editFrame").max=h.length-1;let d=Rt("editFrame"),f=h[d],g=me("pixelBoard"),x=g.getContext("2d"),p=600/f[0].length,m=360/f.length;x.fillStyle="#152728",x.fillRect(0,0,600,360),x.fillStyle="#edc489",f.forEach((w,M)=>w.forEach((E,N)=>{(l[[d,M,N]]??E)&&x.fillRect(N*p,M*m,p-1,m-1)})),me("editorInfo").textContent=d+1+" / "+h.length+" \xB7 "+f[0].length+" \xD7 "+f.length+" \xB7 toca para invertir"}me("editFrame").oninput=c,me("pixelBoard").onclick=h=>{let d=h.target.getBoundingClientRect(),f=Rt("editFrame"),g=e().frames[f],x=Math.floor((h.clientY-d.top)*g.length/d.height),p=Math.floor((h.clientX-d.left)*g[0].length/d.width);g[x]?.[p]==null||me("program")?.value==="dual"&&p>=g[0].length/2-1||(l[[f,x,p]]=1-(l[[f,x,p]]??g[x][p]),c())},me("applyPixels").onclick=()=>{me("patches").value=JSON.stringify({...JSON.parse(st("patches")),...l}),l={},t(!1)},me("resetPixels").onclick=()=>{s(),t(!1)},me("scan").onclick=async()=>{let{m:h,times:d,position:f,target:g}=e(),x=me("yearMap").getContext("2d"),p=st("date").slice(0,4);if(!h)return;let m=i?[720]:d;x.fillStyle="#132422",x.fillRect(0,0,540,300),x.font="15px system-ui";for(let w=0;w<12;w++){if(e().m!==h)return;let M=Lt(p+"-"+String(w+1).padStart(2,"0")+"-15");x.fillStyle="#ecd5ae",x.fillText(w+1,3,18+w*25),m.forEach((E,N)=>{let C=f(E,M),R=g(E,M),F=ji(C,Wn(h,C,R,!1),!0);x.fillStyle=C.alt<=0?"#445255":F==="clear"?"#56be94":F==="weak"?"#e8b769":"#d66954",x.fillRect(32+505*N/m.length,w*25,505/m.length-1,23)}),await new Promise(requestAnimationFrame)}},me("compare").onclick=()=>{let{m:h,mesh:d,position:f,times:g,target:x}=e();if(!h)return;let p=0,m=0,w=Lt(st("date")),M=i?[720]:g;for(let N of M){let C=f(N,w),R=Wn(h,C,x(N,w),!1);m+=R.signal-R.leak,p+=ji(C,R,!0)==="clear"}let E=document.createElement("p");E.textContent=st("date")+" \xB7 \xD8"+2*h.radius+" \xD7 "+h.length.toFixed(1)+" mm \xB7 "+(d.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+p+"/"+M.length+" claras \xB7 contraste medio "+Math.round(m*100/M.length)+" %",me("compareRows").prepend(E),me("compareRows").children.length>2&&me("compareRows").lastChild.remove()};let u=document.createElement("script");return u.src="/sunring-design/atlas.js",u.onload=()=>{me("atlas").innerHTML='<svg viewBox="0 0 360 180"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64"/></svg>';let h=me("atlas").firstChild;function d(){h.lastChild.setAttribute("transform","translate("+(180+Rt("lon"))+" "+(90-Rt("lat"))+")")}function f(x,p,m,w){me("locality").value=x,me("lat").value=p,me("lon").value=m,me("city").value="Personalizada",me("elev").value=0,me("matches").replaceChildren();let M={ES:m<-13?"Atlantic/Canary":"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires"}[w];M&&(me("zone").value=M),d(),t(!1)}h.onclick=x=>{let p=new DOMPoint(x.clientX,x.clientY).matrixTransform(h.getScreenCTM().inverse());f("",(90-p.y).toFixed(4),(p.x-180).toFixed(4))};let g=x=>x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");me("locality").oninput=()=>{let x=g(st("locality").trim());if(me("matches").replaceChildren(),!(x.length<2))for(let[p,m,w,M]of cities.filter(E=>g(E[0]).startsWith(x)||{London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york"}[E[0]]?.startsWith(x)).slice(0,6)){let E=document.createElement("button");E.textContent=p+" \xB7 "+m,E.onclick=()=>f(p,w,M,m),me("matches").append(E)}},me("city").addEventListener("change",()=>{me("locality").value=st("city"),d()});for(let x of["lat","lon"])me(x).addEventListener("input",d);d()},document.head.append(u),a(),()=>{if(l={},i)return;let h=me("dial").getContext("2d");h.fillStyle="#142a29",h.fillRect(0,0,480,132),h.textAlign="center",h.font="16px system-ui";for(let d=-30;d<=30;d++){let f=240+d*7;h.fillStyle="#edc489",h.fillRect(f,50,1,d%5?8:18),d%10===0&&h.fillText(d+"\xB0",f,90)}h.fillStyle="#e5915f",h.fillRect(239+Rt("trim")*7,30,3,44),h.fillText(st("trim")+"\xB0 \xB7 \u03B4 "+Lt(st("date")).toFixed(2)+"\xB0",240,117),me("programHint").textContent=st("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var Oo=eh(_h(),1),pt=n=>document.getElementById(n),Ti=n=>JSON.parse(JSON.stringify(n)),Ks=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Fo=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},bh=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,o)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((o+.5)*n[0].length/e)]));function Qi(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:Fo(r.hour),delta:Lt(r.date)}})}let e=+n.n,t=Fo(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:Lt(n.date)}))}function Bo(n,e){let t=Qi(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(l=>l.t))+Math.max(...t.map(l=>l.t)))/2):Fo(n.center),s=i&&t.length>1&&t.every(l=>l.t===r),o=s?0:i?t.reduce((l,c)=>l+c.delta,0)/t.length:mi(t[0].delta,(n.n-1)*n.step/2),a=t.map(({t:l,delta:c})=>wr(e,c,l,r,o,s));return{slots:t,point:i,calendar:s,center:r,tilt:o,vectors:a}}function Sh(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,i=a)}),r}function wh(n,e){ch(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var Mh=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function Eh(n,e,t,i,r,s){let o=pt("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${Mh([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${Mh([5,10,15,20,30,60].map(W=>[W,W+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label>Tipograf\xEDa<select id="seqFont">${pt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map((W,de)=>'<button data-pen="'+de+'">'+W+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map((W,de)=>'<option value="'+de+'">'+W+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json"><div id="stored"></div></details>`;let l={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},c,u=0,h,d=[],f=new Set,g=60,x,p=[],m=[],w=1,M=!1,E="sunmagic.sequences",N="sunmagic.draft."+n;function C(W){pt("pending").textContent=W}function R(){M=!0;try{sessionStorage.setItem(N,JSON.stringify(c))}catch{}C("Cambios pendientes de aplicar")}function F(){for(let[de,he]of Object.entries(l))pt(de).value=c[he];let W=c.kind==="point";pt("seriesFields").hidden=W,pt("points").hidden=pt("addPoint").hidden=!W,pt("contentKind").closest("label").hidden=W,pt("preset").closest("label").hidden=c.type!=="clock",pt("points").replaceChildren(),W&&c.points.forEach((de,he)=>{let X=document.createElement("div");X.className="eventRow",X.innerHTML='<button title="Seleccionar">'+(he+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[ie,ge,ye]=X.querySelectorAll("button");ie.onclick=()=>b(he),X.querySelectorAll("input").forEach((Se,Ie)=>{let Ge=["date","hour","duration"][Ie];Se.value=de[Ge],Se.onchange=()=>{de[Ge]=Ie===2?+Se.value:Se.value,u=he,R(),k()}});function Fe(Se){if(!Se&&c.points.length===1||Se===2&&c.points.length>=97)return;let Ie=c.points.map((_e,L)=>c.texts?.[L]);Ie.splice(he,1,...Array(Se).fill(Ie[he])),c.texts=Object.fromEntries(Ie.map((_e,L)=>[L,_e]).filter(_e=>_e[1]));let Ge=c.points.map((_e,L)=>c.art[L]||d[L]);Ge.splice(he,1,...Array(Se).fill(Ge[he])),c.points.splice(he,1,...Array.from({length:Se},()=>Ti(de))),c.art=Object.fromEntries(Ge.map((_e,L)=>[L,_e]).filter(_e=>_e[1])),R(),F(),k()}ge.onclick=()=>Fe(2),ye.onclick=()=>Fe(0),pt("points").append(X)}),W&&pt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function Y(W,de){let he=W.getContext("2d");he.fillStyle="#101b20",he.fillRect(0,0,W.width,W.height),he.fillStyle="#f1c783";let X=W.width/de[0].length,ie=W.height/de.length;de.forEach((ge,ye)=>ge.forEach((Fe,Se)=>{he.fillStyle=Fe?"#f1c783":"#213537",he.fillRect(X*Se,ie*ye,X*.92,ie*.92)}))}function _(){if(!d.length)return;let W=d[u],de=Qi(c)[u];Y(pt("frame"),W),pt("frameLabel").textContent=u+1+" / "+d.length+" \xB7 "+de.date+" \xB7 "+Ks(de.t)+" \xB7 "+W[0].length+" \xD7 "+W.length+" \xB7 Declinaci\xF3n de dise\xF1o "+de.delta.toFixed(2)+"\xB0",[...pt("timeline").children].forEach((he,X)=>{if(he.setAttribute("aria-pressed",X===u||f.has(X)),X===u){Y(he.firstChild,W);let ie=pt("timeline");ie.scrollLeft+=he.getBoundingClientRect().left-ie.getBoundingClientRect().left-(ie.clientWidth-he.offsetWidth)/2}})}function b(W,de=!0){d.length&&(u=(W+d.length)%d.length,_(),de&&i(Qi(c)[u]))}function k(){try{let{slots:W,vectors:de}=Bo(c,+pt("lat").value);d=e(c),u=Math.min(u,d.length-1),pt("rangeInfo").textContent=Ks(W[0].t)+" \u2013 "+Ks(W[W.length-1].t)+" \xB7 "+W.length+" estados"+(c.kind==="series"?" \xB7 "+c.step/4+"\xB0 entre lecturas":""),de.some(he=>he.alt<=0)&&(pt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),c.kind==="point"&&W.some((he,X)=>W.slice(0,X).some(ie=>Math.hypot(he.delta-ie.delta,(he.t-ie.t)/4)<.53))&&(pt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),pt("timeline").replaceChildren(),d.forEach((he,X)=>{let ie=document.createElement("button"),ge=document.createElement("canvas");ge.width=100,ge.height=64,Y(ge,he),ie.append(ge,Ks(W[X].t)),ie.onclick=ye=>{ye.ctrlKey||ye.shiftKey||ye.metaKey?f.has(X)?f.delete(X):f.add(X):f.clear(),b(X)},pt("timeline").append(ie)}),_()}catch(W){d=[],C(W.message)}}function z(W,de=!1){if(H(),c=Ti(W),M=!1,p=[],m=[],f.clear(),u=0,de||sessionStorage.removeItem(N),de)try{let he=sessionStorage.getItem(N);he&&(c=JSON.parse(he),M=!0)}catch{}F(),C(M?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),k()}a.addEventListener("change",W=>W.stopPropagation());for(let[W,de]of Object.entries(l))pt(W).onchange=()=>{if(c[de]=["step","n"].includes(de)?+pt(W).value:pt(W).value,de==="font")try{let he={...c.art};for(let[X,ie]of Object.entries(c.texts||{}))he[X]=s(ie,c.font);c.art=he}catch(he){C(he.message);return}["step","center","n","kind","type"].includes(de)&&(c.preset="custom"),de==="preset"&&c.preset!=="custom"&&(c.center=["am","dual"].includes(c.preset)?"09:00":c.preset==="pm"?"15:00":"12:00",c.step=20,c.n=c.preset==="full"?35:19),de==="kind"&&c.kind==="point"&&(c.type==="clock"&&(c.base=Ti(d)),c.type="custom"),R(),F(),k()};pt("addPoint").onclick=()=>{if(c.points.length>=97)return;let W=c.points[c.points.length-1];c.points.push({...W,hour:Ks((Fo(W.hour)+20)%1440)}),u=c.points.length-1,R(),F(),k()},pt("prev").onclick=()=>b(u-1),pt("next").onclick=()=>b(u+1);function H(){clearInterval(h),h=null,pt("previewPlay").textContent="\u25B6 Vista previa"}pt("previewPlay").onclick=()=>{if(h)return H();h=setInterval(()=>b(u+1,!1),420),pt("previewPlay").textContent="\u2161 Pausa"};for(let W of["grow","shrink"])pt(W).onclick=()=>{pt("timeline").style.setProperty("--thumb",(g=Math.min(150,Math.max(46,g+(W==="grow"?14:-14))))+"px")};function K(){p.push(Ti([c.art,c.texts||{}])),p.length>24&&p.shift(),m=[]}let G=pt("frame"),ne=pt("paintTools");G.onkeydown=W=>{W.key==="Enter"&&(ne.hidden=!1)},G.onpointerdown=W=>{if(!d.length)return;if(H(),ne.hidden){ne.hidden=!1;return}G.setPointerCapture(W.pointerId),K(),c.texts&&delete c.texts[u];let de=c.art[u]=Ti(d[u]);d[u]=de;let he=X=>{let ie=G.getBoundingClientRect(),ge=Math.floor(de[0].length*(X.clientX-ie.left)/ie.width),ye=Math.floor(de.length*(X.clientY-ie.top)/ie.height);de[ye]?.[ge]!=null&&(de[ye][ge]=w,_(),R())};G.onpointermove=he,G.onlostpointercapture=()=>G.onpointermove=null,he(W)},ne.onclick=W=>{if(!W.target.dataset.pen||!d.length)return;let de=+W.target.dataset.pen;if(de<2){w=1-de;for(let he of ne.children)he.setAttribute("aria-pressed",he===W.target);return}if(de===8){ne.hidden=!0;return}if(de===4){x=Ti(d[u]);return}if(de===6||de===7){let he=de===6?p:m,X=de===6?m:p;if(!he.length)return;X.push(Ti([c.art,c.texts||{}])),[c.art,c.texts]=he.pop()}else{K();for(let he of new Set([u,...f]))d[he]&&(c.texts&&delete c.texts[he],c.art[he]=de===5&&x?Ti(x):d[he].map(X=>X.map(ie=>de===2?1-ie:de===3?0:ie)))}R(),k()};function te(W,de){!d.length||!W.length||(K(),W.slice(0,d.length-u).forEach((he,X)=>{c.art[u+X]=he,c.texts??(c.texts={}),de?c.texts[u+X]=de[X]:delete c.texts[u+X]}),R(),k(),W.length>d.length-u&&C("Se insertaron "+(d.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}pt("putText").onclick=()=>{try{let W=pt("caption").value.split(`
`);te(W.map(de=>s(de,c.font)),W)}catch(W){C(W.message)}},pt("examples").onchange=W=>{if(!W.target.value)return;let de=+W.target.value;de>=10?(pt("caption").value=Ro[de-10],pt("putText").click()):te(Array.from({length:de<5?d.length-u:1},(he,X)=>Po(de<5?"video":"picture",de%5,X/Math.max(1,d.length-u-1)))),W.target.value=""},pt("importMedia").onchange=async W=>{let de=[...W.target.files];W.target.value="";let he=document.createElement("canvas"),X=he.getContext("2d",{willReadFrequently:!0}),ie=[];if(!d.length)return;he.width=d[0][0].length,he.height=d[0].length;function ge(Fe){X.fillStyle="#000",X.fillRect(0,0,he.width,he.height),X.drawImage(Fe,0,0,he.width,he.height);let Se=X.getImageData(0,0,he.width,he.height).data;ie.push(d[0].map((Ie,Ge)=>Ie.map((_e,L)=>{let et=4*(L+Ge*he.width);return+(Se[et]*.3+Se[et+1]*.59+Se[et+2]*.11>127)})))}let ye=d.length-u;try{C("Leyendo archivos\u2026");for(let Fe of de){if(ie.length>=ye)break;if(Fe.type==="image/gif"){let Se=(0,Oo.parseGIF)(await Fe.arrayBuffer()),Ie=document.createElement("canvas"),Ge=Ie.getContext("2d");if(Ie.width=Se.lsd.width,Ie.height=Se.lsd.height,Ie.width*Ie.height*Se.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let _e of(0,Oo.decompressFrames)(Se,!0)){let{left:L,top:et,width:Pe,height:Qe}=_e.dims,Xe=document.createElement("canvas");Xe.width=Pe,Xe.height=Qe,Xe.getContext("2d").putImageData(new ImageData(_e.patch,Pe,Qe),0,0);let nt=_e.disposalType===3?Ge.getImageData(0,0,Ie.width,Ie.height):null;if(Ge.drawImage(Xe,L,et),ge(Ie),ie.length>=ye)break;_e.disposalType===2&&Ge.clearRect(L,et,Pe,Qe),nt&&Ge.putImageData(nt,0,0)}}else if(Fe.type.startsWith("video")){let Se=document.createElement("video"),Ie=URL.createObjectURL(Fe);try{await new Promise((_e,L)=>{Se.onloadeddata=_e,Se.onerror=L,Se.src=Ie});let Ge=ye-ie.length;for(let _e=0;_e<Ge;_e++)await new Promise((L,et)=>{Se.onseeked=L,Se.onerror=et,Se.currentTime=Se.duration*(_e+.5)/Ge}),ge(Se)}finally{URL.revokeObjectURL(Ie)}}else{let Se=await createImageBitmap(Fe);ge(Se),Se.close()}}te(ie)}catch(Fe){C(Fe.message||"No se pudo leer el archivo.")}};function Ae(W){if(Qi(W),!["series","point"].includes(W.kind)||!["clock","custom"].includes(W.type)||!Array.isArray(W.points)||!W.points.length||W.points.length>97)throw Error();if(e(W),!Array.isArray(W.points)||!W.art||!Array.isArray(W.base)||!W.base.length)throw Error("Formato incompatible");z(W),R()}function Me(){let W=JSON.parse(localStorage.getItem(E)||"[]");return pt("stored").replaceChildren(),W.forEach((de,he)=>{let X=document.createElement("button");X.textContent=de.name,X.onclick=()=>Ae(de.data),pt("stored").append(X)}),W}pt("storeSeq").onclick=()=>{let W=prompt("Nombre de la secuencia");if(W)try{localStorage.setItem(E,JSON.stringify([{name:W,data:c},...Me().filter(de=>de.name!==W)])),Me()}catch{C("Sin espacio. Exporta el JSON.")}},pt("downloadSeq").onclick=()=>{let W=document.createElement("a");W.href=URL.createObjectURL(new Blob([JSON.stringify(c)],{type:"application/json"})),W.download="secuencia-solar.json",W.click(),setTimeout(()=>URL.revokeObjectURL(W.href),3e3)},pt("loadSeq").onchange=async W=>{try{Ae(JSON.parse(await W.target.files[0].text()))}catch{C("Secuencia incompatible.")}W.target.value=""};try{Me()}catch{}return pt("discard").onclick=()=>{H(),sessionStorage.removeItem(N),z(r())},pt("generate").onclick=async()=>{H();try{Qi(c);let W=JSON.stringify(c);C("Calculando cavidades\u2026"),await t(Ti(c))&&JSON.stringify(c)===W?(M=!1,sessionStorage.removeItem(N),C("Modelo actualizado.")):C("Revisa los cambios pendientes.")}catch(W){C(W.message)}},{recover:z,refresh:k}}var Zr=n=>ji({alt:1},n,!0)==="clear";function Ah(n,e,t,i,r,s,o){let a=.68/n,l=a*.96*i/100;if(r>0){let c=Math.max((r+.05)/a,(r+.05)/l);if(e=Math.max(e,o?(t+r)/a:0,c),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function Th(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let o=294/n.cols,a=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let l=n.frames[e]?.flat()||[];t.flux.forEach((c,u)=>{let h=10+u%n.cols*o,d=40+Math.floor(u/n.cols)*a;s.fillStyle=l[u]?"#f5da99":"#283537",s.fillRect(h,d,o*.92,a*.92),s.fillStyle=l[u]?c<.25?"#eb995e":"#72d9c3":c>=.25?"#ff6576":"#283537",s.fillRect(h+309,d,o*.92,a*.92)}),r.onclick=c=>{let u=r.getBoundingClientRect(),h=Math.floor(((c.clientX-u.left)*620/u.width%309-10)/o),d=Math.floor(((c.clientY-u.top)*r.height/u.height-40)/a);if(h<0||d<0||h>=n.cols||d>=n.rows)return;let f=document.getElementById("col");f.value=h+1,document.getElementById("row").value=d+1,f.closest("details").open=!0,i(),f.scrollIntoView({block:"center"})}}function Ch(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div><div id="motion"></div></div>'),n("viewport").prepend(n("scene"));for(let o of["plus","minus","reset"])n("lens").append(n(o));for(let o of["spin","rays","explode"])n("motion").append(n(o));n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=n("receiver").value==="flat"};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var Lm=0,Rh=1,Dm=2;var Ud=1,Um=2,Di=3,cr=0,Tn=1,Dn=2,ar=0,ds=1,Ph=2,Ih=3,Lh=4,Nm=5,Dr=100,Fm=101,Om=102,Bm=103,km=104,zm=200,Vm=201,Hm=202,Gm=203,ec=204,tc=205,Wm=206,Xm=207,qm=208,Ym=209,$m=210,jm=211,Zm=212,Jm=213,Km=214,nc=0,ic=1,rc=2,gs=3,sc=4,oc=5,ac=6,lc=7,Nd=0,Qm=1,eg=2,lr=0,tg=1,ng=2,ig=3,vu=4,rg=5,sg=6,og=7;var Fd=300,vs=301,ys=302,cc=303,uc=304,Ba=306,hc=1e3,Fi=1001,dc=1002,Qn=1003,ag=1004;var ko=1005;var li=1006,_l=1007;var Nr=1008;var ki=1009,Od=1010,Bd=1011,co=1012,yu=1013,Fr=1014,Oi=1015,yo=1016,xu=1017,_u=1018,xs=1020,kd=35902,zd=1021,Vd=1022,ci=1023,Hd=1024,Gd=1025,fs=1026,_s=1027,Wd=1028,Mu=1029,Xd=1030,bu=1031;var Su=1033,ua=33776,ha=33777,da=33778,fa=33779,fc=35840,pc=35841,mc=35842,gc=35843,vc=36196,yc=37492,xc=37496,_c=37808,Mc=37809,bc=37810,Sc=37811,wc=37812,Ec=37813,Ac=37814,Tc=37815,Cc=37816,Rc=37817,Pc=37818,Ic=37819,Lc=37820,Dc=37821,pa=36492,Uc=36494,Nc=36495,qd=36283,Fc=36284,Oc=36285,Bc=36286;var ga=2300,kc=2301,Ml=2302,Dh=2400,Uh=2401,Nh=2402;var lg=3200,cg=3201;var Yd=0,ug=1,or="",Yn="srgb",fr="srgb-linear",wu="display-p3",ka="display-p3-linear",va="linear",$t="srgb",ya="rec709",xa="p3";var Jr=7680;var Fh=519,hg=512,dg=513,fg=514,$d=515,pg=516,mg=517,gg=518,vg=519,Oh=35044;var Bh="300 es",Bi=2e3,_a=2001,ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bl=Math.PI/180,zc=180/Math.PI;function xo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function On(n,e,t){return Math.max(e,Math.min(t,n))}function yg(n,e){return(n%e+e)%e}function Sl(n,e,t){return(1-t)*n+t*e}function Qs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Tt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(On(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_t=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],x=r[0],p=r[3],m=r[6],w=r[1],M=r[4],E=r[7],N=r[2],C=r[5],R=r[8];return s[0]=o*x+a*w+l*N,s[3]=o*p+a*M+l*C,s[6]=o*m+a*E+l*R,s[1]=c*x+u*w+h*N,s[4]=c*p+u*M+h*C,s[7]=c*m+u*E+h*R,s[2]=d*x+f*w+g*N,s[5]=d*p+f*M+g*C,s[8]=d*m+f*E+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,g=t*h+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wl.makeScale(e,t)),this}rotate(e){return this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wl=new _t;function jd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xg(){let n=Ma("canvas");return n.style.display="block",n}var kh={};function ma(n){n in kh||(kh[n]=!0,console.warn(n))}function _g(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Mg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var zh=new _t().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vh=new _t().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),eo={[fr]:{transfer:va,primaries:ya,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Yn]:{transfer:$t,primaries:ya,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ka]:{transfer:va,primaries:xa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Vh),fromReference:n=>n.applyMatrix3(zh)},[wu]:{transfer:$t,primaries:xa,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Vh),fromReference:n=>n.applyMatrix3(zh).convertLinearToSRGB()}},Sg=new Set([fr,ka]),Ft={enabled:!0,_workingColorSpace:fr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Sg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=eo[e].toReference,r=eo[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return eo[n].primaries},getTransfer:function(n){return n===or?va:eo[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(eo[e].luminanceCoefficients)}};function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function El(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Kr,Vc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Kr===void 0&&(Kr=Ma("canvas")),Kr.width=e.width,Kr.height=e.height;let i=Kr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Kr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ps(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ps(t[i]/255)*255):t[i]=ps(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wg=0,ba=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=xo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Al(r[o].image)):s.push(Al(r[o]))}else s=Al(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Al(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Eg=0,$n=class n extends ur{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Fi,r=Fi,s=li,o=Nr,a=ci,l=ki,c=n.DEFAULT_ANISOTROPY,u=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=xo(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hc:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case dc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hc:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case dc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Fd;$n.DEFAULT_ANISOTROPY=1;var Vt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,E=(f+1)/2,N=(m+1)/2,C=(u+d)/4,R=(h+x)/4,F=(g+p)/4;return M>E&&M>N?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=C/i,s=R/i):E>N?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=C/r,s=F/r):N<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),i=R/s,r=F/s),this.set(i,r,s,t),this}let w=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(h-x)/w,this.z=(d-u)/w,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hc=class extends ur{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new $n(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ba(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zi=class extends Hc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sa=class extends $n{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gc=class extends $n{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let p=1-a,m=l*d+c*f+u*g+h*x,w=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let N=Math.sqrt(M),C=Math.atan2(N,m*w);p=Math.sin(p*C)/N,a=Math.sin(a*C)/N}let E=a*w;if(l=l*p+d*E,c=c*p+f*E,u=u*p+g*E,h=h*p+x*E,p===1-a){let N=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=N,c*=N,u*=N,h*=N}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),d=l(i/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(On(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(On(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new q,Hh=new hr,ei=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(s,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zo.copy(i.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),Vo.subVectors(this.max,to),Qr.subVectors(e.a,to),es.subVectors(e.b,to),ts.subVectors(e.c,to),er.subVectors(es,Qr),tr.subVectors(ts,es),Ar.subVectors(Qr,ts);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Ar.z,Ar.y,er.z,0,-er.x,tr.z,0,-tr.x,Ar.z,0,-Ar.x,-er.y,er.x,0,-tr.y,tr.x,0,-Ar.y,Ar.x,0];return!Cl(t,Qr,es,ts,Vo)||(t=[1,0,0,0,1,0,0,0,1],!Cl(t,Qr,es,ts,Vo))?!1:(Ho.crossVectors(er,tr),t=[Ho.x,Ho.y,Ho.z],Cl(t,Qr,es,ts,Vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ci=[new q,new q,new q,new q,new q,new q,new q,new q],si=new q,zo=new ei,Qr=new q,es=new q,ts=new q,er=new q,tr=new q,Ar=new q,to=new q,Vo=new q,Ho=new q,Tr=new q;function Cl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Tr.fromArray(n,s);let a=r.x*Math.abs(Tr.x)+r.y*Math.abs(Tr.y)+r.z*Math.abs(Tr.z),l=e.dot(Tr),c=t.dot(Tr),u=i.dot(Tr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ag=new ei,no=new q,Rl=new q,Ms=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ag.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(no,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(Rl)),this.expandByPoint(no.copy(e.center).sub(Rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new q,Pl=new q,Go=new q,nr=new q,Il=new q,Wo=new q,Ll=new q,uo=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Pl.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),nr.copy(this.origin).sub(Pl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Go),a=nr.dot(this.direction),l=-nr.dot(Go),c=nr.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=s*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Pl).addScaledVector(Go,d),f}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let i=Ri.dot(this.direction),r=Ri.dot(Ri)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,r,s){Il.subVectors(t,e),Wo.subVectors(i,e),Ll.crossVectors(Il,Wo);let o=this.direction.dot(Ll),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;nr.subVectors(this.origin,e);let l=a*this.direction.dot(Wo.crossVectors(nr,Wo));if(l<0)return null;let c=a*this.direction.dot(Il.cross(nr));if(c<0||l+c>o)return null;let u=-a*nr.dot(Ll);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class n{constructor(e,t,i,r,s,o,a,l,c,u,h,d,f,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,d,f,g,x,p)}set(e,t,i,r,s,o,a,l,c,u,h,d,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/ns.setFromMatrixColumn(e,0).length(),s=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tg,e,Cg)}lookAt(e,t,i){let r=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ir.crossVectors(i,Xn),ir.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ir.crossVectors(i,Xn)),ir.normalize(),Xo.crossVectors(Xn,ir),r[0]=ir.x,r[4]=Xo.x,r[8]=Xn.x,r[1]=ir.y,r[5]=Xo.y,r[9]=Xn.y,r[2]=ir.z,r[6]=Xo.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],w=i[3],M=i[7],E=i[11],N=i[15],C=r[0],R=r[4],F=r[8],Y=r[12],_=r[1],b=r[5],k=r[9],z=r[13],H=r[2],K=r[6],G=r[10],ne=r[14],te=r[3],Ae=r[7],Me=r[11],W=r[15];return s[0]=o*C+a*_+l*H+c*te,s[4]=o*R+a*b+l*K+c*Ae,s[8]=o*F+a*k+l*G+c*Me,s[12]=o*Y+a*z+l*ne+c*W,s[1]=u*C+h*_+d*H+f*te,s[5]=u*R+h*b+d*K+f*Ae,s[9]=u*F+h*k+d*G+f*Me,s[13]=u*Y+h*z+d*ne+f*W,s[2]=g*C+x*_+p*H+m*te,s[6]=g*R+x*b+p*K+m*Ae,s[10]=g*F+x*k+p*G+m*Me,s[14]=g*Y+x*z+p*ne+m*W,s[3]=w*C+M*_+E*H+N*te,s[7]=w*R+M*b+E*K+N*Ae,s[11]=w*F+M*k+E*G+N*Me,s[15]=w*Y+M*z+E*ne+N*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+s*l*h-r*c*h-s*a*d+i*c*d+r*a*f-i*l*f)+x*(+t*l*f-t*c*d+s*o*d-r*o*f+r*c*u-s*l*u)+p*(+t*c*h-t*a*f-s*o*h+i*o*f+s*a*u-i*c*u)+m*(-r*a*u-t*l*h+t*a*d+r*o*h-i*o*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],w=h*p*c-x*d*c+x*l*f-a*p*f-h*l*m+a*d*m,M=g*d*c-u*p*c-g*l*f+o*p*f+u*l*m-o*d*m,E=u*x*c-g*h*c+g*a*f-o*x*f-u*a*m+o*h*m,N=g*h*l-u*x*l-g*a*d+o*x*d+u*a*p-o*h*p,C=t*w+i*M+r*E+s*N;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=w*R,e[1]=(x*d*s-h*p*s-x*r*f+i*p*f+h*r*m-i*d*m)*R,e[2]=(a*p*s-x*l*s+x*r*c-i*p*c-a*r*m+i*l*m)*R,e[3]=(h*l*s-a*d*s-h*r*c+i*d*c+a*r*f-i*l*f)*R,e[4]=M*R,e[5]=(u*p*s-g*d*s+g*r*f-t*p*f-u*r*m+t*d*m)*R,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*m-t*l*m)*R,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*f+t*l*f)*R,e[8]=E*R,e[9]=(g*h*s-u*x*s-g*i*f+t*x*f+u*i*m-t*h*m)*R,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*m+t*a*m)*R,e[11]=(u*a*s-o*h*s-u*i*c+t*h*c+o*i*f-t*a*f)*R,e[12]=N*R,e[13]=(u*x*r-g*h*r+g*i*d-t*x*d-u*i*p+t*h*p)*R,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*p-t*a*p)*R,e[15]=(o*h*r-u*a*r+u*i*l-t*h*l-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,g=s*h,x=o*u,p=o*h,m=a*h,w=l*c,M=l*u,E=l*h,N=i.x,C=i.y,R=i.z;return r[0]=(1-(x+m))*N,r[1]=(f+E)*N,r[2]=(g-M)*N,r[3]=0,r[4]=(f-E)*C,r[5]=(1-(d+m))*C,r[6]=(p+w)*C,r[7]=0,r[8]=(g+M)*R,r[9]=(p-w)*R,r[10]=(1-(d+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=ns.set(r[0],r[1],r[2]).length(),o=ns.set(r[4],r[5],r[6]).length(),a=ns.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],oi.copy(this);let c=1/s,u=1/o,h=1/a;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,t.setFromRotationMatrix(oi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Bi){let l=this.elements,c=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),f,g;if(a===Bi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===_a)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Bi){let l=this.elements,c=1/(t-e),u=1/(i-r),h=1/(o-s),d=(t+e)*c,f=(i+r)*u,g,x;if(a===Bi)g=(o+s)*h,x=-2*h;else if(a===_a)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ns=new q,oi=new qt,Tg=new q(0,0,0),Cg=new q(1,1,1),ir=new q,Xo=new q,Xn=new q,Gh=new qt,Wh=new hr,yi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(On(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-On(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(On(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-On(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(On(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-On(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rg=0,Xh=new q,is=new hr,Pi=new qt,qo=new q,io=new q,Pg=new q,Ig=new hr,qh=new q(1,0,0),Yh=new q(0,1,0),$h=new q(0,0,1),jh={type:"added"},Lg={type:"removed"},rs={type:"childadded",child:null},Dl={type:"childremoved",child:null},Cn=class n extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new yi,i=new hr,r=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qt},normalMatrix:{value:new _t}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(qh,e)}rotateY(e){return this.rotateOnAxis(Yh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return Xh.copy(e).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qh,e)}translateY(e){return this.translateOnAxis(Yh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?qo.copy(e):qo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(io,qo,this.up):Pi.lookAt(qo,io,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),is.setFromRotationMatrix(Pi),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jh),rs.child=e,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jh),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,Pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,Ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Cn.DEFAULT_UP=new q(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new q,Ii=new q,Ul=new q,Li=new q,ss=new q,os=new q,Zh=new q,Nl=new q,Fl=new q,Ol=new q,Bl=new Vt,kl=new Vt,zl=new Vt,Ni=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ai.subVectors(e,t),r.cross(ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ai.subVectors(r,t),Ii.subVectors(i,t),Ul.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(Ii),l=ai.dot(Ul),c=Ii.dot(Ii),u=Ii.dot(Ul),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Bl.setScalar(0),kl.setScalar(0),zl.setScalar(0),Bl.fromBufferAttribute(e,t),kl.fromBufferAttribute(e,i),zl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Bl,s.x),o.addScaledVector(kl,s.y),o.addScaledVector(zl,s.z),o}static isFrontFacing(e,t,i,r){return ai.subVectors(i,t),Ii.subVectors(e,t),ai.cross(Ii).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ai.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;ss.subVectors(r,i),os.subVectors(s,i),Nl.subVectors(e,i);let l=ss.dot(Nl),c=os.dot(Nl);if(l<=0&&c<=0)return t.copy(i);Fl.subVectors(e,r);let u=ss.dot(Fl),h=os.dot(Fl);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(ss,o);Ol.subVectors(e,s);let f=ss.dot(Ol),g=os.dot(Ol);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(os,a);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Zh.subVectors(s,r),a=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(Zh,a);let m=1/(p+x+d);return o=x*m,a=d*m,t.copy(i).addScaledVector(ss,o).addScaledVector(os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Vl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var St=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ft.workingColorSpace){if(e=yg(e,1),t=On(t,0,1),i=On(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Vl(o,s,e+1/3),this.g=Vl(o,s,e),this.b=Vl(o,s,e-1/3)}return Ft.toWorkingColorSpace(this,r),this}setStyle(e,t=Yn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){let i=Zd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=El(e.r),this.g=El(e.g),this.b=El(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return Ft.fromWorkingColorSpace(An.copy(this),e),Math.round(On(An.r*255,0,255))*65536+Math.round(On(An.g*255,0,255))*256+Math.round(On(An.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(An.copy(this),t);let i=An.r,r=An.g,s=An.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Yn){Ft.fromWorkingColorSpace(An.copy(this),e);let t=An.r,i=An.g,r=An.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+t,rr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rr),e.getHSL(Yo);let i=Sl(rr.h,Yo.h,t),r=Sl(rr.s,Yo.s,t),s=Sl(rr.l,Yo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new St;St.NAMES=Zd;var Dg=0,dr=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=xo(),this.name="",this.type="Material",this.blending=ds,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=tc,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(i.blending=this.blending),this.side!==cr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ec&&(i.blendSrc=this.blendSrc),this.blendDst!==tc&&(i.blendDst=this.blendDst),this.blendEquation!==Dr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ti=class extends dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var sn=new q,$o=new Tt,_n=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oh,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$o.fromBufferAttribute(this,t),$o.applyMatrix3(e),this.setXY(t,$o.x,$o.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),i=Fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),i=Fn(i,this.array),r=Fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),i=Fn(i,this.array),r=Fn(r,this.array),s=Fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oh&&(e.usage=this.usage),e}};var wa=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ea=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var on=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ug=0,Kn=new qt,Hl=new Cn,as=new q,qn=new ei,ro=new ei,pn=new q,Rn=class n extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=xo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jd(e)?Ea:wa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new _t().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new on(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(qn.min,ro.min),qn.expandByPoint(pn),pn.addVectors(qn.max,ro.max),qn.expandByPoint(pn)):(qn.expandByPoint(ro.min),qn.expandByPoint(ro.max))}qn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(pn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)pn.fromBufferAttribute(a,c),l&&(as.fromBufferAttribute(e,c),pn.add(as)),r=Math.max(r,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<i.count;F++)a[F]=new q,l[F]=new q;let c=new q,u=new q,h=new q,d=new Tt,f=new Tt,g=new Tt,x=new q,p=new q;function m(F,Y,_){c.fromBufferAttribute(i,F),u.fromBufferAttribute(i,Y),h.fromBufferAttribute(i,_),d.fromBufferAttribute(s,F),f.fromBufferAttribute(s,Y),g.fromBufferAttribute(s,_),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(b),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(b),a[F].add(x),a[Y].add(x),a[_].add(x),l[F].add(p),l[Y].add(p),l[_].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,Y=w.length;F<Y;++F){let _=w[F],b=_.start,k=_.count;for(let z=b,H=b+k;z<H;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new q,E=new q,N=new q,C=new q;function R(F){N.fromBufferAttribute(r,F),C.copy(N);let Y=a[F];M.copy(Y),M.sub(N.multiplyScalar(N.dot(Y))).normalize(),E.crossVectors(C,Y);let b=E.dot(l[F])<0?-1:1;o.setXYZW(F,M.x,M.y,M.z,b)}for(let F=0,Y=w.length;F<Y;++F){let _=w[F],b=_.start,k=_.count;for(let z=b,H=b+k;z<H;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new q,s=new q,o=new q,a=new q,l=new q,c=new q,u=new q,h=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new _n(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jh=new qt,Cr=new uo,jo=new Ms,Kh=new q,Zo=new q,Jo=new q,Ko=new q,Gl=new q,Qo=new q,Qh=new q,ea=new q,Ot=class extends Cn{constructor(e=new Rn,t=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Qo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Gl.fromBufferAttribute(h,e),o?Qo.addScaledVector(Gl,u):Qo.addScaledVector(Gl.sub(t),u))}t.add(Qo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(s),Cr.copy(e.ray).recast(e.near),!(jo.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(jo,Kh)===null||Cr.origin.distanceToSquared(Kh)>(e.far-e.near)**2))&&(Jh.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],w=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let E=w,N=M;E<N;E+=3){let C=a.getX(E),R=a.getX(E+1),F=a.getX(E+2);r=ta(this,m,e,i,c,u,h,C,R,F),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let w=a.getX(p),M=a.getX(p+1),E=a.getX(p+2);r=ta(this,o,e,i,c,u,h,w,M,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],w=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let E=w,N=M;E<N;E+=3){let C=E,R=E+1,F=E+2;r=ta(this,m,e,i,c,u,h,C,R,F),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let w=p,M=p+1,E=p+2;r=ta(this,o,e,i,c,u,h,w,M,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Ng(n,e,t,i,r,s,o,a){let l;if(e.side===Tn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===cr,a),l===null)return null;ea.copy(a),ea.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ea);return c<t.near||c>t.far?null:{distance:c,point:ea.clone(),object:n}}function ta(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Zo),n.getVertexPosition(l,Jo),n.getVertexPosition(c,Ko);let u=Ng(n,e,t,i,Zo,Jo,Ko,Qh);if(u){let h=new q;Ni.getBarycoord(Qh,Zo,Jo,Ko,h),r&&(u.uv=Ni.getInterpolatedAttribute(r,a,l,c,h,new Tt)),s&&(u.uv1=Ni.getInterpolatedAttribute(s,a,l,c,h,new Tt)),o&&(u.normal=Ni.getInterpolatedAttribute(o,a,l,c,h,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new q,materialIndex:0};Ni.getNormal(Zo,Jo,Ko,d.normal),u.face=d,u.barycoord=h}return u}var Or=class n extends Rn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new on(c,3)),this.setAttribute("normal",new on(u,3)),this.setAttribute("uv",new on(h,2));function g(x,p,m,w,M,E,N,C,R,F,Y){let _=E/R,b=N/F,k=E/2,z=N/2,H=C/2,K=R+1,G=F+1,ne=0,te=0,Ae=new q;for(let Me=0;Me<G;Me++){let W=Me*b-z;for(let de=0;de<K;de++){let he=de*_-k;Ae[x]=he*w,Ae[p]=W*M,Ae[m]=H,c.push(Ae.x,Ae.y,Ae.z),Ae[x]=0,Ae[p]=0,Ae[m]=C>0?1:-1,u.push(Ae.x,Ae.y,Ae.z),h.push(de/R),h.push(1-Me/F),ne+=1}}for(let Me=0;Me<F;Me++)for(let W=0;W<R;W++){let de=d+W+K*Me,he=d+W+K*(Me+1),X=d+(W+1)+K*(Me+1),ie=d+(W+1)+K*Me;l.push(de,he,ie),l.push(he,X,ie),te+=6}a.addGroup(f,te,Y),f+=te,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ln(n){let e={};for(let t=0;t<n.length;t++){let i=bs(n[t]);for(let r in i)e[r]=i[r]}return e}function Fg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var Og={clone:bs,merge:Ln},Bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends dr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bg,this.fragmentShader=kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=Fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Aa=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},sr=new q,ed=new Tt,td=new Tt,Bn=class extends Aa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zc*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,ed,td),t.subVectors(td,ed)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=-90,cs=1,Wc=class extends Cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bn(ls,cs,e,t);r.layers=this.layers,this.add(r);let s=new Bn(ls,cs,e,t);s.layers=this.layers,this.add(s);let o=new Bn(ls,cs,e,t);o.layers=this.layers,this.add(o);let a=new Bn(ls,cs,e,t);a.layers=this.layers,this.add(a);let l=new Bn(ls,cs,e,t);l.layers=this.layers,this.add(l);let c=new Bn(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_a)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ta=class extends $n{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:vs,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xc=class extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ta(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:li}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Or(5,5,5),s=new xi({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:ar});s.uniforms.tEquirect.value=t;let o=new Ot(r,s),a=t.minFilter;return t.minFilter===Nr&&(t.minFilter=li),new Wc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Wl=new q,zg=new q,Vg=new _t,Ui=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Wl.subVectors(i,t).cross(zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Wl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Vg.getNormalMatrix(e),r=this.coplanarPoint(Wl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rr=new Ms,na=new q,fo=class{constructor(e=new Ui,t=new Ui,i=new Ui,r=new Ui,s=new Ui,o=new Ui){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],f=r[8],g=r[9],x=r[10],p=r[11],m=r[12],w=r[13],M=r[14],E=r[15];if(i[0].setComponents(l-s,d-c,p-f,E-m).normalize(),i[1].setComponents(l+s,d+c,p+f,E+m).normalize(),i[2].setComponents(l+o,d+u,p+g,E+w).normalize(),i[3].setComponents(l-o,d-u,p-g,E-w).normalize(),i[4].setComponents(l-a,d-h,p-x,E-M).normalize(),t===Bi)i[5].setComponents(l+a,d+h,p+x,E+M).normalize();else if(t===_a)i[5].setComponents(a,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){return Rr.center.set(0,0,0),Rr.radius=.7071067811865476,Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(na.x=r.normal.x>0?e.max.x:e.min.x,na.y=r.normal.y>0?e.max.y:e.min.y,na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kd(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Hg(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Ss=class n extends Rn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let w=m*d-o;for(let M=0;M<c;M++){let E=M*h-s;g.push(E,-w,0),x.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let M=w+c*m,E=w+c*(m+1),N=w+1+c*(m+1),C=w+1+c*m;f.push(M,E,C),f.push(E,N,C)}this.setIndex(f),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(x,3)),this.setAttribute("uv",new on(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wg=`#ifdef USE_ALPHAHASH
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
#endif`,Xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jg=`#ifdef USE_AOMAP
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
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n0=`#ifdef USE_IRIDESCENCE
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
#endif`,i0=`#ifdef USE_BUMPMAP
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d0=`#define PI 3.141592653589793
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
} // validated`,f0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p0=`vec3 transformedNormal = objectNormal;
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
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`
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
}`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P0=`#ifdef USE_GRADIENTMAP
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
}`,I0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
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
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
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
#endif`,V0=`struct PhysicalMaterial {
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
}`,H0=`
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K0=`#if defined( USE_POINTS_UV )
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
#endif`,Q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ev=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rv=`#ifdef USE_MORPHTARGETS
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
#endif`,sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ov=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hv=`#ifdef USE_NORMALMAP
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
#endif`,dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tv=`float getShadowMask() {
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
}`,Cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Iv=`#ifdef USE_SKINNING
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
#endif`,Lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fv=`#ifdef USE_TRANSMISSION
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
#endif`,Ov=`#ifdef USE_TRANSMISSION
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gv=`uniform sampler2D t2D;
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`#include <common>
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
}`,jv=`#if DEPTH_PACKING == 3200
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
}`,Zv=`#define DISTANCE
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
}`,Jv=`#define DISTANCE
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`uniform float scale;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 diffuse;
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
}`,ry=`#define LAMBERT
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
}`,sy=`#define LAMBERT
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
}`,oy=`#define MATCAP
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
}`,ay=`#define MATCAP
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
}`,ly=`#define NORMAL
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
}`,cy=`#define NORMAL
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
}`,uy=`#define PHONG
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
}`,hy=`#define PHONG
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
}`,dy=`#define STANDARD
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
}`,fy=`#define STANDARD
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
}`,py=`#define TOON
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
}`,my=`#define TOON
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
}`,gy=`uniform float size;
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
}`,vy=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,xy=`uniform vec3 color;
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
}`,_y=`uniform float rotation;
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
}`,My=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Gg,alphahash_pars_fragment:Wg,alphamap_fragment:Xg,alphamap_pars_fragment:qg,alphatest_fragment:Yg,alphatest_pars_fragment:$g,aomap_fragment:jg,aomap_pars_fragment:Zg,batching_pars_vertex:Jg,batching_vertex:Kg,begin_vertex:Qg,beginnormal_vertex:e0,bsdfs:t0,iridescence_fragment:n0,bumpmap_pars_fragment:i0,clipping_planes_fragment:r0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:o0,clipping_planes_vertex:a0,color_fragment:l0,color_pars_fragment:c0,color_pars_vertex:u0,color_vertex:h0,common:d0,cube_uv_reflection_fragment:f0,defaultnormal_vertex:p0,displacementmap_pars_vertex:m0,displacementmap_vertex:g0,emissivemap_fragment:v0,emissivemap_pars_fragment:y0,colorspace_fragment:x0,colorspace_pars_fragment:_0,envmap_fragment:M0,envmap_common_pars_fragment:b0,envmap_pars_fragment:S0,envmap_pars_vertex:w0,envmap_physical_pars_fragment:N0,envmap_vertex:E0,fog_vertex:A0,fog_pars_vertex:T0,fog_fragment:C0,fog_pars_fragment:R0,gradientmap_pars_fragment:P0,lightmap_pars_fragment:I0,lights_lambert_fragment:L0,lights_lambert_pars_fragment:D0,lights_pars_begin:U0,lights_toon_fragment:F0,lights_toon_pars_fragment:O0,lights_phong_fragment:B0,lights_phong_pars_fragment:k0,lights_physical_fragment:z0,lights_physical_pars_fragment:V0,lights_fragment_begin:H0,lights_fragment_maps:G0,lights_fragment_end:W0,logdepthbuf_fragment:X0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:Y0,logdepthbuf_vertex:$0,map_fragment:j0,map_pars_fragment:Z0,map_particle_fragment:J0,map_particle_pars_fragment:K0,metalnessmap_fragment:Q0,metalnessmap_pars_fragment:ev,morphinstance_vertex:tv,morphcolor_vertex:nv,morphnormal_vertex:iv,morphtarget_pars_vertex:rv,morphtarget_vertex:sv,normal_fragment_begin:ov,normal_fragment_maps:av,normal_pars_fragment:lv,normal_pars_vertex:cv,normal_vertex:uv,normalmap_pars_fragment:hv,clearcoat_normal_fragment_begin:dv,clearcoat_normal_fragment_maps:fv,clearcoat_pars_fragment:pv,iridescence_pars_fragment:mv,opaque_fragment:gv,packing:vv,premultiplied_alpha_fragment:yv,project_vertex:xv,dithering_fragment:_v,dithering_pars_fragment:Mv,roughnessmap_fragment:bv,roughnessmap_pars_fragment:Sv,shadowmap_pars_fragment:wv,shadowmap_pars_vertex:Ev,shadowmap_vertex:Av,shadowmask_pars_fragment:Tv,skinbase_vertex:Cv,skinning_pars_vertex:Rv,skinning_vertex:Pv,skinnormal_vertex:Iv,specularmap_fragment:Lv,specularmap_pars_fragment:Dv,tonemapping_fragment:Uv,tonemapping_pars_fragment:Nv,transmission_fragment:Fv,transmission_pars_fragment:Ov,uv_pars_fragment:Bv,uv_pars_vertex:kv,uv_vertex:zv,worldpos_vertex:Vv,background_vert:Hv,background_frag:Gv,backgroundCube_vert:Wv,backgroundCube_frag:Xv,cube_vert:qv,cube_frag:Yv,depth_vert:$v,depth_frag:jv,distanceRGBA_vert:Zv,distanceRGBA_frag:Jv,equirect_vert:Kv,equirect_frag:Qv,linedashed_vert:ey,linedashed_frag:ty,meshbasic_vert:ny,meshbasic_frag:iy,meshlambert_vert:ry,meshlambert_frag:sy,meshmatcap_vert:oy,meshmatcap_frag:ay,meshnormal_vert:ly,meshnormal_frag:cy,meshphong_vert:uy,meshphong_frag:hy,meshphysical_vert:dy,meshphysical_frag:fy,meshtoon_vert:py,meshtoon_frag:my,points_vert:gy,points_frag:vy,shadow_vert:yy,shadow_frag:xy,sprite_vert:_y,sprite_frag:My},ke={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},gi={basic:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new St(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Ln([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Ln([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new St(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Ln([ke.points,ke.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Ln([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Ln([ke.common,ke.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Ln([ke.sprite,ke.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Ln([ke.common,ke.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Ln([ke.lights,ke.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};gi.physical={uniforms:Ln([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var ia={r:0,b:0,g:0},Pr=new yi,by=new qt;function Sy(n,e,t,i,r,s,o){let a=new St(0),l=s===!0?0:1,c,u,h=null,d=0,f=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function x(w){let M=!1,E=g(w);E===null?m(a,l):E&&E.isColor&&(m(E,1),M=!0);let N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(w,M){let E=g(M);E&&(E.isCubeTexture||E.mapping===Ba)?(u===void 0&&(u=new Ot(new Or(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:bs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(N,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Pr.copy(M.backgroundRotation),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(Pr)),u.material.toneMapped=Ft.getTransfer(E.colorSpace)!==$t,(h!==E||d!==E.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,f=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ot(new Ss(2,2),new xi({name:"BackgroundMaterial",uniforms:bs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(E.colorSpace)!==$t,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,M){w.getRGB(ia,Jd(n)),i.buffers.color.setClear(ia.r,ia.g,ia.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:x,addToRenderList:p}}function wy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(_,b,k,z,H){let K=!1,G=h(z,k,b);s!==G&&(s=G,c(s.object)),K=f(_,z,k,H),K&&g(_,z,k,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,E(_,b,k,z),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function h(_,b,k){let z=k.wireframe===!0,H=i[_.id];H===void 0&&(H={},i[_.id]=H);let K=H[b.id];K===void 0&&(K={},H[b.id]=K);let G=K[z];return G===void 0&&(G=d(l()),K[z]=G),G}function d(_){let b=[],k=[],z=[];for(let H=0;H<t;H++)b[H]=0,k[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:k,attributeDivisors:z,object:_,attributes:{},index:null}}function f(_,b,k,z){let H=s.attributes,K=b.attributes,G=0,ne=k.getAttributes();for(let te in ne)if(ne[te].location>=0){let Me=H[te],W=K[te];if(W===void 0&&(te==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),te==="instanceColor"&&_.instanceColor&&(W=_.instanceColor)),Me===void 0||Me.attribute!==W||W&&Me.data!==W.data)return!0;G++}return s.attributesNum!==G||s.index!==z}function g(_,b,k,z){let H={},K=b.attributes,G=0,ne=k.getAttributes();for(let te in ne)if(ne[te].location>=0){let Me=K[te];Me===void 0&&(te==="instanceMatrix"&&_.instanceMatrix&&(Me=_.instanceMatrix),te==="instanceColor"&&_.instanceColor&&(Me=_.instanceColor));let W={};W.attribute=Me,Me&&Me.data&&(W.data=Me.data),H[te]=W,G++}s.attributes=H,s.attributesNum=G,s.index=z}function x(){let _=s.newAttributes;for(let b=0,k=_.length;b<k;b++)_[b]=0}function p(_){m(_,0)}function m(_,b){let k=s.newAttributes,z=s.enabledAttributes,H=s.attributeDivisors;k[_]=1,z[_]===0&&(n.enableVertexAttribArray(_),z[_]=1),H[_]!==b&&(n.vertexAttribDivisor(_,b),H[_]=b)}function w(){let _=s.newAttributes,b=s.enabledAttributes;for(let k=0,z=b.length;k<z;k++)b[k]!==_[k]&&(n.disableVertexAttribArray(k),b[k]=0)}function M(_,b,k,z,H,K,G){G===!0?n.vertexAttribIPointer(_,b,k,H,K):n.vertexAttribPointer(_,b,k,z,H,K)}function E(_,b,k,z){x();let H=z.attributes,K=k.getAttributes(),G=b.defaultAttributeValues;for(let ne in K){let te=K[ne];if(te.location>=0){let Ae=H[ne];if(Ae===void 0&&(ne==="instanceMatrix"&&_.instanceMatrix&&(Ae=_.instanceMatrix),ne==="instanceColor"&&_.instanceColor&&(Ae=_.instanceColor)),Ae!==void 0){let Me=Ae.normalized,W=Ae.itemSize,de=e.get(Ae);if(de===void 0)continue;let he=de.buffer,X=de.type,ie=de.bytesPerElement,ge=X===n.INT||X===n.UNSIGNED_INT||Ae.gpuType===yu;if(Ae.isInterleavedBufferAttribute){let ye=Ae.data,Fe=ye.stride,Se=Ae.offset;if(ye.isInstancedInterleavedBuffer){for(let Ie=0;Ie<te.locationSize;Ie++)m(te.location+Ie,ye.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ie=0;Ie<te.locationSize;Ie++)p(te.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,he);for(let Ie=0;Ie<te.locationSize;Ie++)M(te.location+Ie,W/te.locationSize,X,Me,Fe*ie,(Se+W/te.locationSize*Ie)*ie,ge)}else{if(Ae.isInstancedBufferAttribute){for(let ye=0;ye<te.locationSize;ye++)m(te.location+ye,Ae.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let ye=0;ye<te.locationSize;ye++)p(te.location+ye);n.bindBuffer(n.ARRAY_BUFFER,he);for(let ye=0;ye<te.locationSize;ye++)M(te.location+ye,W/te.locationSize,X,Me,W*ie,W/te.locationSize*ye*ie,ge)}}else if(G!==void 0){let Me=G[ne];if(Me!==void 0)switch(Me.length){case 2:n.vertexAttrib2fv(te.location,Me);break;case 3:n.vertexAttrib3fv(te.location,Me);break;case 4:n.vertexAttrib4fv(te.location,Me);break;default:n.vertexAttrib1fv(te.location,Me)}}}}w()}function N(){F();for(let _ in i){let b=i[_];for(let k in b){let z=b[k];for(let H in z)u(z[H].object),delete z[H];delete b[k]}delete i[_]}}function C(_){if(i[_.id]===void 0)return;let b=i[_.id];for(let k in b){let z=b[k];for(let H in z)u(z[H].object),delete z[H];delete b[k]}delete i[_.id]}function R(_){for(let b in i){let k=i[b];if(k[_.id]===void 0)continue;let z=k[_.id];for(let H in z)u(z[H].object),delete z[H];delete k[_.id]}}function F(){Y(),o=!0,s!==r&&(s=r,c(s.object))}function Y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:F,resetDefaultState:Y,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function Ey(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,i,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x];for(let x=0;x<d.length;x++)t.update(g,i,d[x])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ay(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==ci&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let F=R===yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ki&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Oi&&!F)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let R=e.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:E,vertexTextures:N,maxSamples:C}}function Ty(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ui,a=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let w=s?0:i,M=w*4,E=m.clippingState||null;l.value=E,E=u(g,d,M,f);for(let N=0;N!==M;++N)E[N]=t[N];m.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,E=f;M!==x;++M,E+=4)o.copy(h[M]).applyMatrix4(w,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Cy(n){let e=new WeakMap;function t(o,a){return a===cc?o.mapping=vs:a===uc&&(o.mapping=ys),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===cc||a===uc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Xc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ws=class extends Aa{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hs=4,nd=[.125,.215,.35,.446,.526,.582],Ur=20,Xl=new ws,id=new St,ql=null,Yl=0,$l=0,jl=!1,Lr=(1+Math.sqrt(5))/2,us=1/Lr,rd=[new q(-Lr,us,0),new q(Lr,us,0),new q(-us,0,Lr),new q(us,0,Lr),new q(0,Lr,-us),new q(0,Lr,us),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Es=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ql,Yl,$l),this._renderer.xr.enabled=jl,e.scissorTest=!1,ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:yo,format:ci,colorSpace:fr,depthBuffer:!1},r=sd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ry(s)),this._blurMaterial=Py(s,e,t)}return r}_compileMaterial(e){let t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,Xl)}_sceneToCubeUV(e,t,i,r){let a=new Bn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(id),u.toneMapping=lr,u.autoClear=!1;let f=new ti({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),g=new Ot(new Or,f),x=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(id),x=!0);for(let m=0;m<6;m++){let w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;ra(r,w*M,m>2?M:0,M,M),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===vs||e.mapping===ys;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=od());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;ra(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Xl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rd[(r-s-1)%rd.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ot(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ur-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Ur;p>Ur&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ur}`);let m=[],w=0;for(let R=0;R<Ur;++R){let F=R/x,Y=Math.exp(-F*F/2);m.push(Y),R===0?w+=Y:R<p&&(w+=2*Y)}for(let R=0;R<m.length;R++)m[R]=m[R]/w;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let E=this._sizeLods[r],N=3*E*(r>M-hs?r-M+hs:0),C=4*(this._cubeSize-E);ra(t,N,C,3*E,2*E),l.setRenderTarget(t),l.render(h,Xl)}};function Ry(n){let e=[],t=[],i=[],r=n,s=n-hs+1+nd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-hs?l=nd[o-n+hs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,p=2,m=1,w=new Float32Array(x*g*f),M=new Float32Array(p*g*f),E=new Float32Array(m*g*f);for(let C=0;C<f;C++){let R=C%3*2/3-1,F=C>2?0:-1,Y=[R,F,0,R+2/3,F,0,R+2/3,F+1,0,R,F,0,R+2/3,F+1,0,R,F+1,0];w.set(Y,x*g*C),M.set(d,p*g*C);let _=[C,C,C,C,C,C];E.set(_,m*g*C)}let N=new Rn;N.setAttribute("position",new _n(w,x)),N.setAttribute("uv",new _n(M,p)),N.setAttribute("faceIndex",new _n(E,m)),e.push(N),r>hs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function sd(n,e,t){let i=new zi(n,e,t);return i.texture.mapping=Ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ra(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Py(n,e,t){let i=new Float32Array(Ur),r=new q(0,1,0);return new xi({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Eu(),fragmentShader:`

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
		`,blending:ar,depthTest:!1,depthWrite:!1})}function od(){return new xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eu(),fragmentShader:`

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
		`,blending:ar,depthTest:!1,depthWrite:!1})}function ad(){return new xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function Eu(){return`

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
	`}function Iy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===cc||l===uc,u=l===vs||l===ys;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Es(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new Es(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ly(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ma("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Dy(n,e,t,i){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let x=f[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],n.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let w=f.array;x=f.version;for(let M=0,E=w.length;M<E;M+=3){let N=w[M+0],C=w[M+1],R=w[M+2];d.push(N,C,C,R,R,N)}}else if(g!==void 0){let w=g.array;x=g.version;for(let M=0,E=w.length/3-1;M<E;M+=3){let N=M+0,C=M+1,R=M+2;d.push(N,C,C,R,R,N)}}else return;let p=new(jd(d)?Ea:wa)(d,1);p.version=x;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Uy(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*o,g),t.update(f,i,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,i,1)}function h(d,f,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,g);let m=0;for(let w=0;w<g;w++)m+=f[w];for(let w=0;w<x.length;w++)t.update(m,i,x[w])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ny(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Fy(n,e,t){let i=new WeakMap,r=new Vt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let Y=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",Y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let E=a.attributes.position.count*M,N=1;E>e.maxTextureSize&&(N=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let C=new Float32Array(E*N*4*h),R=new Sa(C,E,N,h);R.type=Oi,R.needsUpdate=!0;let F=M*4;for(let _=0;_<h;_++){let b=p[_],k=m[_],z=w[_],H=E*N*4*_;for(let K=0;K<b.count;K++){let G=K*F;f===!0&&(r.fromBufferAttribute(b,K),C[H+G+0]=r.x,C[H+G+1]=r.y,C[H+G+2]=r.z,C[H+G+3]=0),g===!0&&(r.fromBufferAttribute(k,K),C[H+G+4]=r.x,C[H+G+5]=r.y,C[H+G+6]=r.z,C[H+G+7]=0),x===!0&&(r.fromBufferAttribute(z,K),C[H+G+8]=r.x,C[H+G+9]=r.y,C[H+G+10]=r.z,C[H+G+11]=z.itemSize===4?r.w:1)}}d={count:h,texture:R,size:new Tt(E,N)},i.set(a,d),a.addEventListener("dispose",Y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Oy(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Ca=class extends $n{constructor(e,t,i,r,s,o,a,l,c,u=fs){if(u!==fs&&u!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===fs&&(i=Fr),i===void 0&&u===_s&&(i=xs),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Qn,this.minFilter=l!==void 0?l:Qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qd=new $n,ld=new Ca(1,1),ef=new Sa,tf=new Gc,nf=new Ta,cd=[],ud=[],hd=new Float32Array(16),dd=new Float32Array(9),fd=new Float32Array(4);function Ps(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=cd[r];if(s===void 0&&(s=new Float32Array(r),cd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function za(n,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function By(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),un(t,e)}}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),un(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),un(t,e)}}function Hy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;fd.set(i),n.uniformMatrix2fv(this.addr,!1,fd),un(t,i)}}function Gy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;dd.set(i),n.uniformMatrix3fv(this.addr,!1,dd),un(t,i)}}function Wy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;hd.set(i),n.uniformMatrix4fv(this.addr,!1,hd),un(t,i)}}function Xy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),un(t,e)}}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),un(t,e)}}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),un(t,e)}}function jy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),un(t,e)}}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),un(t,e)}}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),un(t,e)}}function Qy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ld.compareFunction=$d,s=ld):s=Qd,t.setTexture2D(e||s,r)}function ex(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||tf,r)}function tx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||nf,r)}function nx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ef,r)}function ix(n){switch(n){case 5126:return By;case 35664:return ky;case 35665:return zy;case 35666:return Vy;case 35674:return Hy;case 35675:return Gy;case 35676:return Wy;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return $y;case 5125:return jy;case 36294:return Zy;case 36295:return Jy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}function rx(n,e){n.uniform1fv(this.addr,e)}function sx(n,e){let t=Ps(e,this.size,2);n.uniform2fv(this.addr,t)}function ox(n,e){let t=Ps(e,this.size,3);n.uniform3fv(this.addr,t)}function ax(n,e){let t=Ps(e,this.size,4);n.uniform4fv(this.addr,t)}function lx(n,e){let t=Ps(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cx(n,e){let t=Ps(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ux(n,e){let t=Ps(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hx(n,e){n.uniform1iv(this.addr,e)}function dx(n,e){n.uniform2iv(this.addr,e)}function fx(n,e){n.uniform3iv(this.addr,e)}function px(n,e){n.uniform4iv(this.addr,e)}function mx(n,e){n.uniform1uiv(this.addr,e)}function gx(n,e){n.uniform2uiv(this.addr,e)}function vx(n,e){n.uniform3uiv(this.addr,e)}function yx(n,e){n.uniform4uiv(this.addr,e)}function xx(n,e,t){let i=this.cache,r=e.length,s=za(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Qd,s[o])}function _x(n,e,t){let i=this.cache,r=e.length,s=za(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||tf,s[o])}function Mx(n,e,t){let i=this.cache,r=e.length,s=za(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||nf,s[o])}function bx(n,e,t){let i=this.cache,r=e.length,s=za(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ef,s[o])}function Sx(n){switch(n){case 5126:return rx;case 35664:return sx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return ux;case 5124:case 35670:return hx;case 35667:case 35671:return dx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return bx}}var qc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ix(t.type)}},Yc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sx(t.type)}},$c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Zl=/(\w+)(\])?(\[|\.)?/g;function pd(n,e){n.seq.push(e),n.map[e.id]=e}function wx(n,e,t){let i=n.name,r=i.length;for(Zl.lastIndex=0;;){let s=Zl.exec(i),o=Zl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){pd(t,c===void 0?new qc(a,n,e):new Yc(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new $c(a),pd(t,h)),t=h}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);wx(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function md(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ex=37297,Ax=0;function Tx(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Cx(n){let e=Ft.getPrimaries(Ft.workingColorSpace),t=Ft.getPrimaries(n),i;switch(e===t?i="":e===xa&&t===ya?i="LinearDisplayP3ToLinearSRGB":e===ya&&t===xa&&(i="LinearSRGBToLinearDisplayP3"),n){case fr:case ka:return[i,"LinearTransferOETF"];case Yn:case wu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function gd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Tx(n.getShaderSource(e),o)}else return r}function Rx(n,e){let t=Cx(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Px(n,e){let t;switch(e){case tg:t="Linear";break;case ng:t="Reinhard";break;case ig:t="Cineon";break;case vu:t="ACESFilmic";break;case sg:t="AgX";break;case og:t="Neutral";break;case rg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sa=new q;function Ix(){Ft.getLuminanceCoefficients(sa);let n=sa.x.toFixed(4),e=sa.y.toFixed(4),t=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function Dx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ux(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ao(n){return n!==""}function vd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(n){return n.replace(Nx,Ox)}var Fx=new Map;function Ox(n,e){let t=xt[e];if(t===void 0){let i=Fx.get(e);if(i!==void 0)t=xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return jc(t)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(n){return n.replace(Bx,kx)}function kx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _d(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function zx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ud?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Um?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function Vx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vs:case ys:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Hx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ys&&(e="ENVMAP_MODE_REFRACTION"),e}function Gx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nd:e="ENVMAP_BLENDING_MULTIPLY";break;case Qm:e="ENVMAP_BLENDING_MIX";break;case eg:e="ENVMAP_BLENDING_ADD";break}return e}function Wx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Xx(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=zx(t),c=Vx(t),u=Hx(t),h=Gx(t),d=Wx(t),f=Lx(t),g=Dx(s),x=r.createProgram(),p,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ao).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ao).join(`
`),m.length>0&&(m+=`
`)):(p=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),m=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==lr?"#define TONE_MAPPING":"",t.toneMapping!==lr?xt.tonemapping_pars_fragment:"",t.toneMapping!==lr?Px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Rx("linearToOutputTexel",t.outputColorSpace),Ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),o=jc(o),o=vd(o,t),o=yd(o,t),a=jc(a),a=vd(a,t),a=yd(a,t),o=xd(o),a=xd(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=w+p+o,E=w+m+a,N=md(r,r.VERTEX_SHADER,M),C=md(r,r.FRAGMENT_SHADER,E);r.attachShader(x,N),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(b){if(n.debug.checkShaderErrors){let k=r.getProgramInfoLog(x).trim(),z=r.getShaderInfoLog(N).trim(),H=r.getShaderInfoLog(C).trim(),K=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,N,C);else{let ne=gd(r,N,"vertex"),te=gd(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+k+`
`+ne+`
`+te)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||H==="")&&(G=!1);G&&(b.diagnostics={runnable:K,programLog:k,vertexShader:{log:z,prefix:p},fragmentShader:{log:H,prefix:m}})}r.deleteShader(N),r.deleteShader(C),F=new ms(r,x),Y=Ux(r,x)}let F;this.getUniforms=function(){return F===void 0&&R(this),F};let Y;this.getAttributes=function(){return Y===void 0&&R(this),Y};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,Ex)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ax++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=C,this}var qx=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Jc(e),t.set(e,i)),i}},Jc=class{constructor(e){this.id=qx++,this.code=e,this.usedTimes=0}};function Yx(n,e,t,i,r,s,o){let a=new ho,l=new Zc,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.reverseDepthBuffer,f=r.vertexTextures,g=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,b,k,z,H){let K=z.fog,G=H.geometry,ne=_.isMeshStandardMaterial?z.environment:null,te=(_.isMeshStandardMaterial?t:e).get(_.envMap||ne),Ae=te&&te.mapping===Ba?te.image.height:null,Me=x[_.type];_.precision!==null&&(g=r.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let W=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=W!==void 0?W.length:0,he=0;G.morphAttributes.position!==void 0&&(he=1),G.morphAttributes.normal!==void 0&&(he=2),G.morphAttributes.color!==void 0&&(he=3);let X,ie,ge,ye;if(Me){let Jt=gi[Me];X=Jt.vertexShader,ie=Jt.fragmentShader}else X=_.vertexShader,ie=_.fragmentShader,l.update(_),ge=l.getVertexShaderID(_),ye=l.getFragmentShaderID(_);let Fe=n.getRenderTarget(),Se=H.isInstancedMesh===!0,Ie=H.isBatchedMesh===!0,Ge=!!_.map,_e=!!_.matcap,L=!!te,et=!!_.aoMap,Pe=!!_.lightMap,Qe=!!_.bumpMap,Xe=!!_.normalMap,nt=!!_.displacementMap,Ze=!!_.emissiveMap,I=!!_.metalnessMap,S=!!_.roughnessMap,re=_.anisotropy>0,fe=_.clearcoat>0,ve=_.dispersion>0,pe=_.iridescence>0,qe=_.sheen>0,Te=_.transmission>0,Ue=re&&!!_.anisotropyMap,lt=fe&&!!_.clearcoatMap,be=fe&&!!_.clearcoatNormalMap,Ve=fe&&!!_.clearcoatRoughnessMap,ct=pe&&!!_.iridescenceMap,at=pe&&!!_.iridescenceThicknessMap,Be=qe&&!!_.sheenColorMap,mt=qe&&!!_.sheenRoughnessMap,ue=!!_.specularMap,He=!!_.specularColorMap,U=!!_.specularIntensityMap,Ce=Te&&!!_.transmissionMap,ee=Te&&!!_.thicknessMap,ae=!!_.gradientMap,De=!!_.alphaMap,Oe=_.alphaTest>0,dt=!!_.alphaHash,Bt=!!_.extensions,Wt=lr;_.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Wt=n.toneMapping);let Mt={shaderID:Me,shaderType:_.type,shaderName:_.name,vertexShader:X,fragmentShader:ie,defines:_.defines,customVertexShaderID:ge,customFragmentShaderID:ye,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:Ie,batchingColor:Ie&&H._colorsTexture!==null,instancing:Se,instancingColor:Se&&H.instanceColor!==null,instancingMorph:Se&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:fr,alphaToCoverage:!!_.alphaToCoverage,map:Ge,matcap:_e,envMap:L,envMapMode:L&&te.mapping,envMapCubeUVHeight:Ae,aoMap:et,lightMap:Pe,bumpMap:Qe,normalMap:Xe,displacementMap:f&&nt,emissiveMap:Ze,normalMapObjectSpace:Xe&&_.normalMapType===ug,normalMapTangentSpace:Xe&&_.normalMapType===Yd,metalnessMap:I,roughnessMap:S,anisotropy:re,anisotropyMap:Ue,clearcoat:fe,clearcoatMap:lt,clearcoatNormalMap:be,clearcoatRoughnessMap:Ve,dispersion:ve,iridescence:pe,iridescenceMap:ct,iridescenceThicknessMap:at,sheen:qe,sheenColorMap:Be,sheenRoughnessMap:mt,specularMap:ue,specularColorMap:He,specularIntensityMap:U,transmission:Te,transmissionMap:Ce,thicknessMap:ee,gradientMap:ae,opaque:_.transparent===!1&&_.blending===ds&&_.alphaToCoverage===!1,alphaMap:De,alphaTest:Oe,alphaHash:dt,combine:_.combine,mapUv:Ge&&p(_.map.channel),aoMapUv:et&&p(_.aoMap.channel),lightMapUv:Pe&&p(_.lightMap.channel),bumpMapUv:Qe&&p(_.bumpMap.channel),normalMapUv:Xe&&p(_.normalMap.channel),displacementMapUv:nt&&p(_.displacementMap.channel),emissiveMapUv:Ze&&p(_.emissiveMap.channel),metalnessMapUv:I&&p(_.metalnessMap.channel),roughnessMapUv:S&&p(_.roughnessMap.channel),anisotropyMapUv:Ue&&p(_.anisotropyMap.channel),clearcoatMapUv:lt&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:mt&&p(_.sheenRoughnessMap.channel),specularMapUv:ue&&p(_.specularMap.channel),specularColorMapUv:He&&p(_.specularColorMap.channel),specularIntensityMapUv:U&&p(_.specularIntensityMap.channel),transmissionMapUv:Ce&&p(_.transmissionMap.channel),thicknessMapUv:ee&&p(_.thicknessMap.channel),alphaMapUv:De&&p(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Xe||re),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!G.attributes.uv&&(Ge||De),fog:!!K,useFog:_.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:d,skinning:H.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:he,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Ge&&_.map.isVideoTexture===!0&&Ft.getTransfer(_.map.colorSpace)===$t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dn,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Bt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&_.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function w(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let k in _.defines)b.push(k),b.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(M(b,_),E(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function M(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function E(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),_.push(a.mask)}function N(_){let b=x[_.type],k;if(b){let z=gi[b];k=Og.clone(z.uniforms)}else k=_.uniforms;return k}function C(_,b){let k;for(let z=0,H=u.length;z<H;z++){let K=u[z];if(K.cacheKey===b){k=K,++k.usedTimes;break}}return k===void 0&&(k=new Xx(n,b,_,s),u.push(k)),k}function R(_){if(--_.usedTimes===0){let b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),_.destroy()}}function F(_){l.remove(_)}function Y(){l.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:N,acquireProgram:C,releaseProgram:R,releaseShaderCache:F,programs:u,dispose:Y}}function $x(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function jx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Md(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bd(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,f,g,x,p){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},n[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),e++,m}function a(h,d,f,g,x,p){let m=o(h,d,f,g,x,p);f.transmission>0?i.push(m):f.transparent===!0?r.push(m):t.push(m)}function l(h,d,f,g,x,p){let m=o(h,d,f,g,x,p);f.transmission>0?i.unshift(m):f.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||jx),i.length>1&&i.sort(d||Md),r.length>1&&r.sort(d||Md)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Zx(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new bd,n.set(i,[o])):r>=s.length?(o=new bd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Jx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new St};break;case"SpotLight":t={position:new q,direction:new q,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function Kx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Qx=0;function e_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function t_(n){let e=new Jx,t=Kx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let r=new q,s=new qt,o=new qt;function a(c){let u=0,h=0,d=0;for(let Y=0;Y<9;Y++)i.probe[Y].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,w=0,M=0,E=0,N=0,C=0,R=0;c.sort(e_);for(let Y=0,_=c.length;Y<_;Y++){let b=c[Y],k=b.color,z=b.intensity,H=b.distance,K=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=k.r*z,h+=k.g*z,d+=k.b*z;else if(b.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(b.sh.coefficients[G],z);R++}else if(b.isDirectionalLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let ne=b.shadow,te=t.get(b);te.shadowIntensity=ne.intensity,te.shadowBias=ne.bias,te.shadowNormalBias=ne.normalBias,te.shadowRadius=ne.radius,te.shadowMapSize=ne.mapSize,i.directionalShadow[f]=te,i.directionalShadowMap[f]=K,i.directionalShadowMatrix[f]=b.shadow.matrix,w++}i.directional[f]=G,f++}else if(b.isSpotLight){let G=e.get(b);G.position.setFromMatrixPosition(b.matrixWorld),G.color.copy(k).multiplyScalar(z),G.distance=H,G.coneCos=Math.cos(b.angle),G.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),G.decay=b.decay,i.spot[x]=G;let ne=b.shadow;if(b.map&&(i.spotLightMap[N]=b.map,N++,ne.updateMatrices(b),b.castShadow&&C++),i.spotLightMatrix[x]=ne.matrix,b.castShadow){let te=t.get(b);te.shadowIntensity=ne.intensity,te.shadowBias=ne.bias,te.shadowNormalBias=ne.normalBias,te.shadowRadius=ne.radius,te.shadowMapSize=ne.mapSize,i.spotShadow[x]=te,i.spotShadowMap[x]=K,E++}x++}else if(b.isRectAreaLight){let G=e.get(b);G.color.copy(k).multiplyScalar(z),G.halfWidth.set(b.width*.5,0,0),G.halfHeight.set(0,b.height*.5,0),i.rectArea[p]=G,p++}else if(b.isPointLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),G.distance=b.distance,G.decay=b.decay,b.castShadow){let ne=b.shadow,te=t.get(b);te.shadowIntensity=ne.intensity,te.shadowBias=ne.bias,te.shadowNormalBias=ne.normalBias,te.shadowRadius=ne.radius,te.shadowMapSize=ne.mapSize,te.shadowCameraNear=ne.camera.near,te.shadowCameraFar=ne.camera.far,i.pointShadow[g]=te,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=b.shadow.matrix,M++}i.point[g]=G,g++}else if(b.isHemisphereLight){let G=e.get(b);G.skyColor.copy(b.color).multiplyScalar(z),G.groundColor.copy(b.groundColor).multiplyScalar(z),i.hemi[m]=G,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let F=i.hash;(F.directionalLength!==f||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==p||F.hemiLength!==m||F.numDirectionalShadows!==w||F.numPointShadows!==M||F.numSpotShadows!==E||F.numSpotMaps!==N||F.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=E+N-C,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,F.directionalLength=f,F.pointLength=g,F.spotLength=x,F.rectAreaLength=p,F.hemiLength=m,F.numDirectionalShadows=w,F.numPointShadows=M,F.numSpotShadows=E,F.numSpotMaps=N,F.numLightProbes=R,i.version=Qx++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let M=c[m];if(M.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),h++}else if(M.isSpotLight){let E=i.spot[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(M.isRectAreaLight){let E=i.rectArea[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let E=i.hemi[x];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Sd(n){let e=new t_(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function n_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Sd(n),e.set(r,[a])):s>=o.length?(a=new Sd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Kc=class extends dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qc=class extends dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`;function s_(n,e,t){let i=new fo,r=new Tt,s=new Tt,o=new Vt,a=new Kc({depthPacking:cg}),l=new Qc,c={},u=t.maxTextureSize,h={[cr]:Tn,[Tn]:cr,[Dn]:Dn},d=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:i_,fragmentShader:r_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Rn;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ot(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ud;let m=this.type;this.render=function(C,R,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;let Y=n.getRenderTarget(),_=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ar),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=m!==Di&&this.type===Di,H=m===Di&&this.type!==Di;for(let K=0,G=C.length;K<G;K++){let ne=C[K],te=ne.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;r.copy(te.mapSize);let Ae=te.getFrameExtents();if(r.multiply(Ae),s.copy(te.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Ae.x),r.x=s.x*Ae.x,te.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Ae.y),r.y=s.y*Ae.y,te.mapSize.y=s.y)),te.map===null||z===!0||H===!0){let W=this.type!==Di?{minFilter:Qn,magFilter:Qn}:{};te.map!==null&&te.map.dispose(),te.map=new zi(r.x,r.y,W),te.map.texture.name=ne.name+".shadowMap",te.camera.updateProjectionMatrix()}n.setRenderTarget(te.map),n.clear();let Me=te.getViewportCount();for(let W=0;W<Me;W++){let de=te.getViewport(W);o.set(s.x*de.x,s.y*de.y,s.x*de.z,s.y*de.w),k.viewport(o),te.updateMatrices(ne,W),i=te.getFrustum(),E(R,F,te.camera,ne,this.type)}te.isPointLightShadow!==!0&&this.type===Di&&w(te,F),te.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(Y,_,b)};function w(C,R){let F=e.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new zi(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,F,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,F,f,x,null)}function M(C,R,F,Y){let _=null,b=F.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(b!==void 0)_=b;else if(_=F.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=_.uuid,z=R.uuid,H=c[k];H===void 0&&(H={},c[k]=H);let K=H[z];K===void 0&&(K=_.clone(),H[z]=K,R.addEventListener("dispose",N)),_=K}if(_.visible=R.visible,_.wireframe=R.wireframe,Y===Di?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:h[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,F.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let k=n.properties.get(_);k.light=F}return _}function E(C,R,F,Y,_){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===Di)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld);let z=e.update(C),H=C.material;if(Array.isArray(H)){let K=z.groups;for(let G=0,ne=K.length;G<ne;G++){let te=K[G],Ae=H[te.materialIndex];if(Ae&&Ae.visible){let Me=M(C,Ae,Y,_);C.onBeforeShadow(n,C,R,F,z,Me,te),n.renderBufferDirect(F,null,z,Me,C,te),C.onAfterShadow(n,C,R,F,z,Me,te)}}}else if(H.visible){let K=M(C,H,Y,_);C.onBeforeShadow(n,C,R,F,z,K,null),n.renderBufferDirect(F,null,z,K,C,null),C.onAfterShadow(n,C,R,F,z,K,null)}}let k=C.children;for(let z=0,H=k.length;z<H;z++)E(k[z],R,F,Y,_)}function N(C){C.target.removeEventListener("dispose",N);for(let F in c){let Y=c[F],_=C.target.uuid;_ in Y&&(Y[_].dispose(),delete Y[_])}}}var o_={[nc]:ic,[rc]:ac,[sc]:lc,[gs]:oc,[ic]:nc,[ac]:rc,[lc]:sc,[oc]:gs};function a_(n){function e(){let U=!1,Ce=new Vt,ee=null,ae=new Vt(0,0,0,0);return{setMask:function(De){ee!==De&&!U&&(n.colorMask(De,De,De,De),ee=De)},setLocked:function(De){U=De},setClear:function(De,Oe,dt,Bt,Wt){Wt===!0&&(De*=Bt,Oe*=Bt,dt*=Bt),Ce.set(De,Oe,dt,Bt),ae.equals(Ce)===!1&&(n.clearColor(De,Oe,dt,Bt),ae.copy(Ce))},reset:function(){U=!1,ee=null,ae.set(-1,0,0,0)}}}function t(){let U=!1,Ce=!1,ee=null,ae=null,De=null;return{setReversed:function(Oe){Ce=Oe},setTest:function(Oe){Oe?ge(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(Oe){ee!==Oe&&!U&&(n.depthMask(Oe),ee=Oe)},setFunc:function(Oe){if(Ce&&(Oe=o_[Oe]),ae!==Oe){switch(Oe){case nc:n.depthFunc(n.NEVER);break;case ic:n.depthFunc(n.ALWAYS);break;case rc:n.depthFunc(n.LESS);break;case gs:n.depthFunc(n.LEQUAL);break;case sc:n.depthFunc(n.EQUAL);break;case oc:n.depthFunc(n.GEQUAL);break;case ac:n.depthFunc(n.GREATER);break;case lc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=Oe}},setLocked:function(Oe){U=Oe},setClear:function(Oe){De!==Oe&&(n.clearDepth(Oe),De=Oe)},reset:function(){U=!1,ee=null,ae=null,De=null}}}function i(){let U=!1,Ce=null,ee=null,ae=null,De=null,Oe=null,dt=null,Bt=null,Wt=null;return{setTest:function(Mt){U||(Mt?ge(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(Mt){Ce!==Mt&&!U&&(n.stencilMask(Mt),Ce=Mt)},setFunc:function(Mt,Jt,Sn){(ee!==Mt||ae!==Jt||De!==Sn)&&(n.stencilFunc(Mt,Jt,Sn),ee=Mt,ae=Jt,De=Sn)},setOp:function(Mt,Jt,Sn){(Oe!==Mt||dt!==Jt||Bt!==Sn)&&(n.stencilOp(Mt,Jt,Sn),Oe=Mt,dt=Jt,Bt=Sn)},setLocked:function(Mt){U=Mt},setClear:function(Mt){Wt!==Mt&&(n.clearStencil(Mt),Wt=Mt)},reset:function(){U=!1,Ce=null,ee=null,ae=null,De=null,Oe=null,dt=null,Bt=null,Wt=null}}}let r=new e,s=new t,o=new i,a=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,d=[],f=null,g=!1,x=null,p=null,m=null,w=null,M=null,E=null,N=null,C=new St(0,0,0),R=0,F=!1,Y=null,_=null,b=null,k=null,z=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,G=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(ne)[1]),K=G>=1):ne.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),K=G>=2);let te=null,Ae={},Me=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),de=new Vt().fromArray(Me),he=new Vt().fromArray(W);function X(U,Ce,ee,ae){let De=new Uint8Array(4),Oe=n.createTexture();n.bindTexture(U,Oe),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let dt=0;dt<ee;dt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(Ce,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(Ce+dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return Oe}let ie={};ie[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),s.setFunc(gs),Pe(!1),Qe(Rh),ge(n.CULL_FACE),L(ar);function ge(U){c[U]!==!0&&(n.enable(U),c[U]=!0)}function ye(U){c[U]!==!1&&(n.disable(U),c[U]=!1)}function Fe(U,Ce){return u[U]!==Ce?(n.bindFramebuffer(U,Ce),u[U]=Ce,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ce),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Se(U,Ce){let ee=d,ae=!1;if(U){ee=h.get(Ce),ee===void 0&&(ee=[],h.set(Ce,ee));let De=U.textures;if(ee.length!==De.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let Oe=0,dt=De.length;Oe<dt;Oe++)ee[Oe]=n.COLOR_ATTACHMENT0+Oe;ee.length=De.length,ae=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ee)}function Ie(U){return f!==U?(n.useProgram(U),f=U,!0):!1}let Ge={[Dr]:n.FUNC_ADD,[Fm]:n.FUNC_SUBTRACT,[Om]:n.FUNC_REVERSE_SUBTRACT};Ge[Bm]=n.MIN,Ge[km]=n.MAX;let _e={[zm]:n.ZERO,[Vm]:n.ONE,[Hm]:n.SRC_COLOR,[ec]:n.SRC_ALPHA,[$m]:n.SRC_ALPHA_SATURATE,[qm]:n.DST_COLOR,[Wm]:n.DST_ALPHA,[Gm]:n.ONE_MINUS_SRC_COLOR,[tc]:n.ONE_MINUS_SRC_ALPHA,[Ym]:n.ONE_MINUS_DST_COLOR,[Xm]:n.ONE_MINUS_DST_ALPHA,[jm]:n.CONSTANT_COLOR,[Zm]:n.ONE_MINUS_CONSTANT_COLOR,[Jm]:n.CONSTANT_ALPHA,[Km]:n.ONE_MINUS_CONSTANT_ALPHA};function L(U,Ce,ee,ae,De,Oe,dt,Bt,Wt,Mt){if(U===ar){g===!0&&(ye(n.BLEND),g=!1);return}if(g===!1&&(ge(n.BLEND),g=!0),U!==Nm){if(U!==x||Mt!==F){if((p!==Dr||M!==Dr)&&(n.blendEquation(n.FUNC_ADD),p=Dr,M=Dr),Mt)switch(U){case ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ph:n.blendFunc(n.ONE,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ph:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}m=null,w=null,E=null,N=null,C.set(0,0,0),R=0,x=U,F=Mt}return}De=De||Ce,Oe=Oe||ee,dt=dt||ae,(Ce!==p||De!==M)&&(n.blendEquationSeparate(Ge[Ce],Ge[De]),p=Ce,M=De),(ee!==m||ae!==w||Oe!==E||dt!==N)&&(n.blendFuncSeparate(_e[ee],_e[ae],_e[Oe],_e[dt]),m=ee,w=ae,E=Oe,N=dt),(Bt.equals(C)===!1||Wt!==R)&&(n.blendColor(Bt.r,Bt.g,Bt.b,Wt),C.copy(Bt),R=Wt),x=U,F=!1}function et(U,Ce){U.side===Dn?ye(n.CULL_FACE):ge(n.CULL_FACE);let ee=U.side===Tn;Ce&&(ee=!ee),Pe(ee),U.blending===ds&&U.transparent===!1?L(ar):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),r.setMask(U.colorWrite);let ae=U.stencilWrite;o.setTest(ae),ae&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),nt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(U){Y!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),Y=U)}function Qe(U){U!==Lm?(ge(n.CULL_FACE),U!==_&&(U===Rh?n.cullFace(n.BACK):U===Dm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),_=U}function Xe(U){U!==b&&(K&&n.lineWidth(U),b=U)}function nt(U,Ce,ee){U?(ge(n.POLYGON_OFFSET_FILL),(k!==Ce||z!==ee)&&(n.polygonOffset(Ce,ee),k=Ce,z=ee)):ye(n.POLYGON_OFFSET_FILL)}function Ze(U){U?ge(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function I(U){U===void 0&&(U=n.TEXTURE0+H-1),te!==U&&(n.activeTexture(U),te=U)}function S(U,Ce,ee){ee===void 0&&(te===null?ee=n.TEXTURE0+H-1:ee=te);let ae=Ae[ee];ae===void 0&&(ae={type:void 0,texture:void 0},Ae[ee]=ae),(ae.type!==U||ae.texture!==Ce)&&(te!==ee&&(n.activeTexture(ee),te=ee),n.bindTexture(U,Ce||ie[U]),ae.type=U,ae.texture=Ce)}function re(){let U=Ae[te];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function fe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ve(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(U){de.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),de.copy(U))}function Be(U){he.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),he.copy(U))}function mt(U,Ce){let ee=l.get(Ce);ee===void 0&&(ee=new WeakMap,l.set(Ce,ee));let ae=ee.get(U);ae===void 0&&(ae=n.getUniformBlockIndex(Ce,U.name),ee.set(U,ae))}function ue(U,Ce){let ae=l.get(Ce).get(U);a.get(Ce)!==ae&&(n.uniformBlockBinding(Ce,ae,U.__bindingPointIndex),a.set(Ce,ae))}function He(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},te=null,Ae={},u={},h=new WeakMap,d=[],f=null,g=!1,x=null,p=null,m=null,w=null,M=null,E=null,N=null,C=new St(0,0,0),R=0,F=!1,Y=null,_=null,b=null,k=null,z=null,de.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ge,disable:ye,bindFramebuffer:Fe,drawBuffers:Se,useProgram:Ie,setBlending:L,setMaterial:et,setFlipSided:Pe,setCullFace:Qe,setLineWidth:Xe,setPolygonOffset:nt,setScissorTest:Ze,activeTexture:I,bindTexture:S,unbindTexture:re,compressedTexImage2D:fe,compressedTexImage3D:ve,texImage2D:Ve,texImage3D:ct,updateUBOMapping:mt,uniformBlockBinding:ue,texStorage2D:lt,texStorage3D:be,texSubImage2D:pe,texSubImage3D:qe,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ue,scissor:at,viewport:Be,reset:He}}function wd(n,e,t,i){let r=l_(i);switch(t){case zd:return n*e;case Hd:return n*e;case Gd:return n*e*2;case Wd:return n*e/r.components*r.byteLength;case Mu:return n*e/r.components*r.byteLength;case Xd:return n*e*2/r.components*r.byteLength;case bu:return n*e*2/r.components*r.byteLength;case Vd:return n*e*3/r.components*r.byteLength;case ci:return n*e*4/r.components*r.byteLength;case Su:return n*e*4/r.components*r.byteLength;case ua:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case da:case fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(n,16)*Math.max(e,8)/4;case fc:case mc:return Math.max(n,8)*Math.max(e,8)/2;case vc:case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pa:case Uc:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qd:case Fc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Oc:case Bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l_(n){switch(n){case ki:case Od:return{byteLength:1,components:1};case co:case Bd:case yo:return{byteLength:2,components:1};case xu:case _u:return{byteLength:2,components:4};case Fr:case yu:case Oi:return{byteLength:4,components:1};case kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function c_(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return f?new OffscreenCanvas(I,S):Ma("canvas")}function x(I,S,re){let fe=1,ve=Ze(I);if((ve.width>re||ve.height>re)&&(fe=re/Math.max(ve.width,ve.height)),fe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pe=Math.floor(fe*ve.width),qe=Math.floor(fe*ve.height);h===void 0&&(h=g(pe,qe));let Te=S?g(pe,qe):h;return Te.width=pe,Te.height=qe,Te.getContext("2d").drawImage(I,0,0,pe,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+pe+"x"+qe+")."),Te}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),I;return I}function p(I){return I.generateMipmaps&&I.minFilter!==Qn&&I.minFilter!==li}function m(I){n.generateMipmap(I)}function w(I,S,re,fe,ve=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pe=S;if(S===n.RED&&(re===n.FLOAT&&(pe=n.R32F),re===n.HALF_FLOAT&&(pe=n.R16F),re===n.UNSIGNED_BYTE&&(pe=n.R8)),S===n.RED_INTEGER&&(re===n.UNSIGNED_BYTE&&(pe=n.R8UI),re===n.UNSIGNED_SHORT&&(pe=n.R16UI),re===n.UNSIGNED_INT&&(pe=n.R32UI),re===n.BYTE&&(pe=n.R8I),re===n.SHORT&&(pe=n.R16I),re===n.INT&&(pe=n.R32I)),S===n.RG&&(re===n.FLOAT&&(pe=n.RG32F),re===n.HALF_FLOAT&&(pe=n.RG16F),re===n.UNSIGNED_BYTE&&(pe=n.RG8)),S===n.RG_INTEGER&&(re===n.UNSIGNED_BYTE&&(pe=n.RG8UI),re===n.UNSIGNED_SHORT&&(pe=n.RG16UI),re===n.UNSIGNED_INT&&(pe=n.RG32UI),re===n.BYTE&&(pe=n.RG8I),re===n.SHORT&&(pe=n.RG16I),re===n.INT&&(pe=n.RG32I)),S===n.RGB_INTEGER&&(re===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),re===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),re===n.UNSIGNED_INT&&(pe=n.RGB32UI),re===n.BYTE&&(pe=n.RGB8I),re===n.SHORT&&(pe=n.RGB16I),re===n.INT&&(pe=n.RGB32I)),S===n.RGBA_INTEGER&&(re===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),re===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),re===n.UNSIGNED_INT&&(pe=n.RGBA32UI),re===n.BYTE&&(pe=n.RGBA8I),re===n.SHORT&&(pe=n.RGBA16I),re===n.INT&&(pe=n.RGBA32I)),S===n.RGB&&re===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),S===n.RGBA){let qe=ve?va:Ft.getTransfer(fe);re===n.FLOAT&&(pe=n.RGBA32F),re===n.HALF_FLOAT&&(pe=n.RGBA16F),re===n.UNSIGNED_BYTE&&(pe=qe===$t?n.SRGB8_ALPHA8:n.RGBA8),re===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),re===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function M(I,S){let re;return I?S===null||S===Fr||S===xs?re=n.DEPTH24_STENCIL8:S===Oi?re=n.DEPTH32F_STENCIL8:S===co&&(re=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Fr||S===xs?re=n.DEPTH_COMPONENT24:S===Oi?re=n.DEPTH_COMPONENT32F:S===co&&(re=n.DEPTH_COMPONENT16),re}function E(I,S){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Qn&&I.minFilter!==li?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function N(I){let S=I.target;S.removeEventListener("dispose",N),R(S),S.isVideoTexture&&u.delete(S)}function C(I){let S=I.target;S.removeEventListener("dispose",C),Y(S)}function R(I){let S=i.get(I);if(S.__webglInit===void 0)return;let re=I.source,fe=d.get(re);if(fe){let ve=fe[S.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&F(I),Object.keys(fe).length===0&&d.delete(re)}i.remove(I)}function F(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let re=I.source,fe=d.get(re);delete fe[S.__cacheKey],o.memory.textures--}function Y(I){let S=i.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(S.__webglFramebuffer[fe]))for(let ve=0;ve<S.__webglFramebuffer[fe].length;ve++)n.deleteFramebuffer(S.__webglFramebuffer[fe][ve]);else n.deleteFramebuffer(S.__webglFramebuffer[fe]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[fe])}else{if(Array.isArray(S.__webglFramebuffer))for(let fe=0;fe<S.__webglFramebuffer.length;fe++)n.deleteFramebuffer(S.__webglFramebuffer[fe]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let fe=0;fe<S.__webglColorRenderbuffer.length;fe++)S.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[fe]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=I.textures;for(let fe=0,ve=re.length;fe<ve;fe++){let pe=i.get(re[fe]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(re[fe])}i.remove(I)}let _=0;function b(){_=0}function k(){let I=_;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),_+=1,I}function z(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function H(I,S){let re=i.get(I);if(I.isVideoTexture&&Xe(I),I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){let fe=I.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(re,I,S);return}}t.bindTexture(n.TEXTURE_2D,re.__webglTexture,n.TEXTURE0+S)}function K(I,S){let re=i.get(I);if(I.version>0&&re.__version!==I.version){he(re,I,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,re.__webglTexture,n.TEXTURE0+S)}function G(I,S){let re=i.get(I);if(I.version>0&&re.__version!==I.version){he(re,I,S);return}t.bindTexture(n.TEXTURE_3D,re.__webglTexture,n.TEXTURE0+S)}function ne(I,S){let re=i.get(I);if(I.version>0&&re.__version!==I.version){X(re,I,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture,n.TEXTURE0+S)}let te={[hc]:n.REPEAT,[Fi]:n.CLAMP_TO_EDGE,[dc]:n.MIRRORED_REPEAT},Ae={[Qn]:n.NEAREST,[ag]:n.NEAREST_MIPMAP_NEAREST,[ko]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[_l]:n.LINEAR_MIPMAP_NEAREST,[Nr]:n.LINEAR_MIPMAP_LINEAR},Me={[hg]:n.NEVER,[vg]:n.ALWAYS,[dg]:n.LESS,[$d]:n.LEQUAL,[fg]:n.EQUAL,[gg]:n.GEQUAL,[pg]:n.GREATER,[mg]:n.NOTEQUAL};function W(I,S){if(S.type===Oi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===li||S.magFilter===_l||S.magFilter===ko||S.magFilter===Nr||S.minFilter===li||S.minFilter===_l||S.minFilter===ko||S.minFilter===Nr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,te[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,te[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,te[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Ae[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Ae[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Me[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qn||S.minFilter!==ko&&S.minFilter!==Nr||S.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function de(I,S){let re=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",N));let fe=S.source,ve=d.get(fe);ve===void 0&&(ve={},d.set(fe,ve));let pe=z(S);if(pe!==I.__cacheKey){ve[pe]===void 0&&(ve[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,re=!0),ve[pe].usedTimes++;let qe=ve[I.__cacheKey];qe!==void 0&&(ve[I.__cacheKey].usedTimes--,qe.usedTimes===0&&F(S)),I.__cacheKey=pe,I.__webglTexture=ve[pe].texture}return re}function he(I,S,re){let fe=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(fe=n.TEXTURE_3D);let ve=de(I,S),pe=S.source;t.bindTexture(fe,I.__webglTexture,n.TEXTURE0+re);let qe=i.get(pe);if(pe.version!==qe.__version||ve===!0){t.activeTexture(n.TEXTURE0+re);let Te=Ft.getPrimaries(Ft.workingColorSpace),Ue=S.colorSpace===or?null:Ft.getPrimaries(S.colorSpace),lt=S.colorSpace===or||Te===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let be=x(S.image,!1,r.maxTextureSize);be=nt(S,be);let Ve=s.convert(S.format,S.colorSpace),ct=s.convert(S.type),at=w(S.internalFormat,Ve,ct,S.colorSpace,S.isVideoTexture);W(fe,S);let Be,mt=S.mipmaps,ue=S.isVideoTexture!==!0,He=qe.__version===void 0||ve===!0,U=pe.dataReady,Ce=E(S,be);if(S.isDepthTexture)at=M(S.format===_s,S.type),He&&(ue?t.texStorage2D(n.TEXTURE_2D,1,at,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,at,be.width,be.height,0,Ve,ct,null));else if(S.isDataTexture)if(mt.length>0){ue&&He&&t.texStorage2D(n.TEXTURE_2D,Ce,at,mt[0].width,mt[0].height);for(let ee=0,ae=mt.length;ee<ae;ee++)Be=mt[ee],ue?U&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Be.width,Be.height,Ve,ct,Be.data):t.texImage2D(n.TEXTURE_2D,ee,at,Be.width,Be.height,0,Ve,ct,Be.data);S.generateMipmaps=!1}else ue?(He&&t.texStorage2D(n.TEXTURE_2D,Ce,at,be.width,be.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,Ve,ct,be.data)):t.texImage2D(n.TEXTURE_2D,0,at,be.width,be.height,0,Ve,ct,be.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ue&&He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,at,mt[0].width,mt[0].height,be.depth);for(let ee=0,ae=mt.length;ee<ae;ee++)if(Be=mt[ee],S.format!==ci)if(Ve!==null)if(ue){if(U)if(S.layerUpdates.size>0){let De=wd(Be.width,Be.height,S.format,S.type);for(let Oe of S.layerUpdates){let dt=Be.data.subarray(Oe*De/Be.data.BYTES_PER_ELEMENT,(Oe+1)*De/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Oe,Be.width,Be.height,1,Ve,dt,0,0)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,Be.width,Be.height,be.depth,Ve,Be.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,at,Be.width,Be.height,be.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,Be.width,Be.height,be.depth,Ve,ct,Be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,at,Be.width,Be.height,be.depth,0,Ve,ct,Be.data)}else{ue&&He&&t.texStorage2D(n.TEXTURE_2D,Ce,at,mt[0].width,mt[0].height);for(let ee=0,ae=mt.length;ee<ae;ee++)Be=mt[ee],S.format!==ci?Ve!==null?ue?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,Be.width,Be.height,Ve,Be.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,at,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?U&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Be.width,Be.height,Ve,ct,Be.data):t.texImage2D(n.TEXTURE_2D,ee,at,Be.width,Be.height,0,Ve,ct,Be.data)}else if(S.isDataArrayTexture)if(ue){if(He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,at,be.width,be.height,be.depth),U)if(S.layerUpdates.size>0){let ee=wd(be.width,be.height,S.format,S.type);for(let ae of S.layerUpdates){let De=be.data.subarray(ae*ee/be.data.BYTES_PER_ELEMENT,(ae+1)*ee/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,be.width,be.height,1,Ve,ct,De)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ve,ct,be.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,at,be.width,be.height,be.depth,0,Ve,ct,be.data);else if(S.isData3DTexture)ue?(He&&t.texStorage3D(n.TEXTURE_3D,Ce,at,be.width,be.height,be.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ve,ct,be.data)):t.texImage3D(n.TEXTURE_3D,0,at,be.width,be.height,be.depth,0,Ve,ct,be.data);else if(S.isFramebufferTexture){if(He)if(ue)t.texStorage2D(n.TEXTURE_2D,Ce,at,be.width,be.height);else{let ee=be.width,ae=be.height;for(let De=0;De<Ce;De++)t.texImage2D(n.TEXTURE_2D,De,at,ee,ae,0,Ve,ct,null),ee>>=1,ae>>=1}}else if(mt.length>0){if(ue&&He){let ee=Ze(mt[0]);t.texStorage2D(n.TEXTURE_2D,Ce,at,ee.width,ee.height)}for(let ee=0,ae=mt.length;ee<ae;ee++)Be=mt[ee],ue?U&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Ve,ct,Be):t.texImage2D(n.TEXTURE_2D,ee,at,Ve,ct,Be);S.generateMipmaps=!1}else if(ue){if(He){let ee=Ze(be);t.texStorage2D(n.TEXTURE_2D,Ce,at,ee.width,ee.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ve,ct,be)}else t.texImage2D(n.TEXTURE_2D,0,at,Ve,ct,be);p(S)&&m(fe),qe.__version=pe.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function X(I,S,re){if(S.image.length!==6)return;let fe=de(I,S),ve=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+re);let pe=i.get(ve);if(ve.version!==pe.__version||fe===!0){t.activeTexture(n.TEXTURE0+re);let qe=Ft.getPrimaries(Ft.workingColorSpace),Te=S.colorSpace===or?null:Ft.getPrimaries(S.colorSpace),Ue=S.colorSpace===or||qe===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let lt=S.isCompressedTexture||S.image[0].isCompressedTexture,be=S.image[0]&&S.image[0].isDataTexture,Ve=[];for(let ae=0;ae<6;ae++)!lt&&!be?Ve[ae]=x(S.image[ae],!0,r.maxCubemapSize):Ve[ae]=be?S.image[ae].image:S.image[ae],Ve[ae]=nt(S,Ve[ae]);let ct=Ve[0],at=s.convert(S.format,S.colorSpace),Be=s.convert(S.type),mt=w(S.internalFormat,at,Be,S.colorSpace),ue=S.isVideoTexture!==!0,He=pe.__version===void 0||fe===!0,U=ve.dataReady,Ce=E(S,ct);W(n.TEXTURE_CUBE_MAP,S);let ee;if(lt){ue&&He&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,mt,ct.width,ct.height);for(let ae=0;ae<6;ae++){ee=Ve[ae].mipmaps;for(let De=0;De<ee.length;De++){let Oe=ee[De];S.format!==ci?at!==null?ue?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Oe.width,Oe.height,at,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,mt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Oe.width,Oe.height,at,Be,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,mt,Oe.width,Oe.height,0,at,Be,Oe.data)}}}else{if(ee=S.mipmaps,ue&&He){ee.length>0&&Ce++;let ae=Ze(Ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,mt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(be){ue?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ve[ae].width,Ve[ae].height,at,Be,Ve[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,mt,Ve[ae].width,Ve[ae].height,0,at,Be,Ve[ae].data);for(let De=0;De<ee.length;De++){let dt=ee[De].image[ae].image;ue?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,dt.width,dt.height,at,Be,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,mt,dt.width,dt.height,0,at,Be,dt.data)}}else{ue?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,at,Be,Ve[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,mt,at,Be,Ve[ae]);for(let De=0;De<ee.length;De++){let Oe=ee[De];ue?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,at,Be,Oe.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,mt,at,Be,Oe.image[ae])}}}p(S)&&m(n.TEXTURE_CUBE_MAP),pe.__version=ve.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ie(I,S,re,fe,ve,pe){let qe=s.convert(re.format,re.colorSpace),Te=s.convert(re.type),Ue=w(re.internalFormat,qe,Te,re.colorSpace);if(!i.get(S).__hasExternalTextures){let be=Math.max(1,S.width>>pe),Ve=Math.max(1,S.height>>pe);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,pe,Ue,be,Ve,S.depth,0,qe,Te,null):t.texImage2D(ve,pe,Ue,be,Ve,0,qe,Te,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Qe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ve,i.get(re).__webglTexture,0,Pe(S)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,ve,i.get(re).__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(I,S,re){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let fe=S.depthTexture,ve=fe&&fe.isDepthTexture?fe.type:null,pe=M(S.stencilBuffer,ve),qe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=Pe(S);Qe(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,pe,S.width,S.height):re?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,pe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pe,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,qe,n.RENDERBUFFER,I)}else{let fe=S.textures;for(let ve=0;ve<fe.length;ve++){let pe=fe[ve],qe=s.convert(pe.format,pe.colorSpace),Te=s.convert(pe.type),Ue=w(pe.internalFormat,qe,Te,pe.colorSpace),lt=Pe(S);re&&Qe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,Ue,S.width,S.height):Qe(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,Ue,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let fe=i.get(S.depthTexture).__webglTexture,ve=Pe(S);if(S.depthTexture.format===fs)Qe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0);else if(S.depthTexture.format===_s)Qe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function Fe(I){let S=i.get(I),re=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let fe=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),fe){let ve=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,fe.removeEventListener("dispose",ve)};fe.addEventListener("dispose",ve),S.__depthDisposeCallback=ve}S.__boundDepthTexture=fe}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");ye(S.__webglFramebuffer,I)}else if(re){S.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[fe]),S.__webglDepthbuffer[fe]===void 0)S.__webglDepthbuffer[fe]=n.createRenderbuffer(),ge(S.__webglDepthbuffer[fe],I,!1);else{let ve=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ge(S.__webglDepthbuffer,I,!1);else{let fe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(I,S,re){let fe=i.get(I);S!==void 0&&ie(fe.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),re!==void 0&&Fe(I)}function Ie(I){let S=I.texture,re=i.get(I),fe=i.get(S);I.addEventListener("dispose",C);let ve=I.textures,pe=I.isWebGLCubeRenderTarget===!0,qe=ve.length>1;if(qe||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=S.version,o.memory.textures++),pe){re.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(S.mipmaps&&S.mipmaps.length>0){re.__webglFramebuffer[Te]=[];for(let Ue=0;Ue<S.mipmaps.length;Ue++)re.__webglFramebuffer[Te][Ue]=n.createFramebuffer()}else re.__webglFramebuffer[Te]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){re.__webglFramebuffer=[];for(let Te=0;Te<S.mipmaps.length;Te++)re.__webglFramebuffer[Te]=n.createFramebuffer()}else re.__webglFramebuffer=n.createFramebuffer();if(qe)for(let Te=0,Ue=ve.length;Te<Ue;Te++){let lt=i.get(ve[Te]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Qe(I)===!1){re.__webglMultisampledFramebuffer=n.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Te=0;Te<ve.length;Te++){let Ue=ve[Te];re.__webglColorRenderbuffer[Te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,re.__webglColorRenderbuffer[Te]);let lt=s.convert(Ue.format,Ue.colorSpace),be=s.convert(Ue.type),Ve=w(Ue.internalFormat,lt,be,Ue.colorSpace,I.isXRRenderTarget===!0),ct=Pe(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,Ve,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,re.__webglColorRenderbuffer[Te])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(re.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(re.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),W(n.TEXTURE_CUBE_MAP,S);for(let Te=0;Te<6;Te++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ue=0;Ue<S.mipmaps.length;Ue++)ie(re.__webglFramebuffer[Te][Ue],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ue);else ie(re.__webglFramebuffer[Te],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);p(S)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let Te=0,Ue=ve.length;Te<Ue;Te++){let lt=ve[Te],be=i.get(lt);t.bindTexture(n.TEXTURE_2D,be.__webglTexture),W(n.TEXTURE_2D,lt),ie(re.__webglFramebuffer,I,lt,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,0),p(lt)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Te=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Te=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,fe.__webglTexture),W(Te,S),S.mipmaps&&S.mipmaps.length>0)for(let Ue=0;Ue<S.mipmaps.length;Ue++)ie(re.__webglFramebuffer[Ue],I,S,n.COLOR_ATTACHMENT0,Te,Ue);else ie(re.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,Te,0);p(S)&&m(Te),t.unbindTexture()}I.depthBuffer&&Fe(I)}function Ge(I){let S=I.textures;for(let re=0,fe=S.length;re<fe;re++){let ve=S[re];if(p(ve)){let pe=I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,qe=i.get(ve).__webglTexture;t.bindTexture(pe,qe),m(pe),t.unbindTexture()}}}let _e=[],L=[];function et(I){if(I.samples>0){if(Qe(I)===!1){let S=I.textures,re=I.width,fe=I.height,ve=n.COLOR_BUFFER_BIT,pe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,qe=i.get(I),Te=S.length>1;if(Te)for(let Ue=0;Ue<S.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let Ue=0;Ue<S.length;Ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),Te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,qe.__webglColorRenderbuffer[Ue]);let lt=i.get(S[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,re,fe,0,0,re,fe,ve,n.NEAREST),l===!0&&(_e.length=0,L.length=0,_e.push(n.COLOR_ATTACHMENT0+Ue),I.depthBuffer&&I.resolveDepthBuffer===!1&&(_e.push(pe),L.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Te)for(let Ue=0;Ue<S.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,qe.__webglColorRenderbuffer[Ue]);let lt=i.get(S[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,lt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Pe(I){return Math.min(r.maxSamples,I.samples)}function Qe(I){let S=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Xe(I){let S=o.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function nt(I,S){let re=I.colorSpace,fe=I.format,ve=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||re!==fr&&re!==or&&(Ft.getTransfer(re)===$t?(fe!==ci||ve!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),S}function Ze(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=b,this.setTexture2D=H,this.setTexture2DArray=K,this.setTexture3D=G,this.setTextureCube=ne,this.rebindTextures=Se,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Qe}function u_(n,e){function t(i,r=or){let s,o=Ft.getTransfer(r);if(i===ki)return n.UNSIGNED_BYTE;if(i===xu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_u)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Od)return n.BYTE;if(i===Bd)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===yu)return n.INT;if(i===Fr)return n.UNSIGNED_INT;if(i===Oi)return n.FLOAT;if(i===yo)return n.HALF_FLOAT;if(i===zd)return n.ALPHA;if(i===Vd)return n.RGB;if(i===ci)return n.RGBA;if(i===Hd)return n.LUMINANCE;if(i===Gd)return n.LUMINANCE_ALPHA;if(i===fs)return n.DEPTH_COMPONENT;if(i===_s)return n.DEPTH_STENCIL;if(i===Wd)return n.RED;if(i===Mu)return n.RED_INTEGER;if(i===Xd)return n.RG;if(i===bu)return n.RG_INTEGER;if(i===Su)return n.RGBA_INTEGER;if(i===ua||i===ha||i===da||i===fa)if(o===$t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===pc||i===mc||i===gc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vc||i===yc||i===xc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vc||i===yc)return o===$t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_c||i===Mc||i===bc||i===Sc||i===wc||i===Ec||i===Ac||i===Tc||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_c)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ec)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ac)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ic)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pa||i===Uc||i===Nc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===pa)return o===$t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qd||i===Fc||i===Oc||i===Bc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===pa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Fc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var eu=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},vi=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},h_={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f_=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new $n,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xi({vertexShader:d_,fragmentShader:f_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends ur{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=new tu,p=t.getContextAttributes(),m=null,w=null,M=[],E=[],N=new Tt,C=null,R=new Bn;R.layers.enable(1),R.viewport=new Vt;let F=new Bn;F.layers.enable(2),F.viewport=new Vt;let Y=[R,F],_=new eu;_.layers.enable(1),_.layers.enable(2);let b=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ie=M[X];return ie===void 0&&(ie=new lo,M[X]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(X){let ie=M[X];return ie===void 0&&(ie=new lo,M[X]=ie),ie.getGripSpace()},this.getHand=function(X){let ie=M[X];return ie===void 0&&(ie=new lo,M[X]=ie),ie.getHandSpace()};function z(X){let ie=E.indexOf(X.inputSource);if(ie===-1)return;let ge=M[ie];ge!==void 0&&(ge.update(X.inputSource,X.frame,c||o),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",K);for(let X=0;X<M.length;X++){let ie=E[X];ie!==null&&(E[X]=null,M[X].disconnect(ie))}b=null,k=null,x.reset(),e.setRenderTarget(m),f=null,d=null,h=null,r=null,w=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",H),r.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(N),r.renderState.layers===void 0){let ie={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new zi(f.framebufferWidth,f.framebufferHeight,{format:ci,type:ki,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ie=null,ge=null,ye=null;p.depth&&(ye=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=p.stencil?_s:fs,ge=p.stencil?xs:Fr);let Fe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(Fe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new zi(d.textureWidth,d.textureHeight,{format:ci,type:ki,depthTexture:new Ca(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(X){for(let ie=0;ie<X.removed.length;ie++){let ge=X.removed[ie],ye=E.indexOf(ge);ye>=0&&(E[ye]=null,M[ye].disconnect(ge))}for(let ie=0;ie<X.added.length;ie++){let ge=X.added[ie],ye=E.indexOf(ge);if(ye===-1){for(let Se=0;Se<M.length;Se++)if(Se>=E.length){E.push(ge),ye=Se;break}else if(E[Se]===null){E[Se]=ge,ye=Se;break}if(ye===-1)break}let Fe=M[ye];Fe&&Fe.connect(ge)}}let G=new q,ne=new q;function te(X,ie,ge){G.setFromMatrixPosition(ie.matrixWorld),ne.setFromMatrixPosition(ge.matrixWorld);let ye=G.distanceTo(ne),Fe=ie.projectionMatrix.elements,Se=ge.projectionMatrix.elements,Ie=Fe[14]/(Fe[10]-1),Ge=Fe[14]/(Fe[10]+1),_e=(Fe[9]+1)/Fe[5],L=(Fe[9]-1)/Fe[5],et=(Fe[8]-1)/Fe[0],Pe=(Se[8]+1)/Se[0],Qe=Ie*et,Xe=Ie*Pe,nt=ye/(-et+Pe),Ze=nt*-et;if(ie.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ze),X.translateZ(nt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Fe[10]===-1)X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let I=Ie+nt,S=Ge+nt,re=Qe-Ze,fe=Xe+(ye-Ze),ve=_e*Ge/S*I,pe=L*Ge/S*I;X.projectionMatrix.makePerspective(re,fe,ve,pe,I,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Ae(X,ie){ie===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ie.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let ie=X.near,ge=X.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(ge=x.depthFar)),_.near=F.near=R.near=ie,_.far=F.far=R.far=ge,(b!==_.near||k!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,k=_.far);let ye=X.parent,Fe=_.cameras;Ae(_,ye);for(let Se=0;Se<Fe.length;Se++)Ae(Fe[Se],ye);Fe.length===2?te(_,R,F):_.projectionMatrix.copy(R.projectionMatrix),Me(X,_,ye)};function Me(X,ie,ge){ge===null?X.matrix.copy(ie.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(ie.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=zc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let W=null;function de(X,ie){if(u=ie.getViewerPose(c||o),g=ie,u!==null){let ge=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let ye=!1;ge.length!==_.cameras.length&&(_.cameras.length=0,ye=!0);for(let Se=0;Se<ge.length;Se++){let Ie=ge[Se],Ge=null;if(f!==null)Ge=f.getViewport(Ie);else{let L=h.getViewSubImage(d,Ie);Ge=L.viewport,Se===0&&(e.setRenderTargetTextures(w,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(w))}let _e=Y[Se];_e===void 0&&(_e=new Bn,_e.layers.enable(Se),_e.viewport=new Vt,Y[Se]=_e),_e.matrix.fromArray(Ie.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Ie.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Se===0&&(_.matrix.copy(_e.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ye===!0&&_.cameras.push(_e)}let Fe=r.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){let Se=h.getDepthInformation(ge[0]);Se&&Se.isValid&&Se.texture&&x.init(e,Se,r.renderState)}}for(let ge=0;ge<M.length;ge++){let ye=E[ge],Fe=M[ge];ye!==null&&Fe!==void 0&&Fe.update(ye,ie,c||o)}W&&W(X,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}let he=new Kd;he.setAnimationLoop(de),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}},Ir=new yi,p_=new qt;function m_(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Jd(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,w,M,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,E)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,w,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=e.get(m),M=w.envMap,E=w.envMapRotation;M&&(p.envMap.value=M,Ir.copy(E),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),p.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(Ir)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let w=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function g_(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let E=M.program;i.uniformBlockBinding(w,E)}function c(w,M){let E=r[w.id];E===void 0&&(g(w),E=u(w),r[w.id]=E,w.addEventListener("dispose",p));let N=M.program;i.updateUBOMapping(w,N);let C=e.render.frame;s[w.id]!==C&&(d(w),s[w.id]=C)}function u(w){let M=h();w.__bindingPointIndex=M;let E=n.createBuffer(),N=w.__size,C=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,N,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,E),E}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let M=r[w.id],E=w.uniforms,N=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let C=0,R=E.length;C<R;C++){let F=Array.isArray(E[C])?E[C]:[E[C]];for(let Y=0,_=F.length;Y<_;Y++){let b=F[Y];if(f(b,C,Y,N)===!0){let k=b.__offset,z=Array.isArray(b.value)?b.value:[b.value],H=0;for(let K=0;K<z.length;K++){let G=z[K],ne=x(G);typeof G=="number"||typeof G=="boolean"?(b.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,k+H,b.__data)):G.isMatrix3?(b.__data[0]=G.elements[0],b.__data[1]=G.elements[1],b.__data[2]=G.elements[2],b.__data[3]=0,b.__data[4]=G.elements[3],b.__data[5]=G.elements[4],b.__data[6]=G.elements[5],b.__data[7]=0,b.__data[8]=G.elements[6],b.__data[9]=G.elements[7],b.__data[10]=G.elements[8],b.__data[11]=0):(G.toArray(b.__data,H),H+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,M,E,N){let C=w.value,R=M+"_"+E;if(N[R]===void 0)return typeof C=="number"||typeof C=="boolean"?N[R]=C:N[R]=C.clone(),!0;{let F=N[R];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return N[R]=C,!0}else if(F.equals(C)===!1)return F.copy(C),!0}return!1}function g(w){let M=w.uniforms,E=0,N=16;for(let R=0,F=M.length;R<F;R++){let Y=Array.isArray(M[R])?M[R]:[M[R]];for(let _=0,b=Y.length;_<b;_++){let k=Y[_],z=Array.isArray(k.value)?k.value:[k.value];for(let H=0,K=z.length;H<K;H++){let G=z[H],ne=x(G),te=E%N,Ae=te%ne.boundary,Me=te+Ae;E+=Ae,Me!==0&&N-Me<ne.storage&&(E+=N-Me),k.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=E,E+=ne.storage}}}let C=E%N;return C>0&&(E+=N-C),w.__size=E,w.__cache={},this}function x(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function p(w){let M=w.target;M.removeEventListener("dispose",p);let E=o.indexOf(M.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function m(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Ra=class{constructor(e={}){let{canvas:t=xg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yn,this.toneMapping=lr,this.toneMappingExposure=1;let M=this,E=!1,N=0,C=0,R=null,F=-1,Y=null,_=new Vt,b=new Vt,k=null,z=new St(0),H=0,K=t.width,G=t.height,ne=1,te=null,Ae=null,Me=new Vt(0,0,K,G),W=new Vt(0,0,K,G),de=!1,he=new fo,X=!1,ie=!1,ge=new qt,ye=new qt,Fe=new q,Se=new Vt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function _e(){return R===null?ne:1}let L=i;function et(T,$){return t.getContext(T,$)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),L===null){let $="webgl2";if(L=et($,T),L===null)throw et($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Pe,Qe,Xe,nt,Ze,I,S,re,fe,ve,pe,qe,Te,Ue,lt,be,Ve,ct,at,Be,mt,ue,He,U;function Ce(){Pe=new Ly(L),Pe.init(),ue=new u_(L,Pe),Qe=new Ay(L,Pe,e,ue),Xe=new a_(L),Qe.reverseDepthBuffer&&Xe.buffers.depth.setReversed(!0),nt=new Ny(L),Ze=new $x,I=new c_(L,Pe,Xe,Ze,Qe,ue,nt),S=new Cy(M),re=new Iy(M),fe=new Hg(L),He=new wy(L,fe),ve=new Dy(L,fe,nt,He),pe=new Oy(L,ve,fe,nt),at=new Fy(L,Qe,I),be=new Ty(Ze),qe=new Yx(M,S,re,Pe,Qe,He,be),Te=new m_(M,Ze),Ue=new Zx,lt=new n_(Pe),ct=new Sy(M,S,re,Xe,pe,d,l),Ve=new s_(M,pe,Qe),U=new g_(L,nt,Qe,Xe),Be=new Ey(L,Pe,nt),mt=new Uy(L,Pe,nt),nt.programs=qe.programs,M.capabilities=Qe,M.extensions=Pe,M.properties=Ze,M.renderLists=Ue,M.shadowMap=Ve,M.state=Xe,M.info=nt}Ce();let ee=new nu(M,L);this.xr=ee,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=Pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(T){T!==void 0&&(ne=T,this.setSize(K,G,!1))},this.getSize=function(T){return T.set(K,G)},this.setSize=function(T,$,se=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=T,G=$,t.width=Math.floor(T*ne),t.height=Math.floor($*ne),se===!0&&(t.style.width=T+"px",t.style.height=$+"px"),this.setViewport(0,0,T,$)},this.getDrawingBufferSize=function(T){return T.set(K*ne,G*ne).floor()},this.setDrawingBufferSize=function(T,$,se){K=T,G=$,ne=se,t.width=Math.floor(T*se),t.height=Math.floor($*se),this.setViewport(0,0,T,$)},this.getCurrentViewport=function(T){return T.copy(_)},this.getViewport=function(T){return T.copy(Me)},this.setViewport=function(T,$,se,oe){T.isVector4?Me.set(T.x,T.y,T.z,T.w):Me.set(T,$,se,oe),Xe.viewport(_.copy(Me).multiplyScalar(ne).round())},this.getScissor=function(T){return T.copy(W)},this.setScissor=function(T,$,se,oe){T.isVector4?W.set(T.x,T.y,T.z,T.w):W.set(T,$,se,oe),Xe.scissor(b.copy(W).multiplyScalar(ne).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(T){Xe.setScissorTest(de=T)},this.setOpaqueSort=function(T){te=T},this.setTransparentSort=function(T){Ae=T},this.getClearColor=function(T){return T.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(T=!0,$=!0,se=!0){let oe=0;if(T){let J=!1;if(R!==null){let Le=R.texture.format;J=Le===Su||Le===bu||Le===Mu}if(J){let Le=R.texture.type,We=Le===ki||Le===Fr||Le===co||Le===xs||Le===xu||Le===_u,Je=ct.getClearColor(),tt=ct.getClearAlpha(),ut=Je.r,ft=Je.g,rt=Je.b;We?(f[0]=ut,f[1]=ft,f[2]=rt,f[3]=tt,L.clearBufferuiv(L.COLOR,0,f)):(g[0]=ut,g[1]=ft,g[2]=rt,g[3]=tt,L.clearBufferiv(L.COLOR,0,g))}else oe|=L.COLOR_BUFFER_BIT}$&&(oe|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),se&&(oe|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Ue.dispose(),lt.dispose(),Ze.dispose(),S.dispose(),re.dispose(),pe.dispose(),He.dispose(),U.dispose(),qe.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",dn),ee.removeEventListener("sessionend",fi),Zn.stop()};function ae(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=nt.autoReset,$=Ve.enabled,se=Ve.autoUpdate,oe=Ve.needsUpdate,J=Ve.type;Ce(),nt.autoReset=T,Ve.enabled=$,Ve.autoUpdate=se,Ve.needsUpdate=oe,Ve.type=J}function Oe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function dt(T){let $=T.target;$.removeEventListener("dispose",dt),Bt($)}function Bt(T){Wt(T),Ze.remove(T)}function Wt(T){let $=Ze.get(T).programs;$!==void 0&&($.forEach(function(se){qe.releaseProgram(se)}),T.isShaderMaterial&&qe.releaseShaderCache(T))}this.renderBufferDirect=function(T,$,se,oe,J,Le){$===null&&($=Ie);let We=J.isMesh&&J.matrixWorld.determinant()<0,Je=il(T,$,se,oe,J);Xe.setMaterial(oe,We);let tt=se.index,ut=1;if(oe.wireframe===!0){if(tt=ve.getWireframeAttribute(se),tt===void 0)return;ut=2}let ft=se.drawRange,rt=se.attributes.position,Et=ft.start*ut,zt=(ft.start+ft.count)*ut;Le!==null&&(Et=Math.max(Et,Le.start*ut),zt=Math.min(zt,(Le.start+Le.count)*ut)),tt!==null?(Et=Math.max(Et,0),zt=Math.min(zt,tt.count)):rt!=null&&(Et=Math.max(Et,0),zt=Math.min(zt,rt.count));let Ht=zt-Et;if(Ht<0||Ht===1/0)return;He.setup(J,oe,Je,se,tt);let In,Ct=Be;if(tt!==null&&(In=fe.get(tt),Ct=mt,Ct.setIndex(In)),J.isMesh)oe.wireframe===!0?(Xe.setLineWidth(oe.wireframeLinewidth*_e()),Ct.setMode(L.LINES)):Ct.setMode(L.TRIANGLES);else if(J.isLine){let $e=oe.linewidth;$e===void 0&&($e=1),Xe.setLineWidth($e*_e()),J.isLineSegments?Ct.setMode(L.LINES):J.isLineLoop?Ct.setMode(L.LINE_LOOP):Ct.setMode(L.LINE_STRIP)}else J.isPoints?Ct.setMode(L.POINTS):J.isSprite&&Ct.setMode(L.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ct.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))Ct.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let $e=J._multiDrawStarts,an=J._multiDrawCounts,At=J._multiDrawCount,wn=tt?fe.get(tt).bytesPerElement:1,Yi=Ze.get(oe).currentProgram.getUniforms();for(let vn=0;vn<At;vn++)Yi.setValue(L,"_gl_DrawID",vn),Ct.render($e[vn]/wn,an[vn])}else if(J.isInstancedMesh)Ct.renderInstances(Et,Ht,J.count);else if(se.isInstancedBufferGeometry){let $e=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,an=Math.min(se.instanceCount,$e);Ct.renderInstances(Et,Ht,an)}else Ct.render(Et,Ht)};function Mt(T,$,se){T.transparent===!0&&T.side===Dn&&T.forceSinglePass===!1?(T.side=Tn,T.needsUpdate=!0,yr(T,$,se),T.side=cr,T.needsUpdate=!0,yr(T,$,se),T.side=Dn):yr(T,$,se)}this.compile=function(T,$,se=null){se===null&&(se=T),p=lt.get(se),p.init($),w.push(p),se.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),T!==se&&T.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let oe=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Le=J.material;if(Le)if(Array.isArray(Le))for(let We=0;We<Le.length;We++){let Je=Le[We];Mt(Je,se,J),oe.add(Je)}else Mt(Le,se,J),oe.add(Le)}),w.pop(),p=null,oe},this.compileAsync=function(T,$,se=null){let oe=this.compile(T,$,se);return new Promise(J=>{function Le(){if(oe.forEach(function(We){Ze.get(We).currentProgram.isReady()&&oe.delete(We)}),oe.size===0){J(T);return}setTimeout(Le,10)}Pe.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Jt=null;function Sn(T){Jt&&Jt(T)}function dn(){Zn.stop()}function fi(){Zn.start()}let Zn=new Kd;Zn.setAnimationLoop(Sn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(T){Jt=T,ee.setAnimationLoop(T),T===null?Zn.stop():Zn.start()},ee.addEventListener("sessionstart",dn),ee.addEventListener("sessionend",fi),this.render=function(T,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera($),$=ee.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,$,R),p=lt.get(T,w.length),p.init($),w.push(p),ye.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),he.setFromProjectionMatrix(ye),ie=this.localClippingEnabled,X=be.init(this.clippingPlanes,ie),x=Ue.get(T,m.length),x.init(),m.push(x),ee.enabled===!0&&ee.isPresenting===!0){let Le=M.xr.getDepthSensingMesh();Le!==null&&qr(Le,$,-1/0,M.sortObjects)}qr(T,$,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(te,Ae),Ge=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ge&&ct.addToRenderList(x,T),this.info.render.frame++,X===!0&&be.beginShadows();let se=p.state.shadowsArray;Ve.render(se,T,$),X===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=x.opaque,J=x.transmissive;if(p.setupLights(),$.isArrayCamera){let Le=$.cameras;if(J.length>0)for(let We=0,Je=Le.length;We<Je;We++){let tt=Le[We];vr(oe,J,T,tt)}Ge&&ct.render(T);for(let We=0,Je=Le.length;We<Je;We++){let tt=Le[We];wo(x,T,tt,tt.viewport)}}else J.length>0&&vr(oe,J,T,$),Ge&&ct.render(T),wo(x,T,$);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(M,T,$),He.resetDefaultState(),F=-1,Y=null,w.pop(),w.length>0?(p=w[w.length-1],X===!0&&be.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function qr(T,$,se,oe){if(T.visible===!1)return;if(T.layers.test($.layers)){if(T.isGroup)se=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update($);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||he.intersectsSprite(T)){oe&&Se.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ye);let We=pe.update(T),Je=T.material;Je.visible&&x.push(T,We,Je,se,Se.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||he.intersectsObject(T))){let We=pe.update(T),Je=T.material;if(oe&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Se.copy(T.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Se.copy(We.boundingSphere.center)),Se.applyMatrix4(T.matrixWorld).applyMatrix4(ye)),Array.isArray(Je)){let tt=We.groups;for(let ut=0,ft=tt.length;ut<ft;ut++){let rt=tt[ut],Et=Je[rt.materialIndex];Et&&Et.visible&&x.push(T,We,Et,se,Se.z,rt)}}else Je.visible&&x.push(T,We,Je,se,Se.z,null)}}let Le=T.children;for(let We=0,Je=Le.length;We<Je;We++)qr(Le[We],$,se,oe)}function wo(T,$,se,oe){let J=T.opaque,Le=T.transmissive,We=T.transparent;p.setupLightsView(se),X===!0&&be.setGlobalState(M.clippingPlanes,se),oe&&Xe.viewport(_.copy(oe)),J.length>0&&wi(J,$,se),Le.length>0&&wi(Le,$,se),We.length>0&&wi(We,$,se),Xe.buffers.depth.setTest(!0),Xe.buffers.depth.setMask(!0),Xe.buffers.color.setMask(!0),Xe.setPolygonOffset(!1)}function vr(T,$,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new zi(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?yo:ki,minFilter:Nr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));let Le=p.state.transmissionRenderTarget[oe.id],We=oe.viewport||_;Le.setSize(We.z,We.w);let Je=M.getRenderTarget();M.setRenderTarget(Le),M.getClearColor(z),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),Ge&&ct.render(se);let tt=M.toneMapping;M.toneMapping=lr;let ut=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),X===!0&&be.setGlobalState(M.clippingPlanes,oe),wi(T,se,oe),I.updateMultisampleRenderTarget(Le),I.updateRenderTargetMipmap(Le),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let rt=0,Et=$.length;rt<Et;rt++){let zt=$[rt],Ht=zt.object,In=zt.geometry,Ct=zt.material,$e=zt.group;if(Ct.side===Dn&&Ht.layers.test(oe.layers)){let an=Ct.side;Ct.side=Tn,Ct.needsUpdate=!0,zs(Ht,se,oe,In,Ct,$e),Ct.side=an,Ct.needsUpdate=!0,ft=!0}}ft===!0&&(I.updateMultisampleRenderTarget(Le),I.updateRenderTargetMipmap(Le))}M.setRenderTarget(Je),M.setClearColor(z,H),ut!==void 0&&(oe.viewport=ut),M.toneMapping=tt}function wi(T,$,se){let oe=$.isScene===!0?$.overrideMaterial:null;for(let J=0,Le=T.length;J<Le;J++){let We=T[J],Je=We.object,tt=We.geometry,ut=oe===null?We.material:oe,ft=We.group;Je.layers.test(se.layers)&&zs(Je,$,se,tt,ut,ft)}}function zs(T,$,se,oe,J,Le){T.onBeforeRender(M,$,se,oe,J,Le),T.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(M,$,se,oe,T,Le),J.transparent===!0&&J.side===Dn&&J.forceSinglePass===!1?(J.side=Tn,J.needsUpdate=!0,M.renderBufferDirect(se,$,oe,J,T,Le),J.side=cr,J.needsUpdate=!0,M.renderBufferDirect(se,$,oe,J,T,Le),J.side=Dn):M.renderBufferDirect(se,$,oe,J,T,Le),T.onAfterRender(M,$,se,oe,J,Le)}function yr(T,$,se){$.isScene!==!0&&($=Ie);let oe=Ze.get(T),J=p.state.lights,Le=p.state.shadowsArray,We=J.state.version,Je=qe.getParameters(T,J.state,Le,$,se),tt=qe.getProgramCacheKey(Je),ut=oe.programs;oe.environment=T.isMeshStandardMaterial?$.environment:null,oe.fog=$.fog,oe.envMap=(T.isMeshStandardMaterial?re:S).get(T.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&T.envMap===null?$.environmentRotation:T.envMapRotation,ut===void 0&&(T.addEventListener("dispose",dt),ut=new Map,oe.programs=ut);let ft=ut.get(tt);if(ft!==void 0){if(oe.currentProgram===ft&&oe.lightsStateVersion===We)return Eo(T,Je),ft}else Je.uniforms=qe.getUniforms(T),T.onBeforeCompile(Je,M),ft=qe.acquireProgram(Je,tt),ut.set(tt,ft),oe.uniforms=Je.uniforms;let rt=oe.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(rt.clippingPlanes=be.uniform),Eo(T,Je),oe.needsLights=sl(T),oe.lightsStateVersion=We,oe.needsLights&&(rt.ambientLightColor.value=J.state.ambient,rt.lightProbe.value=J.state.probe,rt.directionalLights.value=J.state.directional,rt.directionalLightShadows.value=J.state.directionalShadow,rt.spotLights.value=J.state.spot,rt.spotLightShadows.value=J.state.spotShadow,rt.rectAreaLights.value=J.state.rectArea,rt.ltc_1.value=J.state.rectAreaLTC1,rt.ltc_2.value=J.state.rectAreaLTC2,rt.pointLights.value=J.state.point,rt.pointLightShadows.value=J.state.pointShadow,rt.hemisphereLights.value=J.state.hemi,rt.directionalShadowMap.value=J.state.directionalShadowMap,rt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,rt.spotShadowMap.value=J.state.spotShadowMap,rt.spotLightMatrix.value=J.state.spotLightMatrix,rt.spotLightMap.value=J.state.spotLightMap,rt.pointShadowMap.value=J.state.pointShadowMap,rt.pointShadowMatrix.value=J.state.pointShadowMatrix),oe.currentProgram=ft,oe.uniformsList=null,ft}function qi(T){if(T.uniformsList===null){let $=T.currentProgram.getUniforms();T.uniformsList=ms.seqWithValue($.seq,T.uniforms)}return T.uniformsList}function Eo(T,$){let se=Ze.get(T);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.batchingColor=$.batchingColor,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.instancingMorph=$.instancingMorph,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}function il(T,$,se,oe,J){$.isScene!==!0&&($=Ie),I.resetTextureUnits();let Le=$.fog,We=oe.isMeshStandardMaterial?$.environment:null,Je=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fr,tt=(oe.isMeshStandardMaterial?re:S).get(oe.envMap||We),ut=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ft=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),rt=!!se.morphAttributes.position,Et=!!se.morphAttributes.normal,zt=!!se.morphAttributes.color,Ht=lr;oe.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ht=M.toneMapping);let In=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Ct=In!==void 0?In.length:0,$e=Ze.get(oe),an=p.state.lights;if(X===!0&&(ie===!0||T!==Y)){let Un=T===Y&&oe.id===F;be.setState(oe,T,Un)}let At=!1;oe.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==an.state.version||$e.outputColorSpace!==Je||J.isBatchedMesh&&$e.batching===!1||!J.isBatchedMesh&&$e.batching===!0||J.isBatchedMesh&&$e.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&$e.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&$e.instancing===!1||!J.isInstancedMesh&&$e.instancing===!0||J.isSkinnedMesh&&$e.skinning===!1||!J.isSkinnedMesh&&$e.skinning===!0||J.isInstancedMesh&&$e.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$e.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&$e.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&$e.instancingMorph===!1&&J.morphTexture!==null||$e.envMap!==tt||oe.fog===!0&&$e.fog!==Le||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==be.numPlanes||$e.numIntersection!==be.numIntersection)||$e.vertexAlphas!==ut||$e.vertexTangents!==ft||$e.morphTargets!==rt||$e.morphNormals!==Et||$e.morphColors!==zt||$e.toneMapping!==Ht||$e.morphTargetsCount!==Ct)&&(At=!0):(At=!0,$e.__version=oe.version);let wn=$e.currentProgram;At===!0&&(wn=yr(oe,$,J));let Yi=!1,vn=!1,Vs=!1,Kt=wn.getUniforms(),pi=$e.uniforms;if(Xe.useProgram(wn.program)&&(Yi=!0,vn=!0,Vs=!0),oe.id!==F&&(F=oe.id,vn=!0),Yi||Y!==T){Qe.reverseDepthBuffer?(ge.copy(T.projectionMatrix),Mg(ge),bg(ge),Kt.setValue(L,"projectionMatrix",ge)):Kt.setValue(L,"projectionMatrix",T.projectionMatrix),Kt.setValue(L,"viewMatrix",T.matrixWorldInverse);let Un=Kt.map.cameraPosition;Un!==void 0&&Un.setValue(L,Fe.setFromMatrixPosition(T.matrixWorld)),Qe.logarithmicDepthBuffer&&Kt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Kt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,vn=!0,Vs=!0)}if(J.isSkinnedMesh){Kt.setOptional(L,J,"bindMatrix"),Kt.setOptional(L,J,"bindMatrixInverse");let Un=J.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),Kt.setValue(L,"boneTexture",Un.boneTexture,I))}J.isBatchedMesh&&(Kt.setOptional(L,J,"batchingTexture"),Kt.setValue(L,"batchingTexture",J._matricesTexture,I),Kt.setOptional(L,J,"batchingIdTexture"),Kt.setValue(L,"batchingIdTexture",J._indirectTexture,I),Kt.setOptional(L,J,"batchingColorTexture"),J._colorsTexture!==null&&Kt.setValue(L,"batchingColorTexture",J._colorsTexture,I));let xr=se.morphAttributes;if((xr.position!==void 0||xr.normal!==void 0||xr.color!==void 0)&&at.update(J,se,wn),(vn||$e.receiveShadow!==J.receiveShadow)&&($e.receiveShadow=J.receiveShadow,Kt.setValue(L,"receiveShadow",J.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(pi.envMap.value=tt,pi.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&$.environment!==null&&(pi.envMapIntensity.value=$.environmentIntensity),vn&&(Kt.setValue(L,"toneMappingExposure",M.toneMappingExposure),$e.needsLights&&rl(pi,Vs),Le&&oe.fog===!0&&Te.refreshFogUniforms(pi,Le),Te.refreshMaterialUniforms(pi,oe,ne,G,p.state.transmissionRenderTarget[T.id]),ms.upload(L,qi($e),pi,I)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(ms.upload(L,qi($e),pi,I),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Kt.setValue(L,"center",J.center),Kt.setValue(L,"modelViewMatrix",J.modelViewMatrix),Kt.setValue(L,"normalMatrix",J.normalMatrix),Kt.setValue(L,"modelMatrix",J.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let Un=oe.uniformsGroups;for(let Yr=0,ol=Un.length;Yr<ol;Yr++){let Ao=Un[Yr];U.update(Ao,wn),U.bind(Ao,wn)}}return wn}function rl(T,$){T.ambientLightColor.needsUpdate=$,T.lightProbe.needsUpdate=$,T.directionalLights.needsUpdate=$,T.directionalLightShadows.needsUpdate=$,T.pointLights.needsUpdate=$,T.pointLightShadows.needsUpdate=$,T.spotLights.needsUpdate=$,T.spotLightShadows.needsUpdate=$,T.rectAreaLights.needsUpdate=$,T.hemisphereLights.needsUpdate=$}function sl(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,$,se){Ze.get(T.texture).__webglTexture=$,Ze.get(T.depthTexture).__webglTexture=se;let oe=Ze.get(T);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||Pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,$){let se=Ze.get(T);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(T,$=0,se=0){R=T,N=$,C=se;let oe=!0,J=null,Le=!1,We=!1;if(T){let tt=Ze.get(T);if(tt.__useDefaultFramebuffer!==void 0)Xe.bindFramebuffer(L.FRAMEBUFFER,null),oe=!1;else if(tt.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(tt.__hasExternalTextures)I.rebindTextures(T,Ze.get(T.texture).__webglTexture,Ze.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let rt=T.depthTexture;if(tt.__boundDepthTexture!==rt){if(rt!==null&&Ze.has(rt)&&(T.width!==rt.image.width||T.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let ut=T.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(We=!0);let ft=Ze.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ft[$])?J=ft[$][se]:J=ft[$],Le=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?J=Ze.get(T).__webglMultisampledFramebuffer:Array.isArray(ft)?J=ft[se]:J=ft,_.copy(T.viewport),b.copy(T.scissor),k=T.scissorTest}else _.copy(Me).multiplyScalar(ne).floor(),b.copy(W).multiplyScalar(ne).floor(),k=de;if(Xe.bindFramebuffer(L.FRAMEBUFFER,J)&&oe&&Xe.drawBuffers(T,J),Xe.viewport(_),Xe.scissor(b),Xe.setScissorTest(k),Le){let tt=Ze.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+$,tt.__webglTexture,se)}else if(We){let tt=Ze.get(T.texture),ut=$||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.__webglTexture,se||0,ut)}F=-1},this.readRenderTargetPixels=function(T,$,se,oe,J,Le,We){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=Ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&We!==void 0&&(Je=Je[We]),Je){Xe.bindFramebuffer(L.FRAMEBUFFER,Je);try{let tt=T.texture,ut=tt.format,ft=tt.type;if(!Qe.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=T.width-oe&&se>=0&&se<=T.height-J&&L.readPixels($,se,oe,J,ue.convert(ut),ue.convert(ft),Le)}finally{let tt=R!==null?Ze.get(R).__webglFramebuffer:null;Xe.bindFramebuffer(L.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(T,$,se,oe,J,Le,We){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=Ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&We!==void 0&&(Je=Je[We]),Je){let tt=T.texture,ut=tt.format,ft=tt.type;if(!Qe.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=T.width-oe&&se>=0&&se<=T.height-J){Xe.bindFramebuffer(L.FRAMEBUFFER,Je);let rt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,rt),L.bufferData(L.PIXEL_PACK_BUFFER,Le.byteLength,L.STREAM_READ),L.readPixels($,se,oe,J,ue.convert(ut),ue.convert(ft),0);let Et=R!==null?Ze.get(R).__webglFramebuffer:null;Xe.bindFramebuffer(L.FRAMEBUFFER,Et);let zt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _g(L,zt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,rt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Le),L.deleteBuffer(rt),L.deleteSync(zt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,$=null,se=0){T.isTexture!==!0&&(ma("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1]);let oe=Math.pow(2,-se),J=Math.floor(T.image.width*oe),Le=Math.floor(T.image.height*oe),We=$!==null?$.x:0,Je=$!==null?$.y:0;I.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,se,0,0,We,Je,J,Le),Xe.unbindTexture()},this.copyTextureToTexture=function(T,$,se=null,oe=null,J=0){T.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,T=arguments[1],$=arguments[2],J=arguments[3]||0,se=null);let Le,We,Je,tt,ut,ft;se!==null?(Le=se.max.x-se.min.x,We=se.max.y-se.min.y,Je=se.min.x,tt=se.min.y):(Le=T.image.width,We=T.image.height,Je=0,tt=0),oe!==null?(ut=oe.x,ft=oe.y):(ut=0,ft=0);let rt=ue.convert($.format),Et=ue.convert($.type);I.setTexture2D($,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let zt=L.getParameter(L.UNPACK_ROW_LENGTH),Ht=L.getParameter(L.UNPACK_IMAGE_HEIGHT),In=L.getParameter(L.UNPACK_SKIP_PIXELS),Ct=L.getParameter(L.UNPACK_SKIP_ROWS),$e=L.getParameter(L.UNPACK_SKIP_IMAGES),an=T.isCompressedTexture?T.mipmaps[J]:T.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,an.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,an.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Je),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,J,ut,ft,Le,We,rt,Et,an.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,J,ut,ft,an.width,an.height,rt,an.data):L.texSubImage2D(L.TEXTURE_2D,J,ut,ft,Le,We,rt,Et,an),L.pixelStorei(L.UNPACK_ROW_LENGTH,zt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht),L.pixelStorei(L.UNPACK_SKIP_PIXELS,In),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ct),L.pixelStorei(L.UNPACK_SKIP_IMAGES,$e),J===0&&$.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Xe.unbindTexture()},this.copyTextureToTexture3D=function(T,$,se=null,oe=null,J=0){T.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,oe=arguments[1]||null,T=arguments[2],$=arguments[3],J=arguments[4]||0);let Le,We,Je,tt,ut,ft,rt,Et,zt,Ht=T.isCompressedTexture?T.mipmaps[J]:T.image;se!==null?(Le=se.max.x-se.min.x,We=se.max.y-se.min.y,Je=se.max.z-se.min.z,tt=se.min.x,ut=se.min.y,ft=se.min.z):(Le=Ht.width,We=Ht.height,Je=Ht.depth,tt=0,ut=0,ft=0),oe!==null?(rt=oe.x,Et=oe.y,zt=oe.z):(rt=0,Et=0,zt=0);let In=ue.convert($.format),Ct=ue.convert($.type),$e;if($.isData3DTexture)I.setTexture3D($,0),$e=L.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)I.setTexture2DArray($,0),$e=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let an=L.getParameter(L.UNPACK_ROW_LENGTH),At=L.getParameter(L.UNPACK_IMAGE_HEIGHT),wn=L.getParameter(L.UNPACK_SKIP_PIXELS),Yi=L.getParameter(L.UNPACK_SKIP_ROWS),vn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ht.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,tt),L.pixelStorei(L.UNPACK_SKIP_ROWS,ut),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ft),T.isDataTexture||T.isData3DTexture?L.texSubImage3D($e,J,rt,Et,zt,Le,We,Je,In,Ct,Ht.data):$.isCompressedArrayTexture?L.compressedTexSubImage3D($e,J,rt,Et,zt,Le,We,Je,In,Ht.data):L.texSubImage3D($e,J,rt,Et,zt,Le,We,Je,In,Ct,Ht),L.pixelStorei(L.UNPACK_ROW_LENGTH,an),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,At),L.pixelStorei(L.UNPACK_SKIP_PIXELS,wn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,vn),J===0&&$.generateMipmaps&&L.generateMipmap($e),Xe.unbindTexture()},this.initRenderTarget=function(T){Ze.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),Xe.unbindTexture()},this.resetState=function(){N=0,C=0,R=null,Xe.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===wu?"display-p3":"srgb",t.unpackColorSpace=Ft.workingColorSpace===ka?"display-p3":"srgb"}};var As=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ts=class extends dr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pa=new q,Ia=new q,Ed=new qt,so=new uo,oa=new Ms,Jl=new q,Ad=new q,po=class extends Cn{constructor(e=new Rn,t=new Ts){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Pa.fromBufferAttribute(t,r-1),Ia.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Pa.distanceTo(Ia);e.setAttribute("lineDistance",new on(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(r),oa.radius+=s,e.ray.intersectsSphere(oa)===!1)return;Ed.copy(r).invert(),so.copy(e.ray).applyMatrix4(Ed);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){let m=u.getX(x),w=u.getX(x+1),M=aa(this,e,so,l,m,w);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(g-1),p=u.getX(f),m=aa(this,e,so,l,x,p);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){let m=aa(this,e,so,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=aa(this,e,so,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function aa(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(Pa.fromBufferAttribute(o,r),Ia.fromBufferAttribute(o,s),t.distanceSqToSegment(Pa,Ia,Jl,Ad)>i)return;Jl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Jl);if(!(l<e.near||l>e.far))return{distance:l,point:Ad.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Td=new q,Cd=new q,iu=class extends po{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Td.fromBufferAttribute(t,r),Cd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Td.distanceTo(Cd);e.setAttribute("lineDistance",new on(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var mo=class extends $n{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var La=class n extends Rn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new q,d=new q,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let w=[],M=m/i,E=0;m===0&&o===0?E=.5/t:m===i&&l===Math.PI&&(E=-.5/t);for(let N=0;N<=t;N++){let C=N/t;h.x=-e*Math.cos(r+C*s)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(r+C*s)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(C+E,1-M),w.push(c++)}u.push(w)}for(let m=0;m<i;m++)for(let w=0;w<t;w++){let M=u[m][w+1],E=u[m][w],N=u[m+1][w],C=u[m+1][w+1];(m!==0||o>0)&&f.push(M,E,C),(m!==i-1||l<Math.PI)&&f.push(E,N,C)}this.setIndex(f),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(x,3)),this.setAttribute("uv",new on(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Br=class extends dr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yd,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function la(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function v_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ru=class extends Cs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:s=e,a=2*t-i;break;case Nh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:o=e,l=2*i-t;break;case Nh:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,w=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*x+.5*g,E=f*p-f*x;for(let N=0;N!==a;++N)s[N]=m*o[u+N]+w*o[c+N]+M*o[l+N]+E*o[h+N];return s}},su=class extends Cs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},ou=class extends Cs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ui=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ru(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ga:t=this.InterpolantFactoryMethodDiscrete;break;case kc:t=this.InterpolantFactoryMethodLinear;break;case Ml:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return Ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&v_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ml,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=kc;var kr=class extends ui{constructor(e,t,i){super(e,t,i)}};kr.prototype.ValueTypeName="bool";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=ga;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends ui{};au.prototype.ValueTypeName="color";var lu=class extends ui{};lu.prototype.ValueTypeName="number";var cu=class extends Cs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)hr.slerpFlat(s,0,o,c-a,o,c,l);return s}},Da=class extends ui{InterpolantFactoryMethodLinear(e){return new cu(this.times,this.values,this.getValueSize(),e)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends ui{constructor(e,t,i){super(e,t,i)}};zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=ga;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends ui{};uu.prototype.ValueTypeName="vector";var hu=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},y_=new hu,du=class{constructor(e){this.manager=e!==void 0?e:y_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};du.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=class extends Cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends go{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kl=new qt,Rd=new q,Pd=new q,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rd),Pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pd),t.updateMatrixWorld(),Kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Id=new qt,oo=new q,Ql=new q,fu=class extends Na{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new Vt(2,1,1,1),new Vt(0,1,1,1),new Vt(3,1,1,1),new Vt(1,1,1,1),new Vt(3,0,1,1),new Vt(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),oo.setFromMatrixPosition(e.matrixWorld),i.position.copy(oo),Ql.copy(i.position),Ql.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ql),i.updateMatrixWorld(),r.makeTranslation(-oo.x,-oo.y,-oo.z),Id.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Id)}},Fa=class extends go{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},pu=class extends Na{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new pu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Au="\\[\\]\\.:\\/",x_=new RegExp("["+Au+"]","g"),Tu="[^"+Au+"]",__="[^"+Au.replace("\\.","")+"]",M_=/((?:WC+[\/:])*)/.source.replace("WC",Tu),b_=/(WCOD+)?/.source.replace("WCOD",__),S_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),w_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),E_=new RegExp("^"+M_+b_+S_+w_+"$"),A_=["material","materials","bones","map"],mu=class{constructor(e,t,i){let r=i||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x_,"")}static parseTrackName(e){let t=E_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);A_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=mu;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var Ld=new qt,Rs=class{constructor(e,t,i=0,r=1/0){this.ray=new uo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ld.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ld),this}intersectObject(e,t=!0,i=[]){return gu(e,this,i,t),i.sort(Dd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)gu(e[r],this,i,t);return i.sort(Dd),i}};function Dd(n,e){return n.distance-e.distance}function gu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)gu(s[o],e,t,!0)}}var ca=new ei,Oa=class extends iu{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Rn;s.setIndex(new _n(i,1)),s.setAttribute("position",new _n(r,3)),super(s,new Ts({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&ca.setFromObject(this.object),ca.isEmpty())return;let t=ca.min,i=ca.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Is=(n,e,t)=>jr(n,e,Object.entries(t)),Vr=Math.PI/180,Ls=n=>+n.toFixed(3),T_=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),Hr=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function Cu(){let n=st("date"),e=Date.parse(st("fromDay")),t=Date.parse(st("toDay"));if(st("period")==="day")return[n];if(st("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function C_(n,e,t,i){let[r,s,o]=n.local,a=s*s+o*o;if(a<1e-8||n.alt<=0||s<=0)return null;let l=(i*o+Math.sqrt(Math.max(0,i*i*o*o+a*(e*e-i*i))))/a;return[t-r*l,Math.atan2(i-o*l,s*l)/Vr]}function R_({m:n,times:e,position:t,mode:i}){let r=Math.max(Rt("radius"),Math.ceil(n.radius+3)),s=Rt("margin"),o=[],a=i==="calendar"?[720]:e;for(let h of Cu())for(let d of a){let f=t(d,Lt(h));for(let g of[-1,1])for(let x=-6;x<=6;x++){let p=C_(f,r,g*(n.cols*n.axial/2),x/6*n.rows*n.pitch/2);p&&o.push(p)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let l=Math.min(354,Math.ceil(o.reduce((h,d)=>Math.max(h,Math.abs(d[1])*2),15)+2*s/r/Vr)),c=Array.from({length:41},(h,d)=>{let f=(d/40-.5)*l,g=o.filter(m=>Math.abs(f-m[1])<l/40+8+s/r/Vr);g.length||(g=[o.reduce((m,w)=>Math.abs(m[1]-f)<Math.abs(w[1]-f)?m:w)]);let x=g.reduce((m,w)=>Math.min(m,w[0]),1/0)-s,p=g.reduce((m,w)=>Math.max(m,w[0]),-1/0)+s;return[Ls((x+p)/2),Ls(Math.max(n.length*.55,p-x))]}),u=Math.max(...c.map(([h,d])=>2*Math.abs(h)+d));if(u>Rt("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");me("radius").value=r,me("aperture").value=l;for(let h of["rx","ry","rz","tilt"])me(h).value=0;return["orbit","sella","petal","double"].includes(st("receiver"))||(me("receiver").value="orbit"),me("envelope").value=JSON.stringify({rows:c,width:u}),o.length+" puntos \xB7 "+Cu().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function Ru(n,{position:e}){let t=n.width,i=n.height,r=st("date").slice(0,4),s=st("date"),o={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},a=(g,x,p)=>o.signature.push({x:g,y:x,t:p}),l=(g,x)=>{x.length>1&&o[g].push(x)};function c(g,x){let p=e(g,Lt(x));if(p.alt<=0)return null;let m=n.trace(new q,new q(...p.world).negate());return m?.face.materialIndex===0?[Ls(m.uv.x*t),Ls((1-m.uv.y)*i)]:null}function u(g,x){let p=[];for(let m of x)(!m||p.length&&Math.abs(p.at(-1)[1]-m[1])>i*.55)&&(l(g,p),p=[]),m&&p.push(m);l(g,p)}let h=Math.max(1,Rt("spacing"));if(st("grid")==="polar"){for(let g=0;g<360;g+=30)l("grid",[[t/2,i/2],[t/2+Math.min(t,i)*.47*Math.cos(g*Vr),i/2+Math.min(t,i)*.47*Math.sin(g*Vr)]]);for(let g=h;g<Math.min(t,i)/2;g+=h)l("grid",Array.from({length:73},(x,p)=>[t/2+g*Math.cos(p*5*Vr),i/2+g*Math.sin(p*5*Vr)]))}else if(st("grid")!=="off"){for(let g=h;g<t;g+=h)l("grid",[[g,0],[g,i]]);for(let g=h;g<i;g+=h)l("grid",[[0,g],[t,g]])}let d=Array.from({length:12},(g,x)=>r+"-"+String(x+1).padStart(2,"0")+"-21"),f=[r+"-12-21",r+"-03-20",r+"-06-21"];if(st("lines")!=="off"){for(let g of st("lines")==="monthly"?d:[s,...f])u("tracks",Array.from({length:73},(x,p)=>c(360+p*10,g)));for(let g=360;g<=1080;g+=Math.max(1,Rt("hourStep")))u("hours",Array.from({length:13},(x,p)=>c(g,new Date(Date.UTC(+r,5,21+p*15)).toISOString().slice(0,10)))),g%60===0&&st("lines")==="monthly"&&u("analemmas",[...d,d[0]].map(x=>{let p=Ys(x,g,Rt("lon"),st("zone")).match(/(\d\d):(\d\d)/);if(!p)return null;let m=60*+p[1]+ +p[2]-g;return m-=1440*Math.round(m/1440),c(g-m,x)}))}if(st("border")!=="off")for(let g of st("border")==="two"?[.6,1.2]:[.6])l("frame",[[g,g],[t-g,g],[t-g,i-g],[g,i-g],[g,g]]);return st("importArt")&&(o.external=JSON.parse(st("importArt")).map(g=>g.map(([x,p])=>[x*t,p*i]))),st("legendText")&&a(Rt("tx"),Rt("ty"),st("legendText")),st("coords")==="yes"&&a(2,i-2,st("lat")+"\xB0  "+st("lon")+"\xB0  "+st("elev")+" m"),{layers:o,w:t,h:i,stroke:Rt("stroke"),font:Rt("letterSize"),exclusion:Rt("reserve"),color:st("inkColor")}}function _o(n,e,t){let{w:i,h:r,layers:s,color:o,font:a,stroke:l,exclusion:c}=n;if(!/^#[a-f0-9]{6}$/i.test(o)||![i,r,l,a,c].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-c)/2+" 0h"+c+"v"+r+"h-"+c+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-c)/2,0,c,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=l,e.font=a+"px Georgia");for(let[h,d]of Object.entries(s))if(!(!/^[a-z]+$/.test(h)||t&&t!==h)){u+='<g id="'+h+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+l+'" fill="none">';for(let f of d){if(f.t!=null){if(![f.x,f.y].every(Number.isFinite))continue;e?.fillText(f.t,f.x,f.y),u+='<text x="'+f.x+'" y="'+f.y+'" font-size="'+a+'" font-family="Georgia" stroke="none" fill="'+o+'">'+T_(f.t)+"</text>";continue}let g="M"+f.map(x=>x.map(Ls).join(" ")).join("L");e&&e.stroke(new Path2D(g)),u+='<path d="'+g+'"/>'}u+="</g>"}return e&&e.restore(),Hr(i,r,u)}function sf(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))me("receiver").add(new Option(e,n));me("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art">'+Is("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+Jn("margin","Margen \xB7 mm",3,0,25)+Jn("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),me("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+Is("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+Is("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+Is("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+Is("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+Is("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+Jn("spacing","Paso \xB7 mm",5,1,50)+Jn("stroke","Trazo \xB7 mm",.12,.02,1)+Jn("letterSize","Texto \xB7 mm",2,.5,8)+Jn("reserve","Franja libre \xB7 mm",0,0,100)+Jn("tx","X \xB7 mm",2,0,600)+Jn("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function of(n,e,t,i){me("emptyLines").onclick=()=>{me("importArt").value="",me("applyArt").click()},me("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),l=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!l||l.length!==4||!l.every(Number.isFinite)||l[2]<=0||l[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let c=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let h=u.localName==="line"?["x1","y1","x2","y2"].map(d=>u.getAttribute(d)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!h||/[^0-9ML., +\s-]/.test(h))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let d of h.split("M").filter(Boolean)){let f=d.trim().split(/[ ,L\s]+/).map(Number);if(f.length<4||f.length%2||!f.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");c.push(Array.from({length:f.length/2},(g,x)=>[(f[2*x]-l[0])/l[2],(f[2*x+1]-l[1])/l[3]]))}}if(!c.length)throw Error("No hay trayectorias lineales.");me("importArt").value=JSON.stringify(c),me("applyArt").click()}catch(o){me("artInfo").textContent=o.message}finally{s.target.value=""}},me("adapt").onclick=async()=>{let s=me("adaptInfo");try{let o=R_(n());me("art").value="",e(!1);let{m:a,viewer:l,times:c,position:u,mode:h}=n(),d=l.receiver,f=h==="calendar"?[720]:c,g=Cu(),x=me("cover"),p=x.getContext("2d");x.hidden=!1,p.clearRect(0,0,480,180);let m=0,w=0;for(let[M,E]of g.entries()){if(l.receiver!==d)return;for(let[N,C]of f.entries()){let R=i(d,a,u(C,Lt(E)));p.fillStyle=R.open?R.hits===R.open?"#479f83":R.hits?"#d19a41":"#c55043":"#566465",p.fillRect(480*N/f.length,180*M/g.length,480/f.length-1,180/g.length-1),m+=R.open,w+=R.hits}s.textContent=o+" "+w+"/"+m+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=n().viewer.receiver;if(!s){me("artInfo").textContent="Activa primero un receptor.";return}return Ru(s,n())}me("applyArt").onclick=()=>{let s=r();s&&(me("art").value=JSON.stringify(s),e(!1),me("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},me("clearArt").onclick=()=>{me("art").value="",e(!1)},me("svgArt").onclick=()=>{let s=r();s&&t("svg",_o(s),"inscripciones")}}function af(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,o=t.H+i.radius+55,a=t.foot+15,l=i.radius+25,c=Ls,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',h=(H,K,G,ne)=>u+='<rect x="'+H+'" y="'+K+'" width="'+G+'" height="'+ne+'"/>';h(a+t.B,l-i.radius*.58,i.length,i.radius),h(a-5,l+18,10,r),h(a-t.foot,l+t.H,2*t.foot,7),h(a-6,l-6,12,24),h(a+4,l-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+l+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(l+t.H+12)+"M6 "+l+"H"+(s-6)+'"/></g>';let d=(H,K,G)=>'<text x="'+H+'" y="'+K+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+G+"</text>";u+=d(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+d(a+t.B,l-i.radius*.58-3,"L "+c(i.length)+" \xD7 R "+i.radius)+d(a+8,l+18,"Eje \xD84 \xB7 Z")+d(a+8,l+20+r/2,"\xD810 \xD7 "+r)+d(a-t.foot,l+t.H+13,"\xD8"+c(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let f={"planos/alzado.svg":Hr(s,o,u)};if(!n)return f;f["receptor/completo.svg"]=_o(e);for(let H of Object.keys(e.layers))f["receptor/"+H+".svg"]=_o(e,null,H);let{o:g,width:x,height:p}=n,m=["orbit","petal","double"].includes(g.kind),w=Array.from({length:121},(H,K)=>m?n.section(K/120):[0,x]),M=Math.min(...w.map(([H,K])=>H-K/2)),E=Math.max(...w.map(([H,K])=>H+K/2));function N([H,K]){let[G,ne]=m?n.section(Math.max(0,Math.min(1,K/p))):[0,x];return[c(G-M+(H/x-.5)*ne),c(K)]}let C=[...w.map((H,K)=>N([0,p*K/120])),...w.map((H,K)=>N([x,p*K/120])).reverse()],R=["sphere","sella","spiral"].includes(g.kind),F=R?"receptor/mapa-uv":"receptor/desarrollo-interior";C.push(C[0]);let Y=[[R?"UV":"CUT",C]];for(let[H,K]of Object.entries(e.layers))for(let G of K)if(Array.isArray(G)){let ne=[];for(let te=1;te<G.length;te++){let[Ae,Me]=G[te-1],[W,de]=G[te],he=Math.min(240,Math.max(1,Math.ceil(Math.hypot(W-Ae,de-Me))));for(let X=0;X<=he;X++){let ie=[Ae+(W-Ae)*X/he,Me+(de-Me)*X/he];e.exclusion>0&&Math.abs(ie[0]-x/2)<e.exclusion/2?(ne.length>1&&Y.push([H,ne]),ne=[]):ne.push(N(ie))}}ne.length>1&&Y.push([H,ne])}let _=Y.map(([H,K])=>'<polyline data-layer="'+H+'" stroke="'+(H==="CUT"?"#d02824":"#175791")+'" points="'+K.map(G=>G.join(",")).join(" ")+'"/>'),b=H=>Hr(c(E-M),c(p),'<g fill="none" stroke-width="'+e.stroke+'">'+H+"</g>");f[F+".svg"]=b(_.join("")),f[F+"-contorno.svg"]=b(_[0]);let k=["0","SECTION","2","ENTITIES"];for(let[H,K]of Y)for(let G=1;G<K.length;G++){let[ne,te]=K[G-1],[Ae,Me]=K[G];(ne!==Ae||te!==Me)&&k.push(0,"LINE",8,H,10,c(ne),20,c(p-te),30,0,11,c(Ae),21,c(p-Me),31,0)}f[F+".dxf"]=k.concat(0,"ENDSEC",0,"EOF","").join(`
`);let z=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let H=0;H<=12;H++){let K=0;for(let ne=0;ne<80;ne++)K+=n.point(ne/80,H/12).distanceTo(n.point((ne+1)/80,H/12));let G=w[H*10][1];z.push([c(H/12),c(G),c(K),c(K-G)].join(";"))}return f["receptor/deformacion.csv"]=z.join(`
`),f}var lf={magic:"0.6.0",digital:"0.6.0",video:"0.6.0",picture:"0.6.0",poem:"0.6.0",calendar:"0.6.0",ring:"0.5.0",engine:"0.5.0"};function Vi({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,l]=s.map(f=>n[f]),c=a.map((f,g)=>f-o[g]),u=l.map((f,g)=>f-o[g]),h=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],d=Math.hypot(...h);if(!d)throw Error("Tri\xE1ngulo degenerado");for(let f of[...h.map(g=>g/d),...o,...a,...l])i.setFloat32(r,f,!0),r+=4;r+=2}return t}function Ds({vertices:n,faces:e}){let t=[];function i(E){let N="#"+(t.length+1);return t.push(N+"="+E+";"),N}let r=n.map(E=>i("CARTESIAN_POINT('',("+E.map(N=>N.toFixed(8)).join(",")+"))")),s=e.map(E=>{let N=i("POLY_LOOP('',("+E.map(G=>r[G]).join(",")+"))"),C=i("FACE_OUTER_BOUND('',"+N+",.T.)"),[R,F,Y]=E.map(G=>n[G]),_=F.map((G,ne)=>G-R[ne]),b=Y.map((G,ne)=>G-R[ne]),k=[_[1]*b[2]-_[2]*b[1],_[2]*b[0]-_[0]*b[2],_[0]*b[1]-_[1]*b[0]],z=G=>i("DIRECTION('',("+G.map(ne=>(ne/Math.hypot(...G)).toFixed(10)).join(",")+"))"),H=i("AXIS2_PLACEMENT_3D('',"+r[E[0]]+","+z(k)+","+z(_)+")"),K=i("PLANE('',"+H+")");return i("FACE_SURFACE('',("+C+"),"+K+",.T.)")}),o=i("CLOSED_SHELL('',("+s.join(",")+"))"),a=i("FACETED_BREP('SunMagic',"+o+")"),l=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),h=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[l,c,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),d=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+h+")"),f=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+f+")");let g=i("PRODUCT_CONTEXT('',"+f+",'mechanical')"),x=i("PRODUCT('Mask','Mask','',("+g+"))"),p=i("PRODUCT_DEFINITION_FORMATION('','',"+x+")"),m=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+f+",'design')"),w=i("PRODUCT_DEFINITION('','',"+p+","+m+")"),M=i("PRODUCT_DEFINITION_SHAPE('','',"+w+")");return i("SHAPE_DEFINITION_REPRESENTATION("+M+","+d+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}function cf(n){let e=new TextEncoder,t=[],i=[],r=(...a)=>{let l=new Uint8Array(a.reduce((h,d)=>h+(Array.isArray(d)?4:2),0)),c=new DataView(l.buffer),u=0;for(let h of a)Array.isArray(h)?(c.setUint32(u,h[0],!0),u+=4):(c.setUint16(u,h,!0),u+=2);return l},s=0,o=0;for(let[a,l]of Object.entries(n)){let c=e.encode(a),u=typeof l=="string"?e.encode(l):new Uint8Array(l),h=-1;for(let x of u){h^=x;for(let p=0;p<8;p++)h=h>>>1^(h&1?3988292384:0)}let d=[20,2048,0,0,33,[~h],[u.length],[u.length],c.length,0],f=r([67324752],...d),g=r([33639248],20,...d,0,0,0,[0],[s]);t.push(f,c,u),i.push(g,c),s+=f.length+c.length+u.length,o+=g.length+c.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[o],[s],0)],{type:"application/zip"})}var Gt=n=>+n.toFixed(3),uf=Math.PI/180;function _i(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function Pu(n,e,t,i,r,s=0,o=!0,a=0){let l=n.Manifold,c=[],u=Y=>(c.push(Y),Y),h=(Y,_,b,k)=>u(Y.translate([_,b,k])),d=(Y,_,b,k,z,H)=>h(u(l.cube([k,z,H],!0)),Y,_,b),f=(Y,_,b=0,k=0,z=0,H=2,K=72)=>{let G=u(l.cylinder(_,Y,Y,K,!0));return H!==2&&(G=u(G.rotate(H===0?[0,90,0]:[-90,0,0]))),h(G,b,k,z)},g=(...Y)=>u(l.difference(Y)),x=(...Y)=>u(l.union(Y)),p=e.radius,m=e.length,w=19+p*.67,M=i+18,E=Math.max(32,p*1.54+6),N=Math.min(3.2,p*.185),C=[],R=[];function F(Y,_,b,k,z,H=!1){if(b.status()!=="NoError"||b.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+Y);let K=H?u(b.rotate([0,0,r])):b,G=K.getMesh(),ne={vertices:_i(G.vertProperties),faces:_i(G.triVerts)};return C.push({name:Y,material:_,mesh:ne,note:k,dir:z,volume:Gt(K.volume())}),b}try{let _=function(Ie,Ge){let _e=Ie+Ge*(N-2)/2,L=g(f(p+t+1,N+2,_e,Y,0,0),d(_e,Y-p-2,0,N+4,2*p+2,2*p+8)),et=f(p+t,N+1,Ie+Ge*(N+1)/2,Y,0,0);return g(L,et,d(Ie+Ge*(N+1)/2,Y-p,0,N+1,2*p,2*p+6))},Y=-p*.42,b=u(l.hull([d(14,0,0,1,6,9),d(w-1.6,0,0,1.3,Math.max(3,p*.65),p*1.35)])),k=g(x(f(5.8,11.8),d(8,0,0,13,6,9),b,_(w,1)),f(3.025,14)),z=h(u(u(l.sphere(p,64)).scale([.68,1,1])),w+m+1,Y,0),H=u(l.intersection([z,d(w+m+1+p/2,Y+p/2,0,p,p,2*p+2)])),K=x(_(w+m,-1),H);F("01-portacartucho","Aluminio",k,"Cajera R"+Gt(p+t)+" \xB7 fondo 2 \xB7 alojamiento \xD86,05",[-1,0,0],!0),F("02-nariz","Resina opaca",K,"Cajera R"+Gt(p+t)+" \xB7 fondo 2 \xB7 labio "+Gt(N),[2,0,0],!0);let G=g(x(d(-9,-15.9,0,9,4.2,12),d(-13,-7,0,5,17,12),f(4,27,-24.5,0,0,0),...[-1,1].map(Ie=>x(d(0,-7,Ie*7.8,12,14,3.6),f(6,3.6,0,0,Ie*7.8))),d(0,-15.9,0,12,4.2,19.2)),f(2.15,24),f(1.05,12,-27,0,0,2),f(1.05,12,-27,0,0,1));F("03-horquilla","Aluminio",G,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let ne=g(f(3,11.7),f(2.05,14));F("04-casquillo","Bronce",ne,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let te=(Ie,Ge,_e,L)=>h(u(u(l.cylinder(_e,Ie,Ge,96,!0)).rotate([-90,0,0])),0,L+_e/2,0),Ae=E*.88,Me=i-12,W=x(te(Ae,Ae,3,-M),te(Ae,Ae*.95,Me*.49,-M+2),te(Ae*.95,10,Me*.51+1,-M+2+Me*.49),te(10,8,7,-27.5),f(6,4,0,-20,0,1)),de=g(te(Ae-3,6,Me,-M-.1),f(6,i+1,0,-M+i/2,0,1)),he=g(W,de,f(1.65,14,0,-24,0,1),f(1.65,14,0,-M+6,0,1));F("05-pedestal","Aluminio",he,"Campana \xD8"+Gt(2*Ae)+" \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let X=g(x(f(E,5,0,-M-4.5,0,1),te(E,E-2,2,-M-2)),f(2.2,10,0,-M-3,0,1),f(4,5,0,-M-5.3,0,1));F("06-base","Lat\xF3n",X,"\xD8"+Gt(2*E)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),F("07-apoyo","Elast\xF3mero",g(f(E-1,1,0,-M-7.5,0,1),f(5,3,0,-M-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let ie=g(f(13,.8,0,0,-10),f(2.25,2,0,0,-10));F("08-limbo","Lat\xF3n",ie,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),F("09-eje","Acero",x(f(2,25,0,0,2.1),f(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),F("10-tuerca","Acero",g(f(4.04,3.2,0,0,11.2,2,6),f(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let ge=(Ie,Ge,_e)=>x(f(3.5,_e,0,Ie+Ge*_e/2,0,1),f(1.63,12.1,0,Ie-Ge*5.95,0,1));F("11-fijacion-superior","Acero",f(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),F("12-fijacion-inferior","Acero",ge(-M-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let ye=u(f(4.075,65,0,0,0,0).rotate([0,0,s])),Fe=(Ie,Ge)=>u(u(f(Ie,Ge).rotate([a,0,0])).rotate([0,0,s])),Se=g(x(u(f(9,18,0,0,0,0).rotate([0,0,s])),f(5,15,0,-10.5,0,1)),ye,Fe(1.1,28),f(1.65,10,0,-14,0,1));F("14-cojinete-polar","Bronce",Se,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),F("15-pasador","Acero",Fe(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Gt(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let Ie of o?[...new Set([...Array.from({length:61},(Ge,_e)=>_e-30),r])]:[]){let Ge=u(k.rotate([0,0,Ie])),_e=u(l.intersection([Ge,G])).volume();R.push([Ie,Gt(_e)])}return{parts:C,tests:R,B:w,H:M,y:Y,angle:r,foot:E,gap:t}}finally{c.reverse().forEach(Y=>Y.delete())}}function ff(n,e,t,i,r){let s=i.forward([-27,0,0]),o=s.map(l=>-l),a=(l,c)=>l.map((u,h)=>u+c[h]);n.center=a(t.forward([n.B+e.length/2,n.y,0]),o);for(let l of n.parts){let c=parseInt(l.name),u=c<=2?t.forward:[3,4,8,9,10].includes(c)?i.forward:null;u&&(l.mesh.vertices=l.mesh.vertices.map(h=>a(u(h),o)),l.dir=u(l.dir))}return n.lat=r,n}function Va(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function pf(n,e,t){let i=n.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(Va(n,t.mesh)),l=s(a.translate(e.center));if(l.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let c=[.22,.78,.5,.38,.62].flatMap(d=>Array.from({length:15},(f,g)=>t.point(d,.15+.05*g,t.o.thick).toArray().map((x,p)=>x+e.center[p]))).sort((d,f)=>d[1]-f[1]),u=[],h=0;for(let[d,f,g]of c){if(f-o<12||Math.hypot(d,g)<e.foot+8||u.some(R=>Math.hypot(R[0]-d,R[1]-g)<18))continue;if(++h>24)break;let x=(R,F,Y)=>s(s(i.cylinder(F,R,R,32)).rotate([-90,0,0])).translate([d,Y,g]),p=s(x(2.5,f-o+10,o)),m=s(x(7,3,o)),w=s(x(1.25,10,o-1)),N=s(i.difference([s(i.union([p,m])),w,l])).decompose().map(s).find(R=>R.boundingBox().min[1]<o+.01);if(!N||N.boundingBox().max[1]>f+9.99)continue;let C=N.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:N.volume(),mesh:{vertices:_i(C.vertProperties),faces:_i(C.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Gt(d)+" Z "+Gt(g)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([d,g]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function I_(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=Va(n,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let l=0;l<t.length-1;l++){let c=t[l],u=c.boundingBox();if(o.some((d,f)=>d>=u.max[f]-1e-5||a[f]<=u.min[f]+1e-5))continue;let h=n.Manifold.intersection([s,c]);try{if(h.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let d=h.volume();d>1e-4&&i.push([e[l].name,r.name,d.toFixed(5)].join(";"))}finally{h.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function hf(n,e,t,i){let r=(l,c)=>[Gt(13+c*Math.sin(l*uf)),Gt(13-c*Math.cos(l*uf))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',o="";function a(l,c,u){let[h,d]=r(l,12-c),[f,g]=r(l,12);if(s+='<path d="M'+h+" "+d+"L"+f+" "+g+'"/>',u!=null){let[x,p]=r(l,9.3);o+='<text x="'+x+'" y="'+p+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(n==="calendar")for(let l=1;l<=12;l++){let c=Lt(st("date").slice(0,4)+"-"+String(l).padStart(2,"0")+"-21"),u=t==="digital"?mi(c,Math.min(330,i)):c,h=r(u,12),d=l<7?1.8:24.2,f=5+(l-1)%6*3;s+='<path d="M'+h.join(" ")+"L"+d+" "+f+'"/>',o+='<text x="'+(d-1)+'" y="'+f+'">'+l+"</text>"}else if(n==="vernier")for(let l=0;l<=10;l++)a(l*.9,l%5?1:2,l%5?null:l);else for(let l=-90;l<=90;l+=e)a(l,l%10===0?2:l%5===0?1.4:.75,l%10?null:l);return Hr(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+o+"</g>")}function df({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let h=0;h<=e.cols-i;h++){let d=e.columns.slice(h,h+i).reduce((f,g)=>f+g.cuts.length,0);d>s&&(s=d,r=h)}let o=(e.columns[r].x+e.columns[r+i-1].x)/2,a=Va(n,{vertices:_i(t.points),faces:_i(t.indices)}),l=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),c=l.translate([o,0,0]),u=n.Manifold.intersection([a,c]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let h=u.getMesh();return{first:r+1,count:i,mesh:{vertices:_i(h.vertProperties).map(([d,f,g])=>[d-o,-g,f]),faces:_i(h.triVerts)}}}finally{for(let h of[u,c,l,a])h.delete()}}function mf(){me("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),me("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function gf(n,e){let t;function i(){let{m:s,mesh:o,lib:a,valid:l,viewer:c}=n();if(!l)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...c.kit,parts:[...c.kit.parts]};u.tests=Pu(a,s,u.gap,u.H-18,-Rt("trim"),Rt("lat")).tests;let h={vertices:_i(o.points).map(([N,C,R])=>n().sun.forward([N,C,R]).map((F,Y)=>F+u.center[Y])),faces:_i(o.indices)};u.parts.unshift({name:"00-matriz",mesh:h,volume:o.volume,material:st("process")==="filament"?"Filamento opaco":st("process")==="own"?"Material personalizado":"Resina opaca",note:"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],c.receiver&&t.push({name:"13-receptor",mesh:{vertices:c.receiver.mesh.vertices.map(N=>N.map((C,R)=>C+u.center[R])),faces:c.receiver.mesh.faces},material:st("surface"),note:"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=I_(a,t);let d=u.tests.some(N=>N[1]>1e-4),f=s.axial-s.slot,g=h.vertices.reduce((N,C)=>Math.min(N,C[1]),1/0)+u.H+8;me("measures").textContent="Barrido terminal / horquilla \xB7 "+(d?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Gt(f)+" mm"+(f<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Gt(g)+" mm"+(g<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let x={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2},p=0,m=0,w=0;u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm"];for(let N of t){let{vertices:C,faces:R}=N.mesh,F=0,Y=0,_=0;for(let[K,G,ne]of R){let[te,Ae,Me]=C[K],[W,de,he]=C[G],[X,ie,ge]=C[ne],ye=te*(de*ge-he*ie)-Ae*(W*ge-he*X)+Me*(W*ie-de*X);F+=ye,Y+=ye*(te+W+X),_+=ye*(Me+he+ge)}if(Math.abs(F)<1e-8)throw Error("Volumen nulo \xB7 "+N.name);let b=x[N.material]||1,k=b*Math.abs(F)/6e3,z=Y/(4*F),H=_/(4*F);u.mass.push([N.name,b,Gt(k),Gt(z),Gt(H)].join(";")),p+=k,m+=k*z,w+=k*H}let M=u.foot-1-Math.hypot(m,w)/p;u.balance="Masa estimada "+Gt(p)+" g \xB7 margen est\xE1tico "+Gt(M)+" mm sobre el apoyo. "+(M<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",me("measures").textContent+=" "+u.balance+(c.receiver?" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. "+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let E=me("parts");E.replaceChildren();for(let N of t){let C=document.createElement("button");C.textContent=N.name+" \xB7 STL",C.onclick=()=>e("stl",Vi(N.mesh),N.name);let R=document.createElement("p");R.textContent=N.note,E.append(C,R)}return u}function r(s){try{s()}catch(o){me("measures").textContent=o.message,console.error(o)}}return me("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let o=df(s);e("stl",Vi(o.mesh),"probeta-"+o.first+"-"+(o.first+o.count-1))}),me("inspect").onclick=()=>r(i),me("collection").onchange=()=>{let[s,o,a,l]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][me("collection").selectedIndex];me("finish").value=s,me("surface").value=o,me("sheen").value=a,me("inkColor").value=l},me("scale").onclick=()=>e("svg",hf("angular",Rt("tick")),"limbo"),me("exportKit").onclick=()=>{me("files").close(),me("machine").open=!0,me("machine").scrollIntoView(),me("package").click()},me("package").onclick=()=>r(()=>{let s=i(),o=n(),a=o.viewer.receiver,l={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:lf},null,2)},c=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[h,d]of t.entries()){let f=(h===0||d.name==="02-nariz"?"aditiva/":h===7?"corte/":h>=9&&h<=12?"comerciales/":d.name.startsWith("13-")?"receptor/":d.name.startsWith("15-")?"comerciales/":"cnc/")+d.name;l[f+".stl"]=Vi(d.mesh),d.mesh.faces.length<=35e3&&(l[f+".step"]=Ds(d.mesh)),c.push([d.name,1,d.material,d.note].join(";")),u.push('color("'+(h===0?"DimGray":h%2?"Goldenrod":"Silver")+'") import("'+f+'.stl");')}if(a){let h=(s.mounts||[]).map(([d,f])=>'<circle cx="'+Gt(d+300)+'" cy="'+Gt(f+300)+'" r="1.7"/>').join("");l["planos/anclajes.svg"]=Hr(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+h+"</g>"),l["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}try{let h=df(o);l["control/probeta.stl"]=Vi(h.mesh),l["control/probeta.txt"]="Columnas "+h.first+" a "+(h.first+h.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(h){l["control/probeta.txt"]=h.message}l["solapes.csv"]=s.clashes.join(`
`),l["ajustes.csv"]=`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,l["masas.csv"]=s.mass.join(`
`),l["equilibrio.txt"]=s.balance,l["limites-de-fabricacion.txt"]=me("buildAdvice").textContent+`
`+me("measures").textContent,l["origen.txt"]="Referencia de proporciones y principio \xF3ptico: Digital Sundial, Mojoptix, https://www.thingiverse.com/thing:1068443 \xB7 Creative Commons Attribution. Geometr\xEDa param\xE9trica nueva, cartucho, articulaci\xF3n y base propios de SunMagic.",l["bom.csv"]=c.join(`
`),l["montaje.scad"]=u.join(`
`),l["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(h=>h.join(";")).join(`
`),l["montaje.txt"]=["Prototipo \xB7 mm. STEP facetado hasta 35 000 caras. Roscas indicadas en BOM, sin h\xE9lice. Los v\xE1stagos de las fijaciones se representan por el n\xFAcleo, no son planos de torniller\xEDa.","1. Comprobar el di\xE1metro impreso y ensayar el juego radial de "+s.gap+" mm antes del acabado. Fijar portacartucho y nariz con adhesivo compatible en los labios. Cambiar el cartucho completo retirando la tuerca y el eje M4. Evitar el campo de canales.","2. Escariar el alojamiento del casquillo a 6,05 y comprobar el paso del eje. Centrar con adhesivo sin invadir el interior. El eje M4 representado es una envolvente. Elegir un tramo liso sobre el cojinete.","3. Roscar pedestal M4 en ambos extremos. Unir la base desde abajo y el cojinete con esp\xE1rrago desde arriba antes de insertar el terminal. Pegar el apoyo al final.","4. Adherir limbo, centrar el terminal, insertar el eje y ajustar la tuerca. Comprobar fricci\xF3n y movimiento antes de soltar la carga. Verificar la necesidad de calces y retenci\xF3n.","5. Comprobar soporte del receptor y estabilidad antes del montaje.","6. Introducir el mu\xF1\xF3n en el cojinete y retener con pasador. Retirar antes de girar 90\xB0 y reinsertar. Prever bloqueo angular adicional. Solapes CSV eval\xFAa el montaje actual. El barrido solo incluye terminal y horquilla.","7. Los desarrollos interiores son geom\xE9tricos, sin compensaci\xF3n de plegado o fibra neutra. DXF en mm sin texto. Los mapas UV no son contornos de corte. El CSV compara las secciones transversales.","8. No hay certificaci\xF3n de tolerancias ISO, resistencia ni validaci\xF3n f\xEDsica."].join(`
`);for(let h of["angular","calendar","vernier"])l["escalas/"+h+".svg"]=hf(h,Rt("tick"),o.mode,(Rt("count")-1)*o.step/2);Object.assign(l,af(a,a?Ru(a,o):null,s,o.m,s.H-18)),l["planos/alzado.svg"]=L_(o.lib,t),e("zip",cf(l),"fabricacion")}),()=>{me("parts").replaceChildren(),me("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function L_(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,o=[];for(let c of e){let u=Va(n,c.mesh);try{let h=u.project();try{let d="";for(let f of h.toPolygons()){for(let[g,[x,p]]of f.entries())t=Math.min(t,x),i=Math.max(i,x),r=Math.min(r,p),s=Math.max(s,p),d+=(g?"L":"M")+Gt(x)+" "+Gt(-p);d+="Z"}o.push('<path id="p-'+c.name+'" d="'+d+'"/>')}finally{h.delete()}}finally{u.delete()}}let a=Gt(i-t),l=Gt(s-r);return Hr(Math.max(110,a+16),l+26,'<g transform="translate('+Gt(8-t)+" "+Gt(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(l+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+l+" mm \xB7 1:1</text>")}var Iu=Math.PI/180,kn=(...n)=>new q(...n),vf={Eclipse:["coax",32,135,0,0,0,0,"Cer\xE1mica"],\u00C1gora:["cylinder",44,155,0,0,-12,0,"Cer\xE1mica"],Nautilus:["spiral",32,175,0,0,0,0,"Lat\xF3n"]};function yf(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art"),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),engrave:n("marking")}}function Ha(n,e,t){let{kind:i,r,arc:s,thick:o}=n;if(i==="off")return null;let a=i==="flat",l=i==="sphere",c=i==="spiral",u=["orbit","sella","petal","double"].includes(i),h=u?n.profile:null,d=s*Iu,f=h?.width||e.length+6,g=Math.min(2.6,f/r),[x,p,m]=i==="cylinder"||a?[kn(0,1,0),kn(-1,0,0),kn(0,0,1)]:[kn(...t.forward([1,0,0])),kn(...t.forward([0,1,0])),kn(...t.forward([0,0,1]))];p.applyAxisAngle(x,n.tilt*Iu),m.applyAxisAngle(x,n.tilt*Iu);let w=kn(n.x,n.y,n.z),M=s===360&&!a&&!c,E=l?32:i==="sella"?12:1,N=a?1:Math.max(8,Math.ceil(s/3)),C=l?r*g:f,R=a?f:r*d*(c?1.2:1);function F(ie){let ge=h?.rows.length-1,ye=Math.floor(ie*ge),Fe=ie*ge-ye,[Se,Ie]=h?h.rows[ye].map((_e,L)=>_e*(1-Fe)+h.rows[Math.min(ye+1,ge)][L]*Fe):[0,f],Ge=i==="double"?1+.15*Math.sin(2*Math.PI*ie)**2:i==="petal"?1+.12*Math.sin(Math.PI*ie):1;return[Se,Ie*Ge]}function Y(ie,ge,ye=0){let Fe=(ge-.5)*d,Se=(ie-.5)*g,Ie=r*(c?1+.4*ge:i==="sella"?1+.12*((2*ie-1)**2-Math.sin(Math.PI*ge)**2):1)+ye,Ge=Ie*(l?Math.cos(Se):1),[_e,L]=F(ge);return w.clone().addScaledVector(x,l?Ie*Math.sin(Se):_e+(ie-.5)*L).addScaledVector(p,a?-Ie:-Ge*Math.cos(Fe)).addScaledVector(m,a?(ge-.5)*f:Ge*Math.sin(Fe))}let _=[],b=[],k=[],z=[],H=[];for(let ie=0;ie<2;ie++)for(let ge=0;ge<=N;ge++)for(let ye=0;ye<=E;ye++)_.push(Y(ye/E,ge/N,ie*o).toArray()),k.push(ye/E,1-ge/N);let K=(E+1)*(N+1);function G(ie,ge,ye,Fe,Se){ie.push([ge,ye,Fe],[ge,Fe,Se])}for(let ie=0;ie<N;ie++)for(let ge=0;ge<E;ge++){let ye=ie*(E+1)+ge,Fe=ye+1,Se=Fe+E+1,Ie=Se-1;G(z,ye,Ie,Se,Fe),G(H,ye+K,Fe+K,Se+K,Ie+K),ge===0&&G(H,ye,ye+K,Ie+K,Ie),ge===E-1&&G(H,Fe,Se,Se+K,Fe+K),!M&&ie===0&&G(H,ye,Fe,Fe+K,ye+K),!M&&ie===N-1&&G(H,Ie,Ie+K,Se+K,Se)}let ne=new Map,te=[],Ae=_.map((ie,ge)=>{let ye=M&&ge%K>=K-(E+1)?ge-N*(E+1):ge;return ne.has(ye)||(ne.set(ye,te.length),te.push(_[ye])),ne.get(ye)});for(let ie of[...z,...H])b.push(ie.map(ge=>Ae[ge]));let Me=new Rn;Me.setAttribute("position",new on(_.flat(),3)),Me.setAttribute("uv",new on(k,2)),Me.setIndex([...z,...H].flat()),Me.addGroup(0,z.length*3,0),Me.addGroup(z.length*3,H.length*3,1),Me.computeVertexNormals();let W=new ti({side:Dn}),de=new Ot(Me,[W,W]),he=Math.min(..._.map(ie=>ie[1]));function X(ie,ge){return new Rs(ie,ge,.001).intersectObject(de,!1)[0]}return{point:Y,section:F,width:C,height:R,minY:he,g:Me,trace:X,inner:z,vertices:_,mesh:{vertices:te,faces:b},o:n,dispose(){Me.dispose(),W.dispose()}}}function D_(n,e,t,i,r){let s=kn(...e).normalize(),o=kn(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/i);let a=s.clone().cross(o),l=r/2-t.dot(o),c=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:h,indices:d}of n){let f=new Float32Array(h.length),g=kn();for(let x=0;x<h.length;x+=3)g.fromArray(h,x),f[x]=g.dot(o)+l,f[x+1]=g.dot(a)+c,f[x+2]=g.dot(s);for(let x=0;x<d.length;x+=3){let p=3*d[x],m=3*d[x+1],w=3*d[x+2];f[p+1]>f[m+1]&&([p,m]=[m,p]),f[m+1]>f[w+1]&&([m,w]=[w,m]),f[p+1]>f[m+1]&&([p,m]=[m,p]);let M=f[p+1],E=f[m+1],N=f[w+1];for(let C=Math.max(0,Math.ceil(M-.5));C<Math.min(r,N-.5);C++){let R=C+.5,F=R<E?p:m,Y=R<E?m:w,_=(R-M)/(N-M),b=(R-f[F+1])/(f[Y+1]-f[F+1]),k=f[p]+(f[w]-f[p])*_,z=f[F]+(f[Y]-f[F])*b,H=f[p+2]+(f[w+2]-f[p+2])*_,K=f[F+2]+(f[Y+2]-f[F+2])*b;k>z&&([k,z]=[z,k],[H,K]=[K,H]);let G=(K-H)/(z-k);for(let ne=Math.max(0,Math.ceil(k-.5));ne<Math.min(r,z-.5);ne++){let te=C*r+ne;u[te]=Math.max(u[te],H+(ne+.5-k)*G)}}}}return(h,d)=>{let f=Math.floor(h.dot(o)+l),g=Math.floor(h.dot(a)+c);return f>=0&&f<r&&g>=0&&g<r&&u[g*r+f]>h.dot(s)+d}}function xf(n,e,t,i,r,s){let o=r.width,a=r.height,l=r.getContext("2d"),c=l.createImageData(o,a),u=c.data,h=2.1*Math.max(...n.vertices.map(m=>kn(...m).length())),d=1024,f=Js(t.world,s?1:7),g=new Uint8Array(o*a),x=kn();if(!n.coords){let m=n.coords=new Float32Array(o*a*3);for(let w=0;w<a;w++)for(let M=0;M<o;M++)n.point((M+.5)/o,(w+.5)/a).toArray(m,3*(w*o+M))}if(t.alt>0)for(let m of f){if(m[1]<=0)continue;let w=D_(e,m,i,h,d);for(let M=0;M<g.length;M++)w(x.fromArray(n.coords,3*M).add(i),h/d*1.6)||g[M]++}let p={Cer\u00E1mica:[247,229,193],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230]}[n.o.material];for(let m=0;m<g.length;m++){let w=.17+.83*g[m]/f.length;for(let M=0;M<3;M++)u[4*m+M]=p[M]*w;u[4*m+3]=255}if(l.putImageData(c,0,0),n.o.art&&_o(JSON.parse(n.o.art),l),n.o.engrave!=="Ninguno"){l.fillStyle="#765235";for(let m=0;m<=20;m++)l.fillRect(0,m*(a-2)/20,m%5?7:15,2);n.o.engrave==="Escala y nombre"&&(l.font="bold 14px Georgia",l.fillText("SunMagic",20,18))}}function Us(n,e,t,i=!1){let r=0,s=0,o=0,a=0,l=kn(...t.world).normalize(),c=l.clone().negate();if(t.alt>0)for(let u of e.cells){if(!Er(e,u,t.local).open)continue;r++;let h=kn(...t.forward([u.x,0,u.z])),d=n.trace(h,c);if(!(!d||d.face.materialIndex!==0)){if(n.trace(h,l)){o++;continue}s++,a+=1-Math.abs(d.face.normal.dot(l))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let n={digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=r=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[r]+"</svg>";function i(r,s=!1,o=!1){let a=m=>document.querySelector(m),l=s?"lab":r,c=document.createElement("style");c.textContent=`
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
@media print{header#bar,nav#tools{display:none}}`,c.textContent+=`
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
`,document.head.append(c);let u=document.createElement("button"),h=matchMedia("(prefers-color-scheme: light)");u.id="tone",a("#help").before(u);let d="auto";try{d=localStorage.getItem("solar.theme")||d}catch{}function f(){document.documentElement.dataset.theme=d==="auto"?h.matches?"light":"dark":d;let m=M=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+M+"</svg>";u.innerHTML=m({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[d]);let w=a("button#reset[aria-label*=Restablecer]");w&&(w.innerHTML=m('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),u.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[d]+" \xB7 Cambiar",u.setAttribute("aria-label",u.title)}u.onclick=()=>{d={auto:"light",light:"dark",dark:"auto"}[d];try{localStorage.setItem("solar.theme",d)}catch{}f()},h.addListener(f),f(),document.addEventListener("DOMContentLoaded",f),addEventListener("storage",m=>{m.key==="solar.theme"&&(d=m.newValue||"auto",f())}),a("header").id="bar",a("#brand").href="/sunmagic/",a("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",a("#help").textContent=o?"Taller":"Manual";let g=a("nav");g.id="tools",g.setAttribute("aria-label","Instrumentos");for(let[m,w]of Object.entries(n)){let M=m==="ring",E=document.createElement(M?"a":"button");M?E.href="/sunring-design/?v=precision4":E.onclick=()=>location.href="/sunmagic/#"+m,E.setAttribute("aria-label","Sun"+w),E.innerHTML=t(m)+'<span><i style="font-style:normal">Sun</i>'+w+"</span>",r===m&&(E.setAttribute("aria-current","page"),E.setAttribute("aria-pressed","true")),g.append(E)}r!=="ring"&&(window.onhashchange=()=>location.reload());let x=a("h1");x.className="instrument",x.innerHTML=t(l)+(o?"Manual \xB7 ":"")+"Sun"+n[r],s?x.insertAdjacentHTML("beforeend",'<small>Experimental</small><a href="/sunmagic/#'+r+'">Volver</a>'):a("#old")&&(a("#old").textContent="Experimental",x.append(a("#old")));let p=a("link[rel=icon]")||document.createElement("link");p.rel="icon",p.href="data:image/svg+xml,"+encodeURIComponent(t(l).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" ')),document.head.append(p)}globalThis.SunIdentity={mount:i,icon:t}})();var Qt=n=>document.getElementById(n),Lu=()=>yf(n=>Qt(n).value);function _f({receptor:n,height:e,check:t},i){Qt("scene").hidden=i,Qt("unfold").hidden=!i,Qt("surfaceInfo").hidden=!n,Qt("controls").hidden=Qt("flat").hidden=Qt("wallFormats").hidden=!n,Qt("follow").hidden=!!n,Qt("aperture").closest("label").hidden=n?.o.kind==="flat",Qt("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?" La elevaci\xF3n extra se suma a la holgura autom\xE1tica.":" Elige un estilo o activa una pared."),n&&(Qt("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",Qt("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 "))}function Mf({refresh:n,save:e,viewer:t,get:i,stop:r}){Qt("styles").onclick=s=>{let o=vf[s.target.textContent];o&&(["receiver","radius","aperture","tilt","rx","ry","rz","surface"].forEach((a,l)=>Qt(a).value=o[l]),n())},Qt("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),l=o.width,c=o.height,u=o.o.engrave==="Ninguno"?"":Array.from({length:21},(d,f)=>'<path d="M0 '+f*c/20+"h"+(f%5?7:15)*l/512+'"/>').join(""),h='<svg xmlns="http://www.w3.org/2000/svg" width="'+l+'mm" height="'+c+'mm" viewBox="0 0 '+l+" "+c+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+l+'" height="'+c+'"/>'+u+"</g>"+(o.o.engrave==="Escala y nombre"?'<text x="'+20*l/512+'" y="'+18*c/512+'" font-size="'+14*c/512+'">SunMagic</text>':"")+"</svg>";e(a,a==="svg"?h:a==="step"?Ds(o.mesh):Vi(o.mesh),"receptor")},Qt("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:l}=i();if(!s)return;r();let c,u=Qt("searchResult");Qt("searchWall").disabled=!0;try{let h=o.filter((d,f)=>f%Math.ceil(o.length/7)===0);for(let d of["coax","cylinder","sphere","spiral","flat"])for(let f of[1.6,2.1,2.7].map(g=>Math.ceil(g*s.radius))){let g={...Lu(),kind:d,r:f,arc:d==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(f<10||f>180)continue;let x=Ha(g,s,a(o[0])),p=0,m=0,w=0;for(let M of h){let E=Us(x,s,a(M));m+=E.hits,w+=E.open,p+=(E.hits*(1-.35*E.stretch)-E.blocked)/(E.open||1)}if(p=p/h.length-8e-4*(2*f+Math.max(0,-x.minY)),x.dispose(),w&&m&&(!c||c.score<p)&&(c={o:g,score:p,hits:m,total:w}),u.textContent="Comparando "+d+" \xB7 "+f+" mm\u2026",await new Promise(M=>setTimeout(M,0)),l!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!c){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}Qt("receiver").value=c.o.kind,Qt("radius").value=c.o.r,Qt("aperture").value=c.o.arc;for(let d of["rx","ry","rz","tilt"])Qt(d).value=0;n(),u.textContent=c.hits+"/"+c.total+" rayos sobre "+h.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{Qt("searchWall").disabled=!1}}}async function U_(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:v}=await import("node:module");var o=v(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function v(D,V,le=(Ee=>Ee)){if(V)for(let Ee of V)D.push_back(le(Ee));return D}function y(D=0){return typeof D!="object"&&(D={segments:D}),{...t._DefaultCircularQuality(),...D}}t.segmentsFor=function(D,V){return t._SegmentsFor(y(V),D)},t.forDivisions=function(D,V){return t._ForDivisions(D,V)};function A(D,V=(le=>le)){let le=[],Ee=D.size();for(let Ne=0;Ne<Ee;Ne++)le.push(V(D.get(Ne)));return le}function P(D,V,le){let Ee={failed:!1,failure:void 0},Ne=Ju(D(Ee),V),it;try{it=le(Ne)}finally{Ku(Ne)}if(Ee.failed)throw it.delete(),Ee.failure;return it}function O(D){return D._IsEmpty()?D.status():"NoError"}function j(D){let V=O(D);if(V!=="NoError")throw new t.ManifoldError(V)}function Q(D){for(let V of D){let le=O(V);if(le!=="NoError"){for(let Ee of D)Ee.delete();throw new t.ManifoldError(le)}}return D}function Z(D){return Q([D])[0]}function ce(D){return typeof D?.[0]=="number"||typeof D?.x=="number"}function xe(D){let V=Array.isArray(D)?D:[...D];if(V.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};ce(V[0])&&(V=[V]);let le=V.length,Ee=0,Ne=V!==D;for(let en=0;en<le;en++){let Gn=V[en];Array.isArray(Gn)||(Ne||(V=V.slice(),Ne=!0),Gn=[...Gn],V[en]=Gn),Ee+=Gn.length}let it=new Float64Array(Ee*2),It=new Uint32Array(le+1),yt=0,Xt=0;for(let en=0;en<le;en++){let Gn=V[en],jt=Gn.length;for(let Gs=0;Gs<jt;Gs++){let Ws=Gn[Gs];Array.isArray(Ws)?(it[yt++]=Ws[0],it[yt++]=Ws[1]):(it[yt++]=Ws.x,it[yt++]=Ws.y)}Xt+=jt,It[en+1]=Xt}return{points:it,offsets:It}}function we(D){return D[0]instanceof Array?{x:D[0][0],y:D[0][1]}:typeof D[0]=="number"?{x:D[0],y:D[1]??0}:D[0]}function Re(D){return D[0]instanceof Array?{x:D[0][0],y:D[0][1],z:D[0][2]}:typeof D[0]=="number"?{x:D[0],y:D[1]??0,z:D[2]??0}:D[0]}function ze(D){if(D==="Square")return 0;if(D==="Round")return 1;if(D==="Miter")return 2;if(D==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ye(D,V){if(D.length!==V)throw new TypeError(`Expected matrix with ${V} elements`)}let Ke=t.CrossSection;function ot(D,V){if(D instanceof Ke)return V(D);let le=new t.CrossSection(D);try{return V(le)}finally{le.delete()}}t.CrossSection.prototype.translate=function(...D){return this._Translate(we(D))},t.CrossSection.prototype.scale=function(D){return typeof D=="number"?this._Scale({x:D,y:D}):this._Scale(we([D]))},t.CrossSection.prototype.transform=function(D){return Ye(D,9),this._Transform(D)},t.CrossSection.prototype.mirror=function(D){return this._Mirror(we([D]))},t.CrossSection.prototype.warp=function(D){return P(V=>function(le){if(!V.failed)try{let Ee=nt(le,"double"),Ne=nt(le+8,"double"),it=[Ee,Ne];D(it),I(le,it[0],"double"),I(le+8,it[1],"double")}catch(Ee){V.failed=!0,V.failure=Ee}},"vi",V=>this._Warp(V))},t.CrossSection.prototype.warpBatch=function(D){return P(V=>function(le,Ee){if(!V.failed)try{let Ne=t.HEAPF64??K;if(!Ne)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let it=new Float64Array(Ne.buffer,le,Ee*2).slice();D(it,Ee);let It=t.HEAPF64??K;new Float64Array(It.buffer,le,Ee*2).set(it)}catch(Ne){V.failed=!0,V.failure=Ne}},"vii",V=>this._WarpBatch(V))},t.CrossSection.prototype.decompose=function(){let D=this._Decompose(),V=A(D);return D.delete(),V},t.CrossSection.prototype.bounds=function(){let D=this._Bounds();return{min:["x","y"].map(V=>D.min[V]),max:["x","y"].map(V=>D.max[V])}},t.CrossSection.prototype.windingNumber=function(D){let V=new t.Vector_vec2;for(let Ne of D)V.push_back(we([Ne]));let le=this._WindingNumber(V);V.delete();let Ee=A(le);return le.delete(),Ee},t.CrossSection.prototype.offset=function(D,V="Round",le=2,Ee=0){return this._Offset(D,ze(V),le,y(Ee))},t.CrossSection.prototype.simplify=function(D=0){return this._Simplify(D)},t.CrossSection.prototype.extrude=function(D,V=0,le=0,Ee=[1,1],Ne=!1){typeof Ee=="number"&&(Ee=[Ee,Ee]),Ee=we([Ee]);let it=this._ToPolygons(),It=t._Extrude(it,D,V,le,Ee);it.delete();let yt=Z(It);if(!Ne)return yt;let Xt=yt._Translate({x:0,y:0,z:-D/2});return yt.delete(),Xt},t.CrossSection.prototype.revolve=function(D=0,V=360){let le=this._ToPolygons(),Ee=t._Revolve(le,y(D),V);return le.delete(),Z(Ee)},t.CrossSection.prototype.add=function(D){return ot(D,V=>this._add(V))},t.CrossSection.prototype.subtract=function(D){return ot(D,V=>this._subtract(V))},t.CrossSection.prototype.intersect=function(D){return ot(D,V=>this._intersect(V))},t.CrossSection.prototype.toPolygons=function(){let{points:D,offsets:V}=this._ToPolygonsPacked(),le=V.length-1,Ee=new Array(le);for(let Ne=0;Ne<le;Ne++){let it=V[Ne],It=V[Ne+1],yt=new Array(It-it);for(let Xt=it,en=0;Xt<It;Xt++,en++)yt[en]=[D[Xt*2],D[Xt*2+1]];Ee[Ne]=yt}return Ee},t.Manifold.prototype.warp=function(D){let V=P(le=>function(Ee){if(!le.failed)try{let Ne=nt(Ee,"double"),it=nt(Ee+8,"double"),It=nt(Ee+16,"double"),yt=[Ne,it,It];D(yt),I(Ee,yt[0],"double"),I(Ee+8,yt[1],"double"),I(Ee+16,yt[2],"double")}catch(Ne){le.failed=!0,le.failure=Ne}},"vi",le=>this._Warp(le));return Z(V)},t.Manifold.prototype.warpBatch=function(D){let V=P(le=>function(Ee,Ne){if(!le.failed)try{let it=t.HEAPF64??K;if(!it)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let It=new Float64Array(it.buffer,Ee,Ne*3).slice();D(It,Ne);let yt=t.HEAPF64??K;new Float64Array(yt.buffer,Ee,Ne*3).set(It)}catch(it){le.failed=!0,le.failure=it}},"vii",le=>this._WarpBatch(le));return Z(V)};for(let D of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let V=t.Manifold.prototype["_"+D[0].toUpperCase()+D.slice(1)];t.Manifold.prototype[D]=function(...le){return Z(V.apply(this,le))}}t.Manifold.prototype.asOriginal=function(D=-1){return Z(this._AsOriginal(D))};for(let D of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let V=t.Manifold.prototype["_"+D[0].toUpperCase()+D.slice(1)];t.Manifold.prototype[D]=function(...le){return j(this),V.apply(this,le)}}t.Manifold.prototype.getPrecision=function(){let D=this._GetPrecision();return j(this),D},t.Manifold.prototype.minGap=function(D,V){return j(this),j(D),this._MinGap(D,V)},t.Manifold.prototype.calculateNormals=function(D=52.5){return Z(this._CalculateNormals(D))},t.Manifold.prototype.smoothByNormals=function(){return Z(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(D,V){let le=this._NumProp(),Ee=P(Ne=>function(it,It,yt){if(!Ne.failed)try{let Xt=[];for(let jt=0;jt<D;++jt)Xt[jt]=nt(it+8*jt,"double");let en=[];for(let jt=0;jt<3;++jt)en[jt]=nt(It+8*jt,"double");let Gn=[];for(let jt=0;jt<le;++jt)Gn[jt]=nt(yt+8*jt,"double");V(Xt,en,Gn);for(let jt=0;jt<D;++jt)I(it+8*jt,Xt[jt],"double")}catch(Xt){Ne.failed=!0,Ne.failure=Xt}},"viii",Ne=>this._SetProperties(D,Ne));return Z(Ee)},t.Manifold.prototype.translate=function(...D){return this._Translate(Re(D))},t.Manifold.prototype.rotate=function(D,V,le){return Array.isArray(D)?this._Rotate(...D):this._Rotate(D,V??0,le??0)},t.Manifold.prototype.scale=function(D){return typeof D=="number"?this._Scale({x:D,y:D,z:D}):this._Scale(Re([D]))},t.Manifold.prototype.transform=function(D){return Ye(D,16),this._Transform(D)},t.Manifold.prototype.mirror=function(D){return this._Mirror(Re([D]))},t.Manifold.prototype.trimByPlane=function(D,V=0){return this._TrimByPlane(Re([D]),V)},t.Manifold.prototype.slice=function(D=0){j(this);let V=this._Slice(D),le=new Ke(V);return V.delete(),le},t.Manifold.prototype.project=function(){j(this);let D=this._Project(),V=new Ke(D);return D.delete(),V},t.Manifold.prototype.windingNumber=function(D){j(this);let V=new t.Vector_vec3;for(let Ne of D)V.push_back(Re([Ne]));let le=this._WindingNumber(V);V.delete();let Ee=A(le);return le.delete(),Ee},t.Manifold.prototype.rayCast=function(D,V){j(this);let le=this._RayCast(Re([D]),Re([V])),Ee=A(le,Ne=>({originalID:Ne.originalID,faceID:Ne.faceID,distance:Ne.distance,position:["x","y","z"].map(it=>Ne.position[it]),normal:["x","y","z"].map(it=>Ne.normal[it]),crossing:Ne.crossing}));return le.delete(),Ee},t.Manifold.prototype.split=function(D){let V=this._Split(D),le=A(V);return V.delete(),Q(le)},t.Manifold.prototype.splitByPlane=function(D,V=0){let le=this._SplitByPlane(Re([D]),V),Ee=A(le);return le.delete(),Q(Ee)},t.Manifold.prototype.decompose=function(){let D=this._Decompose(),V=A(D);return D.delete(),Q(V)},t.Manifold.prototype.boundingBox=function(){j(this);let D=this._boundingBox();return{min:["x","y","z"].map(V=>D.min[V]),max:["x","y","z"].map(V=>D.max[V])}},t.Manifold.prototype.simplify=function(D=0){return Z(this._Simplify(D))};class ht{constructor(V,{numProp:le=3,triVerts:Ee=new Uint32Array,vertProperties:Ne=new V,mergeFromVert:it=new Uint32Array,mergeToVert:It=new Uint32Array,runIndex:yt=new Uint32Array,runOriginalID:Xt=new Uint32Array,faceID:en=new Uint32Array,halfedgeTangent:Gn=new V,runTransform:jt=new V,runFlags:Gs=new Uint8Array}={}){this.numProp=le,this.triVerts=Ee,this.vertProperties=Ne,this.mergeFromVert=it,this.mergeToVert=It,this.runIndex=yt,this.runOriginalID=Xt,this.faceID=en,this.halfedgeTangent=Gn,this.runTransform=jt,this.runFlags=Gs}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(V){return this.triVerts.subarray(3*V,3*(V+1))}position(V){return this.vertProperties.subarray(this.numProp*V,this.numProp*V+3)}extras(V){return this.vertProperties.subarray(this.numProp*V+3,this.numProp*(V+1))}tangent(V){return this.halfedgeTangent.subarray(4*V,4*(V+1))}transform(V){let le=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(V>=0&&12*(V+1)<=(this.runTransform?.length??0)))return le;for(let Ee of[0,1,2,3])for(let Ne of[0,1,2])le[4*Ee+Ne]=this.runTransform[12*V+3*Ee+Ne];return le}backside(V){return this.runFlags!=null&&V<this.runFlags.length&&(this.runFlags[V]&1)!==0}hasNormals(V){return this.runFlags!=null&&V<this.runFlags.length&&(this.runFlags[V]&2)!==0}}class vt extends ht{constructor(V){super(Float32Array,V)}merge(V=0){return new vt(t._Merge(this,V))}}class Ut extends ht{constructor(V){super(Float64Array,V)}merge(V=0){return new Ut(t._Merge64(this,V))}}let Nt=Symbol.for("manifold-3d.Mesh64");Ut.prototype[Nt]=!0,t.Mesh=vt,t.Mesh64=Ut,t.Manifold.prototype.getMesh=function(){return j(this),new vt(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return j(this),new Ut(this._GetMesh64JS())},t.ManifoldError=function(V,...le){let Ee=t._ErrorMessage(t.status[V]?.value??-1),Ne=Error.apply(this,[Ee,...le]);Ne.name=this.name="ManifoldError",this.message=Ne.message,this.stack=Ne.stack,this.code=V},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(D){let{points:V,offsets:le}=xe(D);return t._OfPolygonsPacked(V,le)},t.CrossSection.evenOdd=function(D){let{points:V,offsets:le}=xe(D);return t._EvenOdd(V,le)},t.CrossSection.nonZero=function(D){let{points:V,offsets:le}=xe(D);return t._NonZero(V,le)},t.CrossSection.square=function(...D){let V;D.length==0?V={x:1,y:1}:typeof D[0]=="number"?V={x:D[0],y:D[0]}:V=we(D);let le=D[1]||!1;return t._Square(V,le)},t.CrossSection.circle=function(D,V=0){return t._Circle(D,y(V))};function fn(D){return function(...V){V.length==1&&(V=V[0]);let le=new t.Vector_crossSection;for(let Ne of V)ot(Ne,it=>le.push_back(it));let Ee=t["_crossSection"+D](le);return le.delete(),Ee}}t.CrossSection.union=fn("UnionN"),t.CrossSection.difference=fn("DifferenceN"),t.CrossSection.intersection=fn("IntersectionN");function ln(D,V){v(D,V,le=>le instanceof Array?{x:le[0],y:le[1]}:le)}t.CrossSection.hull=function(...D){D.length==1&&(D=D[0]);let V=new t.Vector_vec2;for(let Ee of D)if(Ee instanceof Ke)t._crossSectionCollectVertices(V,Ee);else if(ce(Ee))ln(V,[Ee]);else{let Ne=ce(Ee[0])?[Ee]:Ee;for(let it of Ne)ln(V,it)}let le=t._crossSectionHullPoints(V);return V.delete(),le},t.CrossSection.prototype=Object.create(Ke.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>D=>D instanceof Ke});let yn=t.Manifold;t.Manifold=function(D){return Z(D?.[Nt]?t._FromMesh64(D):t._FromMesh(D))},t.Manifold.tetrahedron=function(){return Z(t._Tetrahedron())},t.Manifold.cube=function(...D){let V;D.length==0?V={x:1,y:1,z:1}:typeof D[0]=="number"?V={x:D[0],y:D[0],z:D[0]}:V=Re(D);let le=D[1]||!1;return Z(t._Cube(V,le))},t.Manifold.cylinder=function(D,V,le=-1,Ee=0,Ne=!1){return Z(t._Cylinder(D,V,le,y(Ee),Ne))},t.Manifold.sphere=function(D,V=0){return Z(t._Sphere(D,y(V)))},t.Manifold.extrude=function(D,V,le=0,Ee=0,Ne=[1,1],it=!1){return ot(D,It=>It.extrude(V,le,Ee,Ne,it))},t.Manifold.revolve=function(D,V=0,le=360){return ot(D,Ee=>Ee.revolve(V,le))},t.Manifold.reserveIDs=function(D){return t._ReserveIDs(D)};function xn(D){return function(...V){V.length==1&&(V=V[0]);let le=new t.Vector_manifold;for(let Ne of V)le.push_back(Ne);let Ee=t["_manifold"+D+"N"](le);return le.delete(),Ee}}t.Manifold.union=xn("Union"),t.Manifold.difference=xn("Difference"),t.Manifold.intersection=xn("Intersection");function Nn(D,V,le){return P(Ee=>function(Ne){if(Ee.failed)return V-1;try{let it=nt(Ne,"double"),It=nt(Ne+8,"double"),yt=nt(Ne+16,"double");return D([it,It,yt])}catch(it){return Ee.failed=!0,Ee.failure=it,V-1}},"di",le)}t.Manifold.levelSet=function(D,V,le,Ee=0,Ne=-1){let it={min:{x:V.min[0],y:V.min[1],z:V.min[2]},max:{x:V.max[0],y:V.max[1],z:V.max[2]}};return Z(Nn(D,Ee,It=>t._LevelSet(It,it,le,Ee,Ne)))},t.ExecutionContext.prototype.fromMesh=function(D){return Z(D?.[Nt]?this._FromMesh64(D):this._FromMesh(D))},t.ExecutionContext.prototype.levelSet=function(D,V,le,Ee=0,Ne=-1){let it={min:{x:V.min[0],y:V.min[1],z:V.min[2]},max:{x:V.max[0],y:V.max[1],z:V.max[2]}};return Z(Nn(D,Ee,It=>this._LevelSet(It,it,le,Ee,Ne)))};function Hn(D,V){v(D,V,le=>le instanceof Array?{x:le[0],y:le[1],z:le[2]}:le)}t.Manifold.hull=function(...D){D.length==1&&(D=D[0]);let V=[],le=new t.Vector_vec3;for(let yt of D)yt instanceof yn?V.push(yt):ce(yt)?Hn(le,[yt]):Hn(le,yt);if(le.size()==0){let yt=new t.Vector_manifold;v(yt,V),le.delete();let Xt=t._manifoldHull(yt);return yt.delete(),Z(Xt)}let Ee=1/0;for(let yt of V){let Xt=O(yt);if(Xt!=="NoError")throw le.delete(),new t.ManifoldError(Xt);t._manifoldCollectVertices(le,yt),yt._IsEmpty()||(Ee=Math.min(Ee,yt._GetPrecision()))}let Ne=t._manifoldHullPoints(le);if(le.delete(),!isFinite(Ee)||Ee==Ne._GetPrecision())return Z(Ne);let it=Ne._WithPrecision(Ee);Ne.delete();let It=it._Hull();return it.delete(),Z(It)},t.Manifold.prototype=Object.create(yn.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>D=>D instanceof yn}),t.triangulate=function(D,V=-1,le=!0){let{points:Ee,offsets:Ne}=xe(D),it=t._Triangulate(Ee,Ne,V,le),It=it.length/3,yt=new Array(It);for(let Xt=0,en=0;Xt<It;Xt++,en+=3)yt[Xt]=[it[en],it[en+1],it[en+2]];return yt},t.version=function(){let D=t._Version();return[D[0],D[1],D[2]]}};var l=[],c="./this.program",u=(v,y)=>{throw y},h=document.currentScript.src,d="";function f(v){return t.locateFile?t.locateFile(v,d):d+v}var g,x;if(s){var p=o("node:fs");h.startsWith("file:")&&(d=o("node:path").dirname(o("node:url").fileURLToPath(h))+"/"),x=v=>{v=N(v)?new URL(v):v;var y=p.readFileSync(v);return y},g=async(v,y=!0)=>{v=N(v)?new URL(v):v;var A=p.readFileSync(v,y?void 0:"utf8");return A},process.argv.length>1&&(c=process.argv[1].replace(/\\/g,"/")),l=process.argv.slice(2),u=(v,y)=>{throw process.exitCode=v,y}}else if(i||r){try{d=new URL(".",h).href}catch{}r&&(x=v=>{var y=new XMLHttpRequest;return y.open("GET",v,!1),y.responseType="arraybuffer",y.send(null),new Uint8Array(y.response)}),g=async v=>{if(N(v))return new Promise((A,P)=>{var O=new XMLHttpRequest;O.open("GET",v,!0),O.responseType="arraybuffer",O.onload=()=>{if(O.status==200||O.status==0&&O.response){A(O.response);return}P(O.status)},O.onerror=P,O.send(null)});var y=await fetch(v,{credentials:"same-origin"});if(y.ok)return y.arrayBuffer();throw new Error(y.status+" : "+y.url)}}var m=console.log.bind(console),w=console.error.bind(console),M,E=!1,N=v=>v.startsWith("file://"),C,R,F,Y,_,b,k,z,H,K,G,ne,te=!1;function Ae(){var v=To.buffer;F=new Int8Array(v),_=new Int16Array(v),Y=new Uint8Array(v),b=new Uint16Array(v),k=new Int32Array(v),z=new Uint32Array(v),H=new Float32Array(v),K=new Float64Array(v),G=new BigInt64Array(v),ne=new BigUint64Array(v)}function Me(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Xe(t.preRun.shift());L(Qe)}function W(){te=!0,br.K()}function de(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Pe(t.postRun.shift());L(et)}function he(v){t.onAbort?.(v),v="Aborted("+v+")",w(v),E=!0,v+=". Build with -sASSERTIONS for more info.";var y=new WebAssembly.RuntimeError(v);throw R?.(y),y}var X;function ie(){return t.locateFile?f("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function ge(v){if(v==X&&M)return new Uint8Array(M);if(x)return x(v);throw"both async and sync fetching of the wasm failed"}async function ye(v){if(!M)try{var y=await g(v);return new Uint8Array(y)}catch{}return ge(v)}async function Fe(v,y){try{var A=await ye(v),P=await WebAssembly.instantiate(A,y);return P}catch(O){w(`failed to asynchronously prepare wasm: ${O}`),he(O)}}async function Se(v,y,A){if(!v&&!N(y)&&!s)try{var P=fetch(y,{credentials:"same-origin"}),O=await WebAssembly.instantiateStreaming(P,A);return O}catch(j){w(`wasm streaming compile failed: ${j}`),w("falling back to ArrayBuffer instantiation")}return Fe(y,A)}function Ie(){var v={a:Np};return v}async function Ge(){function v(j,Q){return br=j.exports,br=Fp(br),Up(br),Ae(),br}function y(j){return v(j.instance)}var A=Ie();if(t.instantiateWasm)return new Promise((j,Q)=>{t.instantiateWasm(A,(Z,ce)=>{j(v(Z,ce))})});X??(X=ie());var P=await Se(M,X,A),O=y(P);return O}class _e{constructor(y){th(this,"name","ExitStatus");this.message=`Program terminated with exit(${y})`,this.status=y}}var L=v=>{for(;v.length>0;)v.shift()(t)},et=[],Pe=v=>et.push(v),Qe=[],Xe=v=>Qe.push(v);function nt(v,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":return F[v>>>0];case"i8":return F[v>>>0];case"i16":return _[v>>>1>>>0];case"i32":return k[v>>>2>>>0];case"i64":return G[v>>>3>>>0];case"float":return H[v>>>2>>>0];case"double":return K[v>>>3>>>0];case"*":return z[v>>>2>>>0];default:he(`invalid type for getValue: ${y}`)}}var Ze=!0;function I(v,y,A="i8"){switch(A.endsWith("*")&&(A="*"),A){case"i1":F[v>>>0]=y;break;case"i8":F[v>>>0]=y;break;case"i16":_[v>>>1>>>0]=y;break;case"i32":k[v>>>2>>>0]=y;break;case"i64":G[v>>>3>>>0]=BigInt(y);break;case"float":H[v>>>2>>>0]=y;break;case"double":K[v>>>3>>>0]=y;break;case"*":z[v>>>2>>>0]=y;break;default:he(`invalid type for setValue: ${A}`)}}class S{constructor(y){this.excPtr=y,this.ptr=y-24}set_type(y){z[this.ptr+4>>>2>>>0]=y}get_type(){return z[this.ptr+4>>>2>>>0]}set_destructor(y){z[this.ptr+8>>>2>>>0]=y}get_destructor(){return z[this.ptr+8>>>2>>>0]}set_caught(y){y=y?1:0,F[this.ptr+12>>>0]=y}get_caught(){return F[this.ptr+12>>>0]!=0}set_rethrown(y){y=y?1:0,F[this.ptr+13>>>0]=y}get_rethrown(){return F[this.ptr+13>>>0]!=0}init(y,A){this.set_adjusted_ptr(0),this.set_type(y),this.set_destructor(A)}set_adjusted_ptr(y){z[this.ptr+16>>>2>>>0]=y}get_adjusted_ptr(){return z[this.ptr+16>>>2>>>0]}}var re=0,fe=0;function ve(v,y,A){v>>>=0,y>>>=0,A>>>=0;var P=new S(v);throw P.init(y,A),re=v,fe++,re}var pe=()=>he(""),qe={},Te=v=>{for(;v.length;){var y=v.pop(),A=v.pop();A(y)}};function Ue(v){return this.fromWireType(z[v>>>2>>>0])}var lt={},be={},Ve={},ct=class extends Error{constructor(y){super(y),this.name="InternalError"}},at=v=>{throw new ct(v)},Be=(v,y,A)=>{v.forEach(Z=>Ve[Z]=y);function P(Z){var ce=A(Z);ce.length!==v.length&&at("Mismatched type converter count");for(var xe=0;xe<v.length;++xe)ee(v[xe],ce[xe])}var O=new Array(y.length),j=[],Q=0;for(let[Z,ce]of y.entries())be.hasOwnProperty(ce)?O[Z]=be[ce]:(j.push(ce),lt.hasOwnProperty(ce)||(lt[ce]=[]),lt[ce].push(()=>{O[Z]=be[ce],++Q,Q===j.length&&P(O)}));j.length===0&&P(O)},mt=function(v){v>>>=0;var y=qe[v];delete qe[v];var A=y.rawConstructor,P=y.rawDestructor,O=y.fields,j=O.map(Q=>Q.getterReturnType).concat(O.map(Q=>Q.setterArgumentType));Be([v],j,Q=>{var Z={};for(var[ce,xe]of O.entries()){let we=Q[ce],Re=xe.getter,ze=xe.getterContext,Ye=Q[ce+O.length],Ke=xe.setter,ot=xe.setterContext;Z[xe.fieldName]={read:ht=>we.fromWireType(Re(ze,ht)),write:(ht,vt)=>{var Ut=[];Ke(ot,ht,Ye.toWireType(Ut,vt)),Te(Ut)},optional:we.optional}}return[{name:y.name,fromWireType:we=>{var Re={};for(var ze in Z)Re[ze]=Z[ze].read(we);return P(we),Re},toWireType:(we,Re)=>{for(var ze in Z)if(!(ze in Re)&&!Z[ze].optional)throw new TypeError(`Missing field: "${ze}"`);var Ye=A();for(ze in Z)Z[ze].write(Ye,Re[ze]);return we!==null&&we.push(P,Ye),Ye},readValueFromPointer:Ue,destructorFunction:P}]})},ue=v=>{v>>>=0;for(var y="";;){var A=Y[v++>>>0];if(!A)return y;y+=String.fromCharCode(A)}},He=class extends Error{constructor(y){super(y),this.name="BindingError"}},U=v=>{throw new He(v)};function Ce(v,y,A={}){var P=y.name;if(v||U(`type "${P}" must have a positive integer typeid pointer`),be.hasOwnProperty(v)){if(A.ignoreDuplicateRegistrations)return;U(`Cannot register type '${P}' twice`)}if(be[v]=y,delete Ve[v],lt.hasOwnProperty(v)){var O=lt[v];delete lt[v],O.forEach(j=>j())}}function ee(v,y,A={}){return Ce(v,y,A)}var ae=(v,y,A)=>{switch(y){case 1:return A?P=>F[P>>>0]:P=>Y[P>>>0];case 2:return A?P=>_[P>>>1>>>0]:P=>b[P>>>1>>>0];case 4:return A?P=>k[P>>>2>>>0]:P=>z[P>>>2>>>0];case 8:return A?P=>G[P>>>3>>>0]:P=>ne[P>>>3>>>0];default:throw new TypeError(`invalid integer width (${y}): ${v}`)}},De=function(v,y,A,P,O){v>>>=0,y>>>=0,A>>>=0,y=ue(y);let j=P===0n,Q=Z=>Z;if(j){let Z=A*8;Q=ce=>BigInt.asUintN(Z,ce),O=Q(O)}ee(v,{name:y,fromWireType:Q,toWireType:(Z,ce)=>(typeof ce=="number"&&(ce=BigInt(ce)),ce),readValueFromPointer:ae(y,A,!j),destructorFunction:null})};function Oe(v,y,A,P){v>>>=0,y>>>=0,y=ue(y),ee(v,{name:y,fromWireType:function(O){return!!O},toWireType:function(O,j){return j?A:P},readValueFromPointer:function(O){return this.fromWireType(Y[O>>>0])},destructorFunction:null})}var dt=v=>({count:v.count,deleteScheduled:v.deleteScheduled,preservePointerOnDelete:v.preservePointerOnDelete,ptr:v.ptr,ptrType:v.ptrType,smartPtr:v.smartPtr,smartPtrType:v.smartPtrType}),Bt=v=>{function y(A){return A.$$.ptrType.registeredClass.name}U(y(v)+" instance already deleted")},Wt=!1,Mt=v=>{},Jt=v=>{v.smartPtr?v.smartPtrType.rawDestructor(v.smartPtr):v.ptrType.registeredClass.rawDestructor(v.ptr)},Sn=v=>{v.count.value-=1;var y=v.count.value===0;y&&Jt(v)},dn=v=>globalThis.FinalizationRegistry?(Wt=new FinalizationRegistry(y=>{Sn(y.$$)}),dn=y=>{var A=y.$$,P=!!A.smartPtr;if(P){var O={$$:A};Wt.register(y,O,y)}return y},Mt=y=>Wt.unregister(y),dn(v)):(dn=y=>y,v),fi=[],Zn=()=>{for(;fi.length;){var v=fi.pop();v.$$.deleteScheduled=!1,v.delete()}},qr,wo=()=>{let v=vr.prototype;Object.assign(v,{isAliasOf(A){if(!(this instanceof vr)||!(A instanceof vr))return!1;var P=this.$$.ptrType.registeredClass,O=this.$$.ptr;A.$$=A.$$;for(var j=A.$$.ptrType.registeredClass,Q=A.$$.ptr;P.baseClass;)O=P.upcast(O),P=P.baseClass;for(;j.baseClass;)Q=j.upcast(Q),j=j.baseClass;return P===j&&O===Q},clone(){if(this.$$.ptr||Bt(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var A=dn(Object.create(Object.getPrototypeOf(this),{$$:{value:dt(this.$$)}}));return A.$$.count.value+=1,A.$$.deleteScheduled=!1,A},delete(){this.$$.ptr||Bt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&U("Object already scheduled for deletion"),Mt(this),Sn(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Bt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&U("Object already scheduled for deletion"),fi.push(this),fi.length===1&&qr&&qr(Zn),this.$$.deleteScheduled=!0,this}});let y=Symbol.dispose;y&&(v[y]=v.delete)};function vr(){}var wi=(v,y)=>Object.defineProperty(y,"name",{value:v}),zs={},yr=(v,y,A)=>{if(v[y].overloadTable===void 0){var P=v[y];v[y]=function(...O){return v[y].overloadTable.hasOwnProperty(O.length)||U(`Function '${A}' called with an invalid number of arguments (${O.length}) - expects one of (${v[y].overloadTable})!`),v[y].overloadTable[O.length].apply(this,O)},v[y].overloadTable=[],v[y].overloadTable[P.argCount]=P}},qi=(v,y,A)=>{t.hasOwnProperty(v)?((A===void 0||t[v].overloadTable!==void 0&&t[v].overloadTable[A]!==void 0)&&U(`Cannot register public name '${v}' twice`),yr(t,v,v),t[v].overloadTable.hasOwnProperty(A)&&U(`Cannot register multiple overloads of a function with the same number of arguments (${A})!`),t[v].overloadTable[A]=y):(t[v]=y,t[v].argCount=A)},Eo=48,il=57,rl=v=>{v=v.replace(/[^a-zA-Z0-9_]/g,"$");var y=v.charCodeAt(0);return y>=Eo&&y<=il?`_${v}`:v};function sl(v,y,A,P,O,j,Q,Z){this.name=v,this.constructor=y,this.instancePrototype=A,this.rawDestructor=P,this.baseClass=O,this.getActualType=j,this.upcast=Q,this.downcast=Z,this.pureVirtualFunctions=[]}var T=(v,y,A)=>{for(;y!==A;)y.upcast||U(`Expected null or instance of ${A.name}, got an instance of ${y.name}`),v=y.upcast(v),y=y.baseClass;return v},$=v=>{if(v===null)return"null";var y=typeof v;return y==="object"||y==="array"||y==="function"?v.toString():""+v};function se(v,y){if(y===null)return this.isReference&&U(`null is not a valid ${this.name}`),0;y.$$||U(`Cannot pass "${$(y)}" as a ${this.name}`),y.$$.ptr||U(`Cannot pass deleted object as a pointer of type ${this.name}`);var A=y.$$.ptrType.registeredClass,P=T(y.$$.ptr,A,this.registeredClass);return P}function oe(v,y){var A;if(y===null)return this.isReference&&U(`null is not a valid ${this.name}`),this.isSmartPointer?(A=this.rawConstructor(),v!==null&&v.push(this.rawDestructor,A),A):0;(!y||!y.$$)&&U(`Cannot pass "${$(y)}" as a ${this.name}`),y.$$.ptr||U(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&y.$$.ptrType.isConst&&U(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);var P=y.$$.ptrType.registeredClass;if(A=T(y.$$.ptr,P,this.registeredClass),this.isSmartPointer)switch(y.$$.smartPtr===void 0&&U("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:y.$$.smartPtrType===this?A=y.$$.smartPtr:U(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:A=y.$$.smartPtr;break;case 2:if(y.$$.smartPtrType===this)A=y.$$.smartPtr;else{var O=y.clone();A=this.rawShare(A,nn.toHandle(()=>O.delete())),v!==null&&v.push(this.rawDestructor,A)}break;default:U("Unsupported sharing policy")}return A}function J(v,y){if(y===null)return this.isReference&&U(`null is not a valid ${this.name}`),0;y.$$||U(`Cannot pass "${$(y)}" as a ${this.name}`),y.$$.ptr||U(`Cannot pass deleted object as a pointer of type ${this.name}`),y.$$.ptrType.isConst&&U(`Cannot convert argument of type ${y.$$.ptrType.name} to parameter type ${this.name}`);var A=y.$$.ptrType.registeredClass,P=T(y.$$.ptr,A,this.registeredClass);return P}var Le=(v,y,A)=>{if(y===A)return v;if(A.baseClass===void 0)return null;var P=Le(v,y,A.baseClass);return P===null?null:A.downcast(P)},We={},Je=(v,y)=>{for(y===void 0&&U("ptr should not be undefined");v.baseClass;)y=v.upcast(y),v=v.baseClass;return y},tt=(v,y)=>(y=Je(v,y),We[y]),ut=(v,y)=>{(!y.ptrType||!y.ptr)&&at("makeClassHandle requires ptr and ptrType");var A=!!y.smartPtrType,P=!!y.smartPtr;return A!==P&&at("Both smartPtrType and smartPtr must be specified"),y.count={value:1},dn(Object.create(v,{$$:{value:y,writable:!0}}))};function ft(v){var y=this.getPointee(v);if(!y)return this.destructor(v),null;var A=tt(this.registeredClass,y);if(A!==void 0){if(A.$$.count.value===0)return A.$$.ptr=y,A.$$.smartPtr=v,A.clone();var P=A.clone();return this.destructor(v),P}function O(){return this.isSmartPointer?ut(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:y,smartPtrType:this,smartPtr:v}):ut(this.registeredClass.instancePrototype,{ptrType:this,ptr:v})}var j=this.registeredClass.getActualType(y),Q=zs[j];if(!Q)return O.call(this);var Z;this.isConst?Z=Q.constPointerType:Z=Q.pointerType;var ce=Le(y,this.registeredClass,Z.registeredClass);return ce===null?O.call(this):this.isSmartPointer?ut(Z.registeredClass.instancePrototype,{ptrType:Z,ptr:ce,smartPtrType:this,smartPtr:v}):ut(Z.registeredClass.instancePrototype,{ptrType:Z,ptr:ce})}var rt=()=>{Object.assign(Et.prototype,{getPointee(v){return this.rawGetPointee&&(v=this.rawGetPointee(v)),v},destructor(v){this.rawDestructor?.(v)},readValueFromPointer:Ue,fromWireType:ft})};function Et(v,y,A,P,O,j,Q,Z,ce,xe,we){this.name=v,this.registeredClass=y,this.isReference=A,this.isConst=P,this.isSmartPointer=O,this.pointeeType=j,this.sharingPolicy=Q,this.rawGetPointee=Z,this.rawConstructor=ce,this.rawShare=xe,this.rawDestructor=we,!O&&y.baseClass===void 0?P?(this.toWireType=se,this.destructorFunction=null):(this.toWireType=J,this.destructorFunction=null):this.toWireType=oe}var zt=(v,y,A)=>{t.hasOwnProperty(v)||at("Replacing nonexistent public symbol"),t[v].overloadTable!==void 0&&A!==void 0?t[v].overloadTable[A]=y:(t[v]=y,t[v].argCount=A)},Ht=v=>Hs.get(v),In=(v,y,A=[],P=!1)=>{var O=Ht(y),j=O(...A);function Q(Z){return v[0]=="p"?Z>>>0:Z}return Q(j)},Ct=(v,y,A=!1)=>(...P)=>In(v,y,P,A),$e=(v,y,A=!1)=>{v=ue(v);function P(){if(v.includes("p"))return Ct(v,y,A);var j=Ht(y);return j}var O=P();return typeof O!="function"&&U(`unknown function pointer with signature ${v}: ${y}`),O};class an extends Error{}var At=v=>{var y=Qu(v),A=ue(y);return Ei(y),A},wn=(v,y)=>{var A=[],P={};function O(j){if(!P[j]&&!be[j]){if(Ve[j]){Ve[j].forEach(O);return}A.push(j),P[j]=!0}}throw y.forEach(O),new an(`${v}: `+A.map(At).join([", "]))};function Yi(v,y,A,P,O,j,Q,Z,ce,xe,we,Re,ze){v>>>=0,y>>>=0,A>>>=0,P>>>=0,O>>>=0,j>>>=0,Q>>>=0,Z>>>=0,ce>>>=0,xe>>>=0,we>>>=0,Re>>>=0,ze>>>=0,we=ue(we),j=$e(O,j),Z&&(Z=$e(Q,Z)),xe&&(xe=$e(ce,xe)),ze=$e(Re,ze);var Ye=rl(we);qi(Ye,function(){wn(`Cannot construct ${we} due to unbound types`,[P])}),Be([v,y,A],P?[P]:[],Ke=>{var xn;Ke=Ke[0];var ot,ht;P?(ot=Ke.registeredClass,ht=ot.instancePrototype):ht=vr.prototype;var vt=wi(we,function(...Nn){if(Object.getPrototypeOf(this)!==Ut)throw new He(`Use 'new' to construct ${we}`);if(Nt.constructor_body===void 0)throw new He(`${we} has no accessible constructor`);var Hn=Nt.constructor_body[Nn.length];if(Hn===void 0)throw new He(`Tried to invoke ctor of ${we} with invalid number of parameters (${Nn.length}) - expected (${Object.keys(Nt.constructor_body).toString()}) parameters instead!`);return Hn.apply(this,Nn)}),Ut=Object.create(ht,{constructor:{value:vt}});vt.prototype=Ut;var Nt=new sl(we,vt,Ut,ze,ot,j,Z,xe);Nt.baseClass&&((xn=Nt.baseClass).__derivedClasses??(xn.__derivedClasses=[]),Nt.baseClass.__derivedClasses.push(Nt));var fn=new Et(we,Nt,!0,!1,!1),ln=new Et(we+"*",Nt,!1,!1,!1),yn=new Et(we+" const*",Nt,!1,!0,!1);return zs[v]={pointerType:ln,constPointerType:yn},zt(Ye,vt),[fn,ln,yn]})}var vn=(v,y)=>{for(var A=[],P=0;P<v;P++)A.push(z[y+P*4>>>2>>>0]);return A};function Vs(v){for(var y=1;y<v.length;++y)if(v[y]!==null&&v[y].destructorFunction===void 0)return!0;return!1}var Kt={ftfn:function(y,A,P,O,j,Q,Z,ce){return function(xe){var we=ce(null,xe),Re=P(O,we),ze=Q(Re);return ze}},ftf:function(y,A,P,O,j,Q,Z){return function(){var ce=P(O),xe=Q(ce);return xe}},tffn:function(y,A,P,O,j,Q,Z){return function(){var ce=Z(null,this);P(O,ce)}},ttfn:function(y,A,P,O,j,Q,Z){return function(){var ce=Z(null,this),xe=P(O,ce),we=Q(xe);return we}},ttfnn:function(y,A,P,O,j,Q,Z,ce){return function(xe){var we=Z(null,this),Re=ce(null,xe),ze=P(O,we,Re),Ye=Q(ze);return Ye}},ttfnntnnn:function(y,A,P,O,j,Q,Z,ce,xe,we,Re,ze,Ye){return function(Ke,ot,ht,vt,Ut){var Nt=Z(null,this),fn=ce(null,Ke),ln=xe(null,ot),yn=we(null,ht),xn=Re(null,vt),Nn=ze(null,Ut),Hn=P(O,Nt,fn,ln,yn,xn,Nn);Ye(ln);var D=Q(Hn);return D}},tffnt:function(y,A,P,O,j,Q,Z,ce,xe){return function(we){var Re=Z(null,this),ze=ce(null,we);P(O,Re,ze),xe(ze)}},tffnnt:function(y,A,P,O,j,Q,Z,ce,xe,we){return function(Re,ze){var Ye=Z(null,this),Ke=ce(null,Re),ot=xe(null,ze);P(O,Ye,Ke,ot),we(ot)}},ttfnnt:function(y,A,P,O,j,Q,Z,ce,xe,we){return function(Re,ze){var Ye=Z(null,this),Ke=ce(null,Re),ot=xe(null,ze),ht=P(O,Ye,Ke,ot);we(ot);var vt=Q(ht);return vt}},tffnn:function(y,A,P,O,j,Q,Z,ce){return function(xe){var we=Z(null,this),Re=ce(null,xe);P(O,we,Re)}},tffnnn:function(y,A,P,O,j,Q,Z,ce,xe){return function(we,Re){var ze=Z(null,this),Ye=ce(null,we),Ke=xe(null,Re);P(O,ze,Ye,Ke)}},ttfnnn:function(y,A,P,O,j,Q,Z,ce,xe){return function(we,Re){var ze=Z(null,this),Ye=ce(null,we),Ke=xe(null,Re),ot=P(O,ze,Ye,Ke),ht=Q(ot);return ht}},ttfnt:function(y,A,P,O,j,Q,Z,ce,xe){return function(we){var Re=Z(null,this),ze=ce(null,we),Ye=P(O,Re,ze);xe(ze);var Ke=Q(Ye);return Ke}},ttfnnnnt:function(y,A,P,O,j,Q,Z,ce,xe,we,Re,ze){return function(Ye,Ke,ot,ht){var vt=Z(null,this),Ut=ce(null,Ye),Nt=xe(null,Ke),fn=we(null,ot),ln=Re(null,ht),yn=P(O,vt,Ut,Nt,fn,ln);ze(ln);var xn=Q(yn);return xn}},ftfnn:function(y,A,P,O,j,Q,Z,ce,xe){return function(we,Re){var ze=ce(null,we),Ye=xe(null,Re),Ke=P(O,ze,Ye),ot=Q(Ke);return ot}},ftftn:function(y,A,P,O,j,Q,Z,ce,xe,we){return function(Re,ze){var Ye=ce(null,Re),Ke=xe(null,ze),ot=P(O,Ye,Ke);we(Ye);var ht=Q(ot);return ht}},ftfnt:function(y,A,P,O,j,Q,Z,ce,xe,we){return function(Re,ze){var Ye=ce(null,Re),Ke=xe(null,ze),ot=P(O,Ye,Ke);we(Ke);var ht=Q(ot);return ht}},fffnn:function(y,A,P,O,j,Q,Z,ce,xe){return function(we,Re){var ze=ce(null,we),Ye=xe(null,Re);P(O,ze,Ye)}},ttfntn:function(y,A,P,O,j,Q,Z,ce,xe,we){return function(Re,ze){var Ye=Z(null,this),Ke=ce(null,Re),ot=xe(null,ze),ht=P(O,Ye,Ke,ot);we(Ke);var vt=Q(ht);return vt}},ttfnnnn:function(y,A,P,O,j,Q,Z,ce,xe,we){return function(Re,ze,Ye){var Ke=Z(null,this),ot=ce(null,Re),ht=xe(null,ze),vt=we(null,Ye),Ut=P(O,Ke,ot,ht,vt),Nt=Q(Ut);return Nt}},ttfntt:function(y,A,P,O,j,Q,Z,ce,xe,we,Re){return function(ze,Ye){var Ke=Z(null,this),ot=ce(null,ze),ht=xe(null,Ye),vt=P(O,Ke,ot,ht);we(ot),Re(ht);var Ut=Q(vt);return Ut}},ftfnnntn:function(y,A,P,O,j,Q,Z,ce,xe,we,Re,ze,Ye){return function(Ke,ot,ht,vt,Ut){var Nt=ce(null,Ke),fn=xe(null,ot),ln=we(null,ht),yn=Re(null,vt),xn=ze(null,Ut),Nn=P(O,Nt,fn,ln,yn,xn);Ye(yn);var Hn=Q(Nn);return Hn}},ftfnnnnt:function(y,A,P,O,j,Q,Z,ce,xe,we,Re,ze,Ye){return function(Ke,ot,ht,vt,Ut){var Nt=ce(null,Ke),fn=xe(null,ot),ln=we(null,ht),yn=Re(null,vt),xn=ze(null,Ut),Nn=P(O,Nt,fn,ln,yn,xn);Ye(xn);var Hn=Q(Nn);return Hn}},ftfnnnn:function(y,A,P,O,j,Q,Z,ce,xe,we,Re){return function(ze,Ye,Ke,ot){var ht=ce(null,ze),vt=xe(null,Ye),Ut=we(null,Ke),Nt=Re(null,ot),fn=P(O,ht,vt,Ut,Nt),ln=Q(fn);return ln}},ftfntn:function(y,A,P,O,j,Q,Z,ce,xe,we,Re){return function(ze,Ye,Ke){var ot=ce(null,ze),ht=xe(null,Ye),vt=we(null,Ke),Ut=P(O,ot,ht,vt);Re(ht);var Nt=Q(Ut);return Nt}},ftfntnnn:function(y,A,P,O,j,Q,Z,ce,xe,we,Re,ze,Ye){return function(Ke,ot,ht,vt,Ut){var Nt=ce(null,Ke),fn=xe(null,ot),ln=we(null,ht),yn=Re(null,vt),xn=ze(null,Ut),Nn=P(O,Nt,fn,ln,yn,xn);Ye(fn);var Hn=Q(Nn);return Hn}},fff:function(y,A,P,O,j,Q,Z){return function(){P(O)}}};function pi(v,y,A,P){let O=[y?"t":"f",A?"t":"f",P?"t":"f"];for(let j=y?1:2;j<v.length;++j){let Q=v[j],Z="";Q.destructorFunction===void 0?Z="u":Q.destructorFunction===null?Z="n":Z="t",O.push(Z)}return O.join("")}function xr(v,y,A,P,O,j){var Q=y.length;Q<2&&U("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var Z=y[1]!==null&&A!==null,ce=Vs(y),xe=!y[0].isVoid,we=y[0],Re=y[1],ze=[v,U,P,O,Te,we.fromWireType.bind(we),Re?.toWireType.bind(Re)],Ye=2;Ye<Q;++Ye){var Ke=y[Ye];ze.push(Ke.toWireType.bind(Ke))}if(!ce)for(var Ye=Z?1:2;Ye<y.length;++Ye)y[Ye].destructorFunction!==null&&ze.push(y[Ye].destructorFunction);var ot=pi(y,Z,xe,j),ht=Kt[ot](...ze);return wi(v,ht)}var Un=function(v,y,A,P,O,j){v>>>=0,A>>>=0,P>>>=0,O>>>=0,j>>>=0;var Q=vn(y,A);O=$e(P,O),Be([],[v],Z=>{Z=Z[0];var ce=`constructor ${Z.name}`;if(Z.registeredClass.constructor_body===void 0&&(Z.registeredClass.constructor_body=[]),Z.registeredClass.constructor_body[y-1]!==void 0)throw new He(`Cannot register multiple constructors with identical number of parameters (${y-1}) for class '${Z.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return Z.registeredClass.constructor_body[y-1]=()=>{wn(`Cannot construct ${Z.name} due to unbound types`,Q)},Be([],Q,xe=>(xe.splice(1,0,null),Z.registeredClass.constructor_body[y-1]=xr(ce,xe,null,O,j),[])),[]})},Yr=v=>{v=v.trim();let y=v.indexOf("(");return y===-1?v:v.slice(0,y)},ol=function(v,y,A,P,O,j,Q,Z,ce,xe){v>>>=0,y>>>=0,P>>>=0,O>>>=0,j>>>=0,Q>>>=0;var we=vn(A,P);y=ue(y),y=Yr(y),j=$e(O,j,ce),Be([],[v],Re=>{Re=Re[0];var ze=`${Re.name}.${y}`;y.startsWith("@@")&&(y=Symbol[y.substring(2)]),Z&&Re.registeredClass.pureVirtualFunctions.push(y);function Ye(){wn(`Cannot call ${ze} due to unbound types`,we)}var Ke=Re.registeredClass.instancePrototype,ot=Ke[y];return ot===void 0||ot.overloadTable===void 0&&ot.className!==Re.name&&ot.argCount===A-2?(Ye.argCount=A-2,Ye.className=Re.name,Ke[y]=Ye):(yr(Ke,y,ze),Ke[y].overloadTable[A-2]=Ye),Be([],we,ht=>{var vt=xr(ze,ht,Re,j,Q,ce);return Ke[y].overloadTable===void 0?(vt.argCount=A-2,Ke[y]=vt):Ke[y].overloadTable[A-2]=vt,[]}),[]})},Ao=function(v,y,A){v>>>=0,y>>>=0,v=ue(v),Be([],[y],P=>(P=P[0],t[v]=P.fromWireType(A),[]))},Hu=[],_r=[0,1,,1,null,1,!0,1,!1,1];function al(v){v>>>=0,v>9&&--_r[v+1]===0&&(_r[v]=void 0,Hu.push(v))}var nn={toValue:v=>(v||U(`Cannot use deleted val. handle = ${v}`),_r[v]),toHandle:v=>{switch(v){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let y=Hu.pop()||_r.length;return _r[y]=v,_r[y+1]=1,y}}}},Gu={name:"emscripten::val",fromWireType:v=>{var y=nn.toValue(v);return al(v),y},toWireType:(v,y)=>nn.toHandle(y),readValueFromPointer:Ue,destructorFunction:null};function Uf(v){return v>>>=0,ee(v,Gu)}var ll=(v,y,A)=>{switch(y){case 1:return A?function(P){return this.fromWireType(F[P>>>0])}:function(P){return this.fromWireType(Y[P>>>0])};case 2:return A?function(P){return this.fromWireType(_[P>>>1>>>0])}:function(P){return this.fromWireType(b[P>>>1>>>0])};case 4:return A?function(P){return this.fromWireType(k[P>>>2>>>0])}:function(P){return this.fromWireType(z[P>>>2>>>0])};default:throw new TypeError(`invalid integer width (${y}): ${v}`)}};function Nf(v){return v===0?"object":v===1?"number":"string"}function Ff(v,y,A,P,O){v>>>=0,y>>>=0,A>>>=0,y=ue(y);let j=Nf(O);switch(j){case"object":{let xe=function(){};xe.values={},ee(v,{name:y,constructor:xe,valueType:j,fromWireType:function(we){return this.constructor.values[we]},toWireType:(we,Re)=>Re.value,readValueFromPointer:ll(y,A,P),destructorFunction:null}),qi(y,xe);break}case"number":{var Q={};ee(v,{name:y,keysMap:Q,valueType:j,fromWireType:xe=>xe,toWireType:(xe,we)=>we,readValueFromPointer:ll(y,A,P),destructorFunction:null}),qi(y,Q),delete t[y].argCount;break}case"string":{var Z={},ce={},Q={};ee(v,{name:y,valuesMap:Z,reverseMap:ce,keysMap:Q,valueType:j,fromWireType:function(we){return this.reverseMap[we]},toWireType:function(we,Re){return this.valuesMap[Re]},readValueFromPointer:ll(y,A,P),destructorFunction:null}),qi(y,Q),delete t[y].argCount;break}}}var Wu=(v,y)=>{var A=be[v];return A===void 0&&U(`${y} has unknown type ${At(v)}`),A};function Of(v,y,A){v>>>=0,y>>>=0;var P=Wu(v,"enum");switch(y=ue(y),P.valueType){case"object":{var O=P.constructor,j=Object.create(P.constructor.prototype,{value:{value:A},constructor:{value:wi(`${P.name}_${y}`,function(){})}});O.values[A]=j,O[y]=j;break}case"number":{P.keysMap[y]=A;break}case"string":{P.valuesMap[y]=A,P.reverseMap[A]=y,P.keysMap[y]=y;break}}}var Bf=(v,y)=>{switch(y){case 4:return function(A){return this.fromWireType(H[A>>>2>>>0])};case 8:return function(A){return this.fromWireType(K[A>>>3>>>0])};default:throw new TypeError(`invalid float width (${y}): ${v}`)}},kf=function(v,y,A){v>>>=0,y>>>=0,A>>>=0,y=ue(y),ee(v,{name:y,fromWireType:P=>P,toWireType:(P,O)=>O,readValueFromPointer:Bf(y,A),destructorFunction:null})};function zf(v,y,A,P,O,j,Q,Z){v>>>=0,A>>>=0,P>>>=0,O>>>=0,j>>>=0;var ce=vn(y,A);v=ue(v),v=Yr(v),O=$e(P,O,Q),qi(v,function(){wn(`Cannot call ${v} due to unbound types`,ce)},y-1),Be([],ce,xe=>{var we=[xe[0],null].concat(xe.slice(1));return zt(v,xr(v,we,null,O,j,Q),y-1),[]})}var Vf=function(v,y,A,P,O){v>>>=0,y>>>=0,A>>>=0,y=ue(y);let j=P===0,Q=ce=>ce;if(j){var Z=32-8*A;Q=ce=>ce<<Z>>>Z,O=Q(O)}ee(v,{name:y,fromWireType:Q,toWireType:(ce,xe)=>xe,readValueFromPointer:ae(y,A,P!==0),destructorFunction:null})},Hf=(v,y,A)=>{let P=(O,j)=>{let Q=0;return{next(){if(Q>=O)return{done:!0};let Z=Q;return Q++,{value:j(Z),done:!1}},[Symbol.iterator](){return this}}};v[Symbol.iterator]||(v[Symbol.iterator]=function(){let O=this[y]();return P(O,j=>this[A](j))})},Gf=function(v,y,A,P){v>>>=0,y>>>=0,A>>>=0,P>>>=0,A=ue(A),P=ue(P),Be([],[v,y],O=>{let j=O[0];return Hf(j.registeredClass.instancePrototype,A,P),[]})};function Wf(v,y,A){v>>>=0,A>>>=0;var P=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],O=P[y];function j(Q){var Z=z[Q>>>2>>>0],ce=z[Q+4>>>2>>>0];return new O(F.buffer,ce,Z)}A=ue(A),ee(v,{name:A,fromWireType:j,readValueFromPointer:j},{ignoreDuplicateRegistrations:!0})}var Xf=Object.assign({optional:!0},Gu);function qf(v,y){v>>>=0,y>>>=0,ee(v,Xf)}var Yf=(v,y,A,P)=>{if(A>>>=0,!(P>0))return 0;for(var O=A,j=A+P-1,Q=0;Q<v.length;++Q){var Z=v.codePointAt(Q);if(Z<=127){if(A>=j)break;y[A++>>>0]=Z}else if(Z<=2047){if(A+1>=j)break;y[A++>>>0]=192|Z>>6,y[A++>>>0]=128|Z&63}else if(Z<=65535){if(A+2>=j)break;y[A++>>>0]=224|Z>>12,y[A++>>>0]=128|Z>>6&63,y[A++>>>0]=128|Z&63}else{if(A+3>=j)break;y[A++>>>0]=240|Z>>18,y[A++>>>0]=128|Z>>12&63,y[A++>>>0]=128|Z>>6&63,y[A++>>>0]=128|Z&63,Q++}}return y[A>>>0]=0,A-O},$f=(v,y,A)=>Yf(v,Y,y,A),jf=v=>{for(var y=0,A=0;A<v.length;++A){var P=v.charCodeAt(A);P<=127?y++:P<=2047?y+=2:P>=55296&&P<=57343?(y+=4,++A):y+=3}return y},Xu=globalThis.TextDecoder&&new TextDecoder,qu=(v,y,A,P)=>{var O=y+A;if(P)return O;for(;v[y]&&!(y>=O);)++y;return y},Zf=(v,y=0,A,P)=>{y>>>=0;var O=qu(v,y,A,P);if(O-y>16&&v.buffer&&Xu)return Xu.decode(v.subarray(y,O));for(var j="";y<O;){var Q=v[y++];if(!(Q&128)){j+=String.fromCharCode(Q);continue}var Z=v[y++]&63;if((Q&224)==192){j+=String.fromCharCode((Q&31)<<6|Z);continue}var ce=v[y++]&63;if((Q&240)==224?Q=(Q&15)<<12|Z<<6|ce:Q=(Q&7)<<18|Z<<12|ce<<6|v[y++]&63,Q<65536)j+=String.fromCharCode(Q);else{var xe=Q-65536;j+=String.fromCharCode(55296|xe>>10,56320|xe&1023)}}return j},Jf=(v,y,A)=>(v>>>=0,v?Zf(Y,v,y,A):"");function Kf(v,y){v>>>=0,y>>>=0,y=ue(y);var A=!0;ee(v,{name:y,fromWireType(P){var O=z[P>>>2>>>0],j=P+4,Q;if(A)Q=Jf(j,O,!0);else{Q="";for(var Z=0;Z<O;++Z)Q+=String.fromCharCode(Y[j+Z>>>0])}return Ei(P),Q},toWireType(P,O){O instanceof ArrayBuffer&&(O=new Uint8Array(O));var j,Q=typeof O=="string";Q||ArrayBuffer.isView(O)&&O.BYTES_PER_ELEMENT==1||U("Cannot pass non-string to std::string"),A&&Q?j=jf(O):j=O.length;var Z=dl(4+j+1),ce=Z+4;if(z[Z>>>2>>>0]=j,Q)if(A)$f(O,ce,j+1);else for(var xe=0;xe<j;++xe){var we=O.charCodeAt(xe);we>255&&(Ei(Z),U("String has UTF-16 code units that do not fit in 8 bits")),Y[ce+xe>>>0]=we}else Y.set(O,ce>>>0);return P!==null&&P.push(Ei,Z),Z},readValueFromPointer:Ue,destructorFunction(P){Ei(P)}})}var Yu=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Qf=(v,y,A)=>{var P=v>>>1,O=qu(b,P,y/2,A);if(O-P>16&&Yu)return Yu.decode(b.subarray(P>>>0,O>>>0));for(var j="",Q=P;Q<O;++Q){var Z=b[Q>>>0];j+=String.fromCharCode(Z)}return j},ep=(v,y,A)=>{if(A??(A=2147483647),A<2)return 0;A-=2;for(var P=y,O=A<v.length*2?A/2:v.length,j=0;j<O;++j){var Q=v.charCodeAt(j);_[y>>>1>>>0]=Q,y+=2}return _[y>>>1>>>0]=0,y-P},tp=v=>v.length*2,np=(v,y,A)=>{for(var P="",O=v>>>2,j=0;!(j>=y/4);j++){var Q=z[O+j>>>0];if(!Q&&!A)break;P+=String.fromCodePoint(Q)}return P},ip=(v,y,A)=>{if(y>>>=0,A??(A=2147483647),A<4)return 0;for(var P=y,O=P+A-4,j=0;j<v.length;++j){var Q=v.codePointAt(j);if(Q>65535&&j++,k[y>>>2>>>0]=Q,y+=4,y+4>O)break}return k[y>>>2>>>0]=0,y-P},rp=v=>{for(var y=0,A=0;A<v.length;++A){var P=v.codePointAt(A);P>65535&&A++,y+=4}return y};function sp(v,y,A){v>>>=0,y>>>=0,A>>>=0,A=ue(A);var P,O,j;y===2?(P=Qf,O=ep,j=tp):(P=np,O=ip,j=rp),ee(v,{name:A,fromWireType:Q=>{var Z=z[Q>>>2>>>0],ce=P(Q+4,Z*y,!0);return Ei(Q),ce},toWireType:(Q,Z)=>{typeof Z!="string"&&U(`Cannot pass non-string to C++ string type ${A}`);var ce=j(Z),xe=dl(4+ce+y);return z[xe>>>2>>>0]=ce/y,O(Z,xe+4,ce+y),Q!==null&&Q.push(Ei,xe),xe},readValueFromPointer:Ue,destructorFunction(Q){Ei(Q)}})}function op(v,y,A,P,O,j){v>>>=0,y>>>=0,A>>>=0,P>>>=0,O>>>=0,j>>>=0,qe[v]={name:ue(y),rawConstructor:$e(A,P),rawDestructor:$e(O,j),fields:[]}}function ap(v,y,A,P,O,j,Q,Z,ce,xe){v>>>=0,y>>>=0,A>>>=0,P>>>=0,O>>>=0,j>>>=0,Q>>>=0,Z>>>=0,ce>>>=0,xe>>>=0,qe[v].fields.push({fieldName:ue(y),getterReturnType:A,getter:$e(P,O),getterContext:j,setterArgumentType:Q,setter:$e(Z,ce),setterContext:xe})}var lp=function(v,y){v>>>=0,y>>>=0,y=ue(y),ee(v,{isVoid:!0,name:y,fromWireType:()=>{},toWireType:(A,P)=>{}})};function cp(v,y){v>>>=0,y>>>=0,v=nn.toValue(v),y=nn.toValue(y),v.set(y)}var cl=[],up=v=>{var y=cl.length;return cl.push(v),y},hp=(v,y)=>{for(var A=new Array(v),P=0;P<v;++P)A[P]=Wu(z[y+P*4>>>2>>>0],`parameter ${P}`);return A},dp=(v,y,A)=>{var P=[],O=v(P,A);return P.length&&(z[y>>>2>>>0]=nn.toHandle(P)),O},fp={},$u=v=>{var y=fp[v];return y===void 0?ue(v):y},pp=function(v,y,A){y>>>=0;var P=8,[O,...j]=hp(v,y),Q=O.toWireType.bind(O),Z=j.map(Re=>Re.readValueFromPointer.bind(Re));v--;var ce=new Array(v),xe=(Re,ze,Ye,Ke)=>{for(var ot=0,ht=0;ht<v;++ht)ce[ht]=Z[ht](Ke+ot),ot+=P;var vt;switch(A){case 0:vt=nn.toValue(Re).apply(null,ce);break;case 2:vt=Reflect.construct(nn.toValue(Re),ce);break;case 3:vt=ce[0];break;case 1:vt=nn.toValue(Re)[$u(ze)](...ce);break}return dp(Q,Ye,vt)},we=`methodCaller<(${j.map(Re=>Re.name)}) => ${O.name}>`;return up(wi(we,xe))};function mp(v,y){return v>>>=0,y>>>=0,v=nn.toValue(v),y=nn.toValue(y),v==y}function gp(v,y){return v>>>=0,y>>>=0,v=nn.toValue(v),y=nn.toValue(y),nn.toHandle(v[y])}function vp(v){v>>>=0,v>9&&(_r[v+1]+=1)}function yp(v,y,A,P,O){return v>>>=0,y>>>=0,A>>>=0,P>>>=0,O>>>=0,cl[v](y,A,P,O)}function xp(v){return v>>>=0,nn.toHandle($u(v))}function _p(){return nn.toHandle({})}function Mp(v){v>>>=0;var y=nn.toValue(v);Te(y),al(v)}function bp(v,y,A){v>>>=0,y>>>=0,A>>>=0,v=nn.toValue(v),y=nn.toValue(y),A=nn.toValue(A),v[y]=A}var Sp=()=>4294901760,wp=(v,y)=>Math.ceil(v/y)*y,Ep=v=>{var y=To.buffer.byteLength,A=(v-y+65535)/65536|0;try{return To.grow(A),Ae(),1}catch{}};function Ap(v){v>>>=0;var y=Y.length,A=Sp();if(v>A)return!1;for(var P=1;P<=4;P*=2){var O=y*(1+.2/P);O=Math.min(O,v+100663296);var j=Math.min(A,wp(Math.max(v,O),65536)),Q=Ep(j);if(Q)return!0}return!1}var Tp=(v,y)=>{if(Mr)for(var A=v;A<v+y;A++){var P=Ht(A);P&&Mr.set(P,A)}},Mr,Cp=v=>(Mr||(Mr=new WeakMap,Tp(0,Hs.length)),Mr.get(v)||0),ul=[],Rp=()=>ul.length?ul.pop():Hs.grow(1),hl=(v,y)=>Hs.set(v,y),ju=v=>{let y=v.length;return[y%128|128,y>>7,...v]},Pp={i:127,p:127,j:126,f:125,d:124,e:111},Zu=v=>ju(Array.from(v,y=>{var A=Pp[y];return A})),Ip=(v,y)=>{var A=Uint8Array.of(0,97,115,109,1,0,0,0,1,...ju([1,96,...Zu(y.slice(1)),...Zu(y[0]==="v"?"":y[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),P=new WebAssembly.Module(A),O=new WebAssembly.Instance(P,{e:{f:v}}),j=O.exports.f;return j},Ju=(v,y)=>{var A=Cp(v);if(A)return A;var P=Rp();try{hl(P,v)}catch(j){if(!(j instanceof TypeError))throw j;var O=Ip(v,y);hl(P,O)}return Mr.set(v,P),P},Ku=v=>{Mr.delete(Ht(v)),hl(v,null),ul.push(v)};if(wo(),rt(),t.noExitRuntime&&(Ze=t.noExitRuntime),t.print&&(m=t.print),t.printErr&&(w=t.printErr),t.wasmBinary&&(M=t.wasmBinary),t.arguments&&(l=t.arguments),t.thisProgram&&(c=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=Ju,t.removeFunction=Ku;var Qu,dl,Ei,Lp,Dp,To,Hs;function Up(v){Qu=v.L,dl=v.N,Ei=v.O,Lp=To=v.J,Dp=Hs=v.M}var Np={q:ve,C:pe,l:mt,x:De,F:Oe,i:Yi,k:Un,a:ol,I:Ao,D:Uf,A:Ff,z:Of,w:kf,c:zf,j:Vf,n:Gf,d:Wf,o:qf,E:Kf,s:sp,m:op,h:ap,G:lp,r:cp,g:pp,b:al,p:mp,H:gp,y:vp,f:yp,t:xp,u:_p,e:Mp,v:bp,B:Ap};function Fp(v){v=Object.assign({},v);var y=P=>O=>P(O)>>>0,A=P=>()=>P()>>>0;return v.L=y(v.L),v.N=y(v.N),v._emscripten_stack_alloc=y(v._emscripten_stack_alloc),v.emscripten_stack_get_current=A(v.emscripten_stack_get_current),v}function Op(){Me();function v(){t.calledRun=!0,!E&&(W(),C?.(t),t.onRuntimeInitialized?.(),de())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),v()},1)):v()}var br;return br=await Ge(),Op(),te?e=t:e=new Promise((v,y)=>{C=v,R=y}),e}var bf=U_;var Ga=class extends As{constructor(){super();let e=new Or;e.deleteAttribute("uv");let t=new Br({side:Tn}),i=new Br,r=new Fa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ot(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Ot(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Ot(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Ot(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ot(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new Ot(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new Ot(e,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let d=new Ot(e,Ns(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new Ot(e,Ns(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Ot(e,Ns(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Ot(e,Ns(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let p=new Ot(e,Ns(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new Ot(e,Ns(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ns(n){let e=new ti;return e.color.setScalar(n),e}globalThis.solarCamera=function(n,e,t,{min:i=.4,max:r=4,low:s=-1.42,high:o=1.42,joint:a,pan:l,home:c}={}){let u=(C,R,F)=>Math.max(R,Math.min(C,F)),h=e.active,d=!1,f=null,g=null,x=0,p=1,m;function w(C,R,F){let Y=n.getBoundingClientRect(),_=C/e.magnify;l&&(e.panX+=(R-Y.left-Y.width/2-e.panX)*(1-_),e.panY+=(F-Y.top-Y.height/2-e.panY)*(1-_)),e.magnify=C}let M=()=>{let[C,R]=h.values();return C&&R?Math.hypot(C.x-R.x,C.y-R.y):0},E=()=>{d=!1,h.clear(),f=g=null,n.style.cursor="grab",t()};n.style.touchAction="none",n.style.cursor="grab",n.addEventListener("pointerdown",C=>{C.button===2||h.size>=2||(n.setPointerCapture(C.pointerId),h.set(C.pointerId,{x:C.clientX,y:C.clientY}),n.style.cursor="grabbing",h.size===2?(d=!0,g=f=null,x=M(),p=e.magnify):g={x:C.clientX,y:C.clientY,t:C.timeStamp})}),n.addEventListener("pointermove",C=>{let R=h.get(C.pointerId);if(!R)return;let F=C.clientX,Y=C.clientY,_=F-R.x,b=Y-R.y;if(h.set(C.pointerId,{x:F,y:Y}),d){if(h.size<2)return;if(l&&(n.dispatchEvent(new Event("panning")),e.panX=u(e.panX+_/2,-n.clientWidth*.75,n.clientWidth*.75),e.panY=u(e.panY+b/2,-n.clientHeight*.75,n.clientHeight*.75)),x<12){x=M(),p=e.magnify;return}let[k,z]=h.values();w(u(p*M()/x,i,r),(k.x+z.x)/2,(k.y+z.y)/2)}else{g&&Math.hypot(F-g.x,Y-g.y)>6&&(g=f=null);let k=document.getElementById("pan")?.getAttribute("aria-pressed")==="true",z=k||C.buttons===4?null:a?.();if(z&&z!=="camera"){let H=document.querySelector('[data-joint="'+z+'"]');H&&(H.value=String(+H.value+(_-b)*.5),H.dispatchEvent(new Event("input",{bubbles:!0})))}else if(l&&(k||C.buttons===4||C.shiftKey||e.fixed))e.panX=u(e.panX+_,-n.clientWidth*.75,n.clientWidth*.75),e.panY=u(e.panY+b,-n.clientHeight*.75,n.clientHeight*.75);else{let H=u(2.6/Math.max(1,n.clientWidth),.003,.007);e.yaw-=u(_,-60,60)*H,e.pitch=u(e.pitch+u(b,-60,60)*H,s,o)}}t()});function N(C){h.delete(C.pointerId)&&(C.type==="pointerup"&&g&&!d&&C.timeStamp-g.t<230&&Math.hypot(C.clientX-g.x,C.clientY-g.y)<7?f&&C.timeStamp-f.t<300&&Math.hypot(g.x-f.x,g.y-f.y)<24?(c?.(),f=null):f=g:f=null,g=null,h.size||(d=!1,n.style.cursor="grab"),t())}for(let C of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(C,N);return window.addEventListener("blur",E),n.addEventListener("wheel",C=>{C.preventDefault(),e.wheeling=!0,clearTimeout(m),m=setTimeout(()=>{e.wheeling=!1,t()},140),w(u(e.magnify*Math.exp(-u(C.deltaY,-240,240)*.0012),i,r),C.clientX,C.clientY),t()},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(()=>t()),e.observer.observe(n)):window.addEventListener("resize",t),e};function Sf(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{Object.assign(t,{yaw:-.77,pitch:.92,magnify:1,panX:0,panY:0}),i()},t.home(),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}var ni=n=>new q(...n),ub=new q(0,1,0),hb=2*Math.PI,wf=(n,e,t)=>Math.max(e,Math.min(n,t));function N_(n,e,t,i,r,s,o){let a=Js(e,o),l=new Uint8Array(t*t),c=new Uint8Array(t*t),u=t/i;for(let[h,d,f]of a){if(d<=0){for(let g=0;g<l.length;g++)l[g]++;continue}c.fill(0);for(let{points:g,indices:x}of n){let p=new Float32Array(g.length);for(let m=0;m<g.length;m+=3)p[m]=(g[m]-g[m+1]*h/d-r)*u+t/2,p[m+1]=(g[m+2]-g[m+1]*f/d-s)*u+t/2;for(let m=0;m<x.length;m+=3){let w=3*x[m],M=3*x[m+1],E=3*x[m+2];p[w+1]>p[M+1]&&([w,M]=[M,w]),p[M+1]>p[E+1]&&([M,E]=[E,M]),p[w+1]>p[M+1]&&([w,M]=[M,w]);let N=p[w+1],C=p[M+1],R=p[E+1];if(!(R<=0||N>=t||N===R))for(let F=Math.max(0,Math.ceil(N-.5));F<Math.min(t,R-.5);F++){let Y=F+.5,_=Y<C?w:M,b=Y<C?M:E,k=p[w]+(Y-N)*(p[E]-p[w])/(R-N),z=p[_]+(Y-p[_+1])*(p[b]-p[_])/(p[b+1]-p[_+1]),H=Math.max(0,Math.ceil(Math.min(k,z)-.5)),K=Math.min(t,Math.ceil(Math.max(k,z)-.5));H<K&&c.fill(1,F*t+H,F*t+K)}}}for(let g=0;g<l.length;g++)l[g]+=c[g]}return l}function Du(n,e=.34,t=.76){return new Br({color:n,roughness:e,metalness:t,side:Dn})}function Uu(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function Wa(n,e,t,i){let r=new Ot(e,t);return r.position.copy(ni(i)),n.add(r),r}function F_(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}function Ef(n){let e=new As,t=new ws(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new Ra({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let _e=new Ga,L=new Es(i);e.environment=L.fromScene(_e,.04).texture,_e.dispose(),L.dispose(),e.environmentIntensity=.75,i.toneMapping=vu,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new Ua(16775404,9008482,.9),o=new vo(16770747,3),a=new vo(13891327,2.4);a.position.set(-1,1,-2);let l=new vi,c=new vi,u=new vi;e.add(l,c,u,s,o,a);let h=document.createElement("canvas");h.width=h.height=512;let d=new mo(h);d.colorSpace=Yn;let f=new ti({map:d,side:Dn,toneMapped:!1}),g=Du(8873025),x,p,m,w=!1,M=document.createElement("canvas"),E=M.getContext("2d"),N=n.clientWidth<500?1152:1536,C=N;M.width=M.height=C;let R=new mo(M);R.colorSpace=Yn,R.anisotropy=4;let F=Wa(e,new Ss(1,1),new ti({map:R,toneMapped:!1,side:Dn}),[0,0,0]);F.rotation.x=-Math.PI/2,e.background=new St(1449504);let Y=Sf(n,Ge),_=new Oa(l,14920258);_.visible=!1,e.add(_),n.addEventListener("part",_e=>{let L=[l,p,c][_e.detail];_.visible=!!L,L&&_.setFromObject(L),Ge()});let b;n.addEventListener("pointerdown",_e=>b=[_e.clientX,_e.clientY]),n.addEventListener("pointerup",_e=>{if(!b||Math.hypot(_e.clientX-b[0],_e.clientY-b[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let L=n.getBoundingClientRect(),et=new Rs;et.setFromCamera(new Tt(2*(_e.clientX-L.left)/L.width-1,1-2*(_e.clientY-L.top)/L.height),t);let Pe=et.intersectObjects([l,p,c].filter(Qe=>Qe?.visible),!0)[0];Pe&&n.dispatchEvent(new CustomEvent("pick",{detail:Pe.object===p?1:Pe.object.parent===l?0:2}))});let k,z,H,K,G,ne="scene",te=[],Ae=new q,Me=150,W,de,he,X,ie=!1,ge,ye=12683846,Fe=1516327;function Se(_e,L,et){H=_e,K=L,ge=et,Uu(l);let Pe=new Rn;Pe.setAttribute("position",new _n(L.points,3)),Pe.setIndex(new _n(L.indices,1));let Qe=Pe.toNonIndexed();Qe.computeVertexNormals(),Pe.dispose();let Xe=new St(et),nt=[],Ze=Qe.attributes.position;for(let S=0;S<Ze.count;S+=3){let re=[S,S+1,S+2].every(ve=>Math.hypot(Ze.getY(ve),Ze.getZ(ve))>_e.radius*.998)||[S,S+1,S+2].every(ve=>Math.abs(Ze.getX(ve))>_e.length/2-.001)||[S,S+1,S+2].every(ve=>Ze.getY(ve)<.001),fe=Xe.clone().multiplyScalar(re?1.38:.055);for(let ve=0;ve<3;ve++)nt.push(fe.r,fe.g,fe.b)}Qe.setAttribute("color",new on(nt,3));let I=Du(16777215,.34,.54);I.vertexColors=!0,I.envMapIntensity=.48,Wa(l,Qe,I,[0,0,0])}function Ie(_e,L,et,Pe){(L!==K||ge!==Pe.finish)&&Se(_e,L,Pe.finish),G=et,G.references=Pe.references,ne=Pe.view,Y.fixed=ne==="shadow"||ne==="sun",ie=Pe.explode,Uu(u);let Qe=_e.radius,Xe=_e.length,nt=[[1,0,0],[0,1,0],[0,0,1]].map(ue=>ni(et.forward(ue)));l.quaternion.setFromRotationMatrix(new qt().makeBasis(...nt));let Ze=nt[0].y>=0?-1:1,I=Math.min(...[0,1].map(ue=>ue*nt[1].y))-Math.abs(nt[2].y),S=JSON.stringify([Pe.receiver,nt,Xe]);if(w=Pe.follow,m!==S&&(p&&e.remove(p),x?.dispose(),p=null,x=Ha(Pe.receiver,_e,et),m=S,x)){let ue=U=>et.inverse(U);(x.vertices.some(U=>{let[Ce,ee,ae]=ue(U);return Math.abs(Ce)<Xe/2&&ee>=0&&Math.hypot(ee,ae)<Qe})||Pe.receiver.r<=Qe&&["coax","spiral"].includes(Pe.receiver.kind))&&(x.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),p=new Ot(x.g,[f,g]),e.add(p),g.color.set({Cer\u00E1mica:15851448,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388}[Pe.receiver.material]),g.transparent=f.transparent=Pe.receiver.finish==="Transl\xFAcido",g.opacity=f.opacity=g.transparent?.65:1,g.roughness=Pe.receiver.finish==="Mate"?.84:.32,g.metalness=Pe.receiver.material==="Cer\xE1mica"?.05:.52}let re=JSON.stringify([nt,Xe,Qe,Pe.post,Pe.gap,Pe.lift,Pe.lat,Pe.polar.forward([1,0,0]),Pe.receiver,Pe.mounts,Pe.indexAngle,ie]);if(re!==z){if(Uu(c),k=ff(Pu(Pe.lib,_e,Pe.gap,Pe.post+Pe.lift,0,Pe.lat,!1,Pe.indexAngle),_e,et,Pe.polar,Pe.lat),x&&Pe.mounts){try{pf(Pe.lib,k,x)}catch(ue){k.mountError=ue.message}k.mounts?.length!==2&&(x.warning="Apoyos incompletos. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.")}for(let ue of k.parts){let He=new Rn;He.setAttribute("position",new on(ue.mesh.vertices.flat(),3)),He.setIndex(ue.mesh.faces.flat());let U=He.toNonIndexed();U.computeVertexNormals(),He.dispose();let Ce={Lat\u00F3n:ye,Aluminio:2372408,"Resina opaca":2372408,Bronce:11959875,Acero:11188412}[ue.material]||Fe;Wa(c,U,Du(Ce),ue.dir.map(ee=>ie?ee*9:0))}z=re}let fe=ni([0,k.H+8,0]);c.position.copy(fe),de=fe.clone().add(ni(k.center));let ve=de.y;if(l.position.copy(de),p&&(p.position.copy(de),ie&&(p.position.z+=Qe*2)),ie&&l.position.addScaledVector(nt[0],10),o.position.copy(ni(et.world)).multiplyScalar(200),o.intensity=et.alt>0?3.5:0,e.updateMatrixWorld(!0),te=[...l.children,...c.children].map(F_),p){let ue=p.geometry.attributes.position.clone().applyMatrix4(p.matrixWorld).array;te.push({points:ue,indices:p.geometry.index.array,color:g.color,wall:!0}),xf(x,te,et,de,h,Pe.fast),d.needsUpdate=!0}let pe=ni(et.world),qe=ue=>ue.clone().addScaledVector(pe,-ue.y/pe.y);W=et.alt>.5?qe(de):new q;let Te=new ei;for(let ue of[de,W,new q,fe])Te.expandByPoint(ue);let Ue=new ei;for(let ue of[-Xe/2,Xe/2])for(let He of[-Qe,Qe]){let U=de.clone().addScaledVector(nt[0],ue).addScaledVector(nt[2],He);Te.expandByPoint(U),Te.expandByPoint(U.clone().addScaledVector(nt[1],Qe)),et.alt>2&&Ue.expandByPoint(qe(U))}et.alt>2&&Te.union(Ue),Ae=Te.getCenter(new q);let lt=Te.getSize(new q);if(Me=Math.max(lt.x,lt.z,lt.y,Xe)*1.09,ne==="detail"&&(Ae=de.clone().addScaledVector(nt[1],Qe*.4),Me=Xe*1.1),ne==="shadow"&&et.alt>2){Ae=W.clone();let ue=Ue.getSize(new q);Me=Math.max(ue.x,ue.z,Qe*2)*1.12}if(X=Ae.clone(),X.y=0,he=Me*2.45,ne==="scene"&&(Ae=de.clone().multiplyScalar(.5),Me=Math.max(Xe*2,ve*2),X=Ae.clone(),X.y=0,he=Math.max(Me*3.2,...et.references.filter(ue=>ue.alt>=12).map(ue=>2.35*(ve+Xe/2+Qe)/ue.world[1]))),ne==="scene"&&w&&!p&&et.alt>0&&(X.copy(W).multiplyScalar(.5),X.y=0,he=Math.max(he,2.4*W.length()+Xe*2),Me=Math.max(Me,W.length())),ne==="scene"&&p&&(he=Math.max(he,Math.max(...x.vertices.map(ue=>ni(ue).length()))*3)),Pe.rays&&et.alt>0&&!ie){let ue=0,He=0;for(let U of _e.cells){let Ce=Er(_e,U,et.local);if(Ce.open?ue>=16:He>=5)continue;Ce.open?ue++:He++;let ee=de.clone().add(ni(et.forward([U.x,0,U.z]))),ae=Ce.open&&x?.trace(ee.clone().sub(de),pe.clone().negate()),De=ae?ae.point.clone().add(de):Ce.open?qe(ee):ee,Oe=ee.clone().addScaledVector(pe,Ce.open?Qe*2.35:Ce.end/Math.max(.001,et.local[1])),dt=new po(new Rn().setFromPoints([Oe,De]),new Ts({color:Ce.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));dt.renderOrder=5,u.add(dt),Ce.open&&Wa(u,new La(.31,8,6),new ti({color:16757557}),De)}}let be=Pe.fast;C=be?Math.round(N*2/3):N,M.width!==C&&(R.dispose(),M.width=M.height=C);let Ve=be?1:7,ct=et.alt>0?N_(te,et.world,C,he,X.x,X.z,Ve):null,at=E.createImageData(C,C),Be=at.data,mt=327;for(let ue=0;ue<C*C;ue++){let He=ue%C/C-.5,U=Math.floor(ue/C)/C-.5;mt=mt*16807%2147483647;let Ce=(mt/2147483647*7-3.5)*wf((.5-Math.max(Math.abs(He),Math.abs(U)))*22,0,1),ee=ct?1-ct[ue]/Ve:0,ae=(ct?1:0)+wf((.5-Math.max(Math.abs(He),Math.abs(U)))*22,0,1)*(ee-(ct?1:0)+.012*Math.sin(75*He+12*U));Be[4*ue]=38+190*ae+Ce,Be[4*ue+1]=42+171*ae+Ce,Be[4*ue+2]=41+143*ae+Ce,Be[4*ue+3]=255}return E.putImageData(at,0,0),R.wrapS=R.wrapT=Fi,F.position.copy(X),F.scale.set(he,he,1),e.background.set(et.alt>0?14996920:2501161),R.needsUpdate=!0,Ge(),{receptor:x,height:ve,check:x&&!Pe.fast?Us(x,_e,et):null}}function Ge(){if(!H||!n.clientWidth||!n.clientHeight)return;if(ne==="flat"&&x){let Te=document.getElementById("unfold");Te.width=h.width,Te.height=h.height,Te.getContext("2d").drawImage(h,0,0),Te.style.aspectRatio=x.width+"/"+x.height;return}let _e=n.clientWidth,L=n.clientHeight,et=_e/L,{yaw:Pe,pitch:Qe}=Y,Xe=new q(Math.sin(Pe)*Math.cos(Qe),Math.sin(Qe),Math.cos(Pe)*Math.cos(Qe));ne==="shadow"&&Xe.set(0,1,1e-5),ne==="sun"&&(Xe=ni(G.world)),F.visible=ne!=="sun",t.up.set(0,1,0),ne==="shadow"&&t.up.set(...H.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(Ae).addScaledVector(Xe,Me*3),t.lookAt(Ae),t.updateMatrixWorld();let nt=new ei,Ze=new q,I=ni(G.world),S=Te=>nt.expandByPoint(Te.clone().applyMatrix4(t.matrixWorldInverse));for(let Te of te.slice(0,ne==="detail"||ne==="shadow"?1:te.length)){let Ue=Te.points;for(let lt=0;lt<Ue.length;lt+=3)Ze.fromArray(Ue,lt),ne!=="shadow"&&S(Ze),ne==="scene"&&w&&!p&&G.alt>2&&S(Ze.clone().addScaledVector(I,-Ze.y/I.y)),ne==="shadow"&&G.alt>2&&S(Ze.addScaledVector(I,-Ze.y/I.y))}if(ne==="scene"&&!p)for(let Te of w?[G]:G.references.slice(0,1)){if(Te.alt<=(w?0:12))continue;let Ue=ni(Te.world),lt=te[0].points;for(let be=0;be<lt.length;be+=3)Ze.fromArray(lt,be),S(Ze.addScaledVector(Ue,-Ze.y/Math.max(Ue.y,.045)))}nt.isEmpty()&&S(Ae);let re=nt.getSize(new q),fe=nt.getCenter(new q),ve=Math.max(H.radius*1.6,re.x/et,re.y)*1.09/Y.magnify,pe=fe.x-Y.panX*ve/L,qe=fe.y+Y.panY*ve/L;if(Object.assign(t,{left:pe-ve*et/2,right:pe+ve*et/2,top:qe+ve/2,bottom:qe-ve/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),p&&(p.visible=ne!=="shadow"),l.visible=c.visible=ne!=="shadow",u.visible=ne==="scene",i)i.setPixelRatio(Y.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(_e,L,!1),i.render(e,t);else{n.width=_e,n.height=L;let Te=ue=>{let He=ue.project(t);return[(1+He.x)*_e/2,(1-He.y)*L/2,He.z]},Ue=(ue,He)=>Te(X.clone().add(new q(ue,0,He))),[lt,be]=Ue(-he/2,-he/2),[Ve,ct]=Ue(he/2,-he/2),[at,Be]=Ue(-he/2,he/2);if(r.fillStyle=G.alt>0?"#e4d5b8":"#262a29",r.fillRect(0,0,_e,L),r.save(),r.setTransform(Ve-lt,ct-be,at-lt,Be-be,lt,be),F.visible&&r.drawImage(M,0,0,1,1),r.restore(),ne==="shadow")return;let mt=[];for(let{points:ue,indices:He,color:U,wall:Ce}of te){let ee=[];for(let ae=0;ae<ue.length;ae+=3)ee.push(Te(new q().fromArray(ue,ae)));for(let ae=0;ae<He.length;ae+=3){let[De,Oe,dt]=[ee[He[ae]],ee[He[ae+1]],ee[He[ae+2]]];if((Oe[0]-De[0])*(dt[1]-De[1])>(dt[0]-De[0])*(Oe[1]-De[1]))continue;let Bt=new Ni(...[0,1,2].map(Wt=>new q().fromArray(ue,He[ae+Wt]*3))).getNormal(new q);if(Ce&&ae<x.inner.length*3){let Wt=x.g.attributes.uv,Mt=[He[ae],He[ae+1],He[ae+2]].map(Jt=>[Wt.getX(Jt)*512,(1-Wt.getY(Jt))*512]);mt.push([De,Oe,dt,De[2]+Oe[2]+dt[2],Mt]);continue}mt.push([De,Oe,dt,De[2]+Oe[2]+dt[2],(ue===te[0].points?new St(ge):U.clone()).multiplyScalar(.45+Math.max(0,Bt.dot(ni(G.world)))).getStyle()])}}for(let[ue,He,U,,Ce]of mt.sort((ee,ae)=>ae[3]-ee[3])){if(Array.isArray(Ce)){let Mt=function(dn){let fi=((He[dn]-ue[dn])*(Bt-ae)-(U[dn]-ue[dn])*(Oe-ae))/Wt,Zn=((U[dn]-ue[dn])*(De-ee)-(He[dn]-ue[dn])*(dt-ee))/Wt;return[fi,Zn,ue[dn]-fi*ee-Zn*ae]},[[ee,ae],[De,Oe],[dt,Bt]]=Ce,Wt=(De-ee)*(Bt-ae)-(dt-ee)*(Oe-ae),Jt=Mt(0),Sn=Mt(1);r.save(),r.beginPath(),r.moveTo(ue[0],ue[1]),r.lineTo(He[0],He[1]),r.lineTo(U[0],U[1]),r.closePath(),r.clip(),r.setTransform(Jt[0],Sn[0],Jt[1],Sn[1],Jt[2],Sn[2]),r.drawImage(h,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=Ce,r.lineWidth=.55,r.beginPath(),r.moveTo(...ue.slice(0,2)),r.lineTo(...He.slice(0,2)),r.lineTo(...U.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let ue of u.children.filter(He=>He.isLine)){let He=ue.geometry.attributes.position;r.strokeStyle=ue.material.color.getStyle(),r.beginPath();for(let U=0;U<2;U++)r.lineTo(...Te(new q().fromBufferAttribute(He,U)).slice(0,2));r.stroke()}}}return{update:Ie,state:Y,draw:Ge,webgl:!!i,get kit(){return k},get receiver(){return x},surface:h}}var Nu,Af,B=n=>document.getElementById(n),el=n=>document.querySelector(n),Pn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Tf=n=>Math.round(n*100)+" %",O_=[[41.65,-.89,"Europe/Madrid"],[40.42,-3.7,"Europe/Madrid"],[-.18,-78.47,"America/Guayaquil"],[-34.6,-58.38,"America/Argentina/Buenos_Aires"],[-33.87,151.21,"Australia/Sydney"]],B_=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function k_(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=B_[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function z_(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function Os(n,e,t,i){if(i?.startsWith("Micro"))return nh(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,l)=>Array.from({length:e},(c,u)=>+(o[4*(l*e+u)+3]>85)))}var tl={digital:{name:"SunDigital",intro:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",frames:n=>n.map(e=>B("font").value==="Digital"?k_(Pn(e)):B("font").value==="Typewriter"?z_(Pn(e)):Os(Pn(e),31,13,B("font").value))},...window.solarModules},Rf=!!window.solarModules,Yt=Object.prototype.hasOwnProperty.call(tl,location.hash.slice(1))?location.hash.slice(1):"digital",nl=tl[Yt];SunIdentity.mount(Yt,!1);document.title=nl.name+" \xB7 Taller solar";var pr=Yt==="calendar",gt=n=>Number(B(n).value),bo=new URL(".",document.currentScript.src);B("old").href=new URL(Rf?"laminas.html":"sundigital/laminas.html",bo)+location.hash;el(".intro").textContent=nl.intro;B("date").value=new Date().toISOString().slice(0,10);B("trim").value=pr?0:Lt(B("date").value).toFixed(2);B("fontLabel").hidden=!["digital","poem"].includes(Yt);nl.setup?.({$:B,letters:Os,refresh:()=>gn(!1)});pr&&(B("trim").value=0,B("trim").disabled=!0,B("align").hidden=!0);B("designLabel").hidden=Yt!=="digital";Yt==="digital"?(B("designDelta").value=B("trim").value,B("trim").value=mi(gt("designDelta"),180).toFixed(2),B("center").value="13:00",B("count").value=19,B("width").value=.66):B("fit").hidden=!0;Rf||(B("brand").href="/sunmagic/",el("#brand span").textContent="SunMagic");Yt==="poem"&&(B("font").value="MicroPlus");Yt!=="digital"&&(B("width").value=pr?.64:.52);fh(Yt);sf();mf();Ch(B);rh(B);Yt!=="digital"&&(B("webMin").value=.4);B("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var Xa=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id),Bs=()=>Object.fromEntries(Xa.map(n=>[n.id,n.value])),Fu=Bs(),Pf="sunmagic.3."+Yt;function Wi(n){for(let e of Xa)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var V_=["lat","lon","city","zone","date","locality","elev"];try{let n=JSON.parse(localStorage.getItem(Pf));n&&!n.designDelta&&(B("designDelta").value=0),Wi(n),Wi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}var Mn=Ef(B("scene"));B("render").textContent=Mn.webgl?"WebGL 2":"Canvas 3D";var Pt,qa=0,ku=[],Mo,wt,hi,Hi,di,kt,Mi,bn,Ya,$a,mn=!1,hn=-1,Xi="scene",tn=0,Cf="",ii,ja,Fs=n=>B(n).getAttribute("aria-pressed")==="true",jn=(n,e)=>B(n).setAttribute("aria-pressed",String(e));function Vn(){clearTimeout(Ya),Ya=null,B("play").textContent="\u25B6 Simular"}function So(){cancelAnimationFrame($a),$a=null,jn("spin",!1)}function Za(n){mn=!1,qa++,Vn(),B("status").hidden=!1,B("status").textContent=n,B("scene").hidden=!hi,hi&&(B("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),B("fit").disabled=!0,B("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])B(e).disabled=!0}var Si=()=>B("program")?.value==="dual",mr=()=>({m:wt,mesh:hi,frames:Hi,times:Si()&&kt?[...kt.slice(0,-1),...kt.map(n=>n+360)]:kt,position:ri,target:ks,lib:Mo,sun:ii,viewer:Mn,valid:mn,minute:bn,mode:Yt,center:di,step:Mi});of(mr,gn,Xr,Us);var H_=gf(mr,Xr),G_=ph(Yt,mr,gn),Dt,Gi,Wr;function Gr(){if(B("sequenceData").value)return JSON.parse(B("sequenceData").value);let n=B("date").value,e=n.slice(0,4),t=gt("count"),i=parseInt(B("interval").value),r=Array.from({length:t},(o,a)=>B("center").valueAsNumber/6e4+(a-(t-1)/2)*i),s=dh(nl.frames(r,{$:B,letters:Os,clock:Pn,declination:Lt}),Yt,r,Os);return{date:n,n:t,step:i,center:B("center").value,kind:Yt==="calendar"?"point":"series",type:Yt==="digital"?"clock":"custom",preset:B("program").value,font:B("font").value,base:s,art:{},points:Yt==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:n,hour:B("center").value,duration:0}]}}function Ou(n,e=0){let t=Qi(n),i=B("font").value;B("font").value=n.font;let r=n.type==="clock"?tl.digital.frames(t.map(u=>u.t+e)):n.base;B("font").value=i;let s=t.map((u,h)=>!e&&n.art[h]||r[h%r.length]),o=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,a=B("resolution").value==="native",l=a?Math.max(...s.map(u=>u[0].length)):gt("mx"),c=a?Math.max(...s.map(u=>u.length)):gt("my");if(!(l>=2&&l<=256&&c>=2&&c<=64))throw Error("Revisa la resoluci\xF3n");if(o&&s.some((u,h)=>n.texts[h]!=null&&(u.length>c||u[0].length>l)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,h)=>a||o&&n.texts[h]!=null?ih(u,l,c):bh(u,l,c))}function zu(n){let e=Bo(n,gt("lat"));B("sequenceData").value=JSON.stringify(n),B("program").value=e.point?"custom":n.preset,B("font").value=n.font,B("center").value=Pn(e.center),B("count").value=e.slots.length,B("interval").value=n.step+" min",B("designDelta").value=e.slots[0].delta.toFixed(3)}function If(n){mn&&(Vn(),n.date!==B("date").value?(B("date").value=n.date,bn=n.t,gn(!1)):zn(n.t))}var Vu=Eh(Yt,Ou,async n=>{let e=Bs(),t=hn;zu(n),B("date").value=Qi(n)[0].date,hn=-1;let i=tn+1;if(await gn(),tn!==i)return!1;if(!mn){let r=B("status").textContent;throw Wi(e),hn=t,await gn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},If,Gr,(n,e)=>Os(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function Ja(n=!1){let e=Gr();zu(e),Vu.recover(e,n)}Ja(!0);function Lf(){Gi?.terminate(),Gi=null,Wr?.(Error("C\xE1lculo cancelado")),Wr=null}var bi=pl(Yt,bo,()=>{++tn,Lf(),gn(!1,!0)},()=>{mn&&zn(bn)});function W_(n){return new Promise((e,t)=>{Gi??(Gi=new Worker(new URL("worker.js?v=050",bo))),Wr=t,Gi.onmessage=({data:i})=>{Wr=null,i.error?t(Error(i.error)):e(i.mesh)},Gi.onerror=i=>{Wr=null,Gi.terminate(),Gi=null,t(Error(i.message||"Motor no disponible"))},Gi.postMessage(n)})}async function gn(n=!0,e=!1){if(!Mo)return;B("fit").disabled=!1;let t=++tn;if(Wr&&Lf(),bi.idle(),e){if(!Nu){Za("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),B("generate").disabled=!1;return}Wi(Nu),hn=Af}Vn(),clearTimeout(ja),B("report").textContent="";try{for(let u of Xa)u.removeAttribute("aria-invalid");let i=Xa.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=Gr();Dt=Bo(r,gt("lat")),di=Dt.center,pr=Dt.calendar,Mi=+r.step,kt=Dt.slots.map(u=>u.t);let s=kt.length;if(!Dt.point&&(s-1)*Mi>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(Dt.point&&Dt.slots.some((u,h)=>Dt.slots.slice(0,h).some(d=>Math.hypot(u.delta-d.delta,(u.t-d.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(B("tracking").value==="auto"&&(B("trim").value=(Dt.point?Dt.tilt:mi(Lt(B("date").value),(s-1)*Mi/2)).toFixed(2)),Ys(B("date").value,di,gt("lon"),B("zone").value),Hi=Ou(r),Si()){let u=Ou(r,360);Hi=Hi.map((h,d)=>h.map((f,g)=>[...f,0,0,...u[d][g]]))}bi.dimensions(Hi[0]);let o=gt("webMin"),a=B("lockD").value==="yes",l=Ah(Hi[0].length,gt("diam"),gt("width"),gt("ratio"),o,a,B("lockW").value==="yes");if(a&&l.d>gt("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(l.d*100)/100+" mm o reduce filas.");a||(B("diam").value=Math.ceil(l.d*1e4)/1e4),B("width").value=Math.max(.05,l.w),bi.dimensions(Hi[0]);let c=JSON.stringify([o,Hi,Dt.slots,Dt.point,gt("diam"),gt("width"),Mi,hn,gt("ratio"),gt("designDelta")]);if(c!==Cf){let u=gl(Hi,gt("diam")/2,gt("width"),Mi,pr,hn);Dt.point?wh(u,Dt):vl(u,Dt.slots[0].delta,Mi),u.seasonal=pr;let h=gt("ratio")/100;u.axial*=h,u.slot=Math.min(u.slot*h,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let f of u.columns)f.x*=h;for(let f of u.cells)f.x*=h;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.");if(u.columns.reduce((f,g)=>f+g.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");mn=!1;for(let f of["play","save","export","generate","fit","auto","audit","minute"])B(f).disabled=!0;bi.busy("Generando "+u.columns.reduce((f,g)=>f+g.cuts.length,0)+" conductos");let d=await W_(u);if(t!==tn)return;hi=d,wt=u,Cf=c}for(let[u,h]of[["col",wt.cols],["row",wt.rows]])B(u).max=h,B(u).value=Math.max(1,Math.min(h,Math.round(gt(u))||1));Pt=uh(gt("lat"),Lt(B("date").value)),B("minute").min=Pt.start,B("minute").max=Pt.end,B("rise").textContent=Pt.kind==="normal"?"\u2191 "+Pn(Pt.start):Pt.kind==="day"?"D\xEDa polar":"Noche polar",B("set").textContent=(Pt.kind==="normal"?"\u2193 ":"")+Pn(Pt.end),B("minute").disabled=B("play").disabled=!1,B("strip").replaceChildren();for(let[u,h]of mr().times.entries()){let d=document.createElement("button");d.textContent=(Dt.point?Dt.slots[u].date.slice(5)+" \xB7 ":"")+Pn(h),d.disabled=!Dt.point&&(h<Pt.start||h>Pt.end||Pt.kind==="night"),d.onclick=()=>{Vn(),Dt.point?If(Dt.slots[u]):zn(h)},B("strip").append(d)}B("span").textContent=wt.cols+" \xD7 "+wt.rows+" celdas \xB7 "+Pn(kt[0])+" \u2013 "+Pn(kt[s-1]+(Si()?360:0)),B("size").textContent=B("dimensions").textContent=wt.length.toFixed(1)+" \xD7 "+(2*wt.radius).toFixed(1)+" \xD7 "+wt.radius.toFixed(1)+" mm \xB7 Tabique "+(wt.axial-wt.slot).toFixed(2)+" mm \xB7 "+(hi.volume/1e3).toFixed(1)+" cm\xB3",B("status").textContent="",B("status").hidden=!0,B("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])B(u).disabled=!1;mn=!0,G_(),Vu.refresh(),bi.sync(wt),sh(B,wt),H_(),ku=[],Y_(++qa),zn(n?kt[Dt.point?0:Math.floor(s/2)]:bn??di),Nu=Bs(),Af=hn;try{localStorage.setItem(Pf,JSON.stringify(Bs())),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(V_.map(u=>[u,B(u).value]))))}catch{}}catch(i){if(t!==tn)return;Za(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===tn&&(bi.idle(),B("generate").disabled=!1,B("fit").disabled=!mn)}}var ri=(n,e)=>wr(gt("lat"),e,n,di+(Si()&&n>=720?360:0),gt("trim"),pr,gt("offset")),ks=(n,e)=>Dt.point?Sh(Dt,n,e):pr?e<-11.72?0:e>11.72?2:1:Math.round((n-(Si()&&n>=720?360:0)-kt[0])/Mi);function X_(n=!1){if(mn){Xi==="flat"&&B("receiver").value==="off"&&(Xi="scene",jn("flat",!1),jn("sceneView",!0)),B("scene").hidden=!1;let e=Mn.update(wt,hi,ii,{receiver:Lu(),indexAngle:-(di-720)/4+gt("offset"),mounts:B("mounts").value==="yes",lib:Mo,lat:gt("lat"),post:gt("post"),gap:gt("clearance"),polar:wr(gt("lat"),0,720,di+(Si()&&bn>=720?360:0),0,!1,gt("offset")),follow:Fs("follow"),view:Xi,references:[720,di].map(t=>ri(t,Lt(B("date").value))),fast:n,rays:Fs("rays"),explode:Fs("explode"),lift:gt("lift"),finish:B("finish").value});_f(e,Xi==="flat")}}function zn(n,e=!1){if(!mn)return;bn=n=Math.min(Pt.end,Math.max(Pt.start,Math.round(n))),B("minute").value=n;let t=B("date").value,i=Lt(t);ii=ri(n,i);let r=Df(n,i),s=Wn(wt,ii,r,!e);Th(wt,r,s,Bu),B("state").textContent=q_[ji(ii,s,r>=0)],Qa(),el("output").textContent=Pn(n),Si()&&(B("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),B("civil").textContent=Ys(t,n,gt("lon"),B("zone").value),B("metrics").innerHTML=["Altura "+ii.alt.toFixed(1)+"\xB0","Se\xF1al "+Tf(s.signal),"Fuga "+Tf(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),B("notice").textContent=[Mn.kit&&Mn.receiver&&Mn.kit.center[1]+Mn.kit.H+8+Mn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",ii.alt<=0?"Sol bajo el horizonte":ii.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",wt.axial-wt.slot<.35?"Tabiques menores de 0,35 mm":"",Fs("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",hn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(B("strip").children).forEach((a,l)=>a.setAttribute("aria-pressed",String(mr().times[l]===n&&(!Dt.point||l===r))));let o=B("strip").querySelector('[aria-pressed="true"]');if(o){let a=B("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}X_(e),Bu()}var Ka=()=>wt.cells[(gt("row")-1)*wt.cols+gt("col")-1];function Bu(){if(!mn||!Ka())return;let n=B("cut").getContext("2d"),e=Ka(),t=wt.radius,i=275/t;n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),n.translate(300,307),n.scale(i,-i),n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";for(let{z:s,slope:o}of wt.columns[e.col].cuts)n.beginPath(),n.moveTo(s-wt.width/2,0),n.lineTo(s+wt.width/2,0),n.lineTo(s+wt.width/2+o*t,t),n.lineTo(s-wt.width/2+o*t,t),n.fill();n.restore();let r=Er(wt,e,ii.local);n.lineWidth=3/i,n.strokeStyle=r.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+r.end*ii.local[2]/Math.max(ii.local[1],1e-8),r.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),B("probe").textContent=ii.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",B("block").textContent=hn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}B("block").onclick=()=>{Ka()&&(hn=hn>=0?-1:Ka().id,gn(!1))};B("city").onchange=()=>{let n=O_[B("city").selectedIndex];n&&["lat","lon","zone"].forEach((e,t)=>B(e).value=n[t])};B("date").onchange=()=>gn(!1);el("aside").onchange=n=>{if(!["azimuth","spread","locality","editFrame"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&Yt==="digital"){let e=(gt("count")-1)*Mi/2;B("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(B("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(B("city").value="Personalizada"),["row","col"].includes(n.target.id))return Bu();["count","center","interval","font"].includes(n.target.id)&&(hn=-1),gn(["count","center","interval","program"].includes(n.target.id))}};B("align").onclick=()=>{B("tracking").value="auto",gn(!1)};B("auto").onclick=async()=>{if(Vn(),B("lockW").value==="yes"){B("notice").textContent="Libera la ranura para optimizar.";return}let n=++tn,e=Lt(B("date").value),t=Math.min(6,wt.pitch*.89,wt.pitch-gt("webMin"),wt.radius*Math.tan(Mi*Math.PI/720)*1.32),i=-1/0,r=wt.width;B("auto").disabled=!0,B("audit").disabled=!0,B("fit").disabled=!0;let s=Math.max(1,Math.ceil((kt[kt.length-1]-kt[0])*wt.cells.length*kt.length/18e4));for(let o=4;o<=13;o++){if(B("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(u=>setTimeout(u,0)),n!==tn)return;let a={...wt,width:Math.max(.05,o*t/13)},l=0,c=new Set(mr().times);for(let u=kt[0];u<=kt[kt.length-1];u+=s)c.add(u);for(let{t:u,delta:h}of Dt.point?Dt.slots:[...c].map(d=>({t:d,delta:h}))){let d=Wn(a,ri(u,h),ks(u,h),!0);l+=(kt.includes(u)?3:1)*((Zr(d)?1:0)+d.signal*.1-d.leak*.25)}l>i&&(i=l,r=a.width)}B("width").value=r.toFixed(3),gn(!1),B("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min."};B("minute").oninput=n=>{Vn(),zn(+n.target.value,!0),clearTimeout(ja),ja=setTimeout(()=>zn(bn),160)};B("play").onclick=()=>{if(jn("explode",!1),clearTimeout(ja),Ya){Vn(),zn(bn);return}bn>=Pt.end&&zn(Pt.start,!0),B("play").textContent="\u2161 Pausa";let n=performance.now(),e=bn>=Pt.end?Pt.start:bn;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*gt("speed"),n=i,e>=Pt.end){Vn(),zn(Pt.end);return}Math.floor(e)!==bn&&zn(Math.floor(e),!0),Ya=setTimeout(t,32)}t()};B("scene").addEventListener("pointerdown",So);document.addEventListener("visibilitychange",()=>{document.hidden&&(Vn(),So())});function gr(n){Xi=n;for(let e of["sceneView","shadow","sun","detail","flat"])jn(e,(e==="sceneView"?"scene":e)===Xi);n!=="scene"&&(So(),jn("explode",!1),jn("rays",!1)),Mn.state.home(),zn(bn)}B("flat").onclick=()=>gr("flat");B("follow").onclick=()=>{jn("follow",!Fs("follow")),zn(bn)};B("sceneView").onclick=()=>gr("scene");B("detail").onclick=()=>gr("detail");B("shadow").onclick=()=>gr("shadow");B("sun").onclick=()=>gr("sun");for(let n of["rays","explode"])B(n).onclick=()=>{Vn();let e=Fs(n);Xi!=="scene"&&gr("scene"),jn(n,!e),jn(n==="rays"?"explode":"rays",!1),zn(bn)};B("spin").onclick=()=>{if($a)return So();Xi!=="scene"&&gr("scene"),jn("spin",!0);function n(){Mn.state.yaw+=.009,Mn.draw(),$a=requestAnimationFrame(n)}n()};B("reset").onclick=()=>{So(),jn("explode",!1),jn("rays",!1),gr("scene")};for(let n of["minus","plus"])B(n).onclick=()=>{Mn.state.magnify=Math.max(.32,Math.min(8,Mn.state.magnify*(n==="plus"?1.25:.8))),Mn.draw()};B("audit").onclick=async()=>{if(Dt.point){let h=0,d=++tn;for(let[f,g]of Dt.slots.entries()){if(await new Promise(p=>setTimeout(p,0)),tn!==d)return;let x=ri(g.t,g.delta);x.alt>0&&Zr(Wn(wt,x,f,!0))&&h++}B("report").textContent=h+" de "+Dt.slots.length+" fechas con lectura clara";return}let n=++tn,e=+B("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=Zr,r=mr().times,s=[],o=0,a=0,l=0;B("audit").disabled=!0,B("auto").disabled=!0,B("fit").disabled=!0;let c=()=>new Promise(h=>setTimeout(h,0));for(let h=0;h<t;h++){if(h%8===0&&(B("report").textContent="D\xEDa "+(h+1)+" de "+t,await c(),n!==tn))return;let d=Lt(new Date(Date.UTC(e,0,h+1)).toISOString().slice(0,10));i(Wn(wt,ri(di,d),ks(di,d),!1))&&o++}let u=Lt(B("date").value);for(let h=r[0];h<=r[r.length-1];h++){if(h%5===0&&(B("report").textContent="Comprobando "+Pn(h),await c(),n!==tn))return;let d=i(Wn(wt,ri(h,u),ks(h,u),!0));d||a++,r.includes(h)&&(d?l++:s.push(Pn(h)))}B("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+l+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",B("audit").disabled=!1,B("auto").disabled=!1,B("fit").disabled=!1};function Xr(n,e,t="gnomon"){if(!mn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:Yt,releases:Ai})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download="sun"+Yt+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}B("help").onclick=()=>{Vn(),location.href=new URL("guia.html?instrument="+Yt,bo)};B("export").onclick=()=>B("files").showModal();B("save").onclick=()=>Xr("json",JSON.stringify({mode:Yt,version:3,releases:Ai,values:Bs(),blocked:hn}));B("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!mn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return B("save").click();if(e==="png")return Mn.draw(),(Xi==="flat"?Mn.surface:B("scene")).toBlob(r=>Xr(e,r));if(e==="step"&&hi.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<hi.points.length;r+=3)t.push(Array.from(hi.points.subarray(r,r+3)));for(let r=0;r<hi.indices.length;r+=3)i.push(Array.from(hi.indices.subarray(r,r+3)));if(e==="openscad")return Xr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");Xr(e,(e==="step"?Ds:Vi)({vertices:t,faces:i}))};B("load").onchange=async n=>{let e=Bs(),t=hn;try{let i=n.target.files[0];if(!i||i.size>3e6)throw Error();let r=JSON.parse(await i.text());if(r.mode!==Yt||![2,3].includes(r.version)||typeof r.values!="object"||(Wi(Fu),r.version===2&&(delete r.values.width,Wi(Fu)),r.values.designDelta||(B("designDelta").value=0),Wi(r.values),hn=Number.isInteger(r.blocked)?r.blocked:-1,Ja(),await gn(),!mn))throw Error();r.version===2&&alert("Se recuperaron los par\xE1metros comunes. Para los planos originales usa el taller de l\xE1minas.")}catch{Wi(e),hn=t,Ja(),await gn(),alert("Proyecto incompatible. Se conserva el dise\xF1o anterior.")}n.target.value=""};B("defaults").onclick=()=>{Wi(Fu),hn=-1,Ja(),gn(),B("reset").click()};B("tone").addEventListener("click",()=>{mn&&Qa()});var q_={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},Df=(n,e)=>Dt.point?ks(n,e):n<kt[0]||n>kt[kt.length-1]+(Si()?360:0)?-1:ks(n,e);function Qa(){let n=B("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=l=>i*(l-Pt.start)/Math.max(1,Pt.end-Pt.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(kt[0]),0,s(kt[kt.length-1]+(Si()?360:0))-s(kt[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[l,c,u,h,d]of ku)t.fillStyle=a[h],t.fillRect(s(l),109,Math.ceil(s(l+d)-s(l)),10),t.fillStyle="#81d6bc",t.fillRect(s(l),104-c*96,Math.ceil(s(l+d)-s(l)),c*96),t.fillStyle="#ff857c",u&&t.fillRect(s(l),104-u*96,Math.ceil(s(l+d)-s(l)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let l=0;l<1440;l+=120)s(l)>29&&s(l)<i-29&&t.fillText(Pn(l),s(l),145);Number.isFinite(bn)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(bn)),0,3,118))}async function Y_(n){let e=Lt(B("date").value),t=Math.max(1,Math.ceil((Pt.end-Pt.start)/350));B("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...mr().times.filter(a=>a>=Pt.start&&a<=Pt.end),Pt.end])];for(let a=Pt.start;a<Pt.end;a+=t)i.push(a);let r=[...new Set(i)].sort((a,l)=>a-l),s=0,o=performance.now();for(let[a,l]of r.entries()){if(n!==qa)return;let c=ri(l,e),u=Df(l,e),h=Wn(wt,c,u,!1),d=ji(c,h,u>=0);ku.push([l,h.signal,h.leak,d,(r[a+1]??l+1)-l]),d==="clear"&&s++,performance.now()-o>14&&(Qa(),await new Promise(f=>setTimeout(f,10)),o=performance.now())}n===qa&&(Qa(),B("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}B("curve").onclick=n=>{if(!mn)return;Vn();let e=n.target.getBoundingClientRect();zn(Pt.start+(Pt.end-Pt.start)*(n.clientX-e.left)/e.width)};B("six").hidden=Yt!=="digital";B("six").onclick=()=>{B("program").value="custom",B("center").value="13:00",B("count").value=1+360/parseInt(B("interval").value),hn=-1,B("lockW").value!=="yes"&&(B("width").value=(.66*gt("diam")/30).toFixed(3)),B("designDelta").value=Lt(B("date").value).toFixed(2),B("align").click()};B("fit").onclick=async()=>{if(!mn)return;if(Dt.point||Gr().type!=="clock"||Object.keys(Gr().art).length||B("lockW").value==="yes"){B("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Si()||B("resolution").value!=="native"||B("patches").value!=="{}"||gt("webMin")){B("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Vn();let n=++tn,e=Lt(B("date").value),t=(kt[kt.length-1]-kt[0])/2,i=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];B("fit").disabled=!0,B("auto").disabled=B("audit").disabled=!0;try{for(let o of i){let a=Array.from({length:1+2*t/o},(c,u)=>di-t+u*o),l=tl.digital.frames(a,{$:B,clock:Pn,letters:Os,declination:Lt});if(!(l.flat(2).reduce((c,u)=>c+u,0)>8500))for(let c of[...new Set(B("lockD").value==="yes"?[gt("diam")]:[18,24,30,40,gt("diam")])]){let u=gl(l,c/2,.5,o,!1,hn);vl(u,gt("designDelta"),o);let h=gt("ratio")/100;if(u.slot*=h,u.axial*=h,!(u.axial-u.slot<.35)){for(let d of B("lockW").value==="yes"?[gt("width")]:[.32,.48,.66,.72,1.05]){if(d>=u.pitch*.9)continue;u.width=d;let f=0,g=0,x=Math.ceil(a.length/13),p=0;for(let m=0;m<a.length;m+=x){let w=Wn(u,ri(a[m],e),m,!1),M=Zr(w);if(M&&g++,f+=Number(M)+w.signal*.3-w.leak*.45,p++,m+1<a.length){let E=Wn(u,ri(a[m]+o*.35,e),m,!1);f+=.2*E.signal-.15*E.leak}}f=f/p-.003*c-.003*o,s.push({score:f,diameter:c,width:d,interval:o,count:a.length,clear:g,n:p,base:{...u},seq:a})}if(B("notice").textContent="Comparando \xD8 "+c+" mm \xB7 "+o+" min\u2026",await new Promise(d=>setTimeout(d,0)),n!==tn)return}}}for(let o of s.sort((a,l)=>l.score-a.score).slice(0,4)){let a=0;for(let[c,u]of o.seq.entries()){let h=Wn(o.base,ri(u,e),c,!0);if(Zr(h)&&a++,c%3===0&&(B("notice").textContent="Validando finalistas \xB7 "+Pn(u),await new Promise(d=>setTimeout(d,0)),n!==tn))return}let l=o.score+2*a/o.count;(!r||l>r.score)&&(r={...o,score:l,clear:a,n:o.count})}if(!r){B("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}B("diam").value=r.diameter,B("width").value=r.width,B("count").value=r.count,B("interval").value=r.interval+" min",zu({...Gr(),n:r.count,step:r.interval,preset:"custom"}),Vu.recover(Gr()),await gn(!1),B("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{mn&&(B("fit").disabled=B("audit").disabled=B("auto").disabled=!1)}};Mf({refresh:()=>gn(!1),save:Xr,viewer:Mn,get:()=>({m:wt,times:kt,position:n=>ri(n,Lt(B("date").value)),token:tn}),stop:Vn});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=B(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=tn;bi.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===tn&&await t(i)}finally{r===tn&&bi.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=B(n).onclick;e&&(B(n).onclick=async t=>{bi.busy(B(n).title||B(n).textContent);try{await e(t)}finally{Wr||bi.idle()}})}Za("Preparando geometr\xEDa\u2026");bf({locateFile:()=>new URL("geometry.wasm",bo).href}).then(n=>{Mo=n,Mo.setup(),gn()}).catch(n=>{Za("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
