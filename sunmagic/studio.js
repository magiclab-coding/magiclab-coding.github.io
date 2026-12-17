(()=>{var Dp=Object.create;var dl=Object.defineProperty;var Up=Object.getOwnPropertyDescriptor;var Np=Object.getOwnPropertyNames;var Fp=Object.getPrototypeOf,Op=Object.prototype.hasOwnProperty;var Bp=(i,e,t)=>e in i?dl(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var kp=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Yr=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var zp=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Np(e))!Op.call(i,r)&&r!==t&&dl(i,r,{get:()=>e[r],enumerable:!(n=Up(e,r))||n.enumerable});return i};var eh=(i,e,t)=>(t=i!=null?Dp(Fp(i)):{},zp(e||!i||!i.__esModule?dl(t,"default",{value:i,enumerable:!0}):t,i));var th=(i,e,t)=>Bp(i,typeof e!="symbol"?e+"":e,t);var vl=Yr($i=>{"use strict";Object.defineProperty($i,"__esModule",{value:!0});$i.loop=$i.conditional=$i.parse=void 0;var jp=function i(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:n;if(Array.isArray(t))t.forEach(function(o){return i(e,o,n,r)});else if(typeof t=="function")t(e,n,r,i);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},i(e,t[s],n,r[s])):r[s]=t[s](e,n,r,i)}return n};$i.parse=jp;var Zp=function(e,t){return function(n,r,s,o){t(n,r,s)&&o(n,e,r,s)}};$i.conditional=Zp;var Jp=function(e,t){return function(n,r,s,o){for(var a=[],l=n.pos;t(n,r,s);){var c={};if(o(n,e,r,c),n.pos===l)break;l=n.pos,a.push(c)}return a}};$i.loop=Jp});var yl=Yr(rn=>{"use strict";Object.defineProperty(rn,"__esModule",{value:!0});rn.readBits=rn.readArray=rn.readUnsigned=rn.readString=rn.peekBytes=rn.readBytes=rn.peekByte=rn.readByte=rn.buildStream=void 0;var Kp=function(e){return{data:e,pos:0}};rn.buildStream=Kp;var hh=function(){return function(e){return e.data[e.pos++]}};rn.readByte=hh;var Qp=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};rn.peekByte=Qp;var Io=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};rn.readBytes=Io;var em=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};rn.peekBytes=em;var tm=function(e){return function(t){return Array.from(Io(e)(t)).map(function(n){return String.fromCharCode(n)}).join("")}};rn.readString=tm;var nm=function(e){return function(t){var n=Io(2)(t);return e?(n[1]<<8)+n[0]:(n[0]<<8)+n[1]}};rn.readUnsigned=nm;var im=function(e,t){return function(n,r,s){for(var o=typeof t=="function"?t(n,r,s):t,a=Io(e),l=new Array(o),c=0;c<o;c++)l[c]=a(n);return l}};rn.readArray=im;var rm=function(e,t,n){for(var r=0,s=0;s<n;s++)r+=e[t+s]&&Math.pow(2,n-s-1);return r},sm=function(e){return function(t){for(var n=hh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(n&1<<s);return Object.keys(e).reduce(function(o,a){var l=e[a];return l.length?o[a]=rm(r,l.index,l.length):o[a]=r[l.index],o},{})}};rn.readBits=sm});var dh=Yr(Do=>{"use strict";Object.defineProperty(Do,"__esModule",{value:!0});Do.default=void 0;var ji=vl(),bt=yl(),Lo={blocks:function(e){for(var t=0,n=[],r=e.data.length,s=0,o=(0,bt.readByte)()(e);o!==t&&o;o=(0,bt.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;n.push((0,bt.readBytes)(a)(e)),s+=a;break}n.push((0,bt.readBytes)(o)(e)),s+=o}for(var l=new Uint8Array(s),c=0,u=0;u<n.length;u++)l.set(n[u],c),c+=n[u].length;return l}},om=(0,ji.conditional)({gce:[{codes:(0,bt.readBytes)(2)},{byteSize:(0,bt.readByte)()},{extras:(0,bt.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,bt.readUnsigned)(!0)},{transparentColorIndex:(0,bt.readByte)()},{terminator:(0,bt.readByte)()}]},function(i){var e=(0,bt.peekBytes)(2)(i);return e[0]===33&&e[1]===249}),am=(0,ji.conditional)({image:[{code:(0,bt.readByte)()},{descriptor:[{left:(0,bt.readUnsigned)(!0)},{top:(0,bt.readUnsigned)(!0)},{width:(0,bt.readUnsigned)(!0)},{height:(0,bt.readUnsigned)(!0)},{lct:(0,bt.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,ji.conditional)({lct:(0,bt.readArray)(3,function(i,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(i,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,bt.readByte)()},Lo]}]},function(i){return(0,bt.peekByte)()(i)===44}),lm=(0,ji.conditional)({text:[{codes:(0,bt.readBytes)(2)},{blockSize:(0,bt.readByte)()},{preData:function(e,t,n){return(0,bt.readBytes)(n.text.blockSize)(e)}},Lo]},function(i){var e=(0,bt.peekBytes)(2)(i);return e[0]===33&&e[1]===1}),cm=(0,ji.conditional)({application:[{codes:(0,bt.readBytes)(2)},{blockSize:(0,bt.readByte)()},{id:function(e,t,n){return(0,bt.readString)(n.blockSize)(e)}},Lo]},function(i){var e=(0,bt.peekBytes)(2)(i);return e[0]===33&&e[1]===255}),um=(0,ji.conditional)({comment:[{codes:(0,bt.readBytes)(2)},Lo]},function(i){var e=(0,bt.peekBytes)(2)(i);return e[0]===33&&e[1]===254}),hm=[{header:[{signature:(0,bt.readString)(3)},{version:(0,bt.readString)(3)}]},{lsd:[{width:(0,bt.readUnsigned)(!0)},{height:(0,bt.readUnsigned)(!0)},{gct:(0,bt.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,bt.readByte)()},{pixelAspectRatio:(0,bt.readByte)()}]},(0,ji.conditional)({gct:(0,bt.readArray)(3,function(i,e){return Math.pow(2,e.lsd.gct.size+1)})},function(i,e){return e.lsd.gct.exists}),{frames:(0,ji.loop)([om,cm,um,am,lm],function(i){var e=(0,bt.peekByte)()(i);return e===33||e===44})}],dm=hm;Do.default=dm});var fh=Yr(Uo=>{"use strict";Object.defineProperty(Uo,"__esModule",{value:!0});Uo.deinterlace=void 0;var fm=function(e,t){for(var n=new Array(e.length),r=e.length/t,s=function(d,f){var g=e.slice(f*t,(f+1)*t);n.splice.apply(n,[d*t,t].concat(g))},o=[0,4,2,1],a=[8,8,4,2],l=0,c=0;c<4;c++)for(var u=o[c];u<r;u+=a[c])s(u,l),l++;return n};Uo.deinterlace=fm});var ph=Yr(No=>{"use strict";Object.defineProperty(No,"__esModule",{value:!0});No.lzw=void 0;var pm=function(e,t,n){var r=4096,s=-1,o=n,a,l,c,u,h,d,f,C,g,x,U,p,F,j,M,_,m=new Array(n),w=new Array(r),b=new Array(r),E=new Array(r+1);for(p=e,l=1<<p,h=l+1,a=l+2,f=s,u=p+1,c=(1<<u)-1,g=0;g<l;g++)w[g]=0,b[g]=g;var U,C,R,F,j,_,M;for(U=C=R=F=j=_=M=0,x=0;x<o;){if(j===0){if(C<u){U+=t[M]<<C,C+=8,M++;continue}if(g=U&c,U>>=u,C-=u,g>a||g==h)break;if(g==l){u=p+1,c=(1<<u)-1,a=l+2,f=s;continue}if(f==s){E[j++]=b[g],f=g,F=g;continue}for(d=g,g==a&&(E[j++]=F,g=f);g>l;)E[j++]=b[g],g=w[g];F=b[g]&255,E[j++]=F,a<r&&(w[a]=f,b[a]=F,a++,(a&c)===0&&a<r&&(u++,c+=a)),f=d}j--,m[_++]=E[j],x++}for(x=_;x<o;x++)m[x]=0;return m};No.lzw=pm});var gh=Yr(Zi=>{"use strict";Object.defineProperty(Zi,"__esModule",{value:!0});Zi.decompressFrames=Zi.decompressFrame=Zi.parseGIF=void 0;var mm=_m(dh()),gm=vl(),vm=yl(),ym=fh(),xm=ph();function _m(i){return i&&i.__esModule?i:{default:i}}var Mm=function(e){var t=new Uint8Array(e);return(0,gm.parse)((0,vm.buildStream)(t),mm.default)};Zi.parseGIF=Mm;var bm=function(e){for(var t=e.pixels.length,n=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];n[s]=a[0],n[s+1]=a[1],n[s+2]=a[2],n[s+3]=o!==e.transparentIndex?255:0}return n},mh=function(e,t,n){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,xm.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,ym.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),n&&(a.patch=bm(a)),a};Zi.decompressFrame=mh;var Sm=function(e,t){return e.frames.filter(function(n){return n.image}).map(function(n){return mh(n,e.gct,t)})};Zi.decompressFrames=Sm});var Xi={magic:"0.5.0",digital:"0.5.0",video:"0.5.0",picture:"0.5.0",poem:"0.5.0",calendar:"0.5.0",ring:"0.5.0",engine:"0.5.0"};var Hp={magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},$e=i=>document.getElementById(i),Gp={magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},nh=i=>Gp[i]||"Sun"+i[0].toUpperCase()+i.slice(1),ih=[[/matriz|medidas/i,"El di\xE1metro fija el paso entre filas. M\xE1s filas reducen el espacio disponible. El tabique m\xEDnimo limita la abertura y puede exigir mayor di\xE1metro."],[/evaluar|diagnóstico/i,"Compara el objetivo y la luz que alcanza cada celda. El rojo identifica luz par\xE1sita y el naranja, se\xF1al insuficiente."],[/receptor/i,"El radio y la altura cambian d\xF3nde se recoge la proyecci\xF3n. Comprueba los rayos perdidos y la luz bloqueada antes de grabar."],[/mecánica/i,"Elige piezas y holguras para el montaje. Comprueba los ajustes en despiece y contrasta las medidas con una probeta."],[/secuenciador/i,"Secuencia reparte los estados alrededor de la hora central. Puntual asigna una fecha y una hora solar a cada dibujo. Aplica para perforar la matriz."],[/biblioteca|archivo/i,"Guarda los par\xE1metros antes de experimentar. Importar recupera el dise\xF1o y los dibujos. Un JSON de secuencia solo contiene el programa."],[/lugar|ubicación|sol y ubicación/i,"La latitud cambia la trayectoria. Longitud, fecha y huso horario determinan la diferencia entre hora civil y solar."],[/canal/i,"Selecciona fila y columna para examinar los t\xFAneles. Cegar una salida permite localizar su contribuci\xF3n a la imagen."],[/inscrip|trazado|grabado/i,"Ajusta l\xEDneas, textos y marcas sobre la superficie de lectura. Revisa la escala y las interferencias en el desarrollo plano."],[/óptica|aro/i,"El orificio define el haz. Una abertura grande facilita encontrarlo y ensancha el punto. La posici\xF3n estacional desplaza la lectura."]],Wp=`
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
`;function Xp(i,e,t){i.classList.add("adjust");function n(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(i.querySelector("aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=i.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let l=()=>r?i.querySelector("aside").offsetWidth:t.offsetHeight;function c(h,d=!0){let f=Math.round(Math.max(r?310:240,Math.min(h,r?Math.max(310,i.clientWidth-390):innerHeight*1.6)));r?i.style.setProperty("--side",f+"px"):t.style.setProperty("height",f+"px","important"),s.setAttribute("aria-valuenow",f),d&&localStorage.setItem(a,f)}let u=()=>{+localStorage.getItem(a)&&c(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=h=>{if(h.target!==s)return;h.preventDefault(),s.setPointerCapture(h.pointerId);let d=l(),f=r?h.clientX:h.clientY;s.onpointermove=g=>c(d+(r?f-g.clientX:g.clientY-f)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=h=>{h.key.startsWith("Arrow")&&(h.preventDefault(),c(l()+(/Left|Down/.test(h.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?i.style.removeProperty("--side"):t.style.removeProperty("height")}}n(!0),n(!1)}function fl(i,e,t,n){let r=i==="ring",s=$e(r?"stage":"viewport"),o=$e(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:Wp})),Xp(document.querySelector(r?".workspace":"main"),s,r?s:o),$e("reset").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 12V5a1.5 1.5 0 013 0v6-8a1.5 1.5 0 013 0v8-6a1.5 1.5 0 013 0v7-4a1.5 1.5 0 013 0v8q0 6-7 6-4 0-6-4l-4-7q1-3 5 1Z"/></svg></button>');function a(){$e("follow")?.getAttribute("aria-pressed")==="true"&&$e("follow").click()}$e("pan").onclick=()=>{let _=$e("pan").getAttribute("aria-pressed")!=="true";$e("pan").setAttribute("aria-pressed",_),o.style.cursor=_?"move":"grab",_&&a()},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let l=$e("infobox"),c=$e("working");c.querySelector("button").onclick=t;function u(_,M){l.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+M,l.querySelector("h2").textContent=_,l.querySelector("button").onclick=()=>l.close(),l.showModal()}let h=r?"guia.html":new URL("guia.html?instrument="+i,e).href;function d(){for(let _ of document.querySelectorAll("aside summary,#orn summary")){if(_.querySelector(".infoBtn"))continue;let M=_.textContent.trim(),k=document.createElement("button");k.className="infoBtn",k.textContent="\u24D8",k.setAttribute("aria-label","Informaci\xF3n \xB7 "+M),k.onclick=z=>{z.preventDefault(),z.stopPropagation();let H=[..._.parentNode.querySelectorAll("label")].filter(te=>!te.closest("[hidden]")).map(te=>te.firstChild?.textContent.trim()).filter(Boolean).slice(0,6),K=ih.findIndex(([te])=>te.test(M));u(M,'<svg viewBox="0 0 300 108" fill="none" stroke="currentColor" stroke-width="2"><path d="'+(K===2?"M85 34Q150 134 215 34":K===9?"M100 48a50 43 0 1 1 100 0a50 43 0 1 1-100 0":"M100 21h100v42H100z M120 21v42M140 21v42M160 21v42M180 21v42")+'"/><path stroke-dasharray="4 4" d="M40 95H260"/><path d="M100 1L190 95" stroke-width="4"><animateTransform attributeName="transform" type="rotate" values="-20 150 51;25 150 51;-20 150 51" dur="5s" repeatCount="indefinite"/></path></svg><p></p><small></small><p><a href="'+h+'">Manual \xB7 '+nh(i)+"</a></p>"),l.querySelector("p").textContent=ih[K]?.[1]||"Ajusta los par\xE1metros y comprueba su efecto en el modelo antes de exportar.",l.querySelector("small").textContent=H.join(" \xB7 ")},_.append(k)}}d(),new MutationObserver(d).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",_=>_.target.classList.add("modified"));let f=document.createElement("div");f.id="history",(r?document.querySelector(".left"):$e("render").parentElement).append(f);for(let _ of["magic",i,...r?[]:["engine"]]){let M=document.createElement("button"),k="read."+_,z=nh(_)+" "+Xi[_];M.textContent=z+(localStorage.getItem(k)===Xi[_]?"":" \u2022"),M.onclick=()=>{localStorage.setItem(k,Xi[_]),M.textContent=z,u(z,"<p>"+Hp[_]+"</p><a href='"+new URL("changelog.html#"+_,e)+"'>Historial completo</a>")},f.append(M)}fetch(new URL("version.json",e),{cache:"no-store"}).then(_=>_.json()).then(_=>{if(_[i]!==Xi[i]){let M=document.createElement("button");M.textContent="Actualizar a "+_[i],M.onclick=()=>location.reload(),f.append(M)}}).catch(()=>{});let g=document.createElement("a");if(g.textContent="Cuaderno de uso \xB7 PDF",g.href=h+"#pdf",r?$e("outputs").before(g):$e("files").append(g),r)return;let x=_=>$e(_).closest("label");for(let _ of["editFrame","finish","lockD","lockW","tracking","trim","offset","lift"])x(_).hidden=!0;for(let _ of["editorInfo","pixelBoard","dial"])$e(_).hidden=!0;$e("applyPixels").parentElement.hidden=!0,$e("matrix").lastElementChild.previousElementSibling.hidden=!0;let p=document.createElement("div");p.className="pair",$e("matrix").querySelector("summary").after(p),p.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(x)),p.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let m=!1,w=!1,b=1;function E(_,M){let k=document.createElement("button");k.className="lock",k.type="button";function z(){let H=M?$e(M).value==="yes":_==="lengthMm"?m:w;k.title=(H?"Desbloquear ":"Bloquear ")+(_==="mx"?"proporciones":x(_).firstChild.textContent),k.setAttribute("aria-label",k.title),k.setAttribute("aria-pressed",H),k.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="'+(_==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3M8 16l8-8":"M5 10H19V21H5ZM8 10V7a4 4 0 018 0"+(H?"v3":"")+"M12 14v4")+'"/></svg>'}return k.onclick=H=>{H.preventDefault(),M?$e(M).value=$e(M).value==="yes"?"no":"yes":_==="lengthMm"?m=!m:(w=!w,b=+$e("mx").value/+$e("my").value),z(),M&&$e(M).dispatchEvent(new Event("change",{bubbles:!0}))},$e(_).before(k),z(),z}let U=[E("diam","lockD"),E("width","lockW"),E("lengthMm"),E("mx")];for(let _ of["mx","my"])$e(_).addEventListener("change",()=>{w&&(_==="mx"?$e("my").value=Math.round($e("mx").value/b):$e("mx").value=Math.round($e("my").value*b))},!0);$e("lengthMm").onchange=()=>{m=!0,U[2]()},$e("ratio").step="any",$e("trim").disabled=!1;let C=$e("align").parentElement;$e("matrix").append(C);for(let[_,M]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let k=$e(_);k.hidden=!1,k.title=k.textContent,k.setAttribute("aria-label",k.title),k.textContent=M}s.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Ejes y cotas</summary><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');function R(){$e("needle").setAttribute("transform","rotate("+$e("trim").value+" 85 42)"),$e("tiltAuto").setAttribute("aria-pressed",$e("tracking").value==="auto");for(let _ of["trim","offset","lift"]){let M=$e(_).value;$e(_+"Range").value=M,$e(_+"Num").textContent=M+(_==="lift"?" mm":"\xB0")+(_==="offset"?" \xB7 "+(+M*4).toFixed(1)+" min":"")}}for(let[_,M]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let k=$e(_);$e("axes").insertAdjacentHTML("beforeend","<label>"+M+' <b id="'+_+'Num"></b><input type="range" min="'+k.min+'" max="'+k.max+'" step="'+(_==="lift"?1:.1)+'" id="'+_+'Range"></label>');let z=$e(_+"Range");z.oninput=()=>{k.value=z.value,_==="trim"&&($e("tracking").value="manual"),R(),n()},z.onchange=()=>k.dispatchEvent(new Event("change",{bubbles:!0}))}$e("tiltAuto").onclick=()=>$e("align").click(),document.querySelector("aside").prepend($e("matrix"),$e("sequence"));let F=[$e("matrix"),$e("panel"),document.querySelector("#matrix")];F[2]=[...document.querySelectorAll("aside details")].find(_=>/Mecánica/.test(_.querySelector("summary")?.textContent))||F[0],F.forEach((_,M)=>{for(let k of["pointerenter","pointerleave"])_.addEventListener(k,()=>o.dispatchEvent(new CustomEvent("part",{detail:k==="pointerenter"?M:-1})))}),o.addEventListener("pick",_=>{let M=F[_.detail];M.open=!0,M.scrollIntoView({block:"nearest"}),M.classList.add("lit"),setTimeout(()=>M.classList.remove("lit"),1300)});let j;return{dimensions(_){if(m){let M=+$e("diam").value,k=($e("lengthMm").value-.22*M)*100*_.length/(_[0].length*M*.68*.96);if(k<45||k>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");$e("ratio").value=k}},sync(_){U.forEach(M=>M()),R(),$e("resolution").value==="native"&&($e("mx").value=_.cols,$e("my").value=_.rows),$e("lengthMm").value=_.length.toFixed(5),$e("dims").textContent=" \xD8 "+_.radius*2+" \xD7 "+_.length.toFixed(1)+" mm",$e("dimensions").textContent+=" \xB7 Paso "+_.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(_.pitch-_.width).toFixed(3)+" mm"},busy(_,M=!0){c.querySelector("button").hidden=!M,clearInterval(j);let k=performance.now();c.hidden=!1;function z(){c.firstChild.textContent=_+" \xB7 "+((performance.now()-k)/1e3).toFixed(1)+" s"}z(),j=setInterval(z,200)},idle(){clearInterval(j),c.hidden=!0}}}$e("stage")&&$e("canvas")&&fl("ring",new URL("/sunmagic/",location.href));var qp=Math.PI/180,{sin:Xs,cos:qs,tan:W_,atan2:X_,asin:q_,max:Y_,min:$_,abs:j_}=Math;function Lt(i){let e=Date.parse(i+"T12:00Z"),t=new Date(e).getUTCFullYear(),n=Date.UTC(t,0,1,12),r=2*Math.PI*(e-n)/(Date.UTC(t+1,0,1,12)-n);return(.006918-.399912*qs(r)+.070257*Xs(r)-.006758*qs(2*r)+907e-6*Xs(2*r)-.002697*qs(3*r)+.00148*Xs(3*r))/qp}function Ys(i,e,t,n){let r=Number(i.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(i+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),l=229.18*(75e-6+.001868*qs(a)-.032077*Xs(a)-.014615*qs(2*a)-.040849*Xs(2*a)),c=new Date(o+Math.round(e-4*t-l)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:n,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(c)}var qi=Math.PI/180,{sin:$s,cos:js,tan:Yp,sqrt:rh,abs:pl,min:Zs,max:Mr}=Math;function Co(i,e,t){let n=t*qi,r=js(n),s=$s(n),o=(e+1)%3,a=(e+2)%3,l=[...i];return l[o]=r*i[o]-s*i[a],l[a]=s*i[o]+r*i[a],l}function br(i,e,t,n,r,s=!1,o=0){let a=(t-720)/4,l=e*qi,c=Co(Co([$s(l),js(l),0],0,-a),2,i),u=[[1,s?90:0],[2,-r],[0,-(n-720)/4+o],[2,i]],h=f=>u.reduce((g,[x,p])=>Co(g,x,p),f),d=f=>u.reduceRight((g,[x,p])=>Co(g,x,-p),f);return{world:c,forward:h,inverse:d,local:d(c),alt:Math.asin(Zs(1,Mr(-1,c[1])))/qi}}function ml(i,e,t,n,r=!1,s=-1){let o=i[0].length,a=i[0][0].length;if(!(e>0&&t>0&&n>0)||i.some(g=>g.length!==o||g.some(x=>x.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let l=e*1.36/o,c=l*.96,u=c*.85,h=a*c+e*.44,d=Array.from({length:a},(g,x)=>({x:(x-(a-1)/2)*c,cuts:[]})),f=[];for(let g=0;g<o;g++)for(let x=0;x<a;x++){let p=d[x],m=(g-(o-1)/2)*l,w=g*a+x;f.push({id:w,x:p.x,z:m,col:x}),w!==s&&i.forEach((b,E)=>{b[g][x]&&p.cuts.push({z:m,slope:Yp((E-(i.length-1)/2)*(r?23.44:-n/4)*qi),id:w,k:E})})}return{rows:o,cols:a,columns:d,cells:f,radius:e,width:t,slot:u,length:h,pitch:l,axial:c,frames:i,block:s}}function Sr(i,e,t,n=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,l=(rh((1+o*o)*i.radius*i.radius-a*a)-o*a)/(1+o*o);if(i.directions)return $p(i,e.x+n,a,s,o,l);let c=pl(s)<1e-10?1/0:(i.slot/2-Math.sign(s)*n)/pl(s),u=0,h=[];for(let f of i.columns[e.col].cuts){let g=o-f.slope,x=f.z-a-i.width/2,p=x+i.width;if(pl(g)<1e-10){x<=0&&p>=0&&h.push([0,l]);continue}let m=Zs(x/g,p/g),w=Mr(x/g,p/g);w>=0&&m<=l&&h.push([m,w])}h.sort((f,g)=>f[0]-g[0]);for(let[f,g]of h)if(f>u+1e-8||(u=Mr(u,g),u>=l))break;let d=Zs(l,c,u);return{open:d>=l-1e-8,end:d}}function $p(i,e,t,n,r,s){let o=[];for(let l of i.columns)for(let c of l.cuts){let u=0,h=s,d=n-c.axialSlope,f=r-c.slope,g=l.x-e,x=c.z-t;if(Math.abs(d)<1e-10){if(Math.abs(g)>i.slot/2)continue}else{let p=g/d,m=i.slot/2/Math.abs(d);if(u=Mr(u,p-m),h=Zs(h,p+m),u>h)continue}if(Math.abs(f)<1e-10){if(Math.abs(x)>i.width/2)continue}else{let p=x/f,m=i.width/2/Math.abs(f);if(u=Mr(u,p-m),h=Zs(h,p+m),u>h)continue}if(u===0&&h>=s)return{open:!0,end:s};o.push([u,h])}o.sort((l,c)=>l[0]-c[0]);let a=0;for(let[l,c]of o){if(l>a+1e-8)break;a=Mr(a,c)}return{open:a>=s-1e-8,end:a}}function sh(i,e){if(e.length!==i.frames.length)throw Error("Faltan direcciones solares");for(let[t,n,r]of e)if(!(n>.015&&Number.isFinite(t/n)&&Number.isFinite(r/n)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of i.columns)for(let n of t.cuts){let[r,s,o]=e[n.k];n.slope=o/s,n.axialSlope=r/s}return i.directions=e,i}function Js(i,e=7){let[t,n,r]=i,s=Math.hypot(n,r)||1,o=[0,r/s,-n/s],a=[-s,t*n/s,t*r/s];return Array.from({length:e},(l,c)=>{let u=2.39996323*c,h=Math.tan(.266*qi)*rh(c/e);return i.map((d,f)=>d+h*(o[f]*js(u)+a[f]*$s(u)))})}function Wn(i,e,t,n=!0){let r=Js(e.local,n?7:1),s=n?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,l=0,c=0,u=0,h=i.frames[t]?.flat()??[];return{flux:i.cells.map(f=>{let g=0;if(e.alt>0)for(let p of r)for(let[m,w]of s)Sr(i,f,p,m*i.slot,w*i.width).open&&g++;let x=g/(r.length*s.length);return h[f.id]?(o++,a+=x,x<.25&&c++):(l=Mr(l,x),x>=.25&&u++),x}),signal:a/(o||1),leak:l,ghosts:u,lost:c}}function oh(i,e){let t=i*qi,n=e*qi,r=$s(t)*$s(n),s=js(t)*js(n);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/qi*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function Yi(i,e,t){return i.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}function mi(i,e){let t=Math.PI/180,n=Math.atan(Math.tan(i*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(i+n)*.5))}function gl(i,e,t){let n=(i.frames.length-1)/2,r=mi(e,n*t),s=i.frames.map((o,a)=>{let[l,c,u]=br(0,e,720+(a-n)*t,720,r).local;return u/c});for(let o of i.columns)for(let a of o.cuts)a.slope=s[a.k];return i}var ge=i=>document.getElementById(i),ot=i=>ge(i).value,Rt=i=>+ot(i),$r=(i,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+i+'">'+t.map(([n,r])=>'<option value="'+n+'">'+r+"</option>").join("")+"</select></label>",Jn=(i,e,t,n,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+i+'" value="'+t+'" min="'+n+'" max="'+r+'"></label>',Ro=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`],ah={video:["Vuelo","Flor","Latido","Eclipse","\xD3rbita"],picture:["Sierra","Ori\xF3n","Gato","Lunas","Pino"],poem:["Agua","Ventana","Reloj","Acertijo","Luz"],calendar:["Declinaci\xF3n","Estaciones","Solsticios"],digital:["Digital","Serif","Sans","M\xE1quina"]};function Po(i,e,t){let n=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let l=(a-11.5)/8,c=(7.5-s)/8,u=Math.hypot(l,c),h=l+.85-1.7*t;return i==="video"?+[Math.abs(c-Math.abs(h)*Math.cos(n))<.13&&Math.abs(h)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(c,l))),(l*l+c*c-.26-.09*Math.sin(n))**3<l*l*c*c*c,u<.75&&Math.hypot(h,c)>.62,u<.23||Math.hypot(l-Math.cos(n),c-.7*Math.sin(n))<.19][e]:+[Math.abs(c-(.67-Math.min(Math.abs(l-.42),Math.abs(l+.6))*1.6-.2*t))<.14||Math.hypot(h,c-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([d,f])=>Math.hypot(l-d,c-f)<.1+.05*t),(u<.61||Math.abs(l)>.28&&Math.abs(l)<.57&&c<.85&&c>0&&c<Math.abs(l)*1.6)&&Math.hypot(Math.abs(l)-.27,c-.12)>.12,u<.74&&Math.hypot(l-1.8*t,c)>.65,Math.abs(l)<(.9-c)*(.35+.1*t)&&c>-.5||Math.abs(l)<.1&&c<0][e]}))}function lh(i,e,t,n){let r=Rt("example"),s=Rt("mx"),o=Rt("my");r>=0&&["picture","video"].includes(e)&&(i=t.map((a,l)=>Po(e,r,l/(t.length-1)))),r>0&&e==="calendar"&&(i=(r===1?["INV","EQ","VER"]:["DIC","MAR","JUN"]).map(a=>n(a,26,13,"Sans"))),ot("resolution")!=="native"&&(i=i.map(a=>Array.from({length:o},(l,c)=>Array.from({length:s},(u,h)=>+!!a[Math.floor((c+.5)*a.length/o)][Math.floor((h+.5)*a[0].length/s)]))));for(let[a,l]of Object.entries(JSON.parse(ot("patches")||"{}"))){let[c,u,h]=a.split(",").map(Number);i[c]?.[u]?.[h]!=null&&(i[c][u][h]=+!!l)}return i}function ch(i){let e=(t,n)=>ge(t).insertAdjacentHTML("beforebegin",n);e("custom",$r("example","Biblioteca",[[-1,"Original / archivos"],...ah[i].map((t,n)=>[n,t])])+'<div id="samples"></div>'),e("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+Jn("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),e("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+$r("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(t=>[t,t])])+'<div class="pair">'+Jn("mx","Columnas",24,2,128,1)+Jn("my","Filas",16,2,64,1)+'</div><input type="hidden" id="patches" value="{}"><label>Fotograma<input id="editFrame" type="range" min="0" max="4" value="0"></label><small id="editorInfo"></small><canvas id="pixelBoard" width="600" height="360"></canvas><div class="actions"><button id="applyPixels">Aplicar</button><button id="resetPixels">Borrar retoques</button></div><p>Los retoques se guardan al aplicar. Cambiar de resoluci\xF3n o ejemplo los descarta.</p></details>'),e("designLabel",$r("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),ge("trim").closest("label").insertAdjacentHTML("afterend",$r("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),e("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function uh(i,e,t){let n=i==="calendar",r=["picture","video"].includes(i);function s(){ge("patches").value="{}"}ge("resolution").onchange=()=>{s(),ot("resolution").includes("\xD7")&&([ge("mx").value,ge("my").value]=ot("resolution").split("\xD7")),o()};function o(){ot("lockW")!=="yes"&&ot("resolution")!=="native"&&(ge("width").value=Math.max(.05,Math.min(Rt("width"),Rt("diam")*.42/Rt("my"))).toFixed(3))}for(let h of["mx","my"])ge(h).onchange=()=>{ge("resolution").value="Personalizada",s(),o()};ge("example").onchange=()=>{s();let h=Rt("example");h<0||(i==="poem"&&(ge("verses").value=Ro[h]),i==="digital"&&(ge("font").selectedIndex=h,ot("lockW")!=="yes"&&(ge("width").value=h?.58:.66)),r&&(ge("pixels").value="[]"))},r&&(ge("source").addEventListener("change",()=>{ge("example").value=-1,s()}),ge("clearMedia").addEventListener("click",()=>{ge("example").value=-1,s(),t(!1)}));for(let[h,d]of ah[i].entries()){let p=function(m){x.clearRect(0,0,72,48),x.fillStyle="#ce9343",r?Po(i,h,m).forEach((w,b)=>w.forEach((E,U)=>{E&&x.fillRect(U*3,b*3,2.7,2.7)})):(x.font=i==="digital"&&h===3?"bold 14px monospace":"14px Georgia",x.fillText(i==="poem"?Ro[h].split(`
`)[0]:i==="digital"?"12:40":d,2,28,68))},f=document.createElement("button"),g=document.createElement("canvas");g.width=72,g.height=48,f.title=d;let x=g.getContext("2d");if(p(.5),f.append(g,d),ge("samples").append(f),f.onclick=()=>{ge("example").value=h,ge("example").dispatchEvent(new Event("change",{bubbles:!0}))},r){let m;f.onpointerenter=()=>{clearInterval(m);let w=0;m=setInterval(()=>p(++w%8/7),160)},f.onpointerleave=()=>clearInterval(m)}}function a(){if(n||ot("tracking")==="manual"||!ot("date"))return;let h=Lt(ot("date")),d=(Rt("count")-1)*parseInt(ot("interval"))/2;ge("trim").value=(i==="digital"?mi(h,d):h).toFixed(2)}if(!n){ge("trim").onchange=()=>ge("tracking").value="manual",ge("tracking").onchange=a,ge("date").addEventListener("change",a,!0),ge("program").onchange=()=>{let h=ot("program");if(h!=="custom"){if(ge("center").value=h==="am"||h==="dual"?"09:00":h==="pm"?"15:00":"12:00",ge("interval").value="20 min",ge("count").value=h==="full"?35:19,h==="full"&&ot("lockW")!=="yes"&&ot("font")==="Digital"&&ot("resolution")==="native"){let d=Math.abs(Lt(ot("date")));ge("width").value=Math.min(6,Rt("diam")*(d<2?.02:.016)).toFixed(3)}h==="dual"&&(ge("resolution").value="native"),i==="digital"&&(ge("designDelta").value=Lt(ot("date")).toFixed(2)),s(),a()}};for(let h of["count","interval","center"])ge(h).addEventListener("change",()=>{ge("program").value="custom",s()})}let l={};function c(){let{frames:h}=e();if(!h)return;ge("editFrame").max=h.length-1;let d=Rt("editFrame"),f=h[d],g=ge("pixelBoard"),x=g.getContext("2d"),p=600/f[0].length,m=360/f.length;x.fillStyle="#152728",x.fillRect(0,0,600,360),x.fillStyle="#edc489",f.forEach((w,b)=>w.forEach((E,U)=>{(l[[d,b,U]]??E)&&x.fillRect(U*p,b*m,p-1,m-1)})),ge("editorInfo").textContent=d+1+" / "+h.length+" \xB7 "+f[0].length+" \xD7 "+f.length+" \xB7 toca para invertir"}ge("editFrame").oninput=c,ge("pixelBoard").onclick=h=>{let d=h.target.getBoundingClientRect(),f=Rt("editFrame"),g=e().frames[f],x=Math.floor((h.clientY-d.top)*g.length/d.height),p=Math.floor((h.clientX-d.left)*g[0].length/d.width);g[x]?.[p]==null||ge("program")?.value==="dual"&&p>=g[0].length/2-1||(l[[f,x,p]]=1-(l[[f,x,p]]??g[x][p]),c())},ge("applyPixels").onclick=()=>{ge("patches").value=JSON.stringify({...JSON.parse(ot("patches")),...l}),l={},t(!1)},ge("resetPixels").onclick=()=>{s(),t(!1)},ge("scan").onclick=async()=>{let{m:h,times:d,position:f,target:g}=e(),x=ge("yearMap").getContext("2d"),p=ot("date").slice(0,4);if(!h)return;let m=n?[720]:d;x.fillStyle="#132422",x.fillRect(0,0,540,300),x.font="15px system-ui";for(let w=0;w<12;w++){if(e().m!==h)return;let b=Lt(p+"-"+String(w+1).padStart(2,"0")+"-15");x.fillStyle="#ecd5ae",x.fillText(w+1,3,18+w*25),m.forEach((E,U)=>{let C=f(E,b),R=g(E,b),F=Yi(C,Wn(h,C,R,!1),!0);x.fillStyle=C.alt<=0?"#445255":F==="clear"?"#56be94":F==="weak"?"#e8b769":"#d66954",x.fillRect(32+505*U/m.length,w*25,505/m.length-1,23)}),await new Promise(requestAnimationFrame)}},ge("compare").onclick=()=>{let{m:h,mesh:d,position:f,times:g,target:x}=e();if(!h)return;let p=0,m=0,w=Lt(ot("date")),b=n?[720]:g;for(let U of b){let C=f(U,w),R=Wn(h,C,x(U,w),!1);m+=R.signal-R.leak,p+=Yi(C,R,!0)==="clear"}let E=document.createElement("p");E.textContent=ot("date")+" \xB7 \xD8"+2*h.radius+" \xD7 "+h.length.toFixed(1)+" mm \xB7 "+(d.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+p+"/"+b.length+" claras \xB7 contraste medio "+Math.round(m*100/b.length)+" %",ge("compareRows").prepend(E),ge("compareRows").children.length>2&&ge("compareRows").lastChild.remove()};let u=document.createElement("script");return u.src="/sunring-design/atlas.js",u.onload=()=>{ge("atlas").innerHTML='<svg viewBox="0 0 360 180"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64"/></svg>';let h=ge("atlas").firstChild;function d(){h.lastChild.setAttribute("transform","translate("+(180+Rt("lon"))+" "+(90-Rt("lat"))+")")}function f(x,p,m,w){ge("locality").value=x,ge("lat").value=p,ge("lon").value=m,ge("city").value="Personalizada",ge("elev").value=0,ge("matches").replaceChildren();let b={ES:m<-13?"Atlantic/Canary":"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires"}[w];b&&(ge("zone").value=b),d(),t(!1)}h.onclick=x=>{let p=new DOMPoint(x.clientX,x.clientY).matrixTransform(h.getScreenCTM().inverse());f("",(90-p.y).toFixed(4),(p.x-180).toFixed(4))};let g=x=>x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");ge("locality").oninput=()=>{let x=g(ot("locality").trim());if(ge("matches").replaceChildren(),!(x.length<2))for(let[p,m,w,b]of cities.filter(E=>g(E[0]).startsWith(x)||{London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york"}[E[0]]?.startsWith(x)).slice(0,6)){let E=document.createElement("button");E.textContent=p+" \xB7 "+m,E.onclick=()=>f(p,w,b,m),ge("matches").append(E)}},ge("city").addEventListener("change",()=>{ge("locality").value=ot("city"),d()});for(let x of["lat","lon"])ge(x).addEventListener("input",d);d()},document.head.append(u),a(),()=>{if(l={},n)return;let h=ge("dial").getContext("2d");h.fillStyle="#142a29",h.fillRect(0,0,480,132),h.textAlign="center",h.font="16px system-ui";for(let d=-30;d<=30;d++){let f=240+d*7;h.fillStyle="#edc489",h.fillRect(f,50,1,d%5?8:18),d%10===0&&h.fillText(d+"\xB0",f,90)}h.fillStyle="#e5915f",h.fillRect(239+Rt("trim")*7,30,3,44),h.fillText(ot("trim")+"\xB0 \xB7 \u03B4 "+Lt(ot("date")).toFixed(2)+"\xB0",240,117),ge("programHint").textContent=ot("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var Oo=eh(gh(),1),pt=i=>document.getElementById(i),Ei=i=>JSON.parse(JSON.stringify(i)),Ks=i=>[Math.floor(i/60),i%60].map(e=>String(e).padStart(2,"0")).join(":"),Fo=i=>{let[e,t]=i.split(":").map(Number);return e*60+t},yh=(i,e,t)=>Array.from({length:t},(n,r)=>Array.from({length:e},(s,o)=>+!!i[Math.floor((r+.5)*i.length/t)][Math.floor((o+.5)*i[0].length/e)]));function Ji(i){if(i.kind==="point"){if(!i.points.length||i.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return i.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:Fo(r.hour),delta:Lt(r.date)}})}let e=+i.n,t=Fo(i.center);if(!/^\d{4}-\d\d-\d\d$/.test(i.date)||!Number.isFinite(Date.parse(i.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+i.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let n=t-(e-1)*i.step/2;if(!Number.isInteger(n)||n<0||t*2-n>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:n+s*i.step,date:i.date,delta:Lt(i.date)}))}function Bo(i,e){let t=Ji(i),n=i.kind==="point",r=n?Math.round((Math.min(...t.map(l=>l.t))+Math.max(...t.map(l=>l.t)))/2):Fo(i.center),s=n&&t.length>1&&t.every(l=>l.t===r),o=s?0:n?t.reduce((l,c)=>l+c.delta,0)/t.length:mi(t[0].delta,(i.n-1)*i.step/2),a=t.map(({t:l,delta:c})=>br(e,c,l,r,o,s));return{slots:t,point:n,calendar:s,center:r,tilt:o,vectors:a}}function xh(i,e,t){let n=1/0,r=-1;return i.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<n&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,n=a)}),r}function _h(i,e){sh(i,e.vectors.map(t=>t.local));for(let t of i.columns)for(let n of t.cuts){let r=e.slots[n.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*i.radius>i.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var vh=i=>i.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function Mh(i,e,t,n,r,s){let o=pt("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${vh([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${vh([5,10,15,20,30,60].map(X=>[X,X+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label>Tipograf\xEDa<select id="seqFont">${pt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map((X,le)=>'<button data-pen="'+le+'">'+X+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map((X,le)=>'<option value="'+le+'">'+X+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json"><div id="stored"></div></details>`;let l={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},c,u=0,h,d=[],f=new Set,g=60,x,p=[],m=[],w=1,b=!1,E="sunmagic.sequences",U="sunmagic.draft."+i;function C(X){pt("pending").textContent=X}function R(){b=!0;try{sessionStorage.setItem(U,JSON.stringify(c))}catch{}C("Cambios pendientes de aplicar")}function F(){for(let[le,ue]of Object.entries(l))pt(le).value=c[ue];let X=c.kind==="point";pt("seriesFields").hidden=X,pt("points").hidden=pt("addPoint").hidden=!X,pt("contentKind").closest("label").hidden=X,pt("preset").closest("label").hidden=c.type!=="clock",pt("points").replaceChildren(),X&&c.points.forEach((le,ue)=>{let W=document.createElement("div");W.className="eventRow",W.innerHTML='<button title="Seleccionar">'+(ue+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[ne,me,ye]=W.querySelectorAll("button");ne.onclick=()=>M(ue),W.querySelectorAll("input").forEach((Ee,He)=>{let it=["date","hour","duration"][He];Ee.value=le[it],Ee.onchange=()=>{le[it]=He===2?+Ee.value:Ee.value,u=ue,R(),k()}});function Oe(Ee){if(!Ee&&c.points.length===1||Ee===2&&c.points.length>=97)return;let He=c.points.map((it,Pe)=>c.art[Pe]||d[Pe]);He.splice(ue,1,...Array(Ee).fill(He[ue])),c.points.splice(ue,1,...Array.from({length:Ee},()=>Ei(le))),c.art=Object.fromEntries(He.map((it,Pe)=>[Pe,it]).filter(it=>it[1])),R(),F(),k()}me.onclick=()=>Oe(2),ye.onclick=()=>Oe(0),pt("points").append(W)}),X&&pt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function j(X,le){let ue=X.getContext("2d");ue.fillStyle="#101b20",ue.fillRect(0,0,X.width,X.height),ue.fillStyle="#f1c783";let W=X.width/le[0].length,ne=X.height/le.length;le.forEach((me,ye)=>me.forEach((Oe,Ee)=>{ue.fillStyle=Oe?"#f1c783":"#213537",ue.fillRect(W*Ee,ne*ye,W*.92,ne*.92)}))}function _(){if(!d.length)return;let X=d[u],le=Ji(c)[u];j(pt("frame"),X),pt("frameLabel").textContent=u+1+" / "+d.length+" \xB7 "+le.date+" \xB7 "+Ks(le.t)+" \xB7 "+X[0].length+" \xD7 "+X.length+" \xB7 Declinaci\xF3n de dise\xF1o "+le.delta.toFixed(2)+"\xB0",[...pt("timeline").children].forEach((ue,W)=>{if(ue.setAttribute("aria-pressed",W===u||f.has(W)),W===u){j(ue.firstChild,X);let ne=pt("timeline");ne.scrollLeft+=ue.getBoundingClientRect().left-ne.getBoundingClientRect().left-(ne.clientWidth-ue.offsetWidth)/2}})}function M(X,le=!0){d.length&&(u=(X+d.length)%d.length,_(),le&&n(Ji(c)[u]))}function k(){try{let{slots:X,vectors:le}=Bo(c,+pt("lat").value);d=e(c),u=Math.min(u,d.length-1),pt("rangeInfo").textContent=Ks(X[0].t)+" \u2013 "+Ks(X[X.length-1].t)+" \xB7 "+X.length+" estados"+(c.kind==="series"?" \xB7 "+c.step/4+"\xB0 entre lecturas":""),le.some(ue=>ue.alt<=0)&&(pt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),c.kind==="point"&&X.some((ue,W)=>X.slice(0,W).some(ne=>Math.hypot(ue.delta-ne.delta,(ue.t-ne.t)/4)<.53))&&(pt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),pt("timeline").replaceChildren(),d.forEach((ue,W)=>{let ne=document.createElement("button"),me=document.createElement("canvas");me.width=100,me.height=64,j(me,ue),ne.append(me,Ks(X[W].t)),ne.onclick=ye=>{ye.ctrlKey||ye.shiftKey||ye.metaKey?f.has(W)?f.delete(W):f.add(W):f.clear(),M(W)},pt("timeline").append(ne)}),_()}catch(X){d=[],C(X.message)}}function z(X,le=!1){if(H(),c=Ei(X),b=!1,p=[],m=[],f.clear(),u=0,le||sessionStorage.removeItem(U),le)try{let ue=sessionStorage.getItem(U);ue&&(c=JSON.parse(ue),b=!0)}catch{}F(),C(b?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),k()}a.addEventListener("change",X=>X.stopPropagation());for(let[X,le]of Object.entries(l))pt(X).onchange=()=>{c[le]=["step","n"].includes(le)?+pt(X).value:pt(X).value,["step","center","n","kind","type"].includes(le)&&(c.preset="custom"),le==="preset"&&c.preset!=="custom"&&(c.center=["am","dual"].includes(c.preset)?"09:00":c.preset==="pm"?"15:00":"12:00",c.step=20,c.n=c.preset==="full"?35:19),le==="kind"&&c.kind==="point"&&(c.type==="clock"&&(c.base=Ei(d)),c.type="custom"),R(),F(),k()};pt("addPoint").onclick=()=>{if(c.points.length>=97)return;let X=c.points[c.points.length-1];c.points.push({...X,hour:Ks((Fo(X.hour)+20)%1440)}),u=c.points.length-1,R(),F(),k()},pt("prev").onclick=()=>M(u-1),pt("next").onclick=()=>M(u+1);function H(){clearInterval(h),h=null,pt("previewPlay").textContent="\u25B6 Vista previa"}pt("previewPlay").onclick=()=>{if(h)return H();h=setInterval(()=>M(u+1,!1),420),pt("previewPlay").textContent="\u2161 Pausa"};for(let X of["grow","shrink"])pt(X).onclick=()=>{pt("timeline").style.setProperty("--thumb",(g=Math.min(150,Math.max(46,g+(X==="grow"?14:-14))))+"px")};function K(){p.push(Ei(c.art)),p.length>24&&p.shift(),m=[]}let G=pt("frame"),te=pt("paintTools");G.onkeydown=X=>{X.key==="Enter"&&(te.hidden=!1)},G.onpointerdown=X=>{if(!d.length)return;if(H(),te.hidden){te.hidden=!1;return}G.setPointerCapture(X.pointerId),K();let le=c.art[u]=Ei(d[u]);d[u]=le;let ue=W=>{let ne=G.getBoundingClientRect(),me=Math.floor(le[0].length*(W.clientX-ne.left)/ne.width),ye=Math.floor(le.length*(W.clientY-ne.top)/ne.height);le[ye]?.[me]!=null&&(le[ye][me]=w,_(),R())};G.onpointermove=ue,G.onlostpointercapture=()=>G.onpointermove=null,ue(X)},te.onclick=X=>{if(!X.target.dataset.pen||!d.length)return;let le=+X.target.dataset.pen;if(le<2){w=1-le;for(let ue of te.children)ue.setAttribute("aria-pressed",ue===X.target);return}if(le===8){te.hidden=!0;return}if(le===4){x=Ei(d[u]);return}if(le===6||le===7){let ue=le===6?p:m,W=le===6?m:p;if(!ue.length)return;W.push(Ei(c.art)),c.art=ue.pop()}else{K();for(let ue of new Set([u,...f]))d[ue]&&(c.art[ue]=le===5&&x?Ei(x):d[ue].map(W=>W.map(ne=>le===2?1-ne:le===3?0:ne)))}R(),k()};function ie(X){!d.length||!X.length||(K(),X.slice(0,d.length-u).forEach((le,ue)=>c.art[u+ue]=le),R(),k(),X.length>d.length-u&&C("Se insertaron "+(d.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}pt("putText").onclick=()=>ie(pt("caption").value.split(`
`).map(X=>s(X,c.font))),pt("examples").onchange=X=>{if(!X.target.value)return;let le=+X.target.value;le>=10?(pt("caption").value=Ro[le-10],pt("putText").click()):ie(Array.from({length:le<5?d.length-u:1},(ue,W)=>Po(le<5?"video":"picture",le%5,W/Math.max(1,d.length-u-1)))),X.target.value=""},pt("importMedia").onchange=async X=>{let le=[...X.target.files];X.target.value="";let ue=document.createElement("canvas"),W=ue.getContext("2d",{willReadFrequently:!0}),ne=[];if(!d.length)return;ue.width=d[0][0].length,ue.height=d[0].length;function me(Oe){W.fillStyle="#000",W.fillRect(0,0,ue.width,ue.height),W.drawImage(Oe,0,0,ue.width,ue.height);let Ee=W.getImageData(0,0,ue.width,ue.height).data;ne.push(d[0].map((He,it)=>He.map((Pe,N)=>{let nt=4*(N+it*ue.width);return+(Ee[nt]*.3+Ee[nt+1]*.59+Ee[nt+2]*.11>127)})))}let ye=d.length-u;try{C("Leyendo archivos\u2026");for(let Oe of le){if(ne.length>=ye)break;if(Oe.type==="image/gif"){let Ee=(0,Oo.parseGIF)(await Oe.arrayBuffer()),He=document.createElement("canvas"),it=He.getContext("2d");if(He.width=Ee.lsd.width,He.height=Ee.lsd.height,He.width*He.height*Ee.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let Pe of(0,Oo.decompressFrames)(Ee,!0)){let{left:N,top:nt,width:Re,height:Je}=Pe.dims,We=document.createElement("canvas");We.width=Re,We.height=Je,We.getContext("2d").putImageData(new ImageData(Pe.patch,Re,Je),0,0);let et=Pe.disposalType===3?it.getImageData(0,0,He.width,He.height):null;if(it.drawImage(We,N,nt),me(He),ne.length>=ye)break;Pe.disposalType===2&&it.clearRect(N,nt,Re,Je),et&&it.putImageData(et,0,0)}}else if(Oe.type.startsWith("video")){let Ee=document.createElement("video"),He=URL.createObjectURL(Oe);try{await new Promise((Pe,N)=>{Ee.onloadeddata=Pe,Ee.onerror=N,Ee.src=He});let it=ye-ne.length;for(let Pe=0;Pe<it;Pe++)await new Promise((N,nt)=>{Ee.onseeked=N,Ee.onerror=nt,Ee.currentTime=Ee.duration*(Pe+.5)/it}),me(Ee)}finally{URL.revokeObjectURL(He)}}else{let Ee=await createImageBitmap(Oe);me(Ee),Ee.close()}}ie(ne)}catch(Oe){C(Oe.message||"No se pudo leer el archivo.")}};function Ae(X){if(Ji(X),!["series","point"].includes(X.kind)||!["clock","custom"].includes(X.type)||!Array.isArray(X.points)||!X.points.length||X.points.length>97)throw Error();if(e(X),!Array.isArray(X.points)||!X.art||!Array.isArray(X.base)||!X.base.length)throw Error("Formato incompatible");z(X),R()}function Me(){let X=JSON.parse(localStorage.getItem(E)||"[]");return pt("stored").replaceChildren(),X.forEach((le,ue)=>{let W=document.createElement("button");W.textContent=le.name,W.onclick=()=>Ae(le.data),pt("stored").append(W)}),X}pt("storeSeq").onclick=()=>{let X=prompt("Nombre de la secuencia");if(X)try{localStorage.setItem(E,JSON.stringify([{name:X,data:c},...Me().filter(le=>le.name!==X)])),Me()}catch{C("Sin espacio. Exporta el JSON.")}},pt("downloadSeq").onclick=()=>{let X=document.createElement("a");X.href=URL.createObjectURL(new Blob([JSON.stringify(c)],{type:"application/json"})),X.download="secuencia-solar.json",X.click(),setTimeout(()=>URL.revokeObjectURL(X.href),3e3)},pt("loadSeq").onchange=async X=>{try{Ae(JSON.parse(await X.target.files[0].text()))}catch{C("Secuencia incompatible.")}X.target.value=""};try{Me()}catch{}return pt("discard").onclick=()=>{H(),sessionStorage.removeItem(U),z(r())},pt("generate").onclick=async()=>{H();try{Ji(c);let X=JSON.stringify(c);C("Calculando cavidades\u2026"),await t(Ei(c))&&JSON.stringify(c)===X?(b=!1,sessionStorage.removeItem(U),C("Modelo actualizado.")):C("Revisa los cambios pendientes.")}catch(X){C(X.message)}},{recover:z,refresh:k}}var jr=i=>Yi({alt:1},i,!0)==="clear";function bh(i,e,t,n,r,s,o){let a=.68/i,l=a*.96*n/100;if(r>0){let c=Math.max((r+.05)/a,(r+.05)/l);if(e=Math.max(e,o?(t+r)/a:0,c),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function Sh(i,e,t,n){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*i.rows/i.cols));let o=294/i.cols,a=(r.height-48)/i.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let l=i.frames[e]?.flat()||[];t.flux.forEach((c,u)=>{let h=10+u%i.cols*o,d=40+Math.floor(u/i.cols)*a;s.fillStyle=l[u]?"#f5da99":"#283537",s.fillRect(h,d,o*.92,a*.92),s.fillStyle=l[u]?c<.25?"#eb995e":"#72d9c3":c>=.25?"#ff6576":"#283537",s.fillRect(h+309,d,o*.92,a*.92)}),r.onclick=c=>{let u=r.getBoundingClientRect(),h=Math.floor(((c.clientX-u.left)*620/u.width%309-10)/o),d=Math.floor(((c.clientY-u.top)*r.height/u.height-40)/a);if(h<0||d<0||h>=i.cols||d>=i.rows)return;let f=document.getElementById("col");f.value=h+1,document.getElementById("row").value=d+1,f.closest("details").open=!0,n(),f.scrollIntoView({block:"center"})}}function wh(i){let e=i("matrix"),t=i("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),i("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small>'),i("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),i("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),i("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",i("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div><div id="motion"></div></div>'),i("viewport").prepend(i("scene"));for(let o of["plus","minus","reset"])i("lens").append(i(o));for(let o of["spin","rays","explode"])i("motion").append(i(o));i("marking").closest("label").firstChild.textContent="Escala de referencia";let n=i("lines").closest("details");n.querySelector("summary").textContent="Inscripciones y trazado",n.querySelector("summary").after(i("marking").closest("label")),i("panel").append(n);let r=()=>{n.hidden=i("receiver").value==="off",i("aperture").closest("label").hidden=i("receiver").value==="flat"};i("panel").addEventListener("change",r),new MutationObserver(r).observe(i("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var wm=0,Eh=1,Em=2;var Pd=1,Am=2,Ii=3,ar=0,Tn=1,Dn=2,sr=0,hs=1,Ah=2,Th=3,Ch=4,Tm=5,Ir=100,Cm=101,Rm=102,Pm=103,Im=104,Lm=200,Dm=201,Um=202,Nm=203,Ql=204,ec=205,Fm=206,Om=207,Bm=208,km=209,zm=210,Vm=211,Hm=212,Gm=213,Wm=214,tc=0,nc=1,ic=2,ms=3,rc=4,sc=5,oc=6,ac=7,Id=0,Xm=1,qm=2,or=0,Ym=1,$m=2,jm=3,gu=4,Zm=5,Jm=6,Km=7;var Ld=300,gs=301,vs=302,lc=303,cc=304,Ba=306,uc=1e3,Ui=1001,hc=1002,Qn=1003,Qm=1004;var ko=1005;var li=1006,xl=1007;var Dr=1008;var Oi=1009,Dd=1010,Ud=1011,co=1012,vu=1013,Ur=1014,Ni=1015,yo=1016,yu=1017,xu=1018,ys=1020,Nd=35902,Fd=1021,Od=1022,ci=1023,Bd=1024,kd=1025,ds=1026,xs=1027,zd=1028,_u=1029,Vd=1030,Mu=1031;var bu=1033,ua=33776,ha=33777,da=33778,fa=33779,dc=35840,fc=35841,pc=35842,mc=35843,gc=36196,vc=37492,yc=37496,xc=37808,_c=37809,Mc=37810,bc=37811,Sc=37812,wc=37813,Ec=37814,Ac=37815,Tc=37816,Cc=37817,Rc=37818,Pc=37819,Ic=37820,Lc=37821,pa=36492,Dc=36494,Uc=36495,Hd=36283,Nc=36284,Fc=36285,Oc=36286;var ga=2300,Bc=2301,_l=2302,Rh=2400,Ph=2401,Ih=2402;var eg=3200,tg=3201;var Gd=0,ng=1,rr="",Yn="srgb",hr="srgb-linear",Su="display-p3",ka="display-p3-linear",va="linear",Yt="srgb",ya="rec709",xa="p3";var Zr=7680;var Lh=519,ig=512,rg=513,sg=514,Wd=515,og=516,ag=517,lg=518,cg=519,Dh=35044;var Uh="300 es",Fi=2e3,_a=2001,lr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ml=Math.PI/180,kc=180/Math.PI;function xo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function On(i,e,t){return Math.max(e,Math.min(t,i))}function ug(i,e){return(i%e+e)%e}function bl(i,e,t){return(1-t)*i+t*e}function Qs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(On(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_t=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=r[0],p=r[3],m=r[6],w=r[1],b=r[4],E=r[7],U=r[2],C=r[5],R=r[8];return s[0]=o*x+a*w+l*U,s[3]=o*p+a*b+l*C,s[6]=o*m+a*E+l*R,s[1]=c*x+u*w+h*U,s[4]=c*p+u*b+h*C,s[7]=c*m+u*E+h*R,s[2]=d*x+f*w+g*U,s[5]=d*p+f*b+g*C,s[8]=d*m+f*E+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,g=t*h+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new _t;function Xd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hg(){let i=Ma("canvas");return i.style.display="block",i}var Nh={};function ma(i){i in Nh||(Nh[i]=!0,console.warn(i))}function dg(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function fg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function pg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Fh=new _t().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Oh=new _t().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),eo={[hr]:{transfer:va,primaries:ya,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Yn]:{transfer:Yt,primaries:ya,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ka]:{transfer:va,primaries:xa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Oh),fromReference:i=>i.applyMatrix3(Fh)},[Su]:{transfer:Yt,primaries:xa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Oh),fromReference:i=>i.applyMatrix3(Fh).convertLinearToSRGB()}},mg=new Set([hr,ka]),Ft={enabled:!0,_workingColorSpace:hr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!mg.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=eo[e].toReference,r=eo[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return eo[i].primaries},getTransfer:function(i){return i===rr?va:eo[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(eo[e].luminanceCoefficients)}};function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Jr,zc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Jr===void 0&&(Jr=Ma("canvas")),Jr.width=e.width,Jr.height=e.height;let n=Jr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Jr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fs(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gg=0,ba=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=xo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(El(r[o].image)):s.push(El(r[o]))}else s=El(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vg=0,$n=class i extends lr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ui,r=Ui,s=li,o=Dr,a=ci,l=Oi,c=i.DEFAULT_ANISOTROPY,u=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=xo(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uc:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case hc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uc:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case hc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Ld;$n.DEFAULT_ANISOTROPY=1;var Vt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,E=(f+1)/2,U=(m+1)/2,C=(u+d)/4,R=(h+x)/4,F=(g+p)/4;return b>E&&b>U?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=C/n,s=R/n):E>U?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=C/r,s=F/r):U<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),n=R/s,r=F/s),this.set(n,r,s,t),this}let w=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(h-x)/w,this.z=(d-u)/w,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vc=class extends lr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new $n(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ba(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends Vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sa=class extends $n{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends $n{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let p=1-a,m=l*d+c*f+u*g+h*x,w=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let U=Math.sqrt(b),C=Math.atan2(U,m*w);p=Math.sin(p*C)/U,a=Math.sin(a*C)/U}let E=a*w;if(l=l*p+d*E,c=c*p+f*E,u=u*p+g*E,h=h*p+x*E,p===1-a){let U=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=U,c*=U,u*=U,h*=U}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),d=l(n/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(On(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Al.copy(this).projectOnVector(e),this.sub(Al)}reflect(e){return this.sub(Al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(On(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new q,Bh=new cr,ei=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(s,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),Vo.subVectors(this.max,to),Kr.subVectors(e.a,to),Qr.subVectors(e.b,to),es.subVectors(e.c,to),Ki.subVectors(Qr,Kr),Qi.subVectors(es,Qr),wr.subVectors(Kr,es);let t=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-wr.z,wr.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,wr.z,0,-wr.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-wr.y,wr.x,0];return!Tl(t,Kr,Qr,es,Vo)||(t=[1,0,0,0,1,0,0,0,1],!Tl(t,Kr,Qr,es,Vo))?!1:(Ho.crossVectors(Ki,Qi),t=[Ho.x,Ho.y,Ho.z],Tl(t,Kr,Qr,es,Vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ai=[new q,new q,new q,new q,new q,new q,new q,new q],si=new q,zo=new ei,Kr=new q,Qr=new q,es=new q,Ki=new q,Qi=new q,wr=new q,to=new q,Vo=new q,Ho=new q,Er=new q;function Tl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Er.fromArray(i,s);let a=r.x*Math.abs(Er.x)+r.y*Math.abs(Er.y)+r.z*Math.abs(Er.z),l=e.dot(Er),c=t.dot(Er),u=n.dot(Er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var yg=new ei,no=new q,Cl=new q,_s=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(no,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(Cl)),this.expandByPoint(no.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ti=new q,Rl=new q,Go=new q,er=new q,Pl=new q,Wo=new q,Il=new q,uo=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Rl.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),er.copy(this.origin).sub(Rl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Go),a=er.dot(this.direction),l=-er.dot(Go),c=er.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=s*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Rl).addScaledVector(Go,d),f}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),r=Ti.dot(Ti)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,r,s){Pl.subVectors(t,e),Wo.subVectors(n,e),Il.crossVectors(Pl,Wo);let o=this.direction.dot(Il),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;er.subVectors(this.origin,e);let l=a*this.direction.dot(Wo.crossVectors(er,Wo));if(l<0)return null;let c=a*this.direction.dot(Pl.cross(er));if(c<0||l+c>o)return null;let u=-a*er.dot(Il);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,d,f,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,d,f,g,x,p)}set(e,t,n,r,s,o,a,l,c,u,h,d,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ts.setFromMatrixColumn(e,0).length(),s=1/ts.setFromMatrixColumn(e,1).length(),o=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xg,e,_g)}lookAt(e,t,n){let r=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),tr.crossVectors(n,Xn),tr.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),tr.crossVectors(n,Xn)),tr.normalize(),Xo.crossVectors(Xn,tr),r[0]=tr.x,r[4]=Xo.x,r[8]=Xn.x,r[1]=tr.y,r[5]=Xo.y,r[9]=Xn.y,r[2]=tr.z,r[6]=Xo.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],w=n[3],b=n[7],E=n[11],U=n[15],C=r[0],R=r[4],F=r[8],j=r[12],_=r[1],M=r[5],k=r[9],z=r[13],H=r[2],K=r[6],G=r[10],te=r[14],ie=r[3],Ae=r[7],Me=r[11],X=r[15];return s[0]=o*C+a*_+l*H+c*ie,s[4]=o*R+a*M+l*K+c*Ae,s[8]=o*F+a*k+l*G+c*Me,s[12]=o*j+a*z+l*te+c*X,s[1]=u*C+h*_+d*H+f*ie,s[5]=u*R+h*M+d*K+f*Ae,s[9]=u*F+h*k+d*G+f*Me,s[13]=u*j+h*z+d*te+f*X,s[2]=g*C+x*_+p*H+m*ie,s[6]=g*R+x*M+p*K+m*Ae,s[10]=g*F+x*k+p*G+m*Me,s[14]=g*j+x*z+p*te+m*X,s[3]=w*C+b*_+E*H+U*ie,s[7]=w*R+b*M+E*K+U*Ae,s[11]=w*F+b*k+E*G+U*Me,s[15]=w*j+b*z+E*te+U*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+s*l*h-r*c*h-s*a*d+n*c*d+r*a*f-n*l*f)+x*(+t*l*f-t*c*d+s*o*d-r*o*f+r*c*u-s*l*u)+p*(+t*c*h-t*a*f-s*o*h+n*o*f+s*a*u-n*c*u)+m*(-r*a*u-t*l*h+t*a*d+r*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],w=h*p*c-x*d*c+x*l*f-a*p*f-h*l*m+a*d*m,b=g*d*c-u*p*c-g*l*f+o*p*f+u*l*m-o*d*m,E=u*x*c-g*h*c+g*a*f-o*x*f-u*a*m+o*h*m,U=g*h*l-u*x*l-g*a*d+o*x*d+u*a*p-o*h*p,C=t*w+n*b+r*E+s*U;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=w*R,e[1]=(x*d*s-h*p*s-x*r*f+n*p*f+h*r*m-n*d*m)*R,e[2]=(a*p*s-x*l*s+x*r*c-n*p*c-a*r*m+n*l*m)*R,e[3]=(h*l*s-a*d*s-h*r*c+n*d*c+a*r*f-n*l*f)*R,e[4]=b*R,e[5]=(u*p*s-g*d*s+g*r*f-t*p*f-u*r*m+t*d*m)*R,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*m-t*l*m)*R,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*f+t*l*f)*R,e[8]=E*R,e[9]=(g*h*s-u*x*s-g*n*f+t*x*f+u*n*m-t*h*m)*R,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*m+t*a*m)*R,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*f-t*a*f)*R,e[12]=U*R,e[13]=(u*x*r-g*h*r+g*n*d-t*x*d-u*n*p+t*h*p)*R,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*p-t*a*p)*R,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,g=s*h,x=o*u,p=o*h,m=a*h,w=l*c,b=l*u,E=l*h,U=n.x,C=n.y,R=n.z;return r[0]=(1-(x+m))*U,r[1]=(f+E)*U,r[2]=(g-b)*U,r[3]=0,r[4]=(f-E)*C,r[5]=(1-(d+m))*C,r[6]=(p+w)*C,r[7]=0,r[8]=(g+b)*R,r[9]=(p-w)*R,r[10]=(1-(d+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ts.set(r[0],r[1],r[2]).length(),o=ts.set(r[4],r[5],r[6]).length(),a=ts.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],oi.copy(this);let c=1/s,u=1/o,h=1/a;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,t.setFromRotationMatrix(oi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Fi){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),f,g;if(a===Fi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===_a)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Fi){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(o-s),d=(t+e)*c,f=(n+r)*u,g,x;if(a===Fi)g=(o+s)*h,x=-2*h;else if(a===_a)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ts=new q,oi=new Xt,xg=new q(0,0,0),_g=new q(1,1,1),tr=new q,Xo=new q,Xn=new q,kh=new Xt,zh=new cr,yi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(On(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-On(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(On(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-On(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(On(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-On(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zh.setFromEuler(this),this.setFromQuaternion(zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mg=0,Vh=new q,ns=new cr,Ci=new Xt,qo=new q,io=new q,bg=new q,Sg=new cr,Hh=new q(1,0,0),Gh=new q(0,1,0),Wh=new q(0,0,1),Xh={type:"added"},wg={type:"removed"},is={type:"childadded",child:null},Ll={type:"childremoved",child:null},Cn=class i extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new yi,n=new cr,r=new q(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xt},normalMatrix:{value:new _t}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(Hh,e)}rotateY(e){return this.rotateOnAxis(Gh,e)}rotateZ(e){return this.rotateOnAxis(Wh,e)}translateOnAxis(e,t){return Vh.copy(e).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hh,e)}translateY(e){return this.translateOnAxis(Gh,e)}translateZ(e){return this.translateOnAxis(Wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qo.copy(e):qo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(io,qo,this.up):Ci.lookAt(qo,io,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),ns.setFromRotationMatrix(Ci),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),is.child=e,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wg),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,bg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,Sg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Cn.DEFAULT_UP=new q(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new q,Ri=new q,Dl=new q,Pi=new q,rs=new q,ss=new q,qh=new q,Ul=new q,Nl=new q,Fl=new q,Ol=new Vt,Bl=new Vt,kl=new Vt,Di=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ai.subVectors(e,t),r.cross(ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ai.subVectors(r,t),Ri.subVectors(n,t),Dl.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(Ri),l=ai.dot(Dl),c=Ri.dot(Ri),u=Ri.dot(Dl),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ol.setScalar(0),Bl.setScalar(0),kl.setScalar(0),Ol.fromBufferAttribute(e,t),Bl.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ol,s.x),o.addScaledVector(Bl,s.y),o.addScaledVector(kl,s.z),o}static isFrontFacing(e,t,n,r){return ai.subVectors(n,t),Ri.subVectors(e,t),ai.cross(Ri).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ai.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;rs.subVectors(r,n),ss.subVectors(s,n),Ul.subVectors(e,n);let l=rs.dot(Ul),c=ss.dot(Ul);if(l<=0&&c<=0)return t.copy(n);Nl.subVectors(e,r);let u=rs.dot(Nl),h=ss.dot(Nl);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(rs,o);Fl.subVectors(e,s);let f=rs.dot(Fl),g=ss.dot(Fl);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ss,a);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return qh.subVectors(s,r),a=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(qh,a);let m=1/(p+x+d);return o=x*m,a=d*m,t.copy(n).addScaledVector(rs,o).addScaledVector(ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function zl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var St=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ft.workingColorSpace){if(e=ug(e,1),t=On(t,0,1),n=On(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=zl(o,s,e+1/3),this.g=zl(o,s,e),this.b=zl(o,s,e-1/3)}return Ft.toWorkingColorSpace(this,r),this}setStyle(e,t=Yn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){let n=qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=wl(e.r),this.g=wl(e.g),this.b=wl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return Ft.fromWorkingColorSpace(An.copy(this),e),Math.round(On(An.r*255,0,255))*65536+Math.round(On(An.g*255,0,255))*256+Math.round(On(An.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(An.copy(this),t);let n=An.r,r=An.g,s=An.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Yn){Ft.fromWorkingColorSpace(An.copy(this),e);let t=An.r,n=An.g,r=An.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(Yo);let n=bl(nr.h,Yo.h,t),r=bl(nr.s,Yo.s,t),s=bl(nr.l,Yo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new St;St.NAMES=qd;var Eg=0,ur=class extends lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=xo(),this.name="",this.type="Material",this.blending=hs,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=ec,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==ar&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ql&&(n.blendSrc=this.blendSrc),this.blendDst!==ec&&(n.blendDst=this.blendDst),this.blendEquation!==Ir&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ti=class extends ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var sn=new q,$o=new Tt,_n=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dh,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$o.fromBufferAttribute(this,t),$o.applyMatrix3(e),this.setXY(t,$o.x,$o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Fn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),n=Fn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),n=Fn(n,this.array),r=Fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),n=Fn(n,this.array),r=Fn(r,this.array),s=Fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dh&&(e.usage=this.usage),e}};var wa=class extends _n{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ea=class extends _n{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var on=class extends _n{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ag=0,Kn=new Xt,Vl=new Cn,os=new q,qn=new ei,ro=new ei,pn=new q,Rn=class i extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=xo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xd(e)?Ea:wa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new _t().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new on(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(qn.min,ro.min),qn.expandByPoint(pn),pn.addVectors(qn.max,ro.max),qn.expandByPoint(pn)):(qn.expandByPoint(ro.min),qn.expandByPoint(ro.max))}qn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(pn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)pn.fromBufferAttribute(a,c),l&&(os.fromBufferAttribute(e,c),pn.add(os)),r=Math.max(r,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new q,l[F]=new q;let c=new q,u=new q,h=new q,d=new Tt,f=new Tt,g=new Tt,x=new q,p=new q;function m(F,j,_){c.fromBufferAttribute(n,F),u.fromBufferAttribute(n,j),h.fromBufferAttribute(n,_),d.fromBufferAttribute(s,F),f.fromBufferAttribute(s,j),g.fromBufferAttribute(s,_),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let M=1/(f.x*g.y-g.x*f.y);isFinite(M)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(M),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(M),a[F].add(x),a[j].add(x),a[_].add(x),l[F].add(p),l[j].add(p),l[_].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,j=w.length;F<j;++F){let _=w[F],M=_.start,k=_.count;for(let z=M,H=M+k;z<H;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new q,E=new q,U=new q,C=new q;function R(F){U.fromBufferAttribute(r,F),C.copy(U);let j=a[F];b.copy(j),b.sub(U.multiplyScalar(U.dot(j))).normalize(),E.crossVectors(C,j);let M=E.dot(l[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,M)}for(let F=0,j=w.length;F<j;++F){let _=w[F],M=_.start,k=_.count;for(let z=M,H=M+k;z<H;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new q,s=new q,o=new q,a=new q,l=new q,c=new q,u=new q,h=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new _n(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yh=new Xt,Ar=new uo,jo=new _s,$h=new q,Zo=new q,Jo=new q,Ko=new q,Hl=new q,Qo=new q,jh=new q,ea=new q,Ot=class extends Cn{constructor(e=new Rn,t=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Qo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Hl.fromBufferAttribute(h,e),o?Qo.addScaledVector(Hl,u):Qo.addScaledVector(Hl.sub(t),u))}t.add(Qo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),Ar.copy(e.ray).recast(e.near),!(jo.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(jo,$h)===null||Ar.origin.distanceToSquared($h)>(e.far-e.near)**2))&&(Yh.copy(s).invert(),Ar.copy(e.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&Ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ar)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],w=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let E=w,U=b;E<U;E+=3){let C=a.getX(E),R=a.getX(E+1),F=a.getX(E+2);r=ta(this,m,e,n,c,u,h,C,R,F),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let w=a.getX(p),b=a.getX(p+1),E=a.getX(p+2);r=ta(this,o,e,n,c,u,h,w,b,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],w=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let E=w,U=b;E<U;E+=3){let C=E,R=E+1,F=E+2;r=ta(this,m,e,n,c,u,h,C,R,F),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let w=p,b=p+1,E=p+2;r=ta(this,o,e,n,c,u,h,w,b,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Tg(i,e,t,n,r,s,o,a){let l;if(e.side===Tn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ar,a),l===null)return null;ea.copy(a),ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ea);return c<t.near||c>t.far?null:{distance:c,point:ea.clone(),object:i}}function ta(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Zo),i.getVertexPosition(l,Jo),i.getVertexPosition(c,Ko);let u=Tg(i,e,t,n,Zo,Jo,Ko,jh);if(u){let h=new q;Di.getBarycoord(jh,Zo,Jo,Ko,h),r&&(u.uv=Di.getInterpolatedAttribute(r,a,l,c,h,new Tt)),s&&(u.uv1=Di.getInterpolatedAttribute(s,a,l,c,h,new Tt)),o&&(u.normal=Di.getInterpolatedAttribute(o,a,l,c,h,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new q,materialIndex:0};Di.getNormal(Zo,Jo,Ko,d.normal),u.face=d,u.barycoord=h}return u}var Nr=class i extends Rn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new on(c,3)),this.setAttribute("normal",new on(u,3)),this.setAttribute("uv",new on(h,2));function g(x,p,m,w,b,E,U,C,R,F,j){let _=E/R,M=U/F,k=E/2,z=U/2,H=C/2,K=R+1,G=F+1,te=0,ie=0,Ae=new q;for(let Me=0;Me<G;Me++){let X=Me*M-z;for(let le=0;le<K;le++){let ue=le*_-k;Ae[x]=ue*w,Ae[p]=X*b,Ae[m]=H,c.push(Ae.x,Ae.y,Ae.z),Ae[x]=0,Ae[p]=0,Ae[m]=C>0?1:-1,u.push(Ae.x,Ae.y,Ae.z),h.push(le/R),h.push(1-Me/F),te+=1}}for(let Me=0;Me<F;Me++)for(let X=0;X<R;X++){let le=d+X+K*Me,ue=d+X+K*(Me+1),W=d+(X+1)+K*(Me+1),ne=d+(X+1)+K*Me;l.push(le,ue,ne),l.push(ue,W,ne),ie+=6}a.addGroup(f,ie,j),f+=ie,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=Ms(i[t]);for(let r in n)e[r]=n[r]}return e}function Cg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var Rg={clone:Ms,merge:Ln},Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=Cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Aa=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ir=new q,Zh=new Tt,Jh=new Tt,Bn=class extends Aa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kc*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,Zh,Jh),t.subVectors(Jh,Zh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ml*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},as=-90,ls=1,Gc=class extends Cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bn(as,ls,e,t);r.layers=this.layers,this.add(r);let s=new Bn(as,ls,e,t);s.layers=this.layers,this.add(s);let o=new Bn(as,ls,e,t);o.layers=this.layers,this.add(o);let a=new Bn(as,ls,e,t);a.layers=this.layers,this.add(a);let l=new Bn(as,ls,e,t);l.layers=this.layers,this.add(l);let c=new Bn(as,ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ta=class extends $n{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:gs,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wc=class extends Bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ta(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:li}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Nr(5,5,5),s=new xi({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:sr});s.uniforms.tEquirect.value=t;let o=new Ot(r,s),a=t.minFilter;return t.minFilter===Dr&&(t.minFilter=li),new Gc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Gl=new q,Lg=new q,Dg=new _t,Li=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Gl.subVectors(n,t).cross(Lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dg.getNormalMatrix(e),r=this.coplanarPoint(Gl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tr=new _s,na=new q,fo=class{constructor(e=new Li,t=new Li,n=new Li,r=new Li,s=new Li,o=new Li){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fi){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],f=r[8],g=r[9],x=r[10],p=r[11],m=r[12],w=r[13],b=r[14],E=r[15];if(n[0].setComponents(l-s,d-c,p-f,E-m).normalize(),n[1].setComponents(l+s,d+c,p+f,E+m).normalize(),n[2].setComponents(l+o,d+u,p+g,E+w).normalize(),n[3].setComponents(l-o,d-u,p-g,E-w).normalize(),n[4].setComponents(l-a,d-h,p-x,E-b).normalize(),t===Fi)n[5].setComponents(l+a,d+h,p+x,E+b).normalize();else if(t===_a)n[5].setComponents(a,h,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){return Tr.center.set(0,0,0),Tr.radius=.7071067811865476,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(na.x=r.normal.x>0?e.max.x:e.min.x,na.y=r.normal.y>0?e.max.y:e.min.y,na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $d(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Ug(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var bs=class i extends Rn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let w=m*d-o;for(let b=0;b<c;b++){let E=b*h-s;g.push(E,-w,0),x.push(0,0,1),p.push(b/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let b=w+c*m,E=w+c*(m+1),U=w+1+c*(m+1),C=w+1+c*m;f.push(b,E,C),f.push(E,U,C)}this.setIndex(f),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(x,3)),this.setAttribute("uv",new on(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fg=`#ifdef USE_ALPHAHASH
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
#endif`,Og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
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
#endif`,Hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gg=`#ifdef USE_BATCHING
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
#endif`,Wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$g=`#ifdef USE_IRIDESCENCE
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
#endif`,jg=`#ifdef USE_BUMPMAP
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,r0=`#define PI 3.141592653589793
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
} // validated`,s0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`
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
}`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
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
#endif`,D0=`struct PhysicalMaterial {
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
}`,U0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iv=`#ifdef USE_NORMALMAP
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
#endif`,rv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ov=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,av=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xv=`float getShadowMask() {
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
}`,_v=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sv=`#ifdef USE_SKINNING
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
#endif`,wv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cv=`#ifdef USE_TRANSMISSION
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
#endif`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nv=`uniform sampler2D t2D;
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ov=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`#include <common>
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
}`,Vv=`#if DEPTH_PACKING == 3200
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
}`,Hv=`#define DISTANCE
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
}`,Gv=`#define DISTANCE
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qv=`uniform float scale;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,jv=`uniform vec3 diffuse;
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
}`,Zv=`#define LAMBERT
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
}`,Jv=`#define LAMBERT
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
}`,Kv=`#define MATCAP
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
}`,Qv=`#define MATCAP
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
}`,ey=`#define NORMAL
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
}`,ty=`#define NORMAL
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
}`,ny=`#define PHONG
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
}`,iy=`#define PHONG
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
}`,ry=`#define STANDARD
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
}`,sy=`#define STANDARD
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
}`,oy=`#define TOON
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
}`,ay=`#define TOON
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
}`,ly=`uniform float size;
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
}`,cy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,hy=`uniform vec3 color;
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
}`,dy=`uniform float rotation;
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
}`,fy=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Ng,alphahash_pars_fragment:Fg,alphamap_fragment:Og,alphamap_pars_fragment:Bg,alphatest_fragment:kg,alphatest_pars_fragment:zg,aomap_fragment:Vg,aomap_pars_fragment:Hg,batching_pars_vertex:Gg,batching_vertex:Wg,begin_vertex:Xg,beginnormal_vertex:qg,bsdfs:Yg,iridescence_fragment:$g,bumpmap_pars_fragment:jg,clipping_planes_fragment:Zg,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:Kg,clipping_planes_vertex:Qg,color_fragment:e0,color_pars_fragment:t0,color_pars_vertex:n0,color_vertex:i0,common:r0,cube_uv_reflection_fragment:s0,defaultnormal_vertex:o0,displacementmap_pars_vertex:a0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:u0,colorspace_fragment:h0,colorspace_pars_fragment:d0,envmap_fragment:f0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:T0,envmap_vertex:v0,fog_vertex:y0,fog_pars_vertex:x0,fog_fragment:_0,fog_pars_fragment:M0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:S0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:E0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:R0,lights_phong_fragment:P0,lights_phong_pars_fragment:I0,lights_physical_fragment:L0,lights_physical_pars_fragment:D0,lights_fragment_begin:U0,lights_fragment_maps:N0,lights_fragment_end:F0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:z0,map_fragment:V0,map_pars_fragment:H0,map_particle_fragment:G0,map_particle_pars_fragment:W0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:q0,morphinstance_vertex:Y0,morphcolor_vertex:$0,morphnormal_vertex:j0,morphtarget_pars_vertex:Z0,morphtarget_vertex:J0,normal_fragment_begin:K0,normal_fragment_maps:Q0,normal_pars_fragment:ev,normal_pars_vertex:tv,normal_vertex:nv,normalmap_pars_fragment:iv,clearcoat_normal_fragment_begin:rv,clearcoat_normal_fragment_maps:sv,clearcoat_pars_fragment:ov,iridescence_pars_fragment:av,opaque_fragment:lv,packing:cv,premultiplied_alpha_fragment:uv,project_vertex:hv,dithering_fragment:dv,dithering_pars_fragment:fv,roughnessmap_fragment:pv,roughnessmap_pars_fragment:mv,shadowmap_pars_fragment:gv,shadowmap_pars_vertex:vv,shadowmap_vertex:yv,shadowmask_pars_fragment:xv,skinbase_vertex:_v,skinning_pars_vertex:Mv,skinning_vertex:bv,skinnormal_vertex:Sv,specularmap_fragment:wv,specularmap_pars_fragment:Ev,tonemapping_fragment:Av,tonemapping_pars_fragment:Tv,transmission_fragment:Cv,transmission_pars_fragment:Rv,uv_pars_fragment:Pv,uv_pars_vertex:Iv,uv_vertex:Lv,worldpos_vertex:Dv,background_vert:Uv,background_frag:Nv,backgroundCube_vert:Fv,backgroundCube_frag:Ov,cube_vert:Bv,cube_frag:kv,depth_vert:zv,depth_frag:Vv,distanceRGBA_vert:Hv,distanceRGBA_frag:Gv,equirect_vert:Wv,equirect_frag:Xv,linedashed_vert:qv,linedashed_frag:Yv,meshbasic_vert:$v,meshbasic_frag:jv,meshlambert_vert:Zv,meshlambert_frag:Jv,meshmatcap_vert:Kv,meshmatcap_frag:Qv,meshnormal_vert:ey,meshnormal_frag:ty,meshphong_vert:ny,meshphong_frag:iy,meshphysical_vert:ry,meshphysical_frag:sy,meshtoon_vert:oy,meshtoon_frag:ay,points_vert:ly,points_frag:cy,shadow_vert:uy,shadow_frag:hy,sprite_vert:dy,sprite_frag:fy},Be={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},gi={basic:{uniforms:Ln([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Ln([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new St(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Ln([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Ln([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Ln([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new St(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Ln([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Ln([Be.points,Be.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Ln([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Ln([Be.common,Be.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Ln([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Ln([Be.sprite,Be.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Ln([Be.common,Be.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Ln([Be.lights,Be.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};gi.physical={uniforms:Ln([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var ia={r:0,b:0,g:0},Cr=new yi,py=new Xt;function my(i,e,t,n,r,s,o){let a=new St(0),l=s===!0?0:1,c,u,h=null,d=0,f=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?t:e).get(b)),b}function x(w){let b=!1,E=g(w);E===null?m(a,l):E&&E.isColor&&(m(E,1),b=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,b){let E=g(b);E&&(E.isCubeTexture||E.mapping===Ba)?(u===void 0&&(u=new Ot(new Nr(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:Ms(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Cr.copy(b.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(py.makeRotationFromEuler(Cr)),u.material.toneMapped=Ft.getTransfer(E.colorSpace)!==Yt,(h!==E||d!==E.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,f=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ot(new bs(2,2),new xi({name:"BackgroundMaterial",uniforms:Ms(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(E.colorSpace)!==Yt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,b){w.getRGB(ia,Yd(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:x,addToRenderList:p}}function gy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(_,M,k,z,H){let K=!1,G=h(z,k,M);s!==G&&(s=G,c(s.object)),K=f(_,z,k,H),K&&g(_,z,k,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,E(_,M,k,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,M,k){let z=k.wireframe===!0,H=n[_.id];H===void 0&&(H={},n[_.id]=H);let K=H[M.id];K===void 0&&(K={},H[M.id]=K);let G=K[z];return G===void 0&&(G=d(l()),K[z]=G),G}function d(_){let M=[],k=[],z=[];for(let H=0;H<t;H++)M[H]=0,k[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:k,attributeDivisors:z,object:_,attributes:{},index:null}}function f(_,M,k,z){let H=s.attributes,K=M.attributes,G=0,te=k.getAttributes();for(let ie in te)if(te[ie].location>=0){let Me=H[ie],X=K[ie];if(X===void 0&&(ie==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),ie==="instanceColor"&&_.instanceColor&&(X=_.instanceColor)),Me===void 0||Me.attribute!==X||X&&Me.data!==X.data)return!0;G++}return s.attributesNum!==G||s.index!==z}function g(_,M,k,z){let H={},K=M.attributes,G=0,te=k.getAttributes();for(let ie in te)if(te[ie].location>=0){let Me=K[ie];Me===void 0&&(ie==="instanceMatrix"&&_.instanceMatrix&&(Me=_.instanceMatrix),ie==="instanceColor"&&_.instanceColor&&(Me=_.instanceColor));let X={};X.attribute=Me,Me&&Me.data&&(X.data=Me.data),H[ie]=X,G++}s.attributes=H,s.attributesNum=G,s.index=z}function x(){let _=s.newAttributes;for(let M=0,k=_.length;M<k;M++)_[M]=0}function p(_){m(_,0)}function m(_,M){let k=s.newAttributes,z=s.enabledAttributes,H=s.attributeDivisors;k[_]=1,z[_]===0&&(i.enableVertexAttribArray(_),z[_]=1),H[_]!==M&&(i.vertexAttribDivisor(_,M),H[_]=M)}function w(){let _=s.newAttributes,M=s.enabledAttributes;for(let k=0,z=M.length;k<z;k++)M[k]!==_[k]&&(i.disableVertexAttribArray(k),M[k]=0)}function b(_,M,k,z,H,K,G){G===!0?i.vertexAttribIPointer(_,M,k,H,K):i.vertexAttribPointer(_,M,k,z,H,K)}function E(_,M,k,z){x();let H=z.attributes,K=k.getAttributes(),G=M.defaultAttributeValues;for(let te in K){let ie=K[te];if(ie.location>=0){let Ae=H[te];if(Ae===void 0&&(te==="instanceMatrix"&&_.instanceMatrix&&(Ae=_.instanceMatrix),te==="instanceColor"&&_.instanceColor&&(Ae=_.instanceColor)),Ae!==void 0){let Me=Ae.normalized,X=Ae.itemSize,le=e.get(Ae);if(le===void 0)continue;let ue=le.buffer,W=le.type,ne=le.bytesPerElement,me=W===i.INT||W===i.UNSIGNED_INT||Ae.gpuType===vu;if(Ae.isInterleavedBufferAttribute){let ye=Ae.data,Oe=ye.stride,Ee=Ae.offset;if(ye.isInstancedInterleavedBuffer){for(let He=0;He<ie.locationSize;He++)m(ie.location+He,ye.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let He=0;He<ie.locationSize;He++)p(ie.location+He);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let He=0;He<ie.locationSize;He++)b(ie.location+He,X/ie.locationSize,W,Me,Oe*ne,(Ee+X/ie.locationSize*He)*ne,me)}else{if(Ae.isInstancedBufferAttribute){for(let ye=0;ye<ie.locationSize;ye++)m(ie.location+ye,Ae.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let ye=0;ye<ie.locationSize;ye++)p(ie.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let ye=0;ye<ie.locationSize;ye++)b(ie.location+ye,X/ie.locationSize,W,Me,X*ne,X/ie.locationSize*ye*ne,me)}}else if(G!==void 0){let Me=G[te];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(ie.location,Me);break;case 3:i.vertexAttrib3fv(ie.location,Me);break;case 4:i.vertexAttrib4fv(ie.location,Me);break;default:i.vertexAttrib1fv(ie.location,Me)}}}}w()}function U(){F();for(let _ in n){let M=n[_];for(let k in M){let z=M[k];for(let H in z)u(z[H].object),delete z[H];delete M[k]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;let M=n[_.id];for(let k in M){let z=M[k];for(let H in z)u(z[H].object),delete z[H];delete M[k]}delete n[_.id]}function R(_){for(let M in n){let k=n[M];if(k[_.id]===void 0)continue;let z=k[_.id];for(let H in z)u(z[H].object),delete z[H];delete k[_.id]}}function F(){j(),o=!0,s!==r&&(s=r,c(s.object))}function j(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:F,resetDefaultState:j,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function vy(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x];for(let x=0;x<d.length;x++)t.update(g,n,d[x])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function yy(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==ci&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let F=R===yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Oi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ni&&!F)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let R=e.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:E,vertexTextures:U,maxSamples:C}}function xy(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Li,a=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let w=s?0:n,b=w*4,E=m.clippingState||null;l.value=E,E=u(g,d,b,f);for(let U=0;U!==b;++U)E[U]=t[U];m.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,E=f;b!==x;++b,E+=4)o.copy(h[b]).applyMatrix4(w,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function _y(i){let e=new WeakMap;function t(o,a){return a===lc?o.mapping=gs:a===cc&&(o.mapping=vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===lc||a===cc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ss=class extends Aa{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},us=4,Kh=[.125,.215,.35,.446,.526,.582],Lr=20,Wl=new Ss,Qh=new St,Xl=null,ql=0,Yl=0,$l=!1,Pr=(1+Math.sqrt(5))/2,cs=1/Pr,ed=[new q(-Pr,cs,0),new q(Pr,cs,0),new q(-cs,0,Pr),new q(cs,0,Pr),new q(0,Pr,-cs),new q(0,Pr,cs),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],ws=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xl,ql,Yl),this._renderer.xr.enabled=$l,e.scissorTest=!1,ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:li,minFilter:li,generateMipmaps:!1,type:yo,format:ci,colorSpace:hr,depthBuffer:!1},r=td(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=td(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=My(s)),this._blurMaterial=by(s,e,t)}return r}_compileMaterial(e){let t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,Wl)}_sceneToCubeUV(e,t,n,r){let a=new Bn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Qh),u.toneMapping=or,u.autoClear=!1;let f=new ti({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),g=new Ot(new Nr,f),x=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(Qh),x=!0);for(let m=0;m<6;m++){let w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let b=this._cubeSize;ra(r,w*b,m>2?b:0,b,b),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===gs||e.mapping===vs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;ra(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Wl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ed[(r-s-1)%ed.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ot(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Lr-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Lr;p>Lr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Lr}`);let m=[],w=0;for(let R=0;R<Lr;++R){let F=R/x,j=Math.exp(-F*F/2);m.push(j),R===0?w+=j:R<p&&(w+=2*j)}for(let R=0;R<m.length;R++)m[R]=m[R]/w;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let E=this._sizeLods[r],U=3*E*(r>b-us?r-b+us:0),C=4*(this._cubeSize-E);ra(t,U,C,3*E,2*E),l.setRenderTarget(t),l.render(h,Wl)}};function My(i){let e=[],t=[],n=[],r=i,s=i-us+1+Kh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-us?l=Kh[o-i+us-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,p=2,m=1,w=new Float32Array(x*g*f),b=new Float32Array(p*g*f),E=new Float32Array(m*g*f);for(let C=0;C<f;C++){let R=C%3*2/3-1,F=C>2?0:-1,j=[R,F,0,R+2/3,F,0,R+2/3,F+1,0,R,F,0,R+2/3,F+1,0,R,F+1,0];w.set(j,x*g*C),b.set(d,p*g*C);let _=[C,C,C,C,C,C];E.set(_,m*g*C)}let U=new Rn;U.setAttribute("position",new _n(w,x)),U.setAttribute("uv",new _n(b,p)),U.setAttribute("faceIndex",new _n(E,m)),e.push(U),r>us&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function td(i,e,t){let n=new Bi(i,e,t);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ra(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function by(i,e,t){let n=new Float32Array(Lr),r=new q(0,1,0);return new xi({name:"SphericalGaussianBlur",defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:wu(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function nd(){return new xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function id(){return new xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sr,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function Sy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===lc||l===cc,u=l===gs||l===vs;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ws(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new ws(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function wy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ma("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Ey(i,e,t,n){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let x=f[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let w=f.array;x=f.version;for(let b=0,E=w.length;b<E;b+=3){let U=w[b+0],C=w[b+1],R=w[b+2];d.push(U,C,C,R,R,U)}}else if(g!==void 0){let w=g.array;x=g.version;for(let b=0,E=w.length/3-1;b<E;b+=3){let U=b+0,C=b+1,R=b+2;d.push(U,C,C,R,R,U)}}else return;let p=new(Xd(d)?Ea:wa)(d,1);p.version=x;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Ay(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function h(d,f,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,g);let m=0;for(let w=0;w<g;w++)m+=f[w];for(let w=0;w<x.length;w++)t.update(m,n,x[w])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ty(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Cy(i,e,t){let n=new WeakMap,r=new Vt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let j=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",j)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let E=a.attributes.position.count*b,U=1;E>e.maxTextureSize&&(U=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let C=new Float32Array(E*U*4*h),R=new Sa(C,E,U,h);R.type=Ni,R.needsUpdate=!0;let F=b*4;for(let _=0;_<h;_++){let M=p[_],k=m[_],z=w[_],H=E*U*4*_;for(let K=0;K<M.count;K++){let G=K*F;f===!0&&(r.fromBufferAttribute(M,K),C[H+G+0]=r.x,C[H+G+1]=r.y,C[H+G+2]=r.z,C[H+G+3]=0),g===!0&&(r.fromBufferAttribute(k,K),C[H+G+4]=r.x,C[H+G+5]=r.y,C[H+G+6]=r.z,C[H+G+7]=0),x===!0&&(r.fromBufferAttribute(z,K),C[H+G+8]=r.x,C[H+G+9]=r.y,C[H+G+10]=r.z,C[H+G+11]=z.itemSize===4?r.w:1)}}d={count:h,texture:R,size:new Tt(E,U)},n.set(a,d),a.addEventListener("dispose",j)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Ry(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Ca=class extends $n{constructor(e,t,n,r,s,o,a,l,c,u=ds){if(u!==ds&&u!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ds&&(n=Ur),n===void 0&&u===xs&&(n=ys),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Qn,this.minFilter=l!==void 0?l:Qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jd=new $n,rd=new Ca(1,1),Zd=new Sa,Jd=new Hc,Kd=new Ta,sd=[],od=[],ad=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Rs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=sd[r];if(s===void 0&&(s=new Float32Array(r),sd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function za(i,e){let t=od[e];t===void 0&&(t=new Int32Array(e),od[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Py(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function Uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),un(t,n)}}function Ny(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),un(t,n)}}function Fy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;ad.set(n),i.uniformMatrix4fv(this.addr,!1,ad),un(t,n)}}function Oy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function Vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function Xy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(rd.compareFunction=Wd,s=rd):s=jd,t.setTexture2D(e||s,r)}function qy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Jd,r)}function Yy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Kd,r)}function $y(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Zd,r)}function jy(i){switch(i){case 5126:return Py;case 35664:return Iy;case 35665:return Ly;case 35666:return Dy;case 35674:return Uy;case 35675:return Ny;case 35676:return Fy;case 5124:case 35670:return Oy;case 35667:case 35671:return By;case 35668:case 35672:return ky;case 35669:case 35673:return zy;case 5125:return Vy;case 36294:return Hy;case 36295:return Gy;case 36296:return Wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Xy;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return Yy;case 36289:case 36303:case 36311:case 36292:return $y}}function Zy(i,e){i.uniform1fv(this.addr,e)}function Jy(i,e){let t=Rs(e,this.size,2);i.uniform2fv(this.addr,t)}function Ky(i,e){let t=Rs(e,this.size,3);i.uniform3fv(this.addr,t)}function Qy(i,e){let t=Rs(e,this.size,4);i.uniform4fv(this.addr,t)}function ex(i,e){let t=Rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tx(i,e){let t=Rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function nx(i,e){let t=Rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ix(i,e){i.uniform1iv(this.addr,e)}function rx(i,e){i.uniform2iv(this.addr,e)}function sx(i,e){i.uniform3iv(this.addr,e)}function ox(i,e){i.uniform4iv(this.addr,e)}function ax(i,e){i.uniform1uiv(this.addr,e)}function lx(i,e){i.uniform2uiv(this.addr,e)}function cx(i,e){i.uniform3uiv(this.addr,e)}function ux(i,e){i.uniform4uiv(this.addr,e)}function hx(i,e,t){let n=this.cache,r=e.length,s=za(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||jd,s[o])}function dx(i,e,t){let n=this.cache,r=e.length,s=za(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Jd,s[o])}function fx(i,e,t){let n=this.cache,r=e.length,s=za(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Kd,s[o])}function px(i,e,t){let n=this.cache,r=e.length,s=za(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Zd,s[o])}function mx(i){switch(i){case 5126:return Zy;case 35664:return Jy;case 35665:return Ky;case 35666:return Qy;case 35674:return ex;case 35675:return tx;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return rx;case 35668:case 35672:return sx;case 35669:case 35673:return ox;case 5125:return ax;case 36294:return lx;case 36295:return cx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return px}}var Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jy(t.type)}},qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mx(t.type)}},Yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},jl=/(\w+)(\])?(\[|\.)?/g;function ud(i,e){i.seq.push(e),i.map[e.id]=e}function gx(i,e,t){let n=i.name,r=n.length;for(jl.lastIndex=0;;){let s=jl.exec(n),o=jl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ud(t,c===void 0?new Xc(a,i,e):new qc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Yc(a),ud(t,h)),t=h}}}var ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);gx(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function hd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vx=37297,yx=0;function xx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function _x(i){let e=Ft.getPrimaries(Ft.workingColorSpace),t=Ft.getPrimaries(i),n;switch(e===t?n="":e===xa&&t===ya?n="LinearDisplayP3ToLinearSRGB":e===ya&&t===xa&&(n="LinearSRGBToLinearDisplayP3"),i){case hr:case ka:return[n,"LinearTransferOETF"];case Yn:case Su:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function dd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+xx(i.getShaderSource(e),o)}else return r}function Mx(i,e){let t=_x(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function bx(i,e){let t;switch(e){case Ym:t="Linear";break;case $m:t="Reinhard";break;case jm:t="Cineon";break;case gu:t="ACESFilmic";break;case Jm:t="AgX";break;case Km:t="Neutral";break;case Zm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sa=new q;function Sx(){Ft.getLuminanceCoefficients(sa);let i=sa.x.toFixed(4),e=sa.y.toFixed(4),t=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function Ex(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ax(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ao(i){return i!==""}function fd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(Tx,Rx)}var Cx=new Map;function Rx(i,e){let t=xt[e];if(t===void 0){let n=Cx.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $c(t)}var Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(i){return i.replace(Px,Ix)}function Ix(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Lx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Am?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function Dx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case vs:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ux(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===vs&&(e="ENVMAP_MODE_REFRACTION"),e}function Nx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Id:e="ENVMAP_BLENDING_MULTIPLY";break;case Xm:e="ENVMAP_BLENDING_MIX";break;case qm:e="ENVMAP_BLENDING_ADD";break}return e}function Fx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ox(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Lx(t),c=Dx(t),u=Ux(t),h=Nx(t),d=Fx(t),f=wx(t),g=Ex(s),x=r.createProgram(),p,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ao).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ao).join(`
`),m.length>0&&(m+=`
`)):(p=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),m=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==or?"#define TONE_MAPPING":"",t.toneMapping!==or?xt.tonemapping_pars_fragment:"",t.toneMapping!==or?bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Mx("linearToOutputTexel",t.outputColorSpace),Sx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),o=$c(o),o=fd(o,t),o=pd(o,t),a=$c(a),a=fd(a,t),a=pd(a,t),o=md(o),a=md(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=w+p+o,E=w+m+a,U=hd(r,r.VERTEX_SHADER,b),C=hd(r,r.FRAGMENT_SHADER,E);r.attachShader(x,U),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(M){if(i.debug.checkShaderErrors){let k=r.getProgramInfoLog(x).trim(),z=r.getShaderInfoLog(U).trim(),H=r.getShaderInfoLog(C).trim(),K=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,U,C);else{let te=dd(r,U,"vertex"),ie=dd(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+k+`
`+te+`
`+ie)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||H==="")&&(G=!1);G&&(M.diagnostics={runnable:K,programLog:k,vertexShader:{log:z,prefix:p},fragmentShader:{log:H,prefix:m}})}r.deleteShader(U),r.deleteShader(C),F=new ps(r,x),j=Ax(r,x)}let F;this.getUniforms=function(){return F===void 0&&R(this),F};let j;this.getAttributes=function(){return j===void 0&&R(this),j};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,vx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=C,this}var Bx=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zc(e),t.set(e,n)),n}},Zc=class{constructor(e){this.id=Bx++,this.code=e,this.usedTimes=0}};function kx(i,e,t,n,r,s,o){let a=new ho,l=new jc,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.reverseDepthBuffer,f=r.vertexTextures,g=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,M,k,z,H){let K=z.fog,G=H.geometry,te=_.isMeshStandardMaterial?z.environment:null,ie=(_.isMeshStandardMaterial?t:e).get(_.envMap||te),Ae=ie&&ie.mapping===Ba?ie.image.height:null,Me=x[_.type];_.precision!==null&&(g=r.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let X=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,le=X!==void 0?X.length:0,ue=0;G.morphAttributes.position!==void 0&&(ue=1),G.morphAttributes.normal!==void 0&&(ue=2),G.morphAttributes.color!==void 0&&(ue=3);let W,ne,me,ye;if(Me){let Jt=gi[Me];W=Jt.vertexShader,ne=Jt.fragmentShader}else W=_.vertexShader,ne=_.fragmentShader,l.update(_),me=l.getVertexShaderID(_),ye=l.getFragmentShaderID(_);let Oe=i.getRenderTarget(),Ee=H.isInstancedMesh===!0,He=H.isBatchedMesh===!0,it=!!_.map,Pe=!!_.matcap,N=!!ie,nt=!!_.aoMap,Re=!!_.lightMap,Je=!!_.bumpMap,We=!!_.normalMap,et=!!_.displacementMap,Ke=!!_.emissiveMap,I=!!_.metalnessMap,S=!!_.roughnessMap,re=_.anisotropy>0,fe=_.clearcoat>0,ve=_.dispersion>0,pe=_.iridescence>0,Xe=_.sheen>0,we=_.transmission>0,De=re&&!!_.anisotropyMap,lt=fe&&!!_.clearcoatMap,_e=fe&&!!_.clearcoatNormalMap,ze=fe&&!!_.clearcoatRoughnessMap,ct=pe&&!!_.iridescenceMap,at=pe&&!!_.iridescenceThicknessMap,Fe=Xe&&!!_.sheenColorMap,mt=Xe&&!!_.sheenRoughnessMap,de=!!_.specularMap,Ve=!!_.specularColorMap,D=!!_.specularIntensityMap,Te=we&&!!_.transmissionMap,ee=we&&!!_.thicknessMap,ae=!!_.gradientMap,Le=!!_.alphaMap,Ne=_.alphaTest>0,dt=!!_.alphaHash,Bt=!!_.extensions,Gt=or;_.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(Gt=i.toneMapping);let Mt={shaderID:Me,shaderType:_.type,shaderName:_.name,vertexShader:W,fragmentShader:ne,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:ye,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:He,batchingColor:He&&H._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&H.instanceColor!==null,instancingMorph:Ee&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:hr,alphaToCoverage:!!_.alphaToCoverage,map:it,matcap:Pe,envMap:N,envMapMode:N&&ie.mapping,envMapCubeUVHeight:Ae,aoMap:nt,lightMap:Re,bumpMap:Je,normalMap:We,displacementMap:f&&et,emissiveMap:Ke,normalMapObjectSpace:We&&_.normalMapType===ng,normalMapTangentSpace:We&&_.normalMapType===Gd,metalnessMap:I,roughnessMap:S,anisotropy:re,anisotropyMap:De,clearcoat:fe,clearcoatMap:lt,clearcoatNormalMap:_e,clearcoatRoughnessMap:ze,dispersion:ve,iridescence:pe,iridescenceMap:ct,iridescenceThicknessMap:at,sheen:Xe,sheenColorMap:Fe,sheenRoughnessMap:mt,specularMap:de,specularColorMap:Ve,specularIntensityMap:D,transmission:we,transmissionMap:Te,thicknessMap:ee,gradientMap:ae,opaque:_.transparent===!1&&_.blending===hs&&_.alphaToCoverage===!1,alphaMap:Le,alphaTest:Ne,alphaHash:dt,combine:_.combine,mapUv:it&&p(_.map.channel),aoMapUv:nt&&p(_.aoMap.channel),lightMapUv:Re&&p(_.lightMap.channel),bumpMapUv:Je&&p(_.bumpMap.channel),normalMapUv:We&&p(_.normalMap.channel),displacementMapUv:et&&p(_.displacementMap.channel),emissiveMapUv:Ke&&p(_.emissiveMap.channel),metalnessMapUv:I&&p(_.metalnessMap.channel),roughnessMapUv:S&&p(_.roughnessMap.channel),anisotropyMapUv:De&&p(_.anisotropyMap.channel),clearcoatMapUv:lt&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:mt&&p(_.sheenRoughnessMap.channel),specularMapUv:de&&p(_.specularMap.channel),specularColorMapUv:Ve&&p(_.specularColorMap.channel),specularIntensityMapUv:D&&p(_.specularIntensityMap.channel),transmissionMapUv:Te&&p(_.transmissionMap.channel),thicknessMapUv:ee&&p(_.thicknessMap.channel),alphaMapUv:Le&&p(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(We||re),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!G.attributes.uv&&(it||Le),fog:!!K,useFog:_.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:d,skinning:H.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:ue,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:it&&_.map.isVideoTexture===!0&&Ft.getTransfer(_.map.colorSpace)===Yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dn,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Bt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&_.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function w(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let k in _.defines)M.push(k),M.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(b(M,_),E(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function b(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function E(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),_.push(a.mask)}function U(_){let M=x[_.type],k;if(M){let z=gi[M];k=Rg.clone(z.uniforms)}else k=_.uniforms;return k}function C(_,M){let k;for(let z=0,H=u.length;z<H;z++){let K=u[z];if(K.cacheKey===M){k=K,++k.usedTimes;break}}return k===void 0&&(k=new Ox(i,M,_,s),u.push(k)),k}function R(_){if(--_.usedTimes===0){let M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),_.destroy()}}function F(_){l.remove(_)}function j(){l.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:U,acquireProgram:C,releaseProgram:R,releaseShaderCache:F,programs:u,dispose:j}}function zx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Vx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,d,f,g,x,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),e++,m}function a(h,d,f,g,x,p){let m=o(h,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?r.push(m):t.push(m)}function l(h,d,f,g,x,p){let m=o(h,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||Vx),n.length>1&&n.sort(d||vd),r.length>1&&r.sort(d||vd)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Hx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new yd,i.set(n,[o])):r>=s.length?(o=new yd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new St};break;case"SpotLight":t={position:new q,direction:new q,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function Wx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xx=0;function qx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yx(i){let e=new Gx,t=Wx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let r=new q,s=new Xt,o=new Xt;function a(c){let u=0,h=0,d=0;for(let j=0;j<9;j++)n.probe[j].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,w=0,b=0,E=0,U=0,C=0,R=0;c.sort(qx);for(let j=0,_=c.length;j<_;j++){let M=c[j],k=M.color,z=M.intensity,H=M.distance,K=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=k.r*z,h+=k.g*z,d+=k.b*z;else if(M.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(M.sh.coefficients[G],z);R++}else if(M.isDirectionalLight){let G=e.get(M);if(G.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let te=M.shadow,ie=t.get(M);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,n.directionalShadow[f]=ie,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=M.shadow.matrix,w++}n.directional[f]=G,f++}else if(M.isSpotLight){let G=e.get(M);G.position.setFromMatrixPosition(M.matrixWorld),G.color.copy(k).multiplyScalar(z),G.distance=H,G.coneCos=Math.cos(M.angle),G.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),G.decay=M.decay,n.spot[x]=G;let te=M.shadow;if(M.map&&(n.spotLightMap[U]=M.map,U++,te.updateMatrices(M),M.castShadow&&C++),n.spotLightMatrix[x]=te.matrix,M.castShadow){let ie=t.get(M);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,n.spotShadow[x]=ie,n.spotShadowMap[x]=K,E++}x++}else if(M.isRectAreaLight){let G=e.get(M);G.color.copy(k).multiplyScalar(z),G.halfWidth.set(M.width*.5,0,0),G.halfHeight.set(0,M.height*.5,0),n.rectArea[p]=G,p++}else if(M.isPointLight){let G=e.get(M);if(G.color.copy(M.color).multiplyScalar(M.intensity),G.distance=M.distance,G.decay=M.decay,M.castShadow){let te=M.shadow,ie=t.get(M);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=M.shadow.matrix,b++}n.point[g]=G,g++}else if(M.isHemisphereLight){let G=e.get(M);G.skyColor.copy(M.color).multiplyScalar(z),G.groundColor.copy(M.groundColor).multiplyScalar(z),n.hemi[m]=G,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==f||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==p||F.hemiLength!==m||F.numDirectionalShadows!==w||F.numPointShadows!==b||F.numSpotShadows!==E||F.numSpotMaps!==U||F.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=E+U-C,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,F.directionalLength=f,F.pointLength=g,F.spotLength=x,F.rectAreaLength=p,F.hemiLength=m,F.numDirectionalShadows=w,F.numPointShadows=b,F.numSpotShadows=E,F.numSpotMaps=U,F.numLightProbes=R,n.version=Xx++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let b=c[m];if(b.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),h++}else if(b.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(b.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(b.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function xd(i){let e=new Yx(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function $x(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new xd(i),e.set(r,[a])):s>=o.length?(a=new xd(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jc=class extends ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kc=class extends ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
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
}`;function Jx(i,e,t){let n=new fo,r=new Tt,s=new Tt,o=new Vt,a=new Jc({depthPacking:tg}),l=new Kc,c={},u=t.maxTextureSize,h={[ar]:Tn,[Tn]:ar,[Dn]:Dn},d=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:jx,fragmentShader:Zx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Rn;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ot(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pd;let m=this.type;this.render=function(C,R,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;let j=i.getRenderTarget(),_=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),k=i.state;k.setBlending(sr),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=m!==Ii&&this.type===Ii,H=m===Ii&&this.type!==Ii;for(let K=0,G=C.length;K<G;K++){let te=C[K],ie=te.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;r.copy(ie.mapSize);let Ae=ie.getFrameExtents();if(r.multiply(Ae),s.copy(ie.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Ae.x),r.x=s.x*Ae.x,ie.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Ae.y),r.y=s.y*Ae.y,ie.mapSize.y=s.y)),ie.map===null||z===!0||H===!0){let X=this.type!==Ii?{minFilter:Qn,magFilter:Qn}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Bi(r.x,r.y,X),ie.map.texture.name=te.name+".shadowMap",ie.camera.updateProjectionMatrix()}i.setRenderTarget(ie.map),i.clear();let Me=ie.getViewportCount();for(let X=0;X<Me;X++){let le=ie.getViewport(X);o.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),k.viewport(o),ie.updateMatrices(te,X),n=ie.getFrustum(),E(R,F,ie.camera,te,this.type)}ie.isPointLightShadow!==!0&&this.type===Ii&&w(ie,F),ie.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(j,_,M)};function w(C,R){let F=e.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Bi(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,F,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,F,f,x,null)}function b(C,R,F,j){let _=null,M=F.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(M!==void 0)_=M;else if(_=F.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=_.uuid,z=R.uuid,H=c[k];H===void 0&&(H={},c[k]=H);let K=H[z];K===void 0&&(K=_.clone(),H[z]=K,R.addEventListener("dispose",U)),_=K}if(_.visible=R.visible,_.wireframe=R.wireframe,j===Ii?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:h[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,F.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let k=i.properties.get(_);k.light=F}return _}function E(C,R,F,j,_){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===Ii)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld);let z=e.update(C),H=C.material;if(Array.isArray(H)){let K=z.groups;for(let G=0,te=K.length;G<te;G++){let ie=K[G],Ae=H[ie.materialIndex];if(Ae&&Ae.visible){let Me=b(C,Ae,j,_);C.onBeforeShadow(i,C,R,F,z,Me,ie),i.renderBufferDirect(F,null,z,Me,C,ie),C.onAfterShadow(i,C,R,F,z,Me,ie)}}}else if(H.visible){let K=b(C,H,j,_);C.onBeforeShadow(i,C,R,F,z,K,null),i.renderBufferDirect(F,null,z,K,C,null),C.onAfterShadow(i,C,R,F,z,K,null)}}let k=C.children;for(let z=0,H=k.length;z<H;z++)E(k[z],R,F,j,_)}function U(C){C.target.removeEventListener("dispose",U);for(let F in c){let j=c[F],_=C.target.uuid;_ in j&&(j[_].dispose(),delete j[_])}}}var Kx={[tc]:nc,[ic]:oc,[rc]:ac,[ms]:sc,[nc]:tc,[oc]:ic,[ac]:rc,[sc]:ms};function Qx(i){function e(){let D=!1,Te=new Vt,ee=null,ae=new Vt(0,0,0,0);return{setMask:function(Le){ee!==Le&&!D&&(i.colorMask(Le,Le,Le,Le),ee=Le)},setLocked:function(Le){D=Le},setClear:function(Le,Ne,dt,Bt,Gt){Gt===!0&&(Le*=Bt,Ne*=Bt,dt*=Bt),Te.set(Le,Ne,dt,Bt),ae.equals(Te)===!1&&(i.clearColor(Le,Ne,dt,Bt),ae.copy(Te))},reset:function(){D=!1,ee=null,ae.set(-1,0,0,0)}}}function t(){let D=!1,Te=!1,ee=null,ae=null,Le=null;return{setReversed:function(Ne){Te=Ne},setTest:function(Ne){Ne?me(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(Ne){ee!==Ne&&!D&&(i.depthMask(Ne),ee=Ne)},setFunc:function(Ne){if(Te&&(Ne=Kx[Ne]),ae!==Ne){switch(Ne){case tc:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case rc:i.depthFunc(i.EQUAL);break;case sc:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=Ne}},setLocked:function(Ne){D=Ne},setClear:function(Ne){Le!==Ne&&(i.clearDepth(Ne),Le=Ne)},reset:function(){D=!1,ee=null,ae=null,Le=null}}}function n(){let D=!1,Te=null,ee=null,ae=null,Le=null,Ne=null,dt=null,Bt=null,Gt=null;return{setTest:function(Mt){D||(Mt?me(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Mt){Te!==Mt&&!D&&(i.stencilMask(Mt),Te=Mt)},setFunc:function(Mt,Jt,Sn){(ee!==Mt||ae!==Jt||Le!==Sn)&&(i.stencilFunc(Mt,Jt,Sn),ee=Mt,ae=Jt,Le=Sn)},setOp:function(Mt,Jt,Sn){(Ne!==Mt||dt!==Jt||Bt!==Sn)&&(i.stencilOp(Mt,Jt,Sn),Ne=Mt,dt=Jt,Bt=Sn)},setLocked:function(Mt){D=Mt},setClear:function(Mt){Gt!==Mt&&(i.clearStencil(Mt),Gt=Mt)},reset:function(){D=!1,Te=null,ee=null,ae=null,Le=null,Ne=null,dt=null,Bt=null,Gt=null}}}let r=new e,s=new t,o=new n,a=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,d=[],f=null,g=!1,x=null,p=null,m=null,w=null,b=null,E=null,U=null,C=new St(0,0,0),R=0,F=!1,j=null,_=null,M=null,k=null,z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,G=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(te)[1]),K=G>=1):te.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),K=G>=2);let ie=null,Ae={},Me=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),le=new Vt().fromArray(Me),ue=new Vt().fromArray(X);function W(D,Te,ee,ae){let Le=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(D,Ne),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<ee;dt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(Te+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Ne}let ne={};ne[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),me(i.DEPTH_TEST),s.setFunc(ms),Re(!1),Je(Eh),me(i.CULL_FACE),N(sr);function me(D){c[D]!==!0&&(i.enable(D),c[D]=!0)}function ye(D){c[D]!==!1&&(i.disable(D),c[D]=!1)}function Oe(D,Te){return u[D]!==Te?(i.bindFramebuffer(D,Te),u[D]=Te,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Te),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function Ee(D,Te){let ee=d,ae=!1;if(D){ee=h.get(Te),ee===void 0&&(ee=[],h.set(Te,ee));let Le=D.textures;if(ee.length!==Le.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,dt=Le.length;Ne<dt;Ne++)ee[Ne]=i.COLOR_ATTACHMENT0+Ne;ee.length=Le.length,ae=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ae=!0);ae&&i.drawBuffers(ee)}function He(D){return f!==D?(i.useProgram(D),f=D,!0):!1}let it={[Ir]:i.FUNC_ADD,[Cm]:i.FUNC_SUBTRACT,[Rm]:i.FUNC_REVERSE_SUBTRACT};it[Pm]=i.MIN,it[Im]=i.MAX;let Pe={[Lm]:i.ZERO,[Dm]:i.ONE,[Um]:i.SRC_COLOR,[Ql]:i.SRC_ALPHA,[zm]:i.SRC_ALPHA_SATURATE,[Bm]:i.DST_COLOR,[Fm]:i.DST_ALPHA,[Nm]:i.ONE_MINUS_SRC_COLOR,[ec]:i.ONE_MINUS_SRC_ALPHA,[km]:i.ONE_MINUS_DST_COLOR,[Om]:i.ONE_MINUS_DST_ALPHA,[Vm]:i.CONSTANT_COLOR,[Hm]:i.ONE_MINUS_CONSTANT_COLOR,[Gm]:i.CONSTANT_ALPHA,[Wm]:i.ONE_MINUS_CONSTANT_ALPHA};function N(D,Te,ee,ae,Le,Ne,dt,Bt,Gt,Mt){if(D===sr){g===!0&&(ye(i.BLEND),g=!1);return}if(g===!1&&(me(i.BLEND),g=!0),D!==Tm){if(D!==x||Mt!==F){if((p!==Ir||b!==Ir)&&(i.blendEquation(i.FUNC_ADD),p=Ir,b=Ir),Mt)switch(D){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ah:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ah:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}m=null,w=null,E=null,U=null,C.set(0,0,0),R=0,x=D,F=Mt}return}Le=Le||Te,Ne=Ne||ee,dt=dt||ae,(Te!==p||Le!==b)&&(i.blendEquationSeparate(it[Te],it[Le]),p=Te,b=Le),(ee!==m||ae!==w||Ne!==E||dt!==U)&&(i.blendFuncSeparate(Pe[ee],Pe[ae],Pe[Ne],Pe[dt]),m=ee,w=ae,E=Ne,U=dt),(Bt.equals(C)===!1||Gt!==R)&&(i.blendColor(Bt.r,Bt.g,Bt.b,Gt),C.copy(Bt),R=Gt),x=D,F=!1}function nt(D,Te){D.side===Dn?ye(i.CULL_FACE):me(i.CULL_FACE);let ee=D.side===Tn;Te&&(ee=!ee),Re(ee),D.blending===hs&&D.transparent===!1?N(sr):N(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),r.setMask(D.colorWrite);let ae=D.stencilWrite;o.setTest(ae),ae&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),et(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(D){j!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),j=D)}function Je(D){D!==wm?(me(i.CULL_FACE),D!==_&&(D===Eh?i.cullFace(i.BACK):D===Em?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),_=D}function We(D){D!==M&&(K&&i.lineWidth(D),M=D)}function et(D,Te,ee){D?(me(i.POLYGON_OFFSET_FILL),(k!==Te||z!==ee)&&(i.polygonOffset(Te,ee),k=Te,z=ee)):ye(i.POLYGON_OFFSET_FILL)}function Ke(D){D?me(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function I(D){D===void 0&&(D=i.TEXTURE0+H-1),ie!==D&&(i.activeTexture(D),ie=D)}function S(D,Te,ee){ee===void 0&&(ie===null?ee=i.TEXTURE0+H-1:ee=ie);let ae=Ae[ee];ae===void 0&&(ae={type:void 0,texture:void 0},Ae[ee]=ae),(ae.type!==D||ae.texture!==Te)&&(ie!==ee&&(i.activeTexture(ee),ie=ee),i.bindTexture(D,Te||ne[D]),ae.type=D,ae.texture=Te)}function re(){let D=Ae[ie];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function fe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xe(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ze(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(D){le.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),le.copy(D))}function Fe(D){ue.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ue.copy(D))}function mt(D,Te){let ee=l.get(Te);ee===void 0&&(ee=new WeakMap,l.set(Te,ee));let ae=ee.get(D);ae===void 0&&(ae=i.getUniformBlockIndex(Te,D.name),ee.set(D,ae))}function de(D,Te){let ae=l.get(Te).get(D);a.get(Te)!==ae&&(i.uniformBlockBinding(Te,ae,D.__bindingPointIndex),a.set(Te,ae))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ie=null,Ae={},u={},h=new WeakMap,d=[],f=null,g=!1,x=null,p=null,m=null,w=null,b=null,E=null,U=null,C=new St(0,0,0),R=0,F=!1,j=null,_=null,M=null,k=null,z=null,le.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:me,disable:ye,bindFramebuffer:Oe,drawBuffers:Ee,useProgram:He,setBlending:N,setMaterial:nt,setFlipSided:Re,setCullFace:Je,setLineWidth:We,setPolygonOffset:et,setScissorTest:Ke,activeTexture:I,bindTexture:S,unbindTexture:re,compressedTexImage2D:fe,compressedTexImage3D:ve,texImage2D:ze,texImage3D:ct,updateUBOMapping:mt,uniformBlockBinding:de,texStorage2D:lt,texStorage3D:_e,texSubImage2D:pe,texSubImage3D:Xe,compressedTexSubImage2D:we,compressedTexSubImage3D:De,scissor:at,viewport:Fe,reset:Ve}}function _d(i,e,t,n){let r=e_(n);switch(t){case Fd:return i*e;case Bd:return i*e;case kd:return i*e*2;case zd:return i*e/r.components*r.byteLength;case _u:return i*e/r.components*r.byteLength;case Vd:return i*e*2/r.components*r.byteLength;case Mu:return i*e*2/r.components*r.byteLength;case Od:return i*e*3/r.components*r.byteLength;case ci:return i*e*4/r.components*r.byteLength;case bu:return i*e*4/r.components*r.byteLength;case ua:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:case mc:return Math.max(i,16)*Math.max(e,8)/4;case dc:case pc:return Math.max(i,8)*Math.max(e,8)/2;case gc:case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pa:case Dc:case Uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hd:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fc:case Oc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e_(i){switch(i){case Oi:case Dd:return{byteLength:1,components:1};case co:case Ud:case yo:return{byteLength:2,components:1};case yu:case xu:return{byteLength:2,components:4};case Ur:case vu:case Ni:return{byteLength:4,components:1};case Nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function t_(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return f?new OffscreenCanvas(I,S):Ma("canvas")}function x(I,S,re){let fe=1,ve=Ke(I);if((ve.width>re||ve.height>re)&&(fe=re/Math.max(ve.width,ve.height)),fe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pe=Math.floor(fe*ve.width),Xe=Math.floor(fe*ve.height);h===void 0&&(h=g(pe,Xe));let we=S?g(pe,Xe):h;return we.width=pe,we.height=Xe,we.getContext("2d").drawImage(I,0,0,pe,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+pe+"x"+Xe+")."),we}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),I;return I}function p(I){return I.generateMipmaps&&I.minFilter!==Qn&&I.minFilter!==li}function m(I){i.generateMipmap(I)}function w(I,S,re,fe,ve=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pe=S;if(S===i.RED&&(re===i.FLOAT&&(pe=i.R32F),re===i.HALF_FLOAT&&(pe=i.R16F),re===i.UNSIGNED_BYTE&&(pe=i.R8)),S===i.RED_INTEGER&&(re===i.UNSIGNED_BYTE&&(pe=i.R8UI),re===i.UNSIGNED_SHORT&&(pe=i.R16UI),re===i.UNSIGNED_INT&&(pe=i.R32UI),re===i.BYTE&&(pe=i.R8I),re===i.SHORT&&(pe=i.R16I),re===i.INT&&(pe=i.R32I)),S===i.RG&&(re===i.FLOAT&&(pe=i.RG32F),re===i.HALF_FLOAT&&(pe=i.RG16F),re===i.UNSIGNED_BYTE&&(pe=i.RG8)),S===i.RG_INTEGER&&(re===i.UNSIGNED_BYTE&&(pe=i.RG8UI),re===i.UNSIGNED_SHORT&&(pe=i.RG16UI),re===i.UNSIGNED_INT&&(pe=i.RG32UI),re===i.BYTE&&(pe=i.RG8I),re===i.SHORT&&(pe=i.RG16I),re===i.INT&&(pe=i.RG32I)),S===i.RGB_INTEGER&&(re===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),re===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),re===i.UNSIGNED_INT&&(pe=i.RGB32UI),re===i.BYTE&&(pe=i.RGB8I),re===i.SHORT&&(pe=i.RGB16I),re===i.INT&&(pe=i.RGB32I)),S===i.RGBA_INTEGER&&(re===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),re===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),re===i.UNSIGNED_INT&&(pe=i.RGBA32UI),re===i.BYTE&&(pe=i.RGBA8I),re===i.SHORT&&(pe=i.RGBA16I),re===i.INT&&(pe=i.RGBA32I)),S===i.RGB&&re===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),S===i.RGBA){let Xe=ve?va:Ft.getTransfer(fe);re===i.FLOAT&&(pe=i.RGBA32F),re===i.HALF_FLOAT&&(pe=i.RGBA16F),re===i.UNSIGNED_BYTE&&(pe=Xe===Yt?i.SRGB8_ALPHA8:i.RGBA8),re===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),re===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function b(I,S){let re;return I?S===null||S===Ur||S===ys?re=i.DEPTH24_STENCIL8:S===Ni?re=i.DEPTH32F_STENCIL8:S===co&&(re=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ur||S===ys?re=i.DEPTH_COMPONENT24:S===Ni?re=i.DEPTH_COMPONENT32F:S===co&&(re=i.DEPTH_COMPONENT16),re}function E(I,S){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Qn&&I.minFilter!==li?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function U(I){let S=I.target;S.removeEventListener("dispose",U),R(S),S.isVideoTexture&&u.delete(S)}function C(I){let S=I.target;S.removeEventListener("dispose",C),j(S)}function R(I){let S=n.get(I);if(S.__webglInit===void 0)return;let re=I.source,fe=d.get(re);if(fe){let ve=fe[S.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&F(I),Object.keys(fe).length===0&&d.delete(re)}n.remove(I)}function F(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let re=I.source,fe=d.get(re);delete fe[S.__cacheKey],o.memory.textures--}function j(I){let S=n.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(S.__webglFramebuffer[fe]))for(let ve=0;ve<S.__webglFramebuffer[fe].length;ve++)i.deleteFramebuffer(S.__webglFramebuffer[fe][ve]);else i.deleteFramebuffer(S.__webglFramebuffer[fe]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[fe])}else{if(Array.isArray(S.__webglFramebuffer))for(let fe=0;fe<S.__webglFramebuffer.length;fe++)i.deleteFramebuffer(S.__webglFramebuffer[fe]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let fe=0;fe<S.__webglColorRenderbuffer.length;fe++)S.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[fe]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=I.textures;for(let fe=0,ve=re.length;fe<ve;fe++){let pe=n.get(re[fe]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(re[fe])}n.remove(I)}let _=0;function M(){_=0}function k(){let I=_;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),_+=1,I}function z(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function H(I,S){let re=n.get(I);if(I.isVideoTexture&&We(I),I.isRenderTargetTexture===!1&&I.version>0&&re.__version!==I.version){let fe=I.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(re,I,S);return}}t.bindTexture(i.TEXTURE_2D,re.__webglTexture,i.TEXTURE0+S)}function K(I,S){let re=n.get(I);if(I.version>0&&re.__version!==I.version){ue(re,I,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,re.__webglTexture,i.TEXTURE0+S)}function G(I,S){let re=n.get(I);if(I.version>0&&re.__version!==I.version){ue(re,I,S);return}t.bindTexture(i.TEXTURE_3D,re.__webglTexture,i.TEXTURE0+S)}function te(I,S){let re=n.get(I);if(I.version>0&&re.__version!==I.version){W(re,I,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture,i.TEXTURE0+S)}let ie={[uc]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[hc]:i.MIRRORED_REPEAT},Ae={[Qn]:i.NEAREST,[Qm]:i.NEAREST_MIPMAP_NEAREST,[ko]:i.NEAREST_MIPMAP_LINEAR,[li]:i.LINEAR,[xl]:i.LINEAR_MIPMAP_NEAREST,[Dr]:i.LINEAR_MIPMAP_LINEAR},Me={[ig]:i.NEVER,[cg]:i.ALWAYS,[rg]:i.LESS,[Wd]:i.LEQUAL,[sg]:i.EQUAL,[lg]:i.GEQUAL,[og]:i.GREATER,[ag]:i.NOTEQUAL};function X(I,S){if(S.type===Ni&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===li||S.magFilter===xl||S.magFilter===ko||S.magFilter===Dr||S.minFilter===li||S.minFilter===xl||S.minFilter===ko||S.minFilter===Dr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ie[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ie[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ie[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ae[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ae[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Me[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qn||S.minFilter!==ko&&S.minFilter!==Dr||S.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function le(I,S){let re=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",U));let fe=S.source,ve=d.get(fe);ve===void 0&&(ve={},d.set(fe,ve));let pe=z(S);if(pe!==I.__cacheKey){ve[pe]===void 0&&(ve[pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,re=!0),ve[pe].usedTimes++;let Xe=ve[I.__cacheKey];Xe!==void 0&&(ve[I.__cacheKey].usedTimes--,Xe.usedTimes===0&&F(S)),I.__cacheKey=pe,I.__webglTexture=ve[pe].texture}return re}function ue(I,S,re){let fe=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(fe=i.TEXTURE_3D);let ve=le(I,S),pe=S.source;t.bindTexture(fe,I.__webglTexture,i.TEXTURE0+re);let Xe=n.get(pe);if(pe.version!==Xe.__version||ve===!0){t.activeTexture(i.TEXTURE0+re);let we=Ft.getPrimaries(Ft.workingColorSpace),De=S.colorSpace===rr?null:Ft.getPrimaries(S.colorSpace),lt=S.colorSpace===rr||we===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let _e=x(S.image,!1,r.maxTextureSize);_e=et(S,_e);let ze=s.convert(S.format,S.colorSpace),ct=s.convert(S.type),at=w(S.internalFormat,ze,ct,S.colorSpace,S.isVideoTexture);X(fe,S);let Fe,mt=S.mipmaps,de=S.isVideoTexture!==!0,Ve=Xe.__version===void 0||ve===!0,D=pe.dataReady,Te=E(S,_e);if(S.isDepthTexture)at=b(S.format===xs,S.type),Ve&&(de?t.texStorage2D(i.TEXTURE_2D,1,at,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,at,_e.width,_e.height,0,ze,ct,null));else if(S.isDataTexture)if(mt.length>0){de&&Ve&&t.texStorage2D(i.TEXTURE_2D,Te,at,mt[0].width,mt[0].height);for(let ee=0,ae=mt.length;ee<ae;ee++)Fe=mt[ee],de?D&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Fe.width,Fe.height,ze,ct,Fe.data):t.texImage2D(i.TEXTURE_2D,ee,at,Fe.width,Fe.height,0,ze,ct,Fe.data);S.generateMipmaps=!1}else de?(Ve&&t.texStorage2D(i.TEXTURE_2D,Te,at,_e.width,_e.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e.width,_e.height,ze,ct,_e.data)):t.texImage2D(i.TEXTURE_2D,0,at,_e.width,_e.height,0,ze,ct,_e.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){de&&Ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,at,mt[0].width,mt[0].height,_e.depth);for(let ee=0,ae=mt.length;ee<ae;ee++)if(Fe=mt[ee],S.format!==ci)if(ze!==null)if(de){if(D)if(S.layerUpdates.size>0){let Le=_d(Fe.width,Fe.height,S.format,S.type);for(let Ne of S.layerUpdates){let dt=Fe.data.subarray(Ne*Le/Fe.data.BYTES_PER_ELEMENT,(Ne+1)*Le/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,Ne,Fe.width,Fe.height,1,ze,dt,0,0)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Fe.width,Fe.height,_e.depth,ze,Fe.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,at,Fe.width,Fe.height,_e.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Fe.width,Fe.height,_e.depth,ze,ct,Fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,at,Fe.width,Fe.height,_e.depth,0,ze,ct,Fe.data)}else{de&&Ve&&t.texStorage2D(i.TEXTURE_2D,Te,at,mt[0].width,mt[0].height);for(let ee=0,ae=mt.length;ee<ae;ee++)Fe=mt[ee],S.format!==ci?ze!==null?de?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,Fe.width,Fe.height,ze,Fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,at,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?D&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Fe.width,Fe.height,ze,ct,Fe.data):t.texImage2D(i.TEXTURE_2D,ee,at,Fe.width,Fe.height,0,ze,ct,Fe.data)}else if(S.isDataArrayTexture)if(de){if(Ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,at,_e.width,_e.height,_e.depth),D)if(S.layerUpdates.size>0){let ee=_d(_e.width,_e.height,S.format,S.type);for(let ae of S.layerUpdates){let Le=_e.data.subarray(ae*ee/_e.data.BYTES_PER_ELEMENT,(ae+1)*ee/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,_e.width,_e.height,1,ze,ct,Le)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,ze,ct,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,at,_e.width,_e.height,_e.depth,0,ze,ct,_e.data);else if(S.isData3DTexture)de?(Ve&&t.texStorage3D(i.TEXTURE_3D,Te,at,_e.width,_e.height,_e.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,ze,ct,_e.data)):t.texImage3D(i.TEXTURE_3D,0,at,_e.width,_e.height,_e.depth,0,ze,ct,_e.data);else if(S.isFramebufferTexture){if(Ve)if(de)t.texStorage2D(i.TEXTURE_2D,Te,at,_e.width,_e.height);else{let ee=_e.width,ae=_e.height;for(let Le=0;Le<Te;Le++)t.texImage2D(i.TEXTURE_2D,Le,at,ee,ae,0,ze,ct,null),ee>>=1,ae>>=1}}else if(mt.length>0){if(de&&Ve){let ee=Ke(mt[0]);t.texStorage2D(i.TEXTURE_2D,Te,at,ee.width,ee.height)}for(let ee=0,ae=mt.length;ee<ae;ee++)Fe=mt[ee],de?D&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ze,ct,Fe):t.texImage2D(i.TEXTURE_2D,ee,at,ze,ct,Fe);S.generateMipmaps=!1}else if(de){if(Ve){let ee=Ke(_e);t.texStorage2D(i.TEXTURE_2D,Te,at,ee.width,ee.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ze,ct,_e)}else t.texImage2D(i.TEXTURE_2D,0,at,ze,ct,_e);p(S)&&m(fe),Xe.__version=pe.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function W(I,S,re){if(S.image.length!==6)return;let fe=le(I,S),ve=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+re);let pe=n.get(ve);if(ve.version!==pe.__version||fe===!0){t.activeTexture(i.TEXTURE0+re);let Xe=Ft.getPrimaries(Ft.workingColorSpace),we=S.colorSpace===rr?null:Ft.getPrimaries(S.colorSpace),De=S.colorSpace===rr||Xe===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let lt=S.isCompressedTexture||S.image[0].isCompressedTexture,_e=S.image[0]&&S.image[0].isDataTexture,ze=[];for(let ae=0;ae<6;ae++)!lt&&!_e?ze[ae]=x(S.image[ae],!0,r.maxCubemapSize):ze[ae]=_e?S.image[ae].image:S.image[ae],ze[ae]=et(S,ze[ae]);let ct=ze[0],at=s.convert(S.format,S.colorSpace),Fe=s.convert(S.type),mt=w(S.internalFormat,at,Fe,S.colorSpace),de=S.isVideoTexture!==!0,Ve=pe.__version===void 0||fe===!0,D=ve.dataReady,Te=E(S,ct);X(i.TEXTURE_CUBE_MAP,S);let ee;if(lt){de&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,mt,ct.width,ct.height);for(let ae=0;ae<6;ae++){ee=ze[ae].mipmaps;for(let Le=0;Le<ee.length;Le++){let Ne=ee[Le];S.format!==ci?at!==null?de?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le,0,0,Ne.width,Ne.height,at,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le,mt,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le,0,0,Ne.width,Ne.height,at,Fe,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le,mt,Ne.width,Ne.height,0,at,Fe,Ne.data)}}}else{if(ee=S.mipmaps,de&&Ve){ee.length>0&&Te++;let ae=Ke(ze[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,mt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(_e){de?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ze[ae].width,ze[ae].height,at,Fe,ze[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,mt,ze[ae].width,ze[ae].height,0,at,Fe,ze[ae].data);for(let Le=0;Le<ee.length;Le++){let dt=ee[Le].image[ae].image;de?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le+1,0,0,dt.width,dt.height,at,Fe,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le+1,mt,dt.width,dt.height,0,at,Fe,dt.data)}}else{de?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,at,Fe,ze[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,mt,at,Fe,ze[ae]);for(let Le=0;Le<ee.length;Le++){let Ne=ee[Le];de?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le+1,0,0,at,Fe,Ne.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Le+1,mt,at,Fe,Ne.image[ae])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),pe.__version=ve.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ne(I,S,re,fe,ve,pe){let Xe=s.convert(re.format,re.colorSpace),we=s.convert(re.type),De=w(re.internalFormat,Xe,we,re.colorSpace);if(!n.get(S).__hasExternalTextures){let _e=Math.max(1,S.width>>pe),ze=Math.max(1,S.height>>pe);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,pe,De,_e,ze,S.depth,0,Xe,we,null):t.texImage2D(ve,pe,De,_e,ze,0,Xe,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Je(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ve,n.get(re).__webglTexture,0,Re(S)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,ve,n.get(re).__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(I,S,re){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let fe=S.depthTexture,ve=fe&&fe.isDepthTexture?fe.type:null,pe=b(S.stencilBuffer,ve),Xe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=Re(S);Je(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,pe,S.width,S.height):re?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,pe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xe,i.RENDERBUFFER,I)}else{let fe=S.textures;for(let ve=0;ve<fe.length;ve++){let pe=fe[ve],Xe=s.convert(pe.format,pe.colorSpace),we=s.convert(pe.type),De=w(pe.internalFormat,Xe,we,pe.colorSpace),lt=Re(S);re&&Je(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,De,S.width,S.height):Je(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,De,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,De,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let fe=n.get(S.depthTexture).__webglTexture,ve=Re(S);if(S.depthTexture.format===ds)Je(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(S.depthTexture.format===xs)Je(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function Oe(I){let S=n.get(I),re=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let fe=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),fe){let ve=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,fe.removeEventListener("dispose",ve)};fe.addEventListener("dispose",ve),S.__depthDisposeCallback=ve}S.__boundDepthTexture=fe}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");ye(S.__webglFramebuffer,I)}else if(re){S.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[fe]),S.__webglDepthbuffer[fe]===void 0)S.__webglDepthbuffer[fe]=i.createRenderbuffer(),me(S.__webglDepthbuffer[fe],I,!1);else{let ve=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),me(S.__webglDepthbuffer,I,!1);else{let fe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(I,S,re){let fe=n.get(I);S!==void 0&&ne(fe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),re!==void 0&&Oe(I)}function He(I){let S=I.texture,re=n.get(I),fe=n.get(S);I.addEventListener("dispose",C);let ve=I.textures,pe=I.isWebGLCubeRenderTarget===!0,Xe=ve.length>1;if(Xe||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=S.version,o.memory.textures++),pe){re.__webglFramebuffer=[];for(let we=0;we<6;we++)if(S.mipmaps&&S.mipmaps.length>0){re.__webglFramebuffer[we]=[];for(let De=0;De<S.mipmaps.length;De++)re.__webglFramebuffer[we][De]=i.createFramebuffer()}else re.__webglFramebuffer[we]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){re.__webglFramebuffer=[];for(let we=0;we<S.mipmaps.length;we++)re.__webglFramebuffer[we]=i.createFramebuffer()}else re.__webglFramebuffer=i.createFramebuffer();if(Xe)for(let we=0,De=ve.length;we<De;we++){let lt=n.get(ve[we]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Je(I)===!1){re.__webglMultisampledFramebuffer=i.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let we=0;we<ve.length;we++){let De=ve[we];re.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,re.__webglColorRenderbuffer[we]);let lt=s.convert(De.format,De.colorSpace),_e=s.convert(De.type),ze=w(De.internalFormat,lt,_e,De.colorSpace,I.isXRRenderTarget===!0),ct=Re(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,ze,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,re.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(re.__webglDepthRenderbuffer=i.createRenderbuffer(),me(re.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),X(i.TEXTURE_CUBE_MAP,S);for(let we=0;we<6;we++)if(S.mipmaps&&S.mipmaps.length>0)for(let De=0;De<S.mipmaps.length;De++)ne(re.__webglFramebuffer[we][De],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,De);else ne(re.__webglFramebuffer[we],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);p(S)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let we=0,De=ve.length;we<De;we++){let lt=ve[we],_e=n.get(lt);t.bindTexture(i.TEXTURE_2D,_e.__webglTexture),X(i.TEXTURE_2D,lt),ne(re.__webglFramebuffer,I,lt,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,0),p(lt)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,fe.__webglTexture),X(we,S),S.mipmaps&&S.mipmaps.length>0)for(let De=0;De<S.mipmaps.length;De++)ne(re.__webglFramebuffer[De],I,S,i.COLOR_ATTACHMENT0,we,De);else ne(re.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,we,0);p(S)&&m(we),t.unbindTexture()}I.depthBuffer&&Oe(I)}function it(I){let S=I.textures;for(let re=0,fe=S.length;re<fe;re++){let ve=S[re];if(p(ve)){let pe=I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Xe=n.get(ve).__webglTexture;t.bindTexture(pe,Xe),m(pe),t.unbindTexture()}}}let Pe=[],N=[];function nt(I){if(I.samples>0){if(Je(I)===!1){let S=I.textures,re=I.width,fe=I.height,ve=i.COLOR_BUFFER_BIT,pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xe=n.get(I),we=S.length>1;if(we)for(let De=0;De<S.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let De=0;De<S.length;De++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xe.__webglColorRenderbuffer[De]);let lt=n.get(S[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,re,fe,0,0,re,fe,ve,i.NEAREST),l===!0&&(Pe.length=0,N.length=0,Pe.push(i.COLOR_ATTACHMENT0+De),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Pe.push(pe),N.push(pe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let De=0;De<S.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Xe.__webglColorRenderbuffer[De]);let lt=n.get(S[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,lt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Re(I){return Math.min(r.maxSamples,I.samples)}function Je(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function We(I){let S=o.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function et(I,S){let re=I.colorSpace,fe=I.format,ve=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||re!==hr&&re!==rr&&(Ft.getTransfer(re)===Yt?(fe!==ci||ve!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),S}function Ke(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=M,this.setTexture2D=H,this.setTexture2DArray=K,this.setTexture3D=G,this.setTextureCube=te,this.rebindTextures=Ee,this.setupRenderTarget=He,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Je}function n_(i,e){function t(n,r=rr){let s,o=Ft.getTransfer(r);if(n===Oi)return i.UNSIGNED_BYTE;if(n===yu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dd)return i.BYTE;if(n===Ud)return i.SHORT;if(n===co)return i.UNSIGNED_SHORT;if(n===vu)return i.INT;if(n===Ur)return i.UNSIGNED_INT;if(n===Ni)return i.FLOAT;if(n===yo)return i.HALF_FLOAT;if(n===Fd)return i.ALPHA;if(n===Od)return i.RGB;if(n===ci)return i.RGBA;if(n===Bd)return i.LUMINANCE;if(n===kd)return i.LUMINANCE_ALPHA;if(n===ds)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===zd)return i.RED;if(n===_u)return i.RED_INTEGER;if(n===Vd)return i.RG;if(n===Mu)return i.RG_INTEGER;if(n===bu)return i.RGBA_INTEGER;if(n===ua||n===ha||n===da||n===fa)if(o===Yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===fc||n===pc||n===mc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===dc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===vc||n===yc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===gc||n===vc)return o===Yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===yc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xc||n===_c||n===Mc||n===bc||n===Sc||n===wc||n===Ec||n===Ac||n===Tc||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ac)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===Dc||n===Uc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===pa)return o===Yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hd||n===Nc||n===Fc||n===Oc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===pa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qc=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},vi=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},i_={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s_=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new $n,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xi({vertexShader:r_,fragmentShader:s_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends lr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=new eu,p=t.getContextAttributes(),m=null,w=null,b=[],E=[],U=new Tt,C=null,R=new Bn;R.layers.enable(1),R.viewport=new Vt;let F=new Bn;F.layers.enable(2),F.viewport=new Vt;let j=[R,F],_=new Qc;_.layers.enable(1),_.layers.enable(2);let M=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ne=b[W];return ne===void 0&&(ne=new lo,b[W]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(W){let ne=b[W];return ne===void 0&&(ne=new lo,b[W]=ne),ne.getGripSpace()},this.getHand=function(W){let ne=b[W];return ne===void 0&&(ne=new lo,b[W]=ne),ne.getHandSpace()};function z(W){let ne=E.indexOf(W.inputSource);if(ne===-1)return;let me=b[ne];me!==void 0&&(me.update(W.inputSource,W.frame,c||o),me.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",K);for(let W=0;W<b.length;W++){let ne=E[W];ne!==null&&(E[W]=null,b[W].disconnect(ne))}M=null,k=null,x.reset(),e.setRenderTarget(m),f=null,d=null,h=null,r=null,w=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",H),r.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(U),r.renderState.layers===void 0){let ne={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Bi(f.framebufferWidth,f.framebufferHeight,{format:ci,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ne=null,me=null,ye=null;p.depth&&(ye=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=p.stencil?xs:ds,me=p.stencil?ys:Ur);let Oe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(Oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Bi(d.textureWidth,d.textureHeight,{format:ci,type:Oi,depthTexture:new Ca(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(W){for(let ne=0;ne<W.removed.length;ne++){let me=W.removed[ne],ye=E.indexOf(me);ye>=0&&(E[ye]=null,b[ye].disconnect(me))}for(let ne=0;ne<W.added.length;ne++){let me=W.added[ne],ye=E.indexOf(me);if(ye===-1){for(let Ee=0;Ee<b.length;Ee++)if(Ee>=E.length){E.push(me),ye=Ee;break}else if(E[Ee]===null){E[Ee]=me,ye=Ee;break}if(ye===-1)break}let Oe=b[ye];Oe&&Oe.connect(me)}}let G=new q,te=new q;function ie(W,ne,me){G.setFromMatrixPosition(ne.matrixWorld),te.setFromMatrixPosition(me.matrixWorld);let ye=G.distanceTo(te),Oe=ne.projectionMatrix.elements,Ee=me.projectionMatrix.elements,He=Oe[14]/(Oe[10]-1),it=Oe[14]/(Oe[10]+1),Pe=(Oe[9]+1)/Oe[5],N=(Oe[9]-1)/Oe[5],nt=(Oe[8]-1)/Oe[0],Re=(Ee[8]+1)/Ee[0],Je=He*nt,We=He*Re,et=ye/(-nt+Re),Ke=et*-nt;if(ne.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ke),W.translateZ(et),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Oe[10]===-1)W.projectionMatrix.copy(ne.projectionMatrix),W.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let I=He+et,S=it+et,re=Je-Ke,fe=We+(ye-Ke),ve=Pe*it/S*I,pe=N*it/S*I;W.projectionMatrix.makePerspective(re,fe,ve,pe,I,S),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Ae(W,ne){ne===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ne.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let ne=W.near,me=W.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(me=x.depthFar)),_.near=F.near=R.near=ne,_.far=F.far=R.far=me,(M!==_.near||k!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,k=_.far);let ye=W.parent,Oe=_.cameras;Ae(_,ye);for(let Ee=0;Ee<Oe.length;Ee++)Ae(Oe[Ee],ye);Oe.length===2?ie(_,R,F):_.projectionMatrix.copy(R.projectionMatrix),Me(W,_,ye)};function Me(W,ne,me){me===null?W.matrix.copy(ne.matrixWorld):(W.matrix.copy(me.matrixWorld),W.matrix.invert(),W.matrix.multiply(ne.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ne.projectionMatrix),W.projectionMatrixInverse.copy(ne.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=kc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let X=null;function le(W,ne){if(u=ne.getViewerPose(c||o),g=ne,u!==null){let me=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let ye=!1;me.length!==_.cameras.length&&(_.cameras.length=0,ye=!0);for(let Ee=0;Ee<me.length;Ee++){let He=me[Ee],it=null;if(f!==null)it=f.getViewport(He);else{let N=h.getViewSubImage(d,He);it=N.viewport,Ee===0&&(e.setRenderTargetTextures(w,N.colorTexture,d.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(w))}let Pe=j[Ee];Pe===void 0&&(Pe=new Bn,Pe.layers.enable(Ee),Pe.viewport=new Vt,j[Ee]=Pe),Pe.matrix.fromArray(He.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(He.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(it.x,it.y,it.width,it.height),Ee===0&&(_.matrix.copy(Pe.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ye===!0&&_.cameras.push(Pe)}let Oe=r.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")){let Ee=h.getDepthInformation(me[0]);Ee&&Ee.isValid&&Ee.texture&&x.init(e,Ee,r.renderState)}}for(let me=0;me<b.length;me++){let ye=E[me],Oe=b[me];ye!==null&&Oe!==void 0&&Oe.update(ye,ne,c||o)}X&&X(W,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let ue=new $d;ue.setAnimationLoop(le),this.setAnimationLoop=function(W){X=W},this.dispose=function(){}}},Rr=new yi,o_=new Xt;function a_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Yd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,w,b,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,E)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,w,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=e.get(m),b=w.envMap,E=w.envMapRotation;b&&(p.envMap.value=b,Rr.copy(E),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),p.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(Rr)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let w=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function l_(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let E=b.program;n.uniformBlockBinding(w,E)}function c(w,b){let E=r[w.id];E===void 0&&(g(w),E=u(w),r[w.id]=E,w.addEventListener("dispose",p));let U=b.program;n.updateUBOMapping(w,U);let C=e.render.frame;s[w.id]!==C&&(d(w),s[w.id]=C)}function u(w){let b=h();w.__bindingPointIndex=b;let E=i.createBuffer(),U=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,U,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,E),E}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let b=r[w.id],E=w.uniforms,U=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,R=E.length;C<R;C++){let F=Array.isArray(E[C])?E[C]:[E[C]];for(let j=0,_=F.length;j<_;j++){let M=F[j];if(f(M,C,j,U)===!0){let k=M.__offset,z=Array.isArray(M.value)?M.value:[M.value],H=0;for(let K=0;K<z.length;K++){let G=z[K],te=x(G);typeof G=="number"||typeof G=="boolean"?(M.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,k+H,M.__data)):G.isMatrix3?(M.__data[0]=G.elements[0],M.__data[1]=G.elements[1],M.__data[2]=G.elements[2],M.__data[3]=0,M.__data[4]=G.elements[3],M.__data[5]=G.elements[4],M.__data[6]=G.elements[5],M.__data[7]=0,M.__data[8]=G.elements[6],M.__data[9]=G.elements[7],M.__data[10]=G.elements[8],M.__data[11]=0):(G.toArray(M.__data,H),H+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,b,E,U){let C=w.value,R=b+"_"+E;if(U[R]===void 0)return typeof C=="number"||typeof C=="boolean"?U[R]=C:U[R]=C.clone(),!0;{let F=U[R];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return U[R]=C,!0}else if(F.equals(C)===!1)return F.copy(C),!0}return!1}function g(w){let b=w.uniforms,E=0,U=16;for(let R=0,F=b.length;R<F;R++){let j=Array.isArray(b[R])?b[R]:[b[R]];for(let _=0,M=j.length;_<M;_++){let k=j[_],z=Array.isArray(k.value)?k.value:[k.value];for(let H=0,K=z.length;H<K;H++){let G=z[H],te=x(G),ie=E%U,Ae=ie%te.boundary,Me=ie+Ae;E+=Ae,Me!==0&&U-Me<te.storage&&(E+=U-Me),k.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=E,E+=te.storage}}}let C=E%U;return C>0&&(E+=U-C),w.__size=E,w.__cache={},this}function x(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function p(w){let b=w.target;b.removeEventListener("dispose",p);let E=o.indexOf(b.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function m(){for(let w in r)i.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Ra=class{constructor(e={}){let{canvas:t=hg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yn,this.toneMapping=or,this.toneMappingExposure=1;let b=this,E=!1,U=0,C=0,R=null,F=-1,j=null,_=new Vt,M=new Vt,k=null,z=new St(0),H=0,K=t.width,G=t.height,te=1,ie=null,Ae=null,Me=new Vt(0,0,K,G),X=new Vt(0,0,K,G),le=!1,ue=new fo,W=!1,ne=!1,me=new Xt,ye=new Xt,Oe=new q,Ee=new Vt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function Pe(){return R===null?te:1}let N=n;function nt(T,Y){return t.getContext(T,Y)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),N===null){let Y="webgl2";if(N=nt(Y,T),N===null)throw nt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Re,Je,We,et,Ke,I,S,re,fe,ve,pe,Xe,we,De,lt,_e,ze,ct,at,Fe,mt,de,Ve,D;function Te(){Re=new wy(N),Re.init(),de=new n_(N,Re),Je=new yy(N,Re,e,de),We=new Qx(N),Je.reverseDepthBuffer&&We.buffers.depth.setReversed(!0),et=new Ty(N),Ke=new zx,I=new t_(N,Re,We,Ke,Je,de,et),S=new _y(b),re=new Sy(b),fe=new Ug(N),Ve=new gy(N,fe),ve=new Ey(N,fe,et,Ve),pe=new Ry(N,ve,fe,et),at=new Cy(N,Je,I),_e=new xy(Ke),Xe=new kx(b,S,re,Re,Je,Ve,_e),we=new a_(b,Ke),De=new Hx,lt=new $x(Re),ct=new my(b,S,re,We,pe,d,l),ze=new Jx(b,pe,Je),D=new l_(N,et,Je,We),Fe=new vy(N,Re,et),mt=new Ay(N,Re,et),et.programs=Xe.programs,b.capabilities=Je,b.extensions=Re,b.properties=Ke,b.renderLists=De,b.shadowMap=ze,b.state=We,b.info=et}Te();let ee=new tu(b,N);this.xr=ee,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=Re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(T){T!==void 0&&(te=T,this.setSize(K,G,!1))},this.getSize=function(T){return T.set(K,G)},this.setSize=function(T,Y,se=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=T,G=Y,t.width=Math.floor(T*te),t.height=Math.floor(Y*te),se===!0&&(t.style.width=T+"px",t.style.height=Y+"px"),this.setViewport(0,0,T,Y)},this.getDrawingBufferSize=function(T){return T.set(K*te,G*te).floor()},this.setDrawingBufferSize=function(T,Y,se){K=T,G=Y,te=se,t.width=Math.floor(T*se),t.height=Math.floor(Y*se),this.setViewport(0,0,T,Y)},this.getCurrentViewport=function(T){return T.copy(_)},this.getViewport=function(T){return T.copy(Me)},this.setViewport=function(T,Y,se,oe){T.isVector4?Me.set(T.x,T.y,T.z,T.w):Me.set(T,Y,se,oe),We.viewport(_.copy(Me).multiplyScalar(te).round())},this.getScissor=function(T){return T.copy(X)},this.setScissor=function(T,Y,se,oe){T.isVector4?X.set(T.x,T.y,T.z,T.w):X.set(T,Y,se,oe),We.scissor(M.copy(X).multiplyScalar(te).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(T){We.setScissorTest(le=T)},this.setOpaqueSort=function(T){ie=T},this.setTransparentSort=function(T){Ae=T},this.getClearColor=function(T){return T.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(T=!0,Y=!0,se=!0){let oe=0;if(T){let J=!1;if(R!==null){let Ie=R.texture.format;J=Ie===bu||Ie===Mu||Ie===_u}if(J){let Ie=R.texture.type,Ge=Ie===Oi||Ie===Ur||Ie===co||Ie===ys||Ie===yu||Ie===xu,je=ct.getClearColor(),Qe=ct.getClearAlpha(),ut=je.r,ft=je.g,rt=je.b;Ge?(f[0]=ut,f[1]=ft,f[2]=rt,f[3]=Qe,N.clearBufferuiv(N.COLOR,0,f)):(g[0]=ut,g[1]=ft,g[2]=rt,g[3]=Qe,N.clearBufferiv(N.COLOR,0,g))}else oe|=N.COLOR_BUFFER_BIT}Y&&(oe|=N.DEPTH_BUFFER_BIT,N.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),se&&(oe|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),De.dispose(),lt.dispose(),Ke.dispose(),S.dispose(),re.dispose(),pe.dispose(),Ve.dispose(),D.dispose(),Xe.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",dn),ee.removeEventListener("sessionend",fi),Zn.stop()};function ae(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=et.autoReset,Y=ze.enabled,se=ze.autoUpdate,oe=ze.needsUpdate,J=ze.type;Te(),et.autoReset=T,ze.enabled=Y,ze.autoUpdate=se,ze.needsUpdate=oe,ze.type=J}function Ne(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function dt(T){let Y=T.target;Y.removeEventListener("dispose",dt),Bt(Y)}function Bt(T){Gt(T),Ke.remove(T)}function Gt(T){let Y=Ke.get(T).programs;Y!==void 0&&(Y.forEach(function(se){Xe.releaseProgram(se)}),T.isShaderMaterial&&Xe.releaseShaderCache(T))}this.renderBufferDirect=function(T,Y,se,oe,J,Ie){Y===null&&(Y=He);let Ge=J.isMesh&&J.matrixWorld.determinant()<0,je=nl(T,Y,se,oe,J);We.setMaterial(oe,Ge);let Qe=se.index,ut=1;if(oe.wireframe===!0){if(Qe=ve.getWireframeAttribute(se),Qe===void 0)return;ut=2}let ft=se.drawRange,rt=se.attributes.position,Et=ft.start*ut,zt=(ft.start+ft.count)*ut;Ie!==null&&(Et=Math.max(Et,Ie.start*ut),zt=Math.min(zt,(Ie.start+Ie.count)*ut)),Qe!==null?(Et=Math.max(Et,0),zt=Math.min(zt,Qe.count)):rt!=null&&(Et=Math.max(Et,0),zt=Math.min(zt,rt.count));let Ht=zt-Et;if(Ht<0||Ht===1/0)return;Ve.setup(J,oe,je,se,Qe);let In,Ct=Fe;if(Qe!==null&&(In=fe.get(Qe),Ct=mt,Ct.setIndex(In)),J.isMesh)oe.wireframe===!0?(We.setLineWidth(oe.wireframeLinewidth*Pe()),Ct.setMode(N.LINES)):Ct.setMode(N.TRIANGLES);else if(J.isLine){let Ye=oe.linewidth;Ye===void 0&&(Ye=1),We.setLineWidth(Ye*Pe()),J.isLineSegments?Ct.setMode(N.LINES):J.isLineLoop?Ct.setMode(N.LINE_LOOP):Ct.setMode(N.LINE_STRIP)}else J.isPoints?Ct.setMode(N.POINTS):J.isSprite&&Ct.setMode(N.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ct.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))Ct.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ye=J._multiDrawStarts,an=J._multiDrawCounts,At=J._multiDrawCount,wn=Qe?fe.get(Qe).bytesPerElement:1,Wi=Ke.get(oe).currentProgram.getUniforms();for(let vn=0;vn<At;vn++)Wi.setValue(N,"_gl_DrawID",vn),Ct.render(Ye[vn]/wn,an[vn])}else if(J.isInstancedMesh)Ct.renderInstances(Et,Ht,J.count);else if(se.isInstancedBufferGeometry){let Ye=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,an=Math.min(se.instanceCount,Ye);Ct.renderInstances(Et,Ht,an)}else Ct.render(Et,Ht)};function Mt(T,Y,se){T.transparent===!0&&T.side===Dn&&T.forceSinglePass===!1?(T.side=Tn,T.needsUpdate=!0,gr(T,Y,se),T.side=ar,T.needsUpdate=!0,gr(T,Y,se),T.side=Dn):gr(T,Y,se)}this.compile=function(T,Y,se=null){se===null&&(se=T),p=lt.get(se),p.init(Y),w.push(p),se.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),T!==se&&T.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let oe=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ie=J.material;if(Ie)if(Array.isArray(Ie))for(let Ge=0;Ge<Ie.length;Ge++){let je=Ie[Ge];Mt(je,se,J),oe.add(je)}else Mt(Ie,se,J),oe.add(Ie)}),w.pop(),p=null,oe},this.compileAsync=function(T,Y,se=null){let oe=this.compile(T,Y,se);return new Promise(J=>{function Ie(){if(oe.forEach(function(Ge){Ke.get(Ge).currentProgram.isReady()&&oe.delete(Ge)}),oe.size===0){J(T);return}setTimeout(Ie,10)}Re.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Jt=null;function Sn(T){Jt&&Jt(T)}function dn(){Zn.stop()}function fi(){Zn.start()}let Zn=new $d;Zn.setAnimationLoop(Sn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(T){Jt=T,ee.setAnimationLoop(T),T===null?Zn.stop():Zn.start()},ee.addEventListener("sessionstart",dn),ee.addEventListener("sessionend",fi),this.render=function(T,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(Y),Y=ee.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,Y,R),p=lt.get(T,w.length),p.init(Y),w.push(p),ye.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ue.setFromProjectionMatrix(ye),ne=this.localClippingEnabled,W=_e.init(this.clippingPlanes,ne),x=De.get(T,m.length),x.init(),m.push(x),ee.enabled===!0&&ee.isPresenting===!0){let Ie=b.xr.getDepthSensingMesh();Ie!==null&&Xr(Ie,Y,-1/0,b.sortObjects)}Xr(T,Y,0,b.sortObjects),x.finish(),b.sortObjects===!0&&x.sort(ie,Ae),it=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,it&&ct.addToRenderList(x,T),this.info.render.frame++,W===!0&&_e.beginShadows();let se=p.state.shadowsArray;ze.render(se,T,Y),W===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=x.opaque,J=x.transmissive;if(p.setupLights(),Y.isArrayCamera){let Ie=Y.cameras;if(J.length>0)for(let Ge=0,je=Ie.length;Ge<je;Ge++){let Qe=Ie[Ge];mr(oe,J,T,Qe)}it&&ct.render(T);for(let Ge=0,je=Ie.length;Ge<je;Ge++){let Qe=Ie[Ge];wo(x,T,Qe,Qe.viewport)}}else J.length>0&&mr(oe,J,T,Y),it&&ct.render(T),wo(x,T,Y);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(b,T,Y),Ve.resetDefaultState(),F=-1,j=null,w.pop(),w.length>0?(p=w[w.length-1],W===!0&&_e.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Xr(T,Y,se,oe){if(T.visible===!1)return;if(T.layers.test(Y.layers)){if(T.isGroup)se=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Y);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ue.intersectsSprite(T)){oe&&Ee.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ye);let Ge=pe.update(T),je=T.material;je.visible&&x.push(T,Ge,je,se,Ee.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ue.intersectsObject(T))){let Ge=pe.update(T),je=T.material;if(oe&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ee.copy(T.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),Ee.copy(Ge.boundingSphere.center)),Ee.applyMatrix4(T.matrixWorld).applyMatrix4(ye)),Array.isArray(je)){let Qe=Ge.groups;for(let ut=0,ft=Qe.length;ut<ft;ut++){let rt=Qe[ut],Et=je[rt.materialIndex];Et&&Et.visible&&x.push(T,Ge,Et,se,Ee.z,rt)}}else je.visible&&x.push(T,Ge,je,se,Ee.z,null)}}let Ie=T.children;for(let Ge=0,je=Ie.length;Ge<je;Ge++)Xr(Ie[Ge],Y,se,oe)}function wo(T,Y,se,oe){let J=T.opaque,Ie=T.transmissive,Ge=T.transparent;p.setupLightsView(se),W===!0&&_e.setGlobalState(b.clippingPlanes,se),oe&&We.viewport(_.copy(oe)),J.length>0&&Si(J,Y,se),Ie.length>0&&Si(Ie,Y,se),Ge.length>0&&Si(Ge,Y,se),We.buffers.depth.setTest(!0),We.buffers.depth.setMask(!0),We.buffers.color.setMask(!0),We.setPolygonOffset(!1)}function mr(T,Y,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new Bi(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?yo:Oi,minFilter:Dr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));let Ie=p.state.transmissionRenderTarget[oe.id],Ge=oe.viewport||_;Ie.setSize(Ge.z,Ge.w);let je=b.getRenderTarget();b.setRenderTarget(Ie),b.getClearColor(z),H=b.getClearAlpha(),H<1&&b.setClearColor(16777215,.5),b.clear(),it&&ct.render(se);let Qe=b.toneMapping;b.toneMapping=or;let ut=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),W===!0&&_e.setGlobalState(b.clippingPlanes,oe),Si(T,se,oe),I.updateMultisampleRenderTarget(Ie),I.updateRenderTargetMipmap(Ie),Re.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let rt=0,Et=Y.length;rt<Et;rt++){let zt=Y[rt],Ht=zt.object,In=zt.geometry,Ct=zt.material,Ye=zt.group;if(Ct.side===Dn&&Ht.layers.test(oe.layers)){let an=Ct.side;Ct.side=Tn,Ct.needsUpdate=!0,zs(Ht,se,oe,In,Ct,Ye),Ct.side=an,Ct.needsUpdate=!0,ft=!0}}ft===!0&&(I.updateMultisampleRenderTarget(Ie),I.updateRenderTargetMipmap(Ie))}b.setRenderTarget(je),b.setClearColor(z,H),ut!==void 0&&(oe.viewport=ut),b.toneMapping=Qe}function Si(T,Y,se){let oe=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,Ie=T.length;J<Ie;J++){let Ge=T[J],je=Ge.object,Qe=Ge.geometry,ut=oe===null?Ge.material:oe,ft=Ge.group;je.layers.test(se.layers)&&zs(je,Y,se,Qe,ut,ft)}}function zs(T,Y,se,oe,J,Ie){T.onBeforeRender(b,Y,se,oe,J,Ie),T.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(b,Y,se,oe,T,Ie),J.transparent===!0&&J.side===Dn&&J.forceSinglePass===!1?(J.side=Tn,J.needsUpdate=!0,b.renderBufferDirect(se,Y,oe,J,T,Ie),J.side=ar,J.needsUpdate=!0,b.renderBufferDirect(se,Y,oe,J,T,Ie),J.side=Dn):b.renderBufferDirect(se,Y,oe,J,T,Ie),T.onAfterRender(b,Y,se,oe,J,Ie)}function gr(T,Y,se){Y.isScene!==!0&&(Y=He);let oe=Ke.get(T),J=p.state.lights,Ie=p.state.shadowsArray,Ge=J.state.version,je=Xe.getParameters(T,J.state,Ie,Y,se),Qe=Xe.getProgramCacheKey(je),ut=oe.programs;oe.environment=T.isMeshStandardMaterial?Y.environment:null,oe.fog=Y.fog,oe.envMap=(T.isMeshStandardMaterial?re:S).get(T.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&T.envMap===null?Y.environmentRotation:T.envMapRotation,ut===void 0&&(T.addEventListener("dispose",dt),ut=new Map,oe.programs=ut);let ft=ut.get(Qe);if(ft!==void 0){if(oe.currentProgram===ft&&oe.lightsStateVersion===Ge)return Eo(T,je),ft}else je.uniforms=Xe.getUniforms(T),T.onBeforeCompile(je,b),ft=Xe.acquireProgram(je,Qe),ut.set(Qe,ft),oe.uniforms=je.uniforms;let rt=oe.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(rt.clippingPlanes=_e.uniform),Eo(T,je),oe.needsLights=rl(T),oe.lightsStateVersion=Ge,oe.needsLights&&(rt.ambientLightColor.value=J.state.ambient,rt.lightProbe.value=J.state.probe,rt.directionalLights.value=J.state.directional,rt.directionalLightShadows.value=J.state.directionalShadow,rt.spotLights.value=J.state.spot,rt.spotLightShadows.value=J.state.spotShadow,rt.rectAreaLights.value=J.state.rectArea,rt.ltc_1.value=J.state.rectAreaLTC1,rt.ltc_2.value=J.state.rectAreaLTC2,rt.pointLights.value=J.state.point,rt.pointLightShadows.value=J.state.pointShadow,rt.hemisphereLights.value=J.state.hemi,rt.directionalShadowMap.value=J.state.directionalShadowMap,rt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,rt.spotShadowMap.value=J.state.spotShadowMap,rt.spotLightMatrix.value=J.state.spotLightMatrix,rt.spotLightMap.value=J.state.spotLightMap,rt.pointShadowMap.value=J.state.pointShadowMap,rt.pointShadowMatrix.value=J.state.pointShadowMatrix),oe.currentProgram=ft,oe.uniformsList=null,ft}function Gi(T){if(T.uniformsList===null){let Y=T.currentProgram.getUniforms();T.uniformsList=ps.seqWithValue(Y.seq,T.uniforms)}return T.uniformsList}function Eo(T,Y){let se=Ke.get(T);se.outputColorSpace=Y.outputColorSpace,se.batching=Y.batching,se.batchingColor=Y.batchingColor,se.instancing=Y.instancing,se.instancingColor=Y.instancingColor,se.instancingMorph=Y.instancingMorph,se.skinning=Y.skinning,se.morphTargets=Y.morphTargets,se.morphNormals=Y.morphNormals,se.morphColors=Y.morphColors,se.morphTargetsCount=Y.morphTargetsCount,se.numClippingPlanes=Y.numClippingPlanes,se.numIntersection=Y.numClipIntersection,se.vertexAlphas=Y.vertexAlphas,se.vertexTangents=Y.vertexTangents,se.toneMapping=Y.toneMapping}function nl(T,Y,se,oe,J){Y.isScene!==!0&&(Y=He),I.resetTextureUnits();let Ie=Y.fog,Ge=oe.isMeshStandardMaterial?Y.environment:null,je=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:hr,Qe=(oe.isMeshStandardMaterial?re:S).get(oe.envMap||Ge),ut=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ft=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),rt=!!se.morphAttributes.position,Et=!!se.morphAttributes.normal,zt=!!se.morphAttributes.color,Ht=or;oe.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ht=b.toneMapping);let In=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Ct=In!==void 0?In.length:0,Ye=Ke.get(oe),an=p.state.lights;if(W===!0&&(ne===!0||T!==j)){let Un=T===j&&oe.id===F;_e.setState(oe,T,Un)}let At=!1;oe.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==an.state.version||Ye.outputColorSpace!==je||J.isBatchedMesh&&Ye.batching===!1||!J.isBatchedMesh&&Ye.batching===!0||J.isBatchedMesh&&Ye.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ye.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ye.instancing===!1||!J.isInstancedMesh&&Ye.instancing===!0||J.isSkinnedMesh&&Ye.skinning===!1||!J.isSkinnedMesh&&Ye.skinning===!0||J.isInstancedMesh&&Ye.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ye.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ye.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ye.instancingMorph===!1&&J.morphTexture!==null||Ye.envMap!==Qe||oe.fog===!0&&Ye.fog!==Ie||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==_e.numPlanes||Ye.numIntersection!==_e.numIntersection)||Ye.vertexAlphas!==ut||Ye.vertexTangents!==ft||Ye.morphTargets!==rt||Ye.morphNormals!==Et||Ye.morphColors!==zt||Ye.toneMapping!==Ht||Ye.morphTargetsCount!==Ct)&&(At=!0):(At=!0,Ye.__version=oe.version);let wn=Ye.currentProgram;At===!0&&(wn=gr(oe,Y,J));let Wi=!1,vn=!1,Vs=!1,Kt=wn.getUniforms(),pi=Ye.uniforms;if(We.useProgram(wn.program)&&(Wi=!0,vn=!0,Vs=!0),oe.id!==F&&(F=oe.id,vn=!0),Wi||j!==T){Je.reverseDepthBuffer?(me.copy(T.projectionMatrix),fg(me),pg(me),Kt.setValue(N,"projectionMatrix",me)):Kt.setValue(N,"projectionMatrix",T.projectionMatrix),Kt.setValue(N,"viewMatrix",T.matrixWorldInverse);let Un=Kt.map.cameraPosition;Un!==void 0&&Un.setValue(N,Oe.setFromMatrixPosition(T.matrixWorld)),Je.logarithmicDepthBuffer&&Kt.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Kt.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,vn=!0,Vs=!0)}if(J.isSkinnedMesh){Kt.setOptional(N,J,"bindMatrix"),Kt.setOptional(N,J,"bindMatrixInverse");let Un=J.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),Kt.setValue(N,"boneTexture",Un.boneTexture,I))}J.isBatchedMesh&&(Kt.setOptional(N,J,"batchingTexture"),Kt.setValue(N,"batchingTexture",J._matricesTexture,I),Kt.setOptional(N,J,"batchingIdTexture"),Kt.setValue(N,"batchingIdTexture",J._indirectTexture,I),Kt.setOptional(N,J,"batchingColorTexture"),J._colorsTexture!==null&&Kt.setValue(N,"batchingColorTexture",J._colorsTexture,I));let vr=se.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&at.update(J,se,wn),(vn||Ye.receiveShadow!==J.receiveShadow)&&(Ye.receiveShadow=J.receiveShadow,Kt.setValue(N,"receiveShadow",J.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(pi.envMap.value=Qe,pi.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&Y.environment!==null&&(pi.envMapIntensity.value=Y.environmentIntensity),vn&&(Kt.setValue(N,"toneMappingExposure",b.toneMappingExposure),Ye.needsLights&&il(pi,Vs),Ie&&oe.fog===!0&&we.refreshFogUniforms(pi,Ie),we.refreshMaterialUniforms(pi,oe,te,G,p.state.transmissionRenderTarget[T.id]),ps.upload(N,Gi(Ye),pi,I)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(ps.upload(N,Gi(Ye),pi,I),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Kt.setValue(N,"center",J.center),Kt.setValue(N,"modelViewMatrix",J.modelViewMatrix),Kt.setValue(N,"normalMatrix",J.normalMatrix),Kt.setValue(N,"modelMatrix",J.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let Un=oe.uniformsGroups;for(let qr=0,sl=Un.length;qr<sl;qr++){let Ao=Un[qr];D.update(Ao,wn),D.bind(Ao,wn)}}return wn}function il(T,Y){T.ambientLightColor.needsUpdate=Y,T.lightProbe.needsUpdate=Y,T.directionalLights.needsUpdate=Y,T.directionalLightShadows.needsUpdate=Y,T.pointLights.needsUpdate=Y,T.pointLightShadows.needsUpdate=Y,T.spotLights.needsUpdate=Y,T.spotLightShadows.needsUpdate=Y,T.rectAreaLights.needsUpdate=Y,T.hemisphereLights.needsUpdate=Y}function rl(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,Y,se){Ke.get(T.texture).__webglTexture=Y,Ke.get(T.depthTexture).__webglTexture=se;let oe=Ke.get(T);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||Re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,Y){let se=Ke.get(T);se.__webglFramebuffer=Y,se.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(T,Y=0,se=0){R=T,U=Y,C=se;let oe=!0,J=null,Ie=!1,Ge=!1;if(T){let Qe=Ke.get(T);if(Qe.__useDefaultFramebuffer!==void 0)We.bindFramebuffer(N.FRAMEBUFFER,null),oe=!1;else if(Qe.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Qe.__hasExternalTextures)I.rebindTextures(T,Ke.get(T.texture).__webglTexture,Ke.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let rt=T.depthTexture;if(Qe.__boundDepthTexture!==rt){if(rt!==null&&Ke.has(rt)&&(T.width!==rt.image.width||T.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let ut=T.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Ge=!0);let ft=Ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ft[Y])?J=ft[Y][se]:J=ft[Y],Ie=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?J=Ke.get(T).__webglMultisampledFramebuffer:Array.isArray(ft)?J=ft[se]:J=ft,_.copy(T.viewport),M.copy(T.scissor),k=T.scissorTest}else _.copy(Me).multiplyScalar(te).floor(),M.copy(X).multiplyScalar(te).floor(),k=le;if(We.bindFramebuffer(N.FRAMEBUFFER,J)&&oe&&We.drawBuffers(T,J),We.viewport(_),We.scissor(M),We.setScissorTest(k),Ie){let Qe=Ke.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Qe.__webglTexture,se)}else if(Ge){let Qe=Ke.get(T.texture),ut=Y||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qe.__webglTexture,se||0,ut)}F=-1},this.readRenderTargetPixels=function(T,Y,se,oe,J,Ie,Ge){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ge!==void 0&&(je=je[Ge]),je){We.bindFramebuffer(N.FRAMEBUFFER,je);try{let Qe=T.texture,ut=Qe.format,ft=Qe.type;if(!Je.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=T.width-oe&&se>=0&&se<=T.height-J&&N.readPixels(Y,se,oe,J,de.convert(ut),de.convert(ft),Ie)}finally{let Qe=R!==null?Ke.get(R).__webglFramebuffer:null;We.bindFramebuffer(N.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(T,Y,se,oe,J,Ie,Ge){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ge!==void 0&&(je=je[Ge]),je){let Qe=T.texture,ut=Qe.format,ft=Qe.type;if(!Je.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=T.width-oe&&se>=0&&se<=T.height-J){We.bindFramebuffer(N.FRAMEBUFFER,je);let rt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,rt),N.bufferData(N.PIXEL_PACK_BUFFER,Ie.byteLength,N.STREAM_READ),N.readPixels(Y,se,oe,J,de.convert(ut),de.convert(ft),0);let Et=R!==null?Ke.get(R).__webglFramebuffer:null;We.bindFramebuffer(N.FRAMEBUFFER,Et);let zt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await dg(N,zt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,rt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ie),N.deleteBuffer(rt),N.deleteSync(zt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,Y=null,se=0){T.isTexture!==!0&&(ma("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1]);let oe=Math.pow(2,-se),J=Math.floor(T.image.width*oe),Ie=Math.floor(T.image.height*oe),Ge=Y!==null?Y.x:0,je=Y!==null?Y.y:0;I.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,se,0,0,Ge,je,J,Ie),We.unbindTexture()},this.copyTextureToTexture=function(T,Y,se=null,oe=null,J=0){T.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,T=arguments[1],Y=arguments[2],J=arguments[3]||0,se=null);let Ie,Ge,je,Qe,ut,ft;se!==null?(Ie=se.max.x-se.min.x,Ge=se.max.y-se.min.y,je=se.min.x,Qe=se.min.y):(Ie=T.image.width,Ge=T.image.height,je=0,Qe=0),oe!==null?(ut=oe.x,ft=oe.y):(ut=0,ft=0);let rt=de.convert(Y.format),Et=de.convert(Y.type);I.setTexture2D(Y,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);let zt=N.getParameter(N.UNPACK_ROW_LENGTH),Ht=N.getParameter(N.UNPACK_IMAGE_HEIGHT),In=N.getParameter(N.UNPACK_SKIP_PIXELS),Ct=N.getParameter(N.UNPACK_SKIP_ROWS),Ye=N.getParameter(N.UNPACK_SKIP_IMAGES),an=T.isCompressedTexture?T.mipmaps[J]:T.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,an.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,an.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,je),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qe),T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,J,ut,ft,Ie,Ge,rt,Et,an.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,J,ut,ft,an.width,an.height,rt,an.data):N.texSubImage2D(N.TEXTURE_2D,J,ut,ft,Ie,Ge,rt,Et,an),N.pixelStorei(N.UNPACK_ROW_LENGTH,zt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ht),N.pixelStorei(N.UNPACK_SKIP_PIXELS,In),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ct),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ye),J===0&&Y.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),We.unbindTexture()},this.copyTextureToTexture3D=function(T,Y,se=null,oe=null,J=0){T.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,oe=arguments[1]||null,T=arguments[2],Y=arguments[3],J=arguments[4]||0);let Ie,Ge,je,Qe,ut,ft,rt,Et,zt,Ht=T.isCompressedTexture?T.mipmaps[J]:T.image;se!==null?(Ie=se.max.x-se.min.x,Ge=se.max.y-se.min.y,je=se.max.z-se.min.z,Qe=se.min.x,ut=se.min.y,ft=se.min.z):(Ie=Ht.width,Ge=Ht.height,je=Ht.depth,Qe=0,ut=0,ft=0),oe!==null?(rt=oe.x,Et=oe.y,zt=oe.z):(rt=0,Et=0,zt=0);let In=de.convert(Y.format),Ct=de.convert(Y.type),Ye;if(Y.isData3DTexture)I.setTexture3D(Y,0),Ye=N.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)I.setTexture2DArray(Y,0),Ye=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);let an=N.getParameter(N.UNPACK_ROW_LENGTH),At=N.getParameter(N.UNPACK_IMAGE_HEIGHT),wn=N.getParameter(N.UNPACK_SKIP_PIXELS),Wi=N.getParameter(N.UNPACK_SKIP_ROWS),vn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ht.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ht.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qe),N.pixelStorei(N.UNPACK_SKIP_ROWS,ut),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ft),T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Ye,J,rt,Et,zt,Ie,Ge,je,In,Ct,Ht.data):Y.isCompressedArrayTexture?N.compressedTexSubImage3D(Ye,J,rt,Et,zt,Ie,Ge,je,In,Ht.data):N.texSubImage3D(Ye,J,rt,Et,zt,Ie,Ge,je,In,Ct,Ht),N.pixelStorei(N.UNPACK_ROW_LENGTH,an),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,At),N.pixelStorei(N.UNPACK_SKIP_PIXELS,wn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Wi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,vn),J===0&&Y.generateMipmaps&&N.generateMipmap(Ye),We.unbindTexture()},this.initRenderTarget=function(T){Ke.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),We.unbindTexture()},this.resetState=function(){U=0,C=0,R=null,We.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Su?"display-p3":"srgb",t.unpackColorSpace=Ft.workingColorSpace===ka?"display-p3":"srgb"}};var Es=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var As=class extends ur{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pa=new q,Ia=new q,Md=new Xt,so=new uo,oa=new _s,Zl=new q,bd=new q,po=class extends Cn{constructor(e=new Rn,t=new As){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Pa.fromBufferAttribute(t,r-1),Ia.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Pa.distanceTo(Ia);e.setAttribute("lineDistance",new on(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),oa.radius+=s,e.ray.intersectsSphere(oa)===!1)return;Md.copy(r).invert(),so.copy(e.ray).applyMatrix4(Md);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){let m=u.getX(x),w=u.getX(x+1),b=aa(this,e,so,l,m,w);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(g-1),p=u.getX(f),m=aa(this,e,so,l,x,p);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){let m=aa(this,e,so,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=aa(this,e,so,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function aa(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Pa.fromBufferAttribute(o,r),Ia.fromBufferAttribute(o,s),t.distanceSqToSegment(Pa,Ia,Zl,bd)>n)return;Zl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zl);if(!(l<e.near||l>e.far))return{distance:l,point:bd.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Sd=new q,wd=new q,nu=class extends po{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Sd.fromBufferAttribute(t,r),wd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Sd.distanceTo(wd);e.setAttribute("lineDistance",new on(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var mo=class extends $n{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var La=class i extends Rn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new q,d=new q,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let w=[],b=m/n,E=0;m===0&&o===0?E=.5/t:m===n&&l===Math.PI&&(E=-.5/t);for(let U=0;U<=t;U++){let C=U/t;h.x=-e*Math.cos(r+C*s)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(r+C*s)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(C+E,1-b),w.push(c++)}u.push(w)}for(let m=0;m<n;m++)for(let w=0;w<t;w++){let b=u[m][w+1],E=u[m][w],U=u[m+1][w],C=u[m+1][w+1];(m!==0||o>0)&&f.push(b,E,C),(m!==n-1||l<Math.PI)&&f.push(E,U,C)}this.setIndex(f),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(x,3)),this.setAttribute("uv",new on(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fr=class extends ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gd,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function la(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function c_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},iu=class extends Ts{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:s=e,a=2*t-n;break;case Ih:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:o=e,l=2*n-t;break;case Ih:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,w=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-f)*p+(1.5+f)*x+.5*g,E=f*p-f*x;for(let U=0;U!==a;++U)s[U]=m*o[u+U]+w*o[c+U]+b*o[l+U]+E*o[h+U];return s}},ru=class extends Ts{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},su=class extends Ts{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ui=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new iu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ga:t=this.InterpolantFactoryMethodDiscrete;break;case Bc:t=this.InterpolantFactoryMethodLinear;break;case _l:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return Bc;case this.InterpolantFactoryMethodSmooth:return _l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&c_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_l,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Bc;var Or=class extends ui{constructor(e,t,n){super(e,t,n)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=ga;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends ui{};ou.prototype.ValueTypeName="color";var au=class extends ui{};au.prototype.ValueTypeName="number";var lu=class extends Ts{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)cr.slerpFlat(s,0,o,c-a,o,c,l);return s}},Da=class extends ui{InterpolantFactoryMethodLinear(e){return new lu(this.times,this.values,this.getValueSize(),e)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends ui{constructor(e,t,n){super(e,t,n)}};Br.prototype.ValueTypeName="string";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=ga;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends ui{};cu.prototype.ValueTypeName="vector";var uu=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},u_=new uu,hu=class{constructor(e){this.manager=e!==void 0?e:u_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hu.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=class extends Cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends go{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jl=new Xt,Ed=new q,Ad=new q,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),Ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ad),t.updateMatrixWorld(),Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Td=new Xt,oo=new q,Kl=new q,du=class extends Na{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new Vt(2,1,1,1),new Vt(0,1,1,1),new Vt(3,1,1,1),new Vt(1,1,1,1),new Vt(3,0,1,1),new Vt(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),oo.setFromMatrixPosition(e.matrixWorld),n.position.copy(oo),Kl.copy(n.position),Kl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Kl),n.updateMatrixWorld(),r.makeTranslation(-oo.x,-oo.y,-oo.z),Td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Td)}},Fa=class extends go{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new du}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fu=class extends Na{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new fu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Eu="\\[\\]\\.:\\/",h_=new RegExp("["+Eu+"]","g"),Au="[^"+Eu+"]",d_="[^"+Eu.replace("\\.","")+"]",f_=/((?:WC+[\/:])*)/.source.replace("WC",Au),p_=/(WCOD+)?/.source.replace("WCOD",d_),m_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),g_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),v_=new RegExp("^"+f_+p_+m_+g_+"$"),y_=["material","materials","bones","map"],pu=class{constructor(e,t,n){let r=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h_,"")}static parseTrackName(e){let t=v_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);y_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=pu;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vM=new Float32Array(1);var Cd=new Xt,Cs=class{constructor(e,t,n=0,r=1/0){this.ray=new uo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cd),this}intersectObject(e,t=!0,n=[]){return mu(e,this,n,t),n.sort(Rd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)mu(e[r],this,n,t);return n.sort(Rd),n}};function Rd(i,e){return i.distance-e.distance}function mu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)mu(s[o],e,t,!0)}}var ca=new ei,Oa=class extends nu{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Rn;s.setIndex(new _n(n,1)),s.setAttribute("position",new _n(r,3)),super(s,new As({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&ca.setFromObject(this.object),ca.isEmpty())return;let t=ca.min,n=ca.max,r=this.geometry.attributes.position,s=r.array;s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=t.x,s[4]=n.y,s[5]=n.z,s[6]=t.x,s[7]=t.y,s[8]=n.z,s[9]=n.x,s[10]=t.y,s[11]=n.z,s[12]=n.x,s[13]=n.y,s[14]=t.z,s[15]=t.x,s[16]=n.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=n.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Ps=(i,e,t)=>$r(i,e,Object.entries(t)),kr=Math.PI/180,Is=i=>+i.toFixed(3),x_=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),zr=(i,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+i+'mm" height="'+e+'mm" viewBox="0 0 '+i+" "+e+'">'+t+"</svg>";function Tu(){let i=ot("date"),e=Date.parse(ot("fromDay")),t=Date.parse(ot("toDay"));if(ot("period")==="day")return[i];if(ot("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(n,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(n,r)=>i.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function __(i,e,t,n){let[r,s,o]=i.local,a=s*s+o*o;if(a<1e-8||i.alt<=0||s<=0)return null;let l=(n*o+Math.sqrt(Math.max(0,n*n*o*o+a*(e*e-n*n))))/a;return[t-r*l,Math.atan2(n-o*l,s*l)/kr]}function M_({m:i,times:e,position:t,mode:n}){let r=Math.max(Rt("radius"),Math.ceil(i.radius+3)),s=Rt("margin"),o=[],a=n==="calendar"?[720]:e;for(let h of Tu())for(let d of a){let f=t(d,Lt(h));for(let g of[-1,1])for(let x=-6;x<=6;x++){let p=__(f,r,g*(i.cols*i.axial/2),x/6*i.rows*i.pitch/2);p&&o.push(p)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let l=Math.min(354,Math.ceil(o.reduce((h,d)=>Math.max(h,Math.abs(d[1])*2),15)+2*s/r/kr)),c=Array.from({length:41},(h,d)=>{let f=(d/40-.5)*l,g=o.filter(m=>Math.abs(f-m[1])<l/40+8+s/r/kr);g.length||(g=[o.reduce((m,w)=>Math.abs(m[1]-f)<Math.abs(w[1]-f)?m:w)]);let x=g.reduce((m,w)=>Math.min(m,w[0]),1/0)-s,p=g.reduce((m,w)=>Math.max(m,w[0]),-1/0)+s;return[Is((x+p)/2),Is(Math.max(i.length*.55,p-x))]}),u=Math.max(...c.map(([h,d])=>2*Math.abs(h)+d));if(u>Rt("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");ge("radius").value=r,ge("aperture").value=l;for(let h of["rx","ry","rz","tilt"])ge(h).value=0;return["orbit","sella","petal","double"].includes(ot("receiver"))||(ge("receiver").value="orbit"),ge("envelope").value=JSON.stringify({rows:c,width:u}),o.length+" puntos \xB7 "+Tu().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function Cu(i,{position:e}){let t=i.width,n=i.height,r=ot("date").slice(0,4),s=ot("date"),o={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},a=(g,x,p)=>o.signature.push({x:g,y:x,t:p}),l=(g,x)=>{x.length>1&&o[g].push(x)};function c(g,x){let p=e(g,Lt(x));if(p.alt<=0)return null;let m=i.trace(new q,new q(...p.world).negate());return m?.face.materialIndex===0?[Is(m.uv.x*t),Is((1-m.uv.y)*n)]:null}function u(g,x){let p=[];for(let m of x)(!m||p.length&&Math.abs(p.at(-1)[1]-m[1])>n*.55)&&(l(g,p),p=[]),m&&p.push(m);l(g,p)}let h=Math.max(1,Rt("spacing"));if(ot("grid")==="polar"){for(let g=0;g<360;g+=30)l("grid",[[t/2,n/2],[t/2+Math.min(t,n)*.47*Math.cos(g*kr),n/2+Math.min(t,n)*.47*Math.sin(g*kr)]]);for(let g=h;g<Math.min(t,n)/2;g+=h)l("grid",Array.from({length:73},(x,p)=>[t/2+g*Math.cos(p*5*kr),n/2+g*Math.sin(p*5*kr)]))}else if(ot("grid")!=="off"){for(let g=h;g<t;g+=h)l("grid",[[g,0],[g,n]]);for(let g=h;g<n;g+=h)l("grid",[[0,g],[t,g]])}let d=Array.from({length:12},(g,x)=>r+"-"+String(x+1).padStart(2,"0")+"-21"),f=[r+"-12-21",r+"-03-20",r+"-06-21"];if(ot("lines")!=="off"){for(let g of ot("lines")==="monthly"?d:[s,...f])u("tracks",Array.from({length:73},(x,p)=>c(360+p*10,g)));for(let g=360;g<=1080;g+=Math.max(1,Rt("hourStep")))u("hours",Array.from({length:13},(x,p)=>c(g,new Date(Date.UTC(+r,5,21+p*15)).toISOString().slice(0,10)))),g%60===0&&ot("lines")==="monthly"&&u("analemmas",[...d,d[0]].map(x=>{let p=Ys(x,g,Rt("lon"),ot("zone")).match(/(\d\d):(\d\d)/);if(!p)return null;let m=60*+p[1]+ +p[2]-g;return m-=1440*Math.round(m/1440),c(g-m,x)}))}if(ot("border")!=="off")for(let g of ot("border")==="two"?[.6,1.2]:[.6])l("frame",[[g,g],[t-g,g],[t-g,n-g],[g,n-g],[g,g]]);return ot("importArt")&&(o.external=JSON.parse(ot("importArt")).map(g=>g.map(([x,p])=>[x*t,p*n]))),ot("legendText")&&a(Rt("tx"),Rt("ty"),ot("legendText")),ot("coords")==="yes"&&a(2,n-2,ot("lat")+"\xB0  "+ot("lon")+"\xB0  "+ot("elev")+" m"),{layers:o,w:t,h:n,stroke:Rt("stroke"),font:Rt("letterSize"),exclusion:Rt("reserve"),color:ot("inkColor")}}function _o(i,e,t){let{w:n,h:r,layers:s,color:o,font:a,stroke:l,exclusion:c}=i;if(!/^#[a-f0-9]{6}$/i.test(o)||![n,r,l,a,c].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+n+"V"+r+"H0Z M"+(n-c)/2+" 0h"+c+"v"+r+"h-"+c+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/n,e.canvas.height/r),e.beginPath(),e.rect(0,0,n,r),e.rect((n-c)/2,0,c,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=l,e.font=a+"px Georgia");for(let[h,d]of Object.entries(s))if(!(!/^[a-z]+$/.test(h)||t&&t!==h)){u+='<g id="'+h+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+l+'" fill="none">';for(let f of d){if(f.t!=null){if(![f.x,f.y].every(Number.isFinite))continue;e?.fillText(f.t,f.x,f.y),u+='<text x="'+f.x+'" y="'+f.y+'" font-size="'+a+'" font-family="Georgia" stroke="none" fill="'+o+'">'+x_(f.t)+"</text>";continue}let g="M"+f.map(x=>x.map(Is).join(" ")).join("L");e&&e.stroke(new Path2D(g)),u+='<path d="'+g+'"/>'}u+="</g>"}return e&&e.restore(),zr(n,r,u)}function ef(){for(let[i,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))ge("receiver").add(new Option(e,i));ge("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art">'+Ps("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+Jn("margin","Margen \xB7 mm",3,0,25)+Jn("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),ge("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+Ps("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+Ps("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+Ps("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+Ps("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+Ps("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+Jn("spacing","Paso \xB7 mm",5,1,50)+Jn("stroke","Trazo \xB7 mm",.12,.02,1)+Jn("letterSize","Texto \xB7 mm",2,.5,8)+Jn("reserve","Franja libre \xB7 mm",0,0,100)+Jn("tx","X \xB7 mm",2,0,600)+Jn("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function tf(i,e,t,n){ge("emptyLines").onclick=()=>{ge("importArt").value="",ge("applyArt").click()},ge("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),l=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!l||l.length!==4||!l.every(Number.isFinite)||l[2]<=0||l[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let c=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let h=u.localName==="line"?["x1","y1","x2","y2"].map(d=>u.getAttribute(d)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!h||/[^0-9ML., +\s-]/.test(h))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let d of h.split("M").filter(Boolean)){let f=d.trim().split(/[ ,L\s]+/).map(Number);if(f.length<4||f.length%2||!f.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");c.push(Array.from({length:f.length/2},(g,x)=>[(f[2*x]-l[0])/l[2],(f[2*x+1]-l[1])/l[3]]))}}if(!c.length)throw Error("No hay trayectorias lineales.");ge("importArt").value=JSON.stringify(c),ge("applyArt").click()}catch(o){ge("artInfo").textContent=o.message}finally{s.target.value=""}},ge("adapt").onclick=async()=>{let s=ge("adaptInfo");try{let o=M_(i());ge("art").value="",e(!1);let{m:a,viewer:l,times:c,position:u,mode:h}=i(),d=l.receiver,f=h==="calendar"?[720]:c,g=Tu(),x=ge("cover"),p=x.getContext("2d");x.hidden=!1,p.clearRect(0,0,480,180);let m=0,w=0;for(let[b,E]of g.entries()){if(l.receiver!==d)return;for(let[U,C]of f.entries()){let R=n(d,a,u(C,Lt(E)));p.fillStyle=R.open?R.hits===R.open?"#479f83":R.hits?"#d19a41":"#c55043":"#566465",p.fillRect(480*U/f.length,180*b/g.length,480/f.length-1,180/g.length-1),m+=R.open,w+=R.hits}s.textContent=o+" "+w+"/"+m+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=i().viewer.receiver;if(!s){ge("artInfo").textContent="Activa primero un receptor.";return}return Cu(s,i())}ge("applyArt").onclick=()=>{let s=r();s&&(ge("art").value=JSON.stringify(s),e(!1),ge("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},ge("clearArt").onclick=()=>{ge("art").value="",e(!1)},ge("svgArt").onclick=()=>{let s=r();s&&t("svg",_o(s),"inscripciones")}}function nf(i,e,t,n,r){let s=t.B+n.length+2+t.foot+30,o=t.H+n.radius+55,a=t.foot+15,l=n.radius+25,c=Is,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',h=(H,K,G,te)=>u+='<rect x="'+H+'" y="'+K+'" width="'+G+'" height="'+te+'"/>';h(a+t.B,l-n.radius*.58,n.length,n.radius),h(a-5,l+18,10,r),h(a-t.foot,l+t.H,2*t.foot,7),h(a-6,l-6,12,24),h(a+4,l-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+l+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(l+t.H+12)+"M6 "+l+"H"+(s-6)+'"/></g>';let d=(H,K,G)=>'<text x="'+H+'" y="'+K+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+G+"</text>";u+=d(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+d(a+t.B,l-n.radius*.58-3,"L "+c(n.length)+" \xD7 R "+n.radius)+d(a+8,l+18,"Eje \xD84 \xB7 Z")+d(a+8,l+20+r/2,"\xD810 \xD7 "+r)+d(a-t.foot,l+t.H+13,"\xD8"+c(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let f={"planos/alzado.svg":zr(s,o,u)};if(!i)return f;f["receptor/completo.svg"]=_o(e);for(let H of Object.keys(e.layers))f["receptor/"+H+".svg"]=_o(e,null,H);let{o:g,width:x,height:p}=i,m=["orbit","petal","double"].includes(g.kind),w=Array.from({length:121},(H,K)=>m?i.section(K/120):[0,x]),b=Math.min(...w.map(([H,K])=>H-K/2)),E=Math.max(...w.map(([H,K])=>H+K/2));function U([H,K]){let[G,te]=m?i.section(Math.max(0,Math.min(1,K/p))):[0,x];return[c(G-b+(H/x-.5)*te),c(K)]}let C=[...w.map((H,K)=>U([0,p*K/120])),...w.map((H,K)=>U([x,p*K/120])).reverse()],R=["sphere","sella","spiral"].includes(g.kind),F=R?"receptor/mapa-uv":"receptor/desarrollo-interior";C.push(C[0]);let j=[[R?"UV":"CUT",C]];for(let[H,K]of Object.entries(e.layers))for(let G of K)if(Array.isArray(G)){let te=[];for(let ie=1;ie<G.length;ie++){let[Ae,Me]=G[ie-1],[X,le]=G[ie],ue=Math.min(240,Math.max(1,Math.ceil(Math.hypot(X-Ae,le-Me))));for(let W=0;W<=ue;W++){let ne=[Ae+(X-Ae)*W/ue,Me+(le-Me)*W/ue];e.exclusion>0&&Math.abs(ne[0]-x/2)<e.exclusion/2?(te.length>1&&j.push([H,te]),te=[]):te.push(U(ne))}}te.length>1&&j.push([H,te])}let _=j.map(([H,K])=>'<polyline data-layer="'+H+'" stroke="'+(H==="CUT"?"#d02824":"#175791")+'" points="'+K.map(G=>G.join(",")).join(" ")+'"/>'),M=H=>zr(c(E-b),c(p),'<g fill="none" stroke-width="'+e.stroke+'">'+H+"</g>");f[F+".svg"]=M(_.join("")),f[F+"-contorno.svg"]=M(_[0]);let k=["0","SECTION","2","ENTITIES"];for(let[H,K]of j)for(let G=1;G<K.length;G++){let[te,ie]=K[G-1],[Ae,Me]=K[G];(te!==Ae||ie!==Me)&&k.push(0,"LINE",8,H,10,c(te),20,c(p-ie),30,0,11,c(Ae),21,c(p-Me),31,0)}f[F+".dxf"]=k.concat(0,"ENDSEC",0,"EOF","").join(`
`);let z=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let H=0;H<=12;H++){let K=0;for(let te=0;te<80;te++)K+=i.point(te/80,H/12).distanceTo(i.point((te+1)/80,H/12));let G=w[H*10][1];z.push([c(H/12),c(G),c(K),c(K-G)].join(";"))}return f["receptor/deformacion.csv"]=z.join(`
`),f}var rf={magic:"0.5.0",digital:"0.5.0",video:"0.5.0",picture:"0.5.0",poem:"0.5.0",calendar:"0.5.0",ring:"0.5.0",engine:"0.5.0"};function Vr({vertices:i,faces:e}){let t=new ArrayBuffer(84+50*e.length),n=new DataView(t);n.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,l]=s.map(f=>i[f]),c=a.map((f,g)=>f-o[g]),u=l.map((f,g)=>f-o[g]),h=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],d=Math.hypot(...h);if(!d)throw Error("Tri\xE1ngulo degenerado");for(let f of[...h.map(g=>g/d),...o,...a,...l])n.setFloat32(r,f,!0),r+=4;r+=2}return t}function Ls({vertices:i,faces:e}){let t=[];function n(E){let U="#"+(t.length+1);return t.push(U+"="+E+";"),U}let r=i.map(E=>n("CARTESIAN_POINT('',("+E.map(U=>U.toFixed(8)).join(",")+"))")),s=e.map(E=>{let U=n("POLY_LOOP('',("+E.map(G=>r[G]).join(",")+"))"),C=n("FACE_OUTER_BOUND('',"+U+",.T.)"),[R,F,j]=E.map(G=>i[G]),_=F.map((G,te)=>G-R[te]),M=j.map((G,te)=>G-R[te]),k=[_[1]*M[2]-_[2]*M[1],_[2]*M[0]-_[0]*M[2],_[0]*M[1]-_[1]*M[0]],z=G=>n("DIRECTION('',("+G.map(te=>(te/Math.hypot(...G)).toFixed(10)).join(",")+"))"),H=n("AXIS2_PLACEMENT_3D('',"+r[E[0]]+","+z(k)+","+z(_)+")"),K=n("PLANE('',"+H+")");return n("FACE_SURFACE('',("+C+"),"+K+",.T.)")}),o=n("CLOSED_SHELL('',("+s.join(",")+"))"),a=n("FACETED_BREP('SunMagic',"+o+")"),l=n("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=n("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=n("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),h=n("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[l,c,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),d=n("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+h+")"),f=n("APPLICATION_CONTEXT('automotive design')");n("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+f+")");let g=n("PRODUCT_CONTEXT('',"+f+",'mechanical')"),x=n("PRODUCT('Mask','Mask','',("+g+"))"),p=n("PRODUCT_DEFINITION_FORMATION('','',"+x+")"),m=n("PRODUCT_DEFINITION_CONTEXT('part definition',"+f+",'design')"),w=n("PRODUCT_DEFINITION('','',"+p+","+m+")"),b=n("PRODUCT_DEFINITION_SHAPE('','',"+w+")");return n("SHAPE_DEFINITION_REPRESENTATION("+b+","+d+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}function sf(i){let e=new TextEncoder,t=[],n=[],r=(...a)=>{let l=new Uint8Array(a.reduce((h,d)=>h+(Array.isArray(d)?4:2),0)),c=new DataView(l.buffer),u=0;for(let h of a)Array.isArray(h)?(c.setUint32(u,h[0],!0),u+=4):(c.setUint16(u,h,!0),u+=2);return l},s=0,o=0;for(let[a,l]of Object.entries(i)){let c=e.encode(a),u=typeof l=="string"?e.encode(l):new Uint8Array(l),h=-1;for(let x of u){h^=x;for(let p=0;p<8;p++)h=h>>>1^(h&1?3988292384:0)}let d=[20,2048,0,0,33,[~h],[u.length],[u.length],c.length,0],f=r([67324752],...d),g=r([33639248],20,...d,0,0,0,[0],[s]);t.push(f,c,u),n.push(g,c),s+=f.length+c.length+u.length,o+=g.length+c.length}return new Blob([...t,...n,r([101010256],0,0,n.length/2,n.length/2,[o],[s],0)],{type:"application/zip"})}var qt=i=>+i.toFixed(3),of=Math.PI/180;function Ds(i){return Array.from({length:i.length/3},(e,t)=>[i[t*3],i[t*3+1],i[t*3+2]])}function Ru(i,e,t,n,r,s=0,o=!0,a=0){let l=i.Manifold,c=[],u=j=>(c.push(j),j),h=(j,_,M,k)=>u(j.translate([_,M,k])),d=(j,_,M,k,z,H)=>h(u(l.cube([k,z,H],!0)),j,_,M),f=(j,_,M=0,k=0,z=0,H=2,K=72)=>{let G=u(l.cylinder(_,j,j,K,!0));return H!==2&&(G=u(G.rotate(H===0?[0,90,0]:[-90,0,0]))),h(G,M,k,z)},g=(...j)=>u(l.difference(j)),x=(...j)=>u(l.union(j)),p=e.radius,m=e.length,w=16+p*.7,b=n+18,E=Math.max(32,p*1.75),U=Math.min(2,p*.15),C=[],R=[];function F(j,_,M,k,z,H=!1){if(M.status()!=="NoError"||M.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+j);let K=H?u(M.rotate([0,0,r])):M,G=K.getMesh(),te={vertices:Ds(G.vertProperties),faces:Ds(G.triVerts)};return C.push({name:j,material:_,mesh:te,note:k,dir:z,volume:qt(K.volume())}),M}try{let _=function(le,ue){let W=le+ue*(U-2)/2,ne=g(f(p+t+1,U+2,W,j,0,0),d(W,j-p-2,0,U+4,2*p+2,2*p+8)),me=f(p+t,U+1,le+ue*(U+1)/2,j,0,0);return g(ne,me,d(le+ue*(U+1)/2,j-p,0,U+1,2*p,2*p+6))},j=-p*.42,M=g(x(f(5.8,11.8),d((w-1)/2,0,0,w-1,6,9),_(w,1)),f(3.025,14)),k=_(w+m,-1);F("01-terminal-eje","Lat\xF3n",M,"Cajera R"+qt(p+t)+" \xB7 fondo 2 \xB7 alojamiento \xD86,05",[-1,0,0],!0),F("02-corona","Lat\xF3n",k,"Cajera R"+qt(p+t)+" \xB7 fondo 2 \xB7 labio "+qt(U),[2,0,0],!0);let z=g(x(d(-9,-15.9,0,9,4.2,12),d(-13,-7,0,5,17,12),f(4,40,-31,0,0,0),...[-1,1].map(le=>x(d(0,-7,le*7.8,12,14,3.6),f(6,3.6,0,0,le*7.8))),d(0,-15.9,0,12,4.2,19.2)),f(2.15,24),f(1.05,12,-34,0,0,2),f(1.05,12,-34,0,0,1));F("03-horquilla","Aluminio",z,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 17 mm del extremo",[0,-1,0]);let H=g(f(3,11.7),f(2.05,14));F("04-casquillo","Bronce",H,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let K=g(f(5,n,0,-18-n/2,0,1),f(1.65,14,0,-24,0,1),f(1.65,14,0,-b+6,0,1));F("05-columna","Aluminio",K,"\xD810 \xD7 "+n+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let G=g(f(E,7,0,-b-3.5,0,1),f(2.2,10,0,-b-3,0,1),f(4,5,0,-b-5.3,0,1));F("06-base","Lat\xF3n",G,"\xD8"+qt(2*E)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),F("07-apoyo","Elast\xF3mero",g(f(E-1,1,0,-b-7.5,0,1),f(5,3,0,-b-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let te=g(f(13,.8,0,0,-10),f(2.25,2,0,0,-10));F("08-limbo","Lat\xF3n",te,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),F("09-eje","Acero",x(f(2,25,0,0,2.1),f(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),F("10-tuerca","Acero",g(f(4.04,3.2,0,0,11.2,2,6),f(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let ie=(le,ue,W)=>x(f(3.5,W,0,le+ue*W/2,0,1),f(1.63,12.1,0,le-ue*5.95,0,1));F("11-fijacion-superior","Acero",f(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),F("12-fijacion-inferior","Acero",ie(-b-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let Ae=u(f(4.075,65,0,0,0,0).rotate([0,0,s])),Me=(le,ue)=>u(u(f(le,ue).rotate([a,0,0])).rotate([0,0,s])),X=g(x(u(f(9,18,0,0,0,0).rotate([0,0,s])),f(5,15,0,-10.5,0,1)),Ae,Me(1.1,28),f(1.65,10,0,-14,0,1));F("14-cojinete-polar","Bronce",X,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),F("15-pasador","Acero",Me(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+qt(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let le of o?[...new Set([...Array.from({length:61},(ue,W)=>W-30),r])]:[]){let ue=u(M.rotate([0,0,le])),W=u(l.intersection([ue,z])).volume();R.push([le,qt(W)])}return{parts:C,tests:R,B:w,H:b,y:j,angle:r,foot:E,gap:t}}finally{c.reverse().forEach(j=>j.delete())}}function lf(i,e,t,n,r){let s=n.forward([-34,0,0]),o=s.map(l=>-l),a=(l,c)=>l.map((u,h)=>u+c[h]);i.center=a(t.forward([i.B+e.length/2,i.y,0]),o);for(let l of i.parts){let c=parseInt(l.name),u=c<=2?t.forward:[3,4,8,9,10].includes(c)?n.forward:null;u&&(l.mesh.vertices=l.mesh.vertices.map(h=>a(u(h),o)),l.dir=u(l.dir))}return i.lat=r,i}function Pu(i,e){return new i.Manifold(new i.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function cf(i,e,t){let n=i.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(Pu(i,t.mesh)),l=s(a.translate(e.center));if(l.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let c=[.22,.78,.5,.38,.62].flatMap(d=>Array.from({length:15},(f,g)=>t.point(d,.15+.05*g,t.o.thick).toArray().map((x,p)=>x+e.center[p]))).sort((d,f)=>d[1]-f[1]),u=[],h=0;for(let[d,f,g]of c){if(f-o<12||Math.hypot(d,g)<e.foot+8||u.some(R=>Math.hypot(R[0]-d,R[1]-g)<18))continue;if(++h>24)break;let x=(R,F,j)=>s(s(n.cylinder(F,R,R,32)).rotate([-90,0,0])).translate([d,j,g]),p=s(x(2.5,f-o+10,o)),m=s(x(7,3,o)),w=s(x(1.25,10,o-1)),U=s(n.difference([s(n.union([p,m])),w,l])).decompose().map(s).find(R=>R.boundingBox().min[1]<o+.01);if(!U||U.boundingBox().max[1]>f+9.99)continue;let C=U.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:U.volume(),mesh:{vertices:Ds(C.vertProperties),faces:Ds(C.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+qt(d)+" Z "+qt(g)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([d,g]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function S_(i,e){let t=[],n=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=Pu(i,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let l=0;l<t.length-1;l++){let c=t[l],u=c.boundingBox();if(o.some((d,f)=>d>=u.max[f]-1e-5||a[f]<=u.min[f]+1e-5))continue;let h=i.Manifold.intersection([s,c]);try{if(h.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let d=h.volume();d>1e-4&&n.push([e[l].name,r.name,d.toFixed(5)].join(";"))}finally{h.delete()}}}return n}finally{t.forEach(r=>r.delete())}}function af(i,e,t,n){let r=(l,c)=>[qt(13+c*Math.sin(l*of)),qt(13-c*Math.cos(l*of))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',o="";function a(l,c,u){let[h,d]=r(l,12-c),[f,g]=r(l,12);if(s+='<path d="M'+h+" "+d+"L"+f+" "+g+'"/>',u!=null){let[x,p]=r(l,9.3);o+='<text x="'+x+'" y="'+p+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(i==="calendar")for(let l=1;l<=12;l++){let c=Lt(ot("date").slice(0,4)+"-"+String(l).padStart(2,"0")+"-21"),u=t==="digital"?mi(c,Math.min(330,n)):c,h=r(u,12),d=l<7?1.8:24.2,f=5+(l-1)%6*3;s+='<path d="M'+h.join(" ")+"L"+d+" "+f+'"/>',o+='<text x="'+(d-1)+'" y="'+f+'">'+l+"</text>"}else if(i==="vernier")for(let l=0;l<=10;l++)a(l*.9,l%5?1:2,l%5?null:l);else for(let l=-90;l<=90;l+=e)a(l,l%10===0?2:l%5===0?1.4:.75,l%10?null:l);return zr(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+o+"</g>")}function uf(){ge("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Columna \xB7 mm<input type="number" id="post" min="30" max="200" value="52" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),ge("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function hf(i,e){let t;function n(){let{m:s,mesh:o,lib:a,valid:l,viewer:c}=i();if(!l)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...c.kit,parts:[...c.kit.parts]};u.tests=Ru(a,s,u.gap,u.H-18,-Rt("trim"),Rt("lat")).tests;let h={vertices:Ds(o.points).map(([U,C,R])=>i().sun.forward([U,C,R]).map((F,j)=>F+u.center[j])),faces:Ds(o.indices)};u.parts.unshift({name:"00-matriz",mesh:h,volume:o.volume,material:"Resina opaca",note:"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],c.receiver&&t.push({name:"13-receptor",mesh:{vertices:c.receiver.mesh.vertices.map(U=>U.map((C,R)=>C+u.center[R])),faces:c.receiver.mesh.faces},material:ot("surface"),note:"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=S_(a,t);let d=u.tests.some(U=>U[1]>1e-4),f=s.axial-s.slot,g=h.vertices.reduce((U,C)=>Math.min(U,C[1]),1/0)+u.H+8;ge("measures").textContent="Barrido terminal / horquilla \xB7 "+(d?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+qt(f)+" mm"+(f<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+qt(g)+" mm"+(g<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let x={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Resina opaca":1.2},p=0,m=0,w=0;u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm"];for(let U of t){let{vertices:C,faces:R}=U.mesh,F=0,j=0,_=0;for(let[K,G,te]of R){let[ie,Ae,Me]=C[K],[X,le,ue]=C[G],[W,ne,me]=C[te],ye=ie*(le*me-ue*ne)-Ae*(X*me-ue*W)+Me*(X*ne-le*W);F+=ye,j+=ye*(ie+X+W),_+=ye*(Me+ue+me)}if(Math.abs(F)<1e-8)throw Error("Volumen nulo \xB7 "+U.name);let M=x[U.material]||1,k=M*Math.abs(F)/6e3,z=j/(4*F),H=_/(4*F);u.mass.push([U.name,M,qt(k),qt(z),qt(H)].join(";")),p+=k,m+=k*z,w+=k*H}let b=u.foot-1-Math.hypot(m,w)/p;u.balance="Masa estimada "+qt(p)+" g \xB7 margen est\xE1tico "+qt(b)+" mm sobre el apoyo. "+(b<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",ge("measures").textContent+=" "+u.balance+(c.receiver?" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. "+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let E=ge("parts");E.replaceChildren();for(let U of t){let C=document.createElement("button");C.textContent=U.name+" \xB7 STL",C.onclick=()=>e("stl",Vr(U.mesh),U.name);let R=document.createElement("p");R.textContent=U.note,E.append(C,R)}return u}function r(s){try{s()}catch(o){ge("measures").textContent=o.message,console.error(o)}}return ge("inspect").onclick=()=>r(n),ge("collection").onchange=()=>{let[s,o,a,l]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][ge("collection").selectedIndex];ge("finish").value=s,ge("surface").value=o,ge("sheen").value=a,ge("inkColor").value=l},ge("scale").onclick=()=>e("svg",af("angular",Rt("tick")),"limbo"),ge("exportKit").onclick=()=>{ge("files").close(),ge("machine").open=!0,ge("machine").scrollIntoView(),ge("package").click()},ge("package").onclick=()=>r(()=>{let s=n(),o=i(),a=o.viewer.receiver,l={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:rf},null,2)},c=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[h,d]of t.entries()){let f=(h===0?"aditiva/":h===7?"corte/":h>=9&&h<=12?"comerciales/":d.name.startsWith("13-")?"receptor/":d.name.startsWith("15-")?"comerciales/":"cnc/")+d.name;l[f+".stl"]=Vr(d.mesh),d.mesh.faces.length<=35e3&&(l[f+".step"]=Ls(d.mesh)),c.push([d.name,1,d.material,d.note].join(";")),u.push('color("'+(h===0?"DimGray":h%2?"Goldenrod":"Silver")+'") import("'+f+'.stl");')}if(a){let h=(s.mounts||[]).map(([d,f])=>'<circle cx="'+qt(d+300)+'" cy="'+qt(f+300)+'" r="1.7"/>').join("");l["planos/anclajes.svg"]=zr(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+h+"</g>"),l["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}l["solapes.csv"]=s.clashes.join(`
`),l["ajustes.csv"]=`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,l["masas.csv"]=s.mass.join(`
`),l["equilibrio.txt"]=s.balance,l["bom.csv"]=c.join(`
`),l["montaje.scad"]=u.join(`
`),l["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(h=>h.join(";")).join(`
`),l["montaje.txt"]=["Prototipo \xB7 mm. STEP facetado hasta 35 000 caras. Roscas indicadas en BOM, sin h\xE9lice. Los v\xE1stagos de las fijaciones se representan por el n\xFAcleo, no son planos de torniller\xEDa.","1. Comprobar el di\xE1metro impreso y ensayar el juego radial de "+s.gap+" mm antes del acabado. Los terminales se fijan con adhesivo reversible en los labios. Evitar el campo de canales.","2. Escariar el alojamiento del casquillo a 6,05 y comprobar el paso del eje. Centrar con adhesivo sin invadir el interior. El eje M4 representado es una envolvente. Elegir un tramo liso sobre el cojinete.","3. Roscar columna M4 en ambos extremos. Unir la base desde abajo y el cojinete con esp\xE1rrago desde arriba antes de insertar el terminal. Pegar el apoyo al final.","4. Adherir limbo, centrar el terminal, insertar el eje y ajustar la tuerca. Comprobar fricci\xF3n y movimiento antes de soltar la carga. Verificar la necesidad de calces y retenci\xF3n.","5. Comprobar soporte del receptor y estabilidad antes del montaje.","6. Introducir el mu\xF1\xF3n en el cojinete y retener con pasador. Retirar antes de girar 90\xB0 y reinsertar. Prever bloqueo angular adicional. Solapes CSV eval\xFAa el montaje actual. El barrido solo incluye terminal y horquilla.","7. Los desarrollos interiores son geom\xE9tricos, sin compensaci\xF3n de plegado o fibra neutra. DXF en mm sin texto. Los mapas UV no son contornos de corte. El CSV compara las secciones transversales.","8. No hay certificaci\xF3n de tolerancias ISO, resistencia ni validaci\xF3n f\xEDsica."].join(`
`);for(let h of["angular","calendar","vernier"])l["escalas/"+h+".svg"]=af(h,Rt("tick"),o.mode,(Rt("count")-1)*o.step/2);Object.assign(l,nf(a,a?Cu(a,o):null,s,o.m,s.H-18)),l["planos/alzado.svg"]=w_(o.lib,t),e("zip",sf(l),"fabricacion")}),()=>{ge("parts").replaceChildren(),ge("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function w_(i,e){let t=1/0,n=-1/0,r=1/0,s=-1/0,o=[];for(let c of e){let u=Pu(i,c.mesh);try{let h=u.project();try{let d="";for(let f of h.toPolygons()){for(let[g,[x,p]]of f.entries())t=Math.min(t,x),n=Math.max(n,x),r=Math.min(r,p),s=Math.max(s,p),d+=(g?"L":"M")+qt(x)+" "+qt(-p);d+="Z"}o.push('<path id="p-'+c.name+'" d="'+d+'"/>')}finally{h.delete()}}finally{u.delete()}}let a=qt(n-t),l=qt(s-r);return zr(Math.max(110,a+16),l+26,'<g transform="translate('+qt(8-t)+" "+qt(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(l+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+l+" mm \xB7 1:1</text>")}var Iu=Math.PI/180,kn=(...i)=>new q(...i),df={Eclipse:["coax",32,135,0,0,0,0,"Cer\xE1mica"],\u00C1gora:["cylinder",44,155,0,0,-12,0,"Cer\xE1mica"],Nautilus:["spiral",32,175,0,0,0,0,"Lat\xF3n"]};function ff(i){return{profile:JSON.parse(i("envelope")||"null"),art:i("art"),kind:i("receiver"),r:+i("radius"),arc:+i("aperture"),thick:+i("wall"),tilt:+i("tilt"),x:+i("rx"),y:+i("ry"),z:+i("rz"),material:i("surface"),finish:i("sheen"),engrave:i("marking")}}function Va(i,e,t){let{kind:n,r,arc:s,thick:o}=i;if(n==="off")return null;let a=n==="flat",l=n==="sphere",c=n==="spiral",u=["orbit","sella","petal","double"].includes(n),h=u?i.profile:null,d=s*Iu,f=h?.width||e.length+6,g=Math.min(2.6,f/r),[x,p,m]=n==="cylinder"||a?[kn(0,1,0),kn(-1,0,0),kn(0,0,1)]:[kn(...t.forward([1,0,0])),kn(...t.forward([0,1,0])),kn(...t.forward([0,0,1]))];p.applyAxisAngle(x,i.tilt*Iu),m.applyAxisAngle(x,i.tilt*Iu);let w=kn(i.x,i.y,i.z),b=s===360&&!a&&!c,E=l?32:n==="sella"?12:1,U=a?1:Math.max(8,Math.ceil(s/3)),C=l?r*g:f,R=a?f:r*d*(c?1.2:1);function F(ne){let me=h?.rows.length-1,ye=Math.floor(ne*me),Oe=ne*me-ye,[Ee,He]=h?h.rows[ye].map((Pe,N)=>Pe*(1-Oe)+h.rows[Math.min(ye+1,me)][N]*Oe):[0,f],it=n==="double"?1+.15*Math.sin(2*Math.PI*ne)**2:n==="petal"?1+.12*Math.sin(Math.PI*ne):1;return[Ee,He*it]}function j(ne,me,ye=0){let Oe=(me-.5)*d,Ee=(ne-.5)*g,He=r*(c?1+.4*me:n==="sella"?1+.12*((2*ne-1)**2-Math.sin(Math.PI*me)**2):1)+ye,it=He*(l?Math.cos(Ee):1),[Pe,N]=F(me);return w.clone().addScaledVector(x,l?He*Math.sin(Ee):Pe+(ne-.5)*N).addScaledVector(p,a?-He:-it*Math.cos(Oe)).addScaledVector(m,a?(me-.5)*f:it*Math.sin(Oe))}let _=[],M=[],k=[],z=[],H=[];for(let ne=0;ne<2;ne++)for(let me=0;me<=U;me++)for(let ye=0;ye<=E;ye++)_.push(j(ye/E,me/U,ne*o).toArray()),k.push(ye/E,1-me/U);let K=(E+1)*(U+1);function G(ne,me,ye,Oe,Ee){ne.push([me,ye,Oe],[me,Oe,Ee])}for(let ne=0;ne<U;ne++)for(let me=0;me<E;me++){let ye=ne*(E+1)+me,Oe=ye+1,Ee=Oe+E+1,He=Ee-1;G(z,ye,He,Ee,Oe),G(H,ye+K,Oe+K,Ee+K,He+K),me===0&&G(H,ye,ye+K,He+K,He),me===E-1&&G(H,Oe,Ee,Ee+K,Oe+K),!b&&ne===0&&G(H,ye,Oe,Oe+K,ye+K),!b&&ne===U-1&&G(H,He,He+K,Ee+K,Ee)}let te=new Map,ie=[],Ae=_.map((ne,me)=>{let ye=b&&me%K>=K-(E+1)?me-U*(E+1):me;return te.has(ye)||(te.set(ye,ie.length),ie.push(_[ye])),te.get(ye)});for(let ne of[...z,...H])M.push(ne.map(me=>Ae[me]));let Me=new Rn;Me.setAttribute("position",new on(_.flat(),3)),Me.setAttribute("uv",new on(k,2)),Me.setIndex([...z,...H].flat()),Me.addGroup(0,z.length*3,0),Me.addGroup(z.length*3,H.length*3,1),Me.computeVertexNormals();let X=new ti({side:Dn}),le=new Ot(Me,[X,X]),ue=Math.min(..._.map(ne=>ne[1]));function W(ne,me){return new Cs(ne,me,.001).intersectObject(le,!1)[0]}return{point:j,section:F,width:C,height:R,minY:ue,g:Me,trace:W,inner:z,vertices:_,mesh:{vertices:ie,faces:M},o:i,dispose(){Me.dispose(),X.dispose()}}}function E_(i,e,t,n,r){let s=kn(...e).normalize(),o=kn(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/n);let a=s.clone().cross(o),l=r/2-t.dot(o),c=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:h,indices:d}of i){let f=new Float32Array(h.length),g=kn();for(let x=0;x<h.length;x+=3)g.fromArray(h,x),f[x]=g.dot(o)+l,f[x+1]=g.dot(a)+c,f[x+2]=g.dot(s);for(let x=0;x<d.length;x+=3){let p=3*d[x],m=3*d[x+1],w=3*d[x+2];f[p+1]>f[m+1]&&([p,m]=[m,p]),f[m+1]>f[w+1]&&([m,w]=[w,m]),f[p+1]>f[m+1]&&([p,m]=[m,p]);let b=f[p+1],E=f[m+1],U=f[w+1];for(let C=Math.max(0,Math.ceil(b-.5));C<Math.min(r,U-.5);C++){let R=C+.5,F=R<E?p:m,j=R<E?m:w,_=(R-b)/(U-b),M=(R-f[F+1])/(f[j+1]-f[F+1]),k=f[p]+(f[w]-f[p])*_,z=f[F]+(f[j]-f[F])*M,H=f[p+2]+(f[w+2]-f[p+2])*_,K=f[F+2]+(f[j+2]-f[F+2])*M;k>z&&([k,z]=[z,k],[H,K]=[K,H]);let G=(K-H)/(z-k);for(let te=Math.max(0,Math.ceil(k-.5));te<Math.min(r,z-.5);te++){let ie=C*r+te;u[ie]=Math.max(u[ie],H+(te+.5-k)*G)}}}}return(h,d)=>{let f=Math.floor(h.dot(o)+l),g=Math.floor(h.dot(a)+c);return f>=0&&f<r&&g>=0&&g<r&&u[g*r+f]>h.dot(s)+d}}function pf(i,e,t,n,r,s){let o=r.width,a=r.height,l=r.getContext("2d"),c=l.createImageData(o,a),u=c.data,h=2.1*Math.max(...i.vertices.map(m=>kn(...m).length())),d=1024,f=Js(t.world,s?1:7),g=new Uint8Array(o*a),x=kn();if(!i.coords){let m=i.coords=new Float32Array(o*a*3);for(let w=0;w<a;w++)for(let b=0;b<o;b++)i.point((b+.5)/o,(w+.5)/a).toArray(m,3*(w*o+b))}if(t.alt>0)for(let m of f){if(m[1]<=0)continue;let w=E_(e,m,n,h,d);for(let b=0;b<g.length;b++)w(x.fromArray(i.coords,3*b).add(n),h/d*1.6)||g[b]++}let p={Cer\u00E1mica:[247,229,193],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230]}[i.o.material];for(let m=0;m<g.length;m++){let w=.17+.83*g[m]/f.length;for(let b=0;b<3;b++)u[4*m+b]=p[b]*w;u[4*m+3]=255}if(l.putImageData(c,0,0),i.o.art&&_o(JSON.parse(i.o.art),l),i.o.engrave!=="Ninguno"){l.fillStyle="#765235";for(let m=0;m<=20;m++)l.fillRect(0,m*(a-2)/20,m%5?7:15,2);i.o.engrave==="Escala y nombre"&&(l.font="bold 14px Georgia",l.fillText("SunMagic",20,18))}}function Us(i,e,t,n=!1){let r=0,s=0,o=0,a=0,l=kn(...t.world).normalize(),c=l.clone().negate();if(t.alt>0)for(let u of e.cells){if(!Sr(e,u,t.local).open)continue;r++;let h=kn(...t.forward([u.x,0,u.z])),d=i.trace(h,c);if(!(!d||d.face.materialIndex!==0)){if(i.trace(h,l)){o++;continue}s++,a+=1-Math.abs(d.face.normal.dot(l))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let i={digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=r=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[r]+"</svg>";function n(r,s=!1,o=!1){let a=m=>document.querySelector(m),l=s?"lab":r,c=document.createElement("style");c.textContent=`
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
`,document.head.append(c);let u=document.createElement("button"),h=matchMedia("(prefers-color-scheme: light)");u.id="tone",a("#help").before(u);let d="auto";try{d=localStorage.getItem("solar.theme")||d}catch{}function f(){document.documentElement.dataset.theme=d==="auto"?h.matches?"light":"dark":d;let m=b=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+b+"</svg>";u.innerHTML=m({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[d]);let w=a("button#reset[aria-label*=Restablecer]");w&&(w.innerHTML=m('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),u.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[d]+" \xB7 Cambiar",u.setAttribute("aria-label",u.title)}u.onclick=()=>{d={auto:"light",light:"dark",dark:"auto"}[d];try{localStorage.setItem("solar.theme",d)}catch{}f()},h.addListener(f),f(),document.addEventListener("DOMContentLoaded",f),addEventListener("storage",m=>{m.key==="solar.theme"&&(d=m.newValue||"auto",f())}),a("header").id="bar",a("#brand").href="/sunmagic/",a("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",a("#help").textContent=o?"Taller":"Manual";let g=a("nav");g.id="tools",g.setAttribute("aria-label","Instrumentos");for(let[m,w]of Object.entries(i)){let b=m==="ring",E=document.createElement(b?"a":"button");b?E.href="/sunring-design/?v=precision4":E.onclick=()=>location.href="/sunmagic/#"+m,E.setAttribute("aria-label","Sun"+w),E.innerHTML=t(m)+'<span><i style="font-style:normal">Sun</i>'+w+"</span>",r===m&&(E.setAttribute("aria-current","page"),E.setAttribute("aria-pressed","true")),g.append(E)}r!=="ring"&&(window.onhashchange=()=>location.reload());let x=a("h1");x.className="instrument",x.innerHTML=t(l)+(o?"Manual \xB7 ":"")+"Sun"+i[r],s?x.insertAdjacentHTML("beforeend",'<small>Experimental</small><a href="/sunmagic/#'+r+'">Volver</a>'):a("#old")&&(a("#old").textContent="Experimental",x.append(a("#old")));let p=a("link[rel=icon]")||document.createElement("link");p.rel="icon",p.href="data:image/svg+xml,"+encodeURIComponent(t(l).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" ')),document.head.append(p)}globalThis.SunIdentity={mount:n,icon:t}})();var Qt=i=>document.getElementById(i),Lu=()=>ff(i=>Qt(i).value);function mf({receptor:i,height:e,check:t},n){Qt("scene").hidden=n,Qt("unfold").hidden=!n,Qt("surfaceInfo").hidden=!i,Qt("controls").hidden=Qt("flat").hidden=Qt("wallFormats").hidden=!i,Qt("follow").hidden=!!i,Qt("aperture").closest("label").hidden=i?.o.kind==="flat",Qt("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(i?" La elevaci\xF3n extra se suma a la holgura autom\xE1tica.":" Elige un estilo o activa una pared."),i&&(Qt("unfold").style.width=Math.min(100,100*i.width/i.height)+"%",Qt("surfaceInfo").textContent=[n?"Mapa de superficie \xB7 "+i.width.toFixed(1)+" \xD7 "+i.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",i.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",i.warning||""].filter(Boolean).join(" \xB7 "))}function gf({refresh:i,save:e,viewer:t,get:n,stop:r}){Qt("styles").onclick=s=>{let o=df[s.target.textContent];o&&(["receiver","radius","aperture","tilt","rx","ry","rz","surface"].forEach((a,l)=>Qt(a).value=o[l]),i())},Qt("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),l=o.width,c=o.height,u=o.o.engrave==="Ninguno"?"":Array.from({length:21},(d,f)=>'<path d="M0 '+f*c/20+"h"+(f%5?7:15)*l/512+'"/>').join(""),h='<svg xmlns="http://www.w3.org/2000/svg" width="'+l+'mm" height="'+c+'mm" viewBox="0 0 '+l+" "+c+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+l+'" height="'+c+'"/>'+u+"</g>"+(o.o.engrave==="Escala y nombre"?'<text x="'+20*l/512+'" y="'+18*c/512+'" font-size="'+14*c/512+'">SunMagic</text>':"")+"</svg>";e(a,a==="svg"?h:a==="step"?Ls(o.mesh):Vr(o.mesh),"receptor")},Qt("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:l}=n();if(!s)return;r();let c,u=Qt("searchResult");Qt("searchWall").disabled=!0;try{let h=o.filter((d,f)=>f%Math.ceil(o.length/7)===0);for(let d of["coax","cylinder","sphere","spiral","flat"])for(let f of[1.6,2.1,2.7].map(g=>Math.ceil(g*s.radius))){let g={...Lu(),kind:d,r:f,arc:d==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(f<10||f>180)continue;let x=Va(g,s,a(o[0])),p=0,m=0,w=0;for(let b of h){let E=Us(x,s,a(b));m+=E.hits,w+=E.open,p+=(E.hits*(1-.35*E.stretch)-E.blocked)/(E.open||1)}if(p=p/h.length-8e-4*(2*f+Math.max(0,-x.minY)),x.dispose(),w&&m&&(!c||c.score<p)&&(c={o:g,score:p,hits:m,total:w}),u.textContent="Comparando "+d+" \xB7 "+f+" mm\u2026",await new Promise(b=>setTimeout(b,0)),l!==n().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!c){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}Qt("receiver").value=c.o.kind,Qt("radius").value=c.o.r,Qt("aperture").value=c.o.arc;for(let d of["rx","ry","rz","tilt"])Qt(d).value=0;i(),u.textContent=c.hits+"/"+c.total+" rayos sobre "+h.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{Qt("searchWall").disabled=!1}}}async function A_(i={}){var e,t=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:v}=await import("node:module");var o=v(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function v(L,V,ce=(Se=>Se)){if(V)for(let Se of V)L.push_back(ce(Se));return L}function y(L=0){return typeof L!="object"&&(L={segments:L}),{...t._DefaultCircularQuality(),...L}}t.segmentsFor=function(L,V){return t._SegmentsFor(y(V),L)},t.forDivisions=function(L,V){return t._ForDivisions(L,V)};function A(L,V=(ce=>ce)){let ce=[],Se=L.size();for(let Ue=0;Ue<Se;Ue++)ce.push(V(L.get(Ue)));return ce}function P(L,V,ce){let Se={failed:!1,failure:void 0},Ue=Ju(L(Se),V),tt;try{tt=ce(Ue)}finally{Ku(Ue)}if(Se.failed)throw tt.delete(),Se.failure;return tt}function O(L){return L._IsEmpty()?L.status():"NoError"}function $(L){let V=O(L);if(V!=="NoError")throw new t.ManifoldError(V)}function Q(L){for(let V of L){let ce=O(V);if(ce!=="NoError"){for(let Se of L)Se.delete();throw new t.ManifoldError(ce)}}return L}function Z(L){return Q([L])[0]}function he(L){return typeof L?.[0]=="number"||typeof L?.x=="number"}function xe(L){let V=Array.isArray(L)?L:[...L];if(V.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};he(V[0])&&(V=[V]);let ce=V.length,Se=0,Ue=V!==L;for(let en=0;en<ce;en++){let Gn=V[en];Array.isArray(Gn)||(Ue||(V=V.slice(),Ue=!0),Gn=[...Gn],V[en]=Gn),Se+=Gn.length}let tt=new Float64Array(Se*2),It=new Uint32Array(ce+1),yt=0,Wt=0;for(let en=0;en<ce;en++){let Gn=V[en],$t=Gn.length;for(let Gs=0;Gs<$t;Gs++){let Ws=Gn[Gs];Array.isArray(Ws)?(tt[yt++]=Ws[0],tt[yt++]=Ws[1]):(tt[yt++]=Ws.x,tt[yt++]=Ws.y)}Wt+=$t,It[en+1]=Wt}return{points:tt,offsets:It}}function be(L){return L[0]instanceof Array?{x:L[0][0],y:L[0][1]}:typeof L[0]=="number"?{x:L[0],y:L[1]??0}:L[0]}function Ce(L){return L[0]instanceof Array?{x:L[0][0],y:L[0][1],z:L[0][2]}:typeof L[0]=="number"?{x:L[0],y:L[1]??0,z:L[2]??0}:L[0]}function ke(L){if(L==="Square")return 0;if(L==="Round")return 1;if(L==="Miter")return 2;if(L==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function qe(L,V){if(L.length!==V)throw new TypeError(`Expected matrix with ${V} elements`)}let Ze=t.CrossSection;function st(L,V){if(L instanceof Ze)return V(L);let ce=new t.CrossSection(L);try{return V(ce)}finally{ce.delete()}}t.CrossSection.prototype.translate=function(...L){return this._Translate(be(L))},t.CrossSection.prototype.scale=function(L){return typeof L=="number"?this._Scale({x:L,y:L}):this._Scale(be([L]))},t.CrossSection.prototype.transform=function(L){return qe(L,9),this._Transform(L)},t.CrossSection.prototype.mirror=function(L){return this._Mirror(be([L]))},t.CrossSection.prototype.warp=function(L){return P(V=>function(ce){if(!V.failed)try{let Se=et(ce,"double"),Ue=et(ce+8,"double"),tt=[Se,Ue];L(tt),I(ce,tt[0],"double"),I(ce+8,tt[1],"double")}catch(Se){V.failed=!0,V.failure=Se}},"vi",V=>this._Warp(V))},t.CrossSection.prototype.warpBatch=function(L){return P(V=>function(ce,Se){if(!V.failed)try{let Ue=t.HEAPF64??K;if(!Ue)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let tt=new Float64Array(Ue.buffer,ce,Se*2).slice();L(tt,Se);let It=t.HEAPF64??K;new Float64Array(It.buffer,ce,Se*2).set(tt)}catch(Ue){V.failed=!0,V.failure=Ue}},"vii",V=>this._WarpBatch(V))},t.CrossSection.prototype.decompose=function(){let L=this._Decompose(),V=A(L);return L.delete(),V},t.CrossSection.prototype.bounds=function(){let L=this._Bounds();return{min:["x","y"].map(V=>L.min[V]),max:["x","y"].map(V=>L.max[V])}},t.CrossSection.prototype.windingNumber=function(L){let V=new t.Vector_vec2;for(let Ue of L)V.push_back(be([Ue]));let ce=this._WindingNumber(V);V.delete();let Se=A(ce);return ce.delete(),Se},t.CrossSection.prototype.offset=function(L,V="Round",ce=2,Se=0){return this._Offset(L,ke(V),ce,y(Se))},t.CrossSection.prototype.simplify=function(L=0){return this._Simplify(L)},t.CrossSection.prototype.extrude=function(L,V=0,ce=0,Se=[1,1],Ue=!1){typeof Se=="number"&&(Se=[Se,Se]),Se=be([Se]);let tt=this._ToPolygons(),It=t._Extrude(tt,L,V,ce,Se);tt.delete();let yt=Z(It);if(!Ue)return yt;let Wt=yt._Translate({x:0,y:0,z:-L/2});return yt.delete(),Wt},t.CrossSection.prototype.revolve=function(L=0,V=360){let ce=this._ToPolygons(),Se=t._Revolve(ce,y(L),V);return ce.delete(),Z(Se)},t.CrossSection.prototype.add=function(L){return st(L,V=>this._add(V))},t.CrossSection.prototype.subtract=function(L){return st(L,V=>this._subtract(V))},t.CrossSection.prototype.intersect=function(L){return st(L,V=>this._intersect(V))},t.CrossSection.prototype.toPolygons=function(){let{points:L,offsets:V}=this._ToPolygonsPacked(),ce=V.length-1,Se=new Array(ce);for(let Ue=0;Ue<ce;Ue++){let tt=V[Ue],It=V[Ue+1],yt=new Array(It-tt);for(let Wt=tt,en=0;Wt<It;Wt++,en++)yt[en]=[L[Wt*2],L[Wt*2+1]];Se[Ue]=yt}return Se},t.Manifold.prototype.warp=function(L){let V=P(ce=>function(Se){if(!ce.failed)try{let Ue=et(Se,"double"),tt=et(Se+8,"double"),It=et(Se+16,"double"),yt=[Ue,tt,It];L(yt),I(Se,yt[0],"double"),I(Se+8,yt[1],"double"),I(Se+16,yt[2],"double")}catch(Ue){ce.failed=!0,ce.failure=Ue}},"vi",ce=>this._Warp(ce));return Z(V)},t.Manifold.prototype.warpBatch=function(L){let V=P(ce=>function(Se,Ue){if(!ce.failed)try{let tt=t.HEAPF64??K;if(!tt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let It=new Float64Array(tt.buffer,Se,Ue*3).slice();L(It,Ue);let yt=t.HEAPF64??K;new Float64Array(yt.buffer,Se,Ue*3).set(It)}catch(tt){ce.failed=!0,ce.failure=tt}},"vii",ce=>this._WarpBatch(ce));return Z(V)};for(let L of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let V=t.Manifold.prototype["_"+L[0].toUpperCase()+L.slice(1)];t.Manifold.prototype[L]=function(...ce){return Z(V.apply(this,ce))}}t.Manifold.prototype.asOriginal=function(L=-1){return Z(this._AsOriginal(L))};for(let L of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let V=t.Manifold.prototype["_"+L[0].toUpperCase()+L.slice(1)];t.Manifold.prototype[L]=function(...ce){return $(this),V.apply(this,ce)}}t.Manifold.prototype.getPrecision=function(){let L=this._GetPrecision();return $(this),L},t.Manifold.prototype.minGap=function(L,V){return $(this),$(L),this._MinGap(L,V)},t.Manifold.prototype.calculateNormals=function(L=52.5){return Z(this._CalculateNormals(L))},t.Manifold.prototype.smoothByNormals=function(){return Z(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(L,V){let ce=this._NumProp(),Se=P(Ue=>function(tt,It,yt){if(!Ue.failed)try{let Wt=[];for(let $t=0;$t<L;++$t)Wt[$t]=et(tt+8*$t,"double");let en=[];for(let $t=0;$t<3;++$t)en[$t]=et(It+8*$t,"double");let Gn=[];for(let $t=0;$t<ce;++$t)Gn[$t]=et(yt+8*$t,"double");V(Wt,en,Gn);for(let $t=0;$t<L;++$t)I(tt+8*$t,Wt[$t],"double")}catch(Wt){Ue.failed=!0,Ue.failure=Wt}},"viii",Ue=>this._SetProperties(L,Ue));return Z(Se)},t.Manifold.prototype.translate=function(...L){return this._Translate(Ce(L))},t.Manifold.prototype.rotate=function(L,V,ce){return Array.isArray(L)?this._Rotate(...L):this._Rotate(L,V??0,ce??0)},t.Manifold.prototype.scale=function(L){return typeof L=="number"?this._Scale({x:L,y:L,z:L}):this._Scale(Ce([L]))},t.Manifold.prototype.transform=function(L){return qe(L,16),this._Transform(L)},t.Manifold.prototype.mirror=function(L){return this._Mirror(Ce([L]))},t.Manifold.prototype.trimByPlane=function(L,V=0){return this._TrimByPlane(Ce([L]),V)},t.Manifold.prototype.slice=function(L=0){$(this);let V=this._Slice(L),ce=new Ze(V);return V.delete(),ce},t.Manifold.prototype.project=function(){$(this);let L=this._Project(),V=new Ze(L);return L.delete(),V},t.Manifold.prototype.windingNumber=function(L){$(this);let V=new t.Vector_vec3;for(let Ue of L)V.push_back(Ce([Ue]));let ce=this._WindingNumber(V);V.delete();let Se=A(ce);return ce.delete(),Se},t.Manifold.prototype.rayCast=function(L,V){$(this);let ce=this._RayCast(Ce([L]),Ce([V])),Se=A(ce,Ue=>({originalID:Ue.originalID,faceID:Ue.faceID,distance:Ue.distance,position:["x","y","z"].map(tt=>Ue.position[tt]),normal:["x","y","z"].map(tt=>Ue.normal[tt]),crossing:Ue.crossing}));return ce.delete(),Se},t.Manifold.prototype.split=function(L){let V=this._Split(L),ce=A(V);return V.delete(),Q(ce)},t.Manifold.prototype.splitByPlane=function(L,V=0){let ce=this._SplitByPlane(Ce([L]),V),Se=A(ce);return ce.delete(),Q(Se)},t.Manifold.prototype.decompose=function(){let L=this._Decompose(),V=A(L);return L.delete(),Q(V)},t.Manifold.prototype.boundingBox=function(){$(this);let L=this._boundingBox();return{min:["x","y","z"].map(V=>L.min[V]),max:["x","y","z"].map(V=>L.max[V])}},t.Manifold.prototype.simplify=function(L=0){return Z(this._Simplify(L))};class ht{constructor(V,{numProp:ce=3,triVerts:Se=new Uint32Array,vertProperties:Ue=new V,mergeFromVert:tt=new Uint32Array,mergeToVert:It=new Uint32Array,runIndex:yt=new Uint32Array,runOriginalID:Wt=new Uint32Array,faceID:en=new Uint32Array,halfedgeTangent:Gn=new V,runTransform:$t=new V,runFlags:Gs=new Uint8Array}={}){this.numProp=ce,this.triVerts=Se,this.vertProperties=Ue,this.mergeFromVert=tt,this.mergeToVert=It,this.runIndex=yt,this.runOriginalID=Wt,this.faceID=en,this.halfedgeTangent=Gn,this.runTransform=$t,this.runFlags=Gs}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(V){return this.triVerts.subarray(3*V,3*(V+1))}position(V){return this.vertProperties.subarray(this.numProp*V,this.numProp*V+3)}extras(V){return this.vertProperties.subarray(this.numProp*V+3,this.numProp*(V+1))}tangent(V){return this.halfedgeTangent.subarray(4*V,4*(V+1))}transform(V){let ce=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(V>=0&&12*(V+1)<=(this.runTransform?.length??0)))return ce;for(let Se of[0,1,2,3])for(let Ue of[0,1,2])ce[4*Se+Ue]=this.runTransform[12*V+3*Se+Ue];return ce}backside(V){return this.runFlags!=null&&V<this.runFlags.length&&(this.runFlags[V]&1)!==0}hasNormals(V){return this.runFlags!=null&&V<this.runFlags.length&&(this.runFlags[V]&2)!==0}}class vt extends ht{constructor(V){super(Float32Array,V)}merge(V=0){return new vt(t._Merge(this,V))}}class Ut extends ht{constructor(V){super(Float64Array,V)}merge(V=0){return new Ut(t._Merge64(this,V))}}let Nt=Symbol.for("manifold-3d.Mesh64");Ut.prototype[Nt]=!0,t.Mesh=vt,t.Mesh64=Ut,t.Manifold.prototype.getMesh=function(){return $(this),new vt(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return $(this),new Ut(this._GetMesh64JS())},t.ManifoldError=function(V,...ce){let Se=t._ErrorMessage(t.status[V]?.value??-1),Ue=Error.apply(this,[Se,...ce]);Ue.name=this.name="ManifoldError",this.message=Ue.message,this.stack=Ue.stack,this.code=V},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(L){let{points:V,offsets:ce}=xe(L);return t._OfPolygonsPacked(V,ce)},t.CrossSection.evenOdd=function(L){let{points:V,offsets:ce}=xe(L);return t._EvenOdd(V,ce)},t.CrossSection.nonZero=function(L){let{points:V,offsets:ce}=xe(L);return t._NonZero(V,ce)},t.CrossSection.square=function(...L){let V;L.length==0?V={x:1,y:1}:typeof L[0]=="number"?V={x:L[0],y:L[0]}:V=be(L);let ce=L[1]||!1;return t._Square(V,ce)},t.CrossSection.circle=function(L,V=0){return t._Circle(L,y(V))};function fn(L){return function(...V){V.length==1&&(V=V[0]);let ce=new t.Vector_crossSection;for(let Ue of V)st(Ue,tt=>ce.push_back(tt));let Se=t["_crossSection"+L](ce);return ce.delete(),Se}}t.CrossSection.union=fn("UnionN"),t.CrossSection.difference=fn("DifferenceN"),t.CrossSection.intersection=fn("IntersectionN");function ln(L,V){v(L,V,ce=>ce instanceof Array?{x:ce[0],y:ce[1]}:ce)}t.CrossSection.hull=function(...L){L.length==1&&(L=L[0]);let V=new t.Vector_vec2;for(let Se of L)if(Se instanceof Ze)t._crossSectionCollectVertices(V,Se);else if(he(Se))ln(V,[Se]);else{let Ue=he(Se[0])?[Se]:Se;for(let tt of Ue)ln(V,tt)}let ce=t._crossSectionHullPoints(V);return V.delete(),ce},t.CrossSection.prototype=Object.create(Ze.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>L=>L instanceof Ze});let yn=t.Manifold;t.Manifold=function(L){return Z(L?.[Nt]?t._FromMesh64(L):t._FromMesh(L))},t.Manifold.tetrahedron=function(){return Z(t._Tetrahedron())},t.Manifold.cube=function(...L){let V;L.length==0?V={x:1,y:1,z:1}:typeof L[0]=="number"?V={x:L[0],y:L[0],z:L[0]}:V=Ce(L);let ce=L[1]||!1;return Z(t._Cube(V,ce))},t.Manifold.cylinder=function(L,V,ce=-1,Se=0,Ue=!1){return Z(t._Cylinder(L,V,ce,y(Se),Ue))},t.Manifold.sphere=function(L,V=0){return Z(t._Sphere(L,y(V)))},t.Manifold.extrude=function(L,V,ce=0,Se=0,Ue=[1,1],tt=!1){return st(L,It=>It.extrude(V,ce,Se,Ue,tt))},t.Manifold.revolve=function(L,V=0,ce=360){return st(L,Se=>Se.revolve(V,ce))},t.Manifold.reserveIDs=function(L){return t._ReserveIDs(L)};function xn(L){return function(...V){V.length==1&&(V=V[0]);let ce=new t.Vector_manifold;for(let Ue of V)ce.push_back(Ue);let Se=t["_manifold"+L+"N"](ce);return ce.delete(),Se}}t.Manifold.union=xn("Union"),t.Manifold.difference=xn("Difference"),t.Manifold.intersection=xn("Intersection");function Nn(L,V,ce){return P(Se=>function(Ue){if(Se.failed)return V-1;try{let tt=et(Ue,"double"),It=et(Ue+8,"double"),yt=et(Ue+16,"double");return L([tt,It,yt])}catch(tt){return Se.failed=!0,Se.failure=tt,V-1}},"di",ce)}t.Manifold.levelSet=function(L,V,ce,Se=0,Ue=-1){let tt={min:{x:V.min[0],y:V.min[1],z:V.min[2]},max:{x:V.max[0],y:V.max[1],z:V.max[2]}};return Z(Nn(L,Se,It=>t._LevelSet(It,tt,ce,Se,Ue)))},t.ExecutionContext.prototype.fromMesh=function(L){return Z(L?.[Nt]?this._FromMesh64(L):this._FromMesh(L))},t.ExecutionContext.prototype.levelSet=function(L,V,ce,Se=0,Ue=-1){let tt={min:{x:V.min[0],y:V.min[1],z:V.min[2]},max:{x:V.max[0],y:V.max[1],z:V.max[2]}};return Z(Nn(L,Se,It=>this._LevelSet(It,tt,ce,Se,Ue)))};function Hn(L,V){v(L,V,ce=>ce instanceof Array?{x:ce[0],y:ce[1],z:ce[2]}:ce)}t.Manifold.hull=function(...L){L.length==1&&(L=L[0]);let V=[],ce=new t.Vector_vec3;for(let yt of L)yt instanceof yn?V.push(yt):he(yt)?Hn(ce,[yt]):Hn(ce,yt);if(ce.size()==0){let yt=new t.Vector_manifold;v(yt,V),ce.delete();let Wt=t._manifoldHull(yt);return yt.delete(),Z(Wt)}let Se=1/0;for(let yt of V){let Wt=O(yt);if(Wt!=="NoError")throw ce.delete(),new t.ManifoldError(Wt);t._manifoldCollectVertices(ce,yt),yt._IsEmpty()||(Se=Math.min(Se,yt._GetPrecision()))}let Ue=t._manifoldHullPoints(ce);if(ce.delete(),!isFinite(Se)||Se==Ue._GetPrecision())return Z(Ue);let tt=Ue._WithPrecision(Se);Ue.delete();let It=tt._Hull();return tt.delete(),Z(It)},t.Manifold.prototype=Object.create(yn.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>L=>L instanceof yn}),t.triangulate=function(L,V=-1,ce=!0){let{points:Se,offsets:Ue}=xe(L),tt=t._Triangulate(Se,Ue,V,ce),It=tt.length/3,yt=new Array(It);for(let Wt=0,en=0;Wt<It;Wt++,en+=3)yt[Wt]=[tt[en],tt[en+1],tt[en+2]];return yt},t.version=function(){let L=t._Version();return[L[0],L[1],L[2]]}};var l=[],c="./this.program",u=(v,y)=>{throw y},h=document.currentScript.src,d="";function f(v){return t.locateFile?t.locateFile(v,d):d+v}var g,x;if(s){var p=o("node:fs");h.startsWith("file:")&&(d=o("node:path").dirname(o("node:url").fileURLToPath(h))+"/"),x=v=>{v=U(v)?new URL(v):v;var y=p.readFileSync(v);return y},g=async(v,y=!0)=>{v=U(v)?new URL(v):v;var A=p.readFileSync(v,y?void 0:"utf8");return A},process.argv.length>1&&(c=process.argv[1].replace(/\\/g,"/")),l=process.argv.slice(2),u=(v,y)=>{throw process.exitCode=v,y}}else if(n||r){try{d=new URL(".",h).href}catch{}r&&(x=v=>{var y=new XMLHttpRequest;return y.open("GET",v,!1),y.responseType="arraybuffer",y.send(null),new Uint8Array(y.response)}),g=async v=>{if(U(v))return new Promise((A,P)=>{var O=new XMLHttpRequest;O.open("GET",v,!0),O.responseType="arraybuffer",O.onload=()=>{if(O.status==200||O.status==0&&O.response){A(O.response);return}P(O.status)},O.onerror=P,O.send(null)});var y=await fetch(v,{credentials:"same-origin"});if(y.ok)return y.arrayBuffer();throw new Error(y.status+" : "+y.url)}}var m=console.log.bind(console),w=console.error.bind(console),b,E=!1,U=v=>v.startsWith("file://"),C,R,F,j,_,M,k,z,H,K,G,te,ie=!1;function Ae(){var v=To.buffer;F=new Int8Array(v),_=new Int16Array(v),j=new Uint8Array(v),M=new Uint16Array(v),k=new Int32Array(v),z=new Uint32Array(v),H=new Float32Array(v),K=new Float64Array(v),G=new BigInt64Array(v),te=new BigUint64Array(v)}function Me(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)We(t.preRun.shift());N(Je)}function X(){ie=!0,_r.K()}function le(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Re(t.postRun.shift());N(nt)}function ue(v){t.onAbort?.(v),v="Aborted("+v+")",w(v),E=!0,v+=". Build with -sASSERTIONS for more info.";var y=new WebAssembly.RuntimeError(v);throw R?.(y),y}var W;function ne(){return t.locateFile?f("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function me(v){if(v==W&&b)return new Uint8Array(b);if(x)return x(v);throw"both async and sync fetching of the wasm failed"}async function ye(v){if(!b)try{var y=await g(v);return new Uint8Array(y)}catch{}return me(v)}async function Oe(v,y){try{var A=await ye(v),P=await WebAssembly.instantiate(A,y);return P}catch(O){w(`failed to asynchronously prepare wasm: ${O}`),ue(O)}}async function Ee(v,y,A){if(!v&&!U(y)&&!s)try{var P=fetch(y,{credentials:"same-origin"}),O=await WebAssembly.instantiateStreaming(P,A);return O}catch($){w(`wasm streaming compile failed: ${$}`),w("falling back to ArrayBuffer instantiation")}return Oe(y,A)}function He(){var v={a:Pp};return v}async function it(){function v($,Q){return _r=$.exports,_r=Ip(_r),Rp(_r),Ae(),_r}function y($){return v($.instance)}var A=He();if(t.instantiateWasm)return new Promise(($,Q)=>{t.instantiateWasm(A,(Z,he)=>{$(v(Z,he))})});W??(W=ne());var P=await Ee(b,W,A),O=y(P);return O}class Pe{constructor(y){th(this,"name","ExitStatus");this.message=`Program terminated with exit(${y})`,this.status=y}}var N=v=>{for(;v.length>0;)v.shift()(t)},nt=[],Re=v=>nt.push(v),Je=[],We=v=>Je.push(v);function et(v,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":return F[v>>>0];case"i8":return F[v>>>0];case"i16":return _[v>>>1>>>0];case"i32":return k[v>>>2>>>0];case"i64":return G[v>>>3>>>0];case"float":return H[v>>>2>>>0];case"double":return K[v>>>3>>>0];case"*":return z[v>>>2>>>0];default:ue(`invalid type for getValue: ${y}`)}}var Ke=!0;function I(v,y,A="i8"){switch(A.endsWith("*")&&(A="*"),A){case"i1":F[v>>>0]=y;break;case"i8":F[v>>>0]=y;break;case"i16":_[v>>>1>>>0]=y;break;case"i32":k[v>>>2>>>0]=y;break;case"i64":G[v>>>3>>>0]=BigInt(y);break;case"float":H[v>>>2>>>0]=y;break;case"double":K[v>>>3>>>0]=y;break;case"*":z[v>>>2>>>0]=y;break;default:ue(`invalid type for setValue: ${A}`)}}class S{constructor(y){this.excPtr=y,this.ptr=y-24}set_type(y){z[this.ptr+4>>>2>>>0]=y}get_type(){return z[this.ptr+4>>>2>>>0]}set_destructor(y){z[this.ptr+8>>>2>>>0]=y}get_destructor(){return z[this.ptr+8>>>2>>>0]}set_caught(y){y=y?1:0,F[this.ptr+12>>>0]=y}get_caught(){return F[this.ptr+12>>>0]!=0}set_rethrown(y){y=y?1:0,F[this.ptr+13>>>0]=y}get_rethrown(){return F[this.ptr+13>>>0]!=0}init(y,A){this.set_adjusted_ptr(0),this.set_type(y),this.set_destructor(A)}set_adjusted_ptr(y){z[this.ptr+16>>>2>>>0]=y}get_adjusted_ptr(){return z[this.ptr+16>>>2>>>0]}}var re=0,fe=0;function ve(v,y,A){v>>>=0,y>>>=0,A>>>=0;var P=new S(v);throw P.init(y,A),re=v,fe++,re}var pe=()=>ue(""),Xe={},we=v=>{for(;v.length;){var y=v.pop(),A=v.pop();A(y)}};function De(v){return this.fromWireType(z[v>>>2>>>0])}var lt={},_e={},ze={},ct=class extends Error{constructor(y){super(y),this.name="InternalError"}},at=v=>{throw new ct(v)},Fe=(v,y,A)=>{v.forEach(Z=>ze[Z]=y);function P(Z){var he=A(Z);he.length!==v.length&&at("Mismatched type converter count");for(var xe=0;xe<v.length;++xe)ee(v[xe],he[xe])}var O=new Array(y.length),$=[],Q=0;for(let[Z,he]of y.entries())_e.hasOwnProperty(he)?O[Z]=_e[he]:($.push(he),lt.hasOwnProperty(he)||(lt[he]=[]),lt[he].push(()=>{O[Z]=_e[he],++Q,Q===$.length&&P(O)}));$.length===0&&P(O)},mt=function(v){v>>>=0;var y=Xe[v];delete Xe[v];var A=y.rawConstructor,P=y.rawDestructor,O=y.fields,$=O.map(Q=>Q.getterReturnType).concat(O.map(Q=>Q.setterArgumentType));Fe([v],$,Q=>{var Z={};for(var[he,xe]of O.entries()){let be=Q[he],Ce=xe.getter,ke=xe.getterContext,qe=Q[he+O.length],Ze=xe.setter,st=xe.setterContext;Z[xe.fieldName]={read:ht=>be.fromWireType(Ce(ke,ht)),write:(ht,vt)=>{var Ut=[];Ze(st,ht,qe.toWireType(Ut,vt)),we(Ut)},optional:be.optional}}return[{name:y.name,fromWireType:be=>{var Ce={};for(var ke in Z)Ce[ke]=Z[ke].read(be);return P(be),Ce},toWireType:(be,Ce)=>{for(var ke in Z)if(!(ke in Ce)&&!Z[ke].optional)throw new TypeError(`Missing field: "${ke}"`);var qe=A();for(ke in Z)Z[ke].write(qe,Ce[ke]);return be!==null&&be.push(P,qe),qe},readValueFromPointer:De,destructorFunction:P}]})},de=v=>{v>>>=0;for(var y="";;){var A=j[v++>>>0];if(!A)return y;y+=String.fromCharCode(A)}},Ve=class extends Error{constructor(y){super(y),this.name="BindingError"}},D=v=>{throw new Ve(v)};function Te(v,y,A={}){var P=y.name;if(v||D(`type "${P}" must have a positive integer typeid pointer`),_e.hasOwnProperty(v)){if(A.ignoreDuplicateRegistrations)return;D(`Cannot register type '${P}' twice`)}if(_e[v]=y,delete ze[v],lt.hasOwnProperty(v)){var O=lt[v];delete lt[v],O.forEach($=>$())}}function ee(v,y,A={}){return Te(v,y,A)}var ae=(v,y,A)=>{switch(y){case 1:return A?P=>F[P>>>0]:P=>j[P>>>0];case 2:return A?P=>_[P>>>1>>>0]:P=>M[P>>>1>>>0];case 4:return A?P=>k[P>>>2>>>0]:P=>z[P>>>2>>>0];case 8:return A?P=>G[P>>>3>>>0]:P=>te[P>>>3>>>0];default:throw new TypeError(`invalid integer width (${y}): ${v}`)}},Le=function(v,y,A,P,O){v>>>=0,y>>>=0,A>>>=0,y=de(y);let $=P===0n,Q=Z=>Z;if($){let Z=A*8;Q=he=>BigInt.asUintN(Z,he),O=Q(O)}ee(v,{name:y,fromWireType:Q,toWireType:(Z,he)=>(typeof he=="number"&&(he=BigInt(he)),he),readValueFromPointer:ae(y,A,!$),destructorFunction:null})};function Ne(v,y,A,P){v>>>=0,y>>>=0,y=de(y),ee(v,{name:y,fromWireType:function(O){return!!O},toWireType:function(O,$){return $?A:P},readValueFromPointer:function(O){return this.fromWireType(j[O>>>0])},destructorFunction:null})}var dt=v=>({count:v.count,deleteScheduled:v.deleteScheduled,preservePointerOnDelete:v.preservePointerOnDelete,ptr:v.ptr,ptrType:v.ptrType,smartPtr:v.smartPtr,smartPtrType:v.smartPtrType}),Bt=v=>{function y(A){return A.$$.ptrType.registeredClass.name}D(y(v)+" instance already deleted")},Gt=!1,Mt=v=>{},Jt=v=>{v.smartPtr?v.smartPtrType.rawDestructor(v.smartPtr):v.ptrType.registeredClass.rawDestructor(v.ptr)},Sn=v=>{v.count.value-=1;var y=v.count.value===0;y&&Jt(v)},dn=v=>globalThis.FinalizationRegistry?(Gt=new FinalizationRegistry(y=>{Sn(y.$$)}),dn=y=>{var A=y.$$,P=!!A.smartPtr;if(P){var O={$$:A};Gt.register(y,O,y)}return y},Mt=y=>Gt.unregister(y),dn(v)):(dn=y=>y,v),fi=[],Zn=()=>{for(;fi.length;){var v=fi.pop();v.$$.deleteScheduled=!1,v.delete()}},Xr,wo=()=>{let v=mr.prototype;Object.assign(v,{isAliasOf(A){if(!(this instanceof mr)||!(A instanceof mr))return!1;var P=this.$$.ptrType.registeredClass,O=this.$$.ptr;A.$$=A.$$;for(var $=A.$$.ptrType.registeredClass,Q=A.$$.ptr;P.baseClass;)O=P.upcast(O),P=P.baseClass;for(;$.baseClass;)Q=$.upcast(Q),$=$.baseClass;return P===$&&O===Q},clone(){if(this.$$.ptr||Bt(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var A=dn(Object.create(Object.getPrototypeOf(this),{$$:{value:dt(this.$$)}}));return A.$$.count.value+=1,A.$$.deleteScheduled=!1,A},delete(){this.$$.ptr||Bt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&D("Object already scheduled for deletion"),Mt(this),Sn(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Bt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&D("Object already scheduled for deletion"),fi.push(this),fi.length===1&&Xr&&Xr(Zn),this.$$.deleteScheduled=!0,this}});let y=Symbol.dispose;y&&(v[y]=v.delete)};function mr(){}var Si=(v,y)=>Object.defineProperty(y,"name",{value:v}),zs={},gr=(v,y,A)=>{if(v[y].overloadTable===void 0){var P=v[y];v[y]=function(...O){return v[y].overloadTable.hasOwnProperty(O.length)||D(`Function '${A}' called with an invalid number of arguments (${O.length}) - expects one of (${v[y].overloadTable})!`),v[y].overloadTable[O.length].apply(this,O)},v[y].overloadTable=[],v[y].overloadTable[P.argCount]=P}},Gi=(v,y,A)=>{t.hasOwnProperty(v)?((A===void 0||t[v].overloadTable!==void 0&&t[v].overloadTable[A]!==void 0)&&D(`Cannot register public name '${v}' twice`),gr(t,v,v),t[v].overloadTable.hasOwnProperty(A)&&D(`Cannot register multiple overloads of a function with the same number of arguments (${A})!`),t[v].overloadTable[A]=y):(t[v]=y,t[v].argCount=A)},Eo=48,nl=57,il=v=>{v=v.replace(/[^a-zA-Z0-9_]/g,"$");var y=v.charCodeAt(0);return y>=Eo&&y<=nl?`_${v}`:v};function rl(v,y,A,P,O,$,Q,Z){this.name=v,this.constructor=y,this.instancePrototype=A,this.rawDestructor=P,this.baseClass=O,this.getActualType=$,this.upcast=Q,this.downcast=Z,this.pureVirtualFunctions=[]}var T=(v,y,A)=>{for(;y!==A;)y.upcast||D(`Expected null or instance of ${A.name}, got an instance of ${y.name}`),v=y.upcast(v),y=y.baseClass;return v},Y=v=>{if(v===null)return"null";var y=typeof v;return y==="object"||y==="array"||y==="function"?v.toString():""+v};function se(v,y){if(y===null)return this.isReference&&D(`null is not a valid ${this.name}`),0;y.$$||D(`Cannot pass "${Y(y)}" as a ${this.name}`),y.$$.ptr||D(`Cannot pass deleted object as a pointer of type ${this.name}`);var A=y.$$.ptrType.registeredClass,P=T(y.$$.ptr,A,this.registeredClass);return P}function oe(v,y){var A;if(y===null)return this.isReference&&D(`null is not a valid ${this.name}`),this.isSmartPointer?(A=this.rawConstructor(),v!==null&&v.push(this.rawDestructor,A),A):0;(!y||!y.$$)&&D(`Cannot pass "${Y(y)}" as a ${this.name}`),y.$$.ptr||D(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&y.$$.ptrType.isConst&&D(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);var P=y.$$.ptrType.registeredClass;if(A=T(y.$$.ptr,P,this.registeredClass),this.isSmartPointer)switch(y.$$.smartPtr===void 0&&D("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:y.$$.smartPtrType===this?A=y.$$.smartPtr:D(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:A=y.$$.smartPtr;break;case 2:if(y.$$.smartPtrType===this)A=y.$$.smartPtr;else{var O=y.clone();A=this.rawShare(A,nn.toHandle(()=>O.delete())),v!==null&&v.push(this.rawDestructor,A)}break;default:D("Unsupported sharing policy")}return A}function J(v,y){if(y===null)return this.isReference&&D(`null is not a valid ${this.name}`),0;y.$$||D(`Cannot pass "${Y(y)}" as a ${this.name}`),y.$$.ptr||D(`Cannot pass deleted object as a pointer of type ${this.name}`),y.$$.ptrType.isConst&&D(`Cannot convert argument of type ${y.$$.ptrType.name} to parameter type ${this.name}`);var A=y.$$.ptrType.registeredClass,P=T(y.$$.ptr,A,this.registeredClass);return P}var Ie=(v,y,A)=>{if(y===A)return v;if(A.baseClass===void 0)return null;var P=Ie(v,y,A.baseClass);return P===null?null:A.downcast(P)},Ge={},je=(v,y)=>{for(y===void 0&&D("ptr should not be undefined");v.baseClass;)y=v.upcast(y),v=v.baseClass;return y},Qe=(v,y)=>(y=je(v,y),Ge[y]),ut=(v,y)=>{(!y.ptrType||!y.ptr)&&at("makeClassHandle requires ptr and ptrType");var A=!!y.smartPtrType,P=!!y.smartPtr;return A!==P&&at("Both smartPtrType and smartPtr must be specified"),y.count={value:1},dn(Object.create(v,{$$:{value:y,writable:!0}}))};function ft(v){var y=this.getPointee(v);if(!y)return this.destructor(v),null;var A=Qe(this.registeredClass,y);if(A!==void 0){if(A.$$.count.value===0)return A.$$.ptr=y,A.$$.smartPtr=v,A.clone();var P=A.clone();return this.destructor(v),P}function O(){return this.isSmartPointer?ut(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:y,smartPtrType:this,smartPtr:v}):ut(this.registeredClass.instancePrototype,{ptrType:this,ptr:v})}var $=this.registeredClass.getActualType(y),Q=zs[$];if(!Q)return O.call(this);var Z;this.isConst?Z=Q.constPointerType:Z=Q.pointerType;var he=Ie(y,this.registeredClass,Z.registeredClass);return he===null?O.call(this):this.isSmartPointer?ut(Z.registeredClass.instancePrototype,{ptrType:Z,ptr:he,smartPtrType:this,smartPtr:v}):ut(Z.registeredClass.instancePrototype,{ptrType:Z,ptr:he})}var rt=()=>{Object.assign(Et.prototype,{getPointee(v){return this.rawGetPointee&&(v=this.rawGetPointee(v)),v},destructor(v){this.rawDestructor?.(v)},readValueFromPointer:De,fromWireType:ft})};function Et(v,y,A,P,O,$,Q,Z,he,xe,be){this.name=v,this.registeredClass=y,this.isReference=A,this.isConst=P,this.isSmartPointer=O,this.pointeeType=$,this.sharingPolicy=Q,this.rawGetPointee=Z,this.rawConstructor=he,this.rawShare=xe,this.rawDestructor=be,!O&&y.baseClass===void 0?P?(this.toWireType=se,this.destructorFunction=null):(this.toWireType=J,this.destructorFunction=null):this.toWireType=oe}var zt=(v,y,A)=>{t.hasOwnProperty(v)||at("Replacing nonexistent public symbol"),t[v].overloadTable!==void 0&&A!==void 0?t[v].overloadTable[A]=y:(t[v]=y,t[v].argCount=A)},Ht=v=>Hs.get(v),In=(v,y,A=[],P=!1)=>{var O=Ht(y),$=O(...A);function Q(Z){return v[0]=="p"?Z>>>0:Z}return Q($)},Ct=(v,y,A=!1)=>(...P)=>In(v,y,P,A),Ye=(v,y,A=!1)=>{v=de(v);function P(){if(v.includes("p"))return Ct(v,y,A);var $=Ht(y);return $}var O=P();return typeof O!="function"&&D(`unknown function pointer with signature ${v}: ${y}`),O};class an extends Error{}var At=v=>{var y=Qu(v),A=de(y);return wi(y),A},wn=(v,y)=>{var A=[],P={};function O($){if(!P[$]&&!_e[$]){if(ze[$]){ze[$].forEach(O);return}A.push($),P[$]=!0}}throw y.forEach(O),new an(`${v}: `+A.map(At).join([", "]))};function Wi(v,y,A,P,O,$,Q,Z,he,xe,be,Ce,ke){v>>>=0,y>>>=0,A>>>=0,P>>>=0,O>>>=0,$>>>=0,Q>>>=0,Z>>>=0,he>>>=0,xe>>>=0,be>>>=0,Ce>>>=0,ke>>>=0,be=de(be),$=Ye(O,$),Z&&(Z=Ye(Q,Z)),xe&&(xe=Ye(he,xe)),ke=Ye(Ce,ke);var qe=il(be);Gi(qe,function(){wn(`Cannot construct ${be} due to unbound types`,[P])}),Fe([v,y,A],P?[P]:[],Ze=>{var xn;Ze=Ze[0];var st,ht;P?(st=Ze.registeredClass,ht=st.instancePrototype):ht=mr.prototype;var vt=Si(be,function(...Nn){if(Object.getPrototypeOf(this)!==Ut)throw new Ve(`Use 'new' to construct ${be}`);if(Nt.constructor_body===void 0)throw new Ve(`${be} has no accessible constructor`);var Hn=Nt.constructor_body[Nn.length];if(Hn===void 0)throw new Ve(`Tried to invoke ctor of ${be} with invalid number of parameters (${Nn.length}) - expected (${Object.keys(Nt.constructor_body).toString()}) parameters instead!`);return Hn.apply(this,Nn)}),Ut=Object.create(ht,{constructor:{value:vt}});vt.prototype=Ut;var Nt=new rl(be,vt,Ut,ke,st,$,Z,xe);Nt.baseClass&&((xn=Nt.baseClass).__derivedClasses??(xn.__derivedClasses=[]),Nt.baseClass.__derivedClasses.push(Nt));var fn=new Et(be,Nt,!0,!1,!1),ln=new Et(be+"*",Nt,!1,!1,!1),yn=new Et(be+" const*",Nt,!1,!0,!1);return zs[v]={pointerType:ln,constPointerType:yn},zt(qe,vt),[fn,ln,yn]})}var vn=(v,y)=>{for(var A=[],P=0;P<v;P++)A.push(z[y+P*4>>>2>>>0]);return A};function Vs(v){for(var y=1;y<v.length;++y)if(v[y]!==null&&v[y].destructorFunction===void 0)return!0;return!1}var Kt={ftfn:function(y,A,P,O,$,Q,Z,he){return function(xe){var be=he(null,xe),Ce=P(O,be),ke=Q(Ce);return ke}},ftf:function(y,A,P,O,$,Q,Z){return function(){var he=P(O),xe=Q(he);return xe}},tffn:function(y,A,P,O,$,Q,Z){return function(){var he=Z(null,this);P(O,he)}},ttfn:function(y,A,P,O,$,Q,Z){return function(){var he=Z(null,this),xe=P(O,he),be=Q(xe);return be}},ttfnn:function(y,A,P,O,$,Q,Z,he){return function(xe){var be=Z(null,this),Ce=he(null,xe),ke=P(O,be,Ce),qe=Q(ke);return qe}},ttfnntnnn:function(y,A,P,O,$,Q,Z,he,xe,be,Ce,ke,qe){return function(Ze,st,ht,vt,Ut){var Nt=Z(null,this),fn=he(null,Ze),ln=xe(null,st),yn=be(null,ht),xn=Ce(null,vt),Nn=ke(null,Ut),Hn=P(O,Nt,fn,ln,yn,xn,Nn);qe(ln);var L=Q(Hn);return L}},tffnt:function(y,A,P,O,$,Q,Z,he,xe){return function(be){var Ce=Z(null,this),ke=he(null,be);P(O,Ce,ke),xe(ke)}},tffnnt:function(y,A,P,O,$,Q,Z,he,xe,be){return function(Ce,ke){var qe=Z(null,this),Ze=he(null,Ce),st=xe(null,ke);P(O,qe,Ze,st),be(st)}},ttfnnt:function(y,A,P,O,$,Q,Z,he,xe,be){return function(Ce,ke){var qe=Z(null,this),Ze=he(null,Ce),st=xe(null,ke),ht=P(O,qe,Ze,st);be(st);var vt=Q(ht);return vt}},tffnn:function(y,A,P,O,$,Q,Z,he){return function(xe){var be=Z(null,this),Ce=he(null,xe);P(O,be,Ce)}},tffnnn:function(y,A,P,O,$,Q,Z,he,xe){return function(be,Ce){var ke=Z(null,this),qe=he(null,be),Ze=xe(null,Ce);P(O,ke,qe,Ze)}},ttfnnn:function(y,A,P,O,$,Q,Z,he,xe){return function(be,Ce){var ke=Z(null,this),qe=he(null,be),Ze=xe(null,Ce),st=P(O,ke,qe,Ze),ht=Q(st);return ht}},ttfnt:function(y,A,P,O,$,Q,Z,he,xe){return function(be){var Ce=Z(null,this),ke=he(null,be),qe=P(O,Ce,ke);xe(ke);var Ze=Q(qe);return Ze}},ttfnnnnt:function(y,A,P,O,$,Q,Z,he,xe,be,Ce,ke){return function(qe,Ze,st,ht){var vt=Z(null,this),Ut=he(null,qe),Nt=xe(null,Ze),fn=be(null,st),ln=Ce(null,ht),yn=P(O,vt,Ut,Nt,fn,ln);ke(ln);var xn=Q(yn);return xn}},ftfnn:function(y,A,P,O,$,Q,Z,he,xe){return function(be,Ce){var ke=he(null,be),qe=xe(null,Ce),Ze=P(O,ke,qe),st=Q(Ze);return st}},ftftn:function(y,A,P,O,$,Q,Z,he,xe,be){return function(Ce,ke){var qe=he(null,Ce),Ze=xe(null,ke),st=P(O,qe,Ze);be(qe);var ht=Q(st);return ht}},ftfnt:function(y,A,P,O,$,Q,Z,he,xe,be){return function(Ce,ke){var qe=he(null,Ce),Ze=xe(null,ke),st=P(O,qe,Ze);be(Ze);var ht=Q(st);return ht}},fffnn:function(y,A,P,O,$,Q,Z,he,xe){return function(be,Ce){var ke=he(null,be),qe=xe(null,Ce);P(O,ke,qe)}},ttfntn:function(y,A,P,O,$,Q,Z,he,xe,be){return function(Ce,ke){var qe=Z(null,this),Ze=he(null,Ce),st=xe(null,ke),ht=P(O,qe,Ze,st);be(Ze);var vt=Q(ht);return vt}},ttfnnnn:function(y,A,P,O,$,Q,Z,he,xe,be){return function(Ce,ke,qe){var Ze=Z(null,this),st=he(null,Ce),ht=xe(null,ke),vt=be(null,qe),Ut=P(O,Ze,st,ht,vt),Nt=Q(Ut);return Nt}},ttfntt:function(y,A,P,O,$,Q,Z,he,xe,be,Ce){return function(ke,qe){var Ze=Z(null,this),st=he(null,ke),ht=xe(null,qe),vt=P(O,Ze,st,ht);be(st),Ce(ht);var Ut=Q(vt);return Ut}},ftfnnntn:function(y,A,P,O,$,Q,Z,he,xe,be,Ce,ke,qe){return function(Ze,st,ht,vt,Ut){var Nt=he(null,Ze),fn=xe(null,st),ln=be(null,ht),yn=Ce(null,vt),xn=ke(null,Ut),Nn=P(O,Nt,fn,ln,yn,xn);qe(yn);var Hn=Q(Nn);return Hn}},ftfnnnnt:function(y,A,P,O,$,Q,Z,he,xe,be,Ce,ke,qe){return function(Ze,st,ht,vt,Ut){var Nt=he(null,Ze),fn=xe(null,st),ln=be(null,ht),yn=Ce(null,vt),xn=ke(null,Ut),Nn=P(O,Nt,fn,ln,yn,xn);qe(xn);var Hn=Q(Nn);return Hn}},ftfnnnn:function(y,A,P,O,$,Q,Z,he,xe,be,Ce){return function(ke,qe,Ze,st){var ht=he(null,ke),vt=xe(null,qe),Ut=be(null,Ze),Nt=Ce(null,st),fn=P(O,ht,vt,Ut,Nt),ln=Q(fn);return ln}},ftfntn:function(y,A,P,O,$,Q,Z,he,xe,be,Ce){return function(ke,qe,Ze){var st=he(null,ke),ht=xe(null,qe),vt=be(null,Ze),Ut=P(O,st,ht,vt);Ce(ht);var Nt=Q(Ut);return Nt}},ftfntnnn:function(y,A,P,O,$,Q,Z,he,xe,be,Ce,ke,qe){return function(Ze,st,ht,vt,Ut){var Nt=he(null,Ze),fn=xe(null,st),ln=be(null,ht),yn=Ce(null,vt),xn=ke(null,Ut),Nn=P(O,Nt,fn,ln,yn,xn);qe(fn);var Hn=Q(Nn);return Hn}},fff:function(y,A,P,O,$,Q,Z){return function(){P(O)}}};function pi(v,y,A,P){let O=[y?"t":"f",A?"t":"f",P?"t":"f"];for(let $=y?1:2;$<v.length;++$){let Q=v[$],Z="";Q.destructorFunction===void 0?Z="u":Q.destructorFunction===null?Z="n":Z="t",O.push(Z)}return O.join("")}function vr(v,y,A,P,O,$){var Q=y.length;Q<2&&D("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var Z=y[1]!==null&&A!==null,he=Vs(y),xe=!y[0].isVoid,be=y[0],Ce=y[1],ke=[v,D,P,O,we,be.fromWireType.bind(be),Ce?.toWireType.bind(Ce)],qe=2;qe<Q;++qe){var Ze=y[qe];ke.push(Ze.toWireType.bind(Ze))}if(!he)for(var qe=Z?1:2;qe<y.length;++qe)y[qe].destructorFunction!==null&&ke.push(y[qe].destructorFunction);var st=pi(y,Z,xe,$),ht=Kt[st](...ke);return Si(v,ht)}var Un=function(v,y,A,P,O,$){v>>>=0,A>>>=0,P>>>=0,O>>>=0,$>>>=0;var Q=vn(y,A);O=Ye(P,O),Fe([],[v],Z=>{Z=Z[0];var he=`constructor ${Z.name}`;if(Z.registeredClass.constructor_body===void 0&&(Z.registeredClass.constructor_body=[]),Z.registeredClass.constructor_body[y-1]!==void 0)throw new Ve(`Cannot register multiple constructors with identical number of parameters (${y-1}) for class '${Z.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return Z.registeredClass.constructor_body[y-1]=()=>{wn(`Cannot construct ${Z.name} due to unbound types`,Q)},Fe([],Q,xe=>(xe.splice(1,0,null),Z.registeredClass.constructor_body[y-1]=vr(he,xe,null,O,$),[])),[]})},qr=v=>{v=v.trim();let y=v.indexOf("(");return y===-1?v:v.slice(0,y)},sl=function(v,y,A,P,O,$,Q,Z,he,xe){v>>>=0,y>>>=0,P>>>=0,O>>>=0,$>>>=0,Q>>>=0;var be=vn(A,P);y=de(y),y=qr(y),$=Ye(O,$,he),Fe([],[v],Ce=>{Ce=Ce[0];var ke=`${Ce.name}.${y}`;y.startsWith("@@")&&(y=Symbol[y.substring(2)]),Z&&Ce.registeredClass.pureVirtualFunctions.push(y);function qe(){wn(`Cannot call ${ke} due to unbound types`,be)}var Ze=Ce.registeredClass.instancePrototype,st=Ze[y];return st===void 0||st.overloadTable===void 0&&st.className!==Ce.name&&st.argCount===A-2?(qe.argCount=A-2,qe.className=Ce.name,Ze[y]=qe):(gr(Ze,y,ke),Ze[y].overloadTable[A-2]=qe),Fe([],be,ht=>{var vt=vr(ke,ht,Ce,$,Q,he);return Ze[y].overloadTable===void 0?(vt.argCount=A-2,Ze[y]=vt):Ze[y].overloadTable[A-2]=vt,[]}),[]})},Ao=function(v,y,A){v>>>=0,y>>>=0,v=de(v),Fe([],[y],P=>(P=P[0],t[v]=P.fromWireType(A),[]))},Hu=[],yr=[0,1,,1,null,1,!0,1,!1,1];function ol(v){v>>>=0,v>9&&--yr[v+1]===0&&(yr[v]=void 0,Hu.push(v))}var nn={toValue:v=>(v||D(`Cannot use deleted val. handle = ${v}`),yr[v]),toHandle:v=>{switch(v){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let y=Hu.pop()||yr.length;return yr[y]=v,yr[y+1]=1,y}}}},Gu={name:"emscripten::val",fromWireType:v=>{var y=nn.toValue(v);return ol(v),y},toWireType:(v,y)=>nn.toHandle(y),readValueFromPointer:De,destructorFunction:null};function Rf(v){return v>>>=0,ee(v,Gu)}var al=(v,y,A)=>{switch(y){case 1:return A?function(P){return this.fromWireType(F[P>>>0])}:function(P){return this.fromWireType(j[P>>>0])};case 2:return A?function(P){return this.fromWireType(_[P>>>1>>>0])}:function(P){return this.fromWireType(M[P>>>1>>>0])};case 4:return A?function(P){return this.fromWireType(k[P>>>2>>>0])}:function(P){return this.fromWireType(z[P>>>2>>>0])};default:throw new TypeError(`invalid integer width (${y}): ${v}`)}};function Pf(v){return v===0?"object":v===1?"number":"string"}function If(v,y,A,P,O){v>>>=0,y>>>=0,A>>>=0,y=de(y);let $=Pf(O);switch($){case"object":{let xe=function(){};xe.values={},ee(v,{name:y,constructor:xe,valueType:$,fromWireType:function(be){return this.constructor.values[be]},toWireType:(be,Ce)=>Ce.value,readValueFromPointer:al(y,A,P),destructorFunction:null}),Gi(y,xe);break}case"number":{var Q={};ee(v,{name:y,keysMap:Q,valueType:$,fromWireType:xe=>xe,toWireType:(xe,be)=>be,readValueFromPointer:al(y,A,P),destructorFunction:null}),Gi(y,Q),delete t[y].argCount;break}case"string":{var Z={},he={},Q={};ee(v,{name:y,valuesMap:Z,reverseMap:he,keysMap:Q,valueType:$,fromWireType:function(be){return this.reverseMap[be]},toWireType:function(be,Ce){return this.valuesMap[Ce]},readValueFromPointer:al(y,A,P),destructorFunction:null}),Gi(y,Q),delete t[y].argCount;break}}}var Wu=(v,y)=>{var A=_e[v];return A===void 0&&D(`${y} has unknown type ${At(v)}`),A};function Lf(v,y,A){v>>>=0,y>>>=0;var P=Wu(v,"enum");switch(y=de(y),P.valueType){case"object":{var O=P.constructor,$=Object.create(P.constructor.prototype,{value:{value:A},constructor:{value:Si(`${P.name}_${y}`,function(){})}});O.values[A]=$,O[y]=$;break}case"number":{P.keysMap[y]=A;break}case"string":{P.valuesMap[y]=A,P.reverseMap[A]=y,P.keysMap[y]=y;break}}}var Df=(v,y)=>{switch(y){case 4:return function(A){return this.fromWireType(H[A>>>2>>>0])};case 8:return function(A){return this.fromWireType(K[A>>>3>>>0])};default:throw new TypeError(`invalid float width (${y}): ${v}`)}},Uf=function(v,y,A){v>>>=0,y>>>=0,A>>>=0,y=de(y),ee(v,{name:y,fromWireType:P=>P,toWireType:(P,O)=>O,readValueFromPointer:Df(y,A),destructorFunction:null})};function Nf(v,y,A,P,O,$,Q,Z){v>>>=0,A>>>=0,P>>>=0,O>>>=0,$>>>=0;var he=vn(y,A);v=de(v),v=qr(v),O=Ye(P,O,Q),Gi(v,function(){wn(`Cannot call ${v} due to unbound types`,he)},y-1),Fe([],he,xe=>{var be=[xe[0],null].concat(xe.slice(1));return zt(v,vr(v,be,null,O,$,Q),y-1),[]})}var Ff=function(v,y,A,P,O){v>>>=0,y>>>=0,A>>>=0,y=de(y);let $=P===0,Q=he=>he;if($){var Z=32-8*A;Q=he=>he<<Z>>>Z,O=Q(O)}ee(v,{name:y,fromWireType:Q,toWireType:(he,xe)=>xe,readValueFromPointer:ae(y,A,P!==0),destructorFunction:null})},Of=(v,y,A)=>{let P=(O,$)=>{let Q=0;return{next(){if(Q>=O)return{done:!0};let Z=Q;return Q++,{value:$(Z),done:!1}},[Symbol.iterator](){return this}}};v[Symbol.iterator]||(v[Symbol.iterator]=function(){let O=this[y]();return P(O,$=>this[A]($))})},Bf=function(v,y,A,P){v>>>=0,y>>>=0,A>>>=0,P>>>=0,A=de(A),P=de(P),Fe([],[v,y],O=>{let $=O[0];return Of($.registeredClass.instancePrototype,A,P),[]})};function kf(v,y,A){v>>>=0,A>>>=0;var P=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],O=P[y];function $(Q){var Z=z[Q>>>2>>>0],he=z[Q+4>>>2>>>0];return new O(F.buffer,he,Z)}A=de(A),ee(v,{name:A,fromWireType:$,readValueFromPointer:$},{ignoreDuplicateRegistrations:!0})}var zf=Object.assign({optional:!0},Gu);function Vf(v,y){v>>>=0,y>>>=0,ee(v,zf)}var Hf=(v,y,A,P)=>{if(A>>>=0,!(P>0))return 0;for(var O=A,$=A+P-1,Q=0;Q<v.length;++Q){var Z=v.codePointAt(Q);if(Z<=127){if(A>=$)break;y[A++>>>0]=Z}else if(Z<=2047){if(A+1>=$)break;y[A++>>>0]=192|Z>>6,y[A++>>>0]=128|Z&63}else if(Z<=65535){if(A+2>=$)break;y[A++>>>0]=224|Z>>12,y[A++>>>0]=128|Z>>6&63,y[A++>>>0]=128|Z&63}else{if(A+3>=$)break;y[A++>>>0]=240|Z>>18,y[A++>>>0]=128|Z>>12&63,y[A++>>>0]=128|Z>>6&63,y[A++>>>0]=128|Z&63,Q++}}return y[A>>>0]=0,A-O},Gf=(v,y,A)=>Hf(v,j,y,A),Wf=v=>{for(var y=0,A=0;A<v.length;++A){var P=v.charCodeAt(A);P<=127?y++:P<=2047?y+=2:P>=55296&&P<=57343?(y+=4,++A):y+=3}return y},Xu=globalThis.TextDecoder&&new TextDecoder,qu=(v,y,A,P)=>{var O=y+A;if(P)return O;for(;v[y]&&!(y>=O);)++y;return y},Xf=(v,y=0,A,P)=>{y>>>=0;var O=qu(v,y,A,P);if(O-y>16&&v.buffer&&Xu)return Xu.decode(v.subarray(y,O));for(var $="";y<O;){var Q=v[y++];if(!(Q&128)){$+=String.fromCharCode(Q);continue}var Z=v[y++]&63;if((Q&224)==192){$+=String.fromCharCode((Q&31)<<6|Z);continue}var he=v[y++]&63;if((Q&240)==224?Q=(Q&15)<<12|Z<<6|he:Q=(Q&7)<<18|Z<<12|he<<6|v[y++]&63,Q<65536)$+=String.fromCharCode(Q);else{var xe=Q-65536;$+=String.fromCharCode(55296|xe>>10,56320|xe&1023)}}return $},qf=(v,y,A)=>(v>>>=0,v?Xf(j,v,y,A):"");function Yf(v,y){v>>>=0,y>>>=0,y=de(y);var A=!0;ee(v,{name:y,fromWireType(P){var O=z[P>>>2>>>0],$=P+4,Q;if(A)Q=qf($,O,!0);else{Q="";for(var Z=0;Z<O;++Z)Q+=String.fromCharCode(j[$+Z>>>0])}return wi(P),Q},toWireType(P,O){O instanceof ArrayBuffer&&(O=new Uint8Array(O));var $,Q=typeof O=="string";Q||ArrayBuffer.isView(O)&&O.BYTES_PER_ELEMENT==1||D("Cannot pass non-string to std::string"),A&&Q?$=Wf(O):$=O.length;var Z=hl(4+$+1),he=Z+4;if(z[Z>>>2>>>0]=$,Q)if(A)Gf(O,he,$+1);else for(var xe=0;xe<$;++xe){var be=O.charCodeAt(xe);be>255&&(wi(Z),D("String has UTF-16 code units that do not fit in 8 bits")),j[he+xe>>>0]=be}else j.set(O,he>>>0);return P!==null&&P.push(wi,Z),Z},readValueFromPointer:De,destructorFunction(P){wi(P)}})}var Yu=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,$f=(v,y,A)=>{var P=v>>>1,O=qu(M,P,y/2,A);if(O-P>16&&Yu)return Yu.decode(M.subarray(P>>>0,O>>>0));for(var $="",Q=P;Q<O;++Q){var Z=M[Q>>>0];$+=String.fromCharCode(Z)}return $},jf=(v,y,A)=>{if(A??(A=2147483647),A<2)return 0;A-=2;for(var P=y,O=A<v.length*2?A/2:v.length,$=0;$<O;++$){var Q=v.charCodeAt($);_[y>>>1>>>0]=Q,y+=2}return _[y>>>1>>>0]=0,y-P},Zf=v=>v.length*2,Jf=(v,y,A)=>{for(var P="",O=v>>>2,$=0;!($>=y/4);$++){var Q=z[O+$>>>0];if(!Q&&!A)break;P+=String.fromCodePoint(Q)}return P},Kf=(v,y,A)=>{if(y>>>=0,A??(A=2147483647),A<4)return 0;for(var P=y,O=P+A-4,$=0;$<v.length;++$){var Q=v.codePointAt($);if(Q>65535&&$++,k[y>>>2>>>0]=Q,y+=4,y+4>O)break}return k[y>>>2>>>0]=0,y-P},Qf=v=>{for(var y=0,A=0;A<v.length;++A){var P=v.codePointAt(A);P>65535&&A++,y+=4}return y};function ep(v,y,A){v>>>=0,y>>>=0,A>>>=0,A=de(A);var P,O,$;y===2?(P=$f,O=jf,$=Zf):(P=Jf,O=Kf,$=Qf),ee(v,{name:A,fromWireType:Q=>{var Z=z[Q>>>2>>>0],he=P(Q+4,Z*y,!0);return wi(Q),he},toWireType:(Q,Z)=>{typeof Z!="string"&&D(`Cannot pass non-string to C++ string type ${A}`);var he=$(Z),xe=hl(4+he+y);return z[xe>>>2>>>0]=he/y,O(Z,xe+4,he+y),Q!==null&&Q.push(wi,xe),xe},readValueFromPointer:De,destructorFunction(Q){wi(Q)}})}function tp(v,y,A,P,O,$){v>>>=0,y>>>=0,A>>>=0,P>>>=0,O>>>=0,$>>>=0,Xe[v]={name:de(y),rawConstructor:Ye(A,P),rawDestructor:Ye(O,$),fields:[]}}function np(v,y,A,P,O,$,Q,Z,he,xe){v>>>=0,y>>>=0,A>>>=0,P>>>=0,O>>>=0,$>>>=0,Q>>>=0,Z>>>=0,he>>>=0,xe>>>=0,Xe[v].fields.push({fieldName:de(y),getterReturnType:A,getter:Ye(P,O),getterContext:$,setterArgumentType:Q,setter:Ye(Z,he),setterContext:xe})}var ip=function(v,y){v>>>=0,y>>>=0,y=de(y),ee(v,{isVoid:!0,name:y,fromWireType:()=>{},toWireType:(A,P)=>{}})};function rp(v,y){v>>>=0,y>>>=0,v=nn.toValue(v),y=nn.toValue(y),v.set(y)}var ll=[],sp=v=>{var y=ll.length;return ll.push(v),y},op=(v,y)=>{for(var A=new Array(v),P=0;P<v;++P)A[P]=Wu(z[y+P*4>>>2>>>0],`parameter ${P}`);return A},ap=(v,y,A)=>{var P=[],O=v(P,A);return P.length&&(z[y>>>2>>>0]=nn.toHandle(P)),O},lp={},$u=v=>{var y=lp[v];return y===void 0?de(v):y},cp=function(v,y,A){y>>>=0;var P=8,[O,...$]=op(v,y),Q=O.toWireType.bind(O),Z=$.map(Ce=>Ce.readValueFromPointer.bind(Ce));v--;var he=new Array(v),xe=(Ce,ke,qe,Ze)=>{for(var st=0,ht=0;ht<v;++ht)he[ht]=Z[ht](Ze+st),st+=P;var vt;switch(A){case 0:vt=nn.toValue(Ce).apply(null,he);break;case 2:vt=Reflect.construct(nn.toValue(Ce),he);break;case 3:vt=he[0];break;case 1:vt=nn.toValue(Ce)[$u(ke)](...he);break}return ap(Q,qe,vt)},be=`methodCaller<(${$.map(Ce=>Ce.name)}) => ${O.name}>`;return sp(Si(be,xe))};function up(v,y){return v>>>=0,y>>>=0,v=nn.toValue(v),y=nn.toValue(y),v==y}function hp(v,y){return v>>>=0,y>>>=0,v=nn.toValue(v),y=nn.toValue(y),nn.toHandle(v[y])}function dp(v){v>>>=0,v>9&&(yr[v+1]+=1)}function fp(v,y,A,P,O){return v>>>=0,y>>>=0,A>>>=0,P>>>=0,O>>>=0,ll[v](y,A,P,O)}function pp(v){return v>>>=0,nn.toHandle($u(v))}function mp(){return nn.toHandle({})}function gp(v){v>>>=0;var y=nn.toValue(v);we(y),ol(v)}function vp(v,y,A){v>>>=0,y>>>=0,A>>>=0,v=nn.toValue(v),y=nn.toValue(y),A=nn.toValue(A),v[y]=A}var yp=()=>4294901760,xp=(v,y)=>Math.ceil(v/y)*y,_p=v=>{var y=To.buffer.byteLength,A=(v-y+65535)/65536|0;try{return To.grow(A),Ae(),1}catch{}};function Mp(v){v>>>=0;var y=j.length,A=yp();if(v>A)return!1;for(var P=1;P<=4;P*=2){var O=y*(1+.2/P);O=Math.min(O,v+100663296);var $=Math.min(A,xp(Math.max(v,O),65536)),Q=_p($);if(Q)return!0}return!1}var bp=(v,y)=>{if(xr)for(var A=v;A<v+y;A++){var P=Ht(A);P&&xr.set(P,A)}},xr,Sp=v=>(xr||(xr=new WeakMap,bp(0,Hs.length)),xr.get(v)||0),cl=[],wp=()=>cl.length?cl.pop():Hs.grow(1),ul=(v,y)=>Hs.set(v,y),ju=v=>{let y=v.length;return[y%128|128,y>>7,...v]},Ep={i:127,p:127,j:126,f:125,d:124,e:111},Zu=v=>ju(Array.from(v,y=>{var A=Ep[y];return A})),Ap=(v,y)=>{var A=Uint8Array.of(0,97,115,109,1,0,0,0,1,...ju([1,96,...Zu(y.slice(1)),...Zu(y[0]==="v"?"":y[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),P=new WebAssembly.Module(A),O=new WebAssembly.Instance(P,{e:{f:v}}),$=O.exports.f;return $},Ju=(v,y)=>{var A=Sp(v);if(A)return A;var P=wp();try{ul(P,v)}catch($){if(!($ instanceof TypeError))throw $;var O=Ap(v,y);ul(P,O)}return xr.set(v,P),P},Ku=v=>{xr.delete(Ht(v)),ul(v,null),cl.push(v)};if(wo(),rt(),t.noExitRuntime&&(Ke=t.noExitRuntime),t.print&&(m=t.print),t.printErr&&(w=t.printErr),t.wasmBinary&&(b=t.wasmBinary),t.arguments&&(l=t.arguments),t.thisProgram&&(c=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=Ju,t.removeFunction=Ku;var Qu,hl,wi,Tp,Cp,To,Hs;function Rp(v){Qu=v.L,hl=v.N,wi=v.O,Tp=To=v.J,Cp=Hs=v.M}var Pp={q:ve,C:pe,l:mt,x:Le,F:Ne,i:Wi,k:Un,a:sl,I:Ao,D:Rf,A:If,z:Lf,w:Uf,c:Nf,j:Ff,n:Bf,d:kf,o:Vf,E:Yf,s:ep,m:tp,h:np,G:ip,r:rp,g:cp,b:ol,p:up,H:hp,y:dp,f:fp,t:pp,u:mp,e:gp,v:vp,B:Mp};function Ip(v){v=Object.assign({},v);var y=P=>O=>P(O)>>>0,A=P=>()=>P()>>>0;return v.L=y(v.L),v.N=y(v.N),v._emscripten_stack_alloc=y(v._emscripten_stack_alloc),v.emscripten_stack_get_current=A(v.emscripten_stack_get_current),v}function Lp(){Me();function v(){t.calledRun=!0,!E&&(X(),C?.(t),t.onRuntimeInitialized?.(),le())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),v()},1)):v()}var _r;return _r=await it(),Lp(),ie?e=t:e=new Promise((v,y)=>{C=v,R=y}),e}var vf=A_;var Ha=class extends Es{constructor(){super();let e=new Nr;e.deleteAttribute("uv");let t=new Fr({side:Tn}),n=new Fr,r=new Fa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ot(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Ot(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Ot(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Ot(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ot(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new Ot(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new Ot(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let d=new Ot(e,Ns(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new Ot(e,Ns(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Ot(e,Ns(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Ot(e,Ns(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let p=new Ot(e,Ns(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new Ot(e,Ns(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ns(i){let e=new ti;return e.color.setScalar(i),e}globalThis.solarCamera=function(i,e,t,{min:n=.4,max:r=4,low:s=-1.42,high:o=1.42,joint:a,pan:l,home:c}={}){let u=(C,R,F)=>Math.max(R,Math.min(C,F)),h=e.active,d=!1,f=null,g=null,x=0,p=1,m;function w(C,R,F){let j=i.getBoundingClientRect(),_=C/e.magnify;l&&(e.panX+=(R-j.left-j.width/2-e.panX)*(1-_),e.panY+=(F-j.top-j.height/2-e.panY)*(1-_)),e.magnify=C}let b=()=>{let[C,R]=h.values();return C&&R?Math.hypot(C.x-R.x,C.y-R.y):0},E=()=>{d=!1,h.clear(),f=g=null,i.style.cursor="grab",t()};i.style.touchAction="none",i.style.cursor="grab",i.addEventListener("pointerdown",C=>{C.button===2||h.size>=2||(i.setPointerCapture(C.pointerId),h.set(C.pointerId,{x:C.clientX,y:C.clientY}),i.style.cursor="grabbing",h.size===2?(d=!0,g=f=null,x=b(),p=e.magnify):g={x:C.clientX,y:C.clientY,t:C.timeStamp})}),i.addEventListener("pointermove",C=>{let R=h.get(C.pointerId);if(!R)return;let F=C.clientX,j=C.clientY,_=F-R.x,M=j-R.y;if(h.set(C.pointerId,{x:F,y:j}),d){if(h.size<2)return;if(l&&(i.dispatchEvent(new Event("panning")),e.panX=u(e.panX+_/2,-i.clientWidth*.75,i.clientWidth*.75),e.panY=u(e.panY+M/2,-i.clientHeight*.75,i.clientHeight*.75)),x<12){x=b(),p=e.magnify;return}let[k,z]=h.values();w(u(p*b()/x,n,r),(k.x+z.x)/2,(k.y+z.y)/2)}else{g&&Math.hypot(F-g.x,j-g.y)>6&&(g=f=null);let k=document.getElementById("pan")?.getAttribute("aria-pressed")==="true",z=k||C.buttons===4?null:a?.();if(z&&z!=="camera"){let H=document.querySelector('[data-joint="'+z+'"]');H&&(H.value=String(+H.value+(_-M)*.5),H.dispatchEvent(new Event("input",{bubbles:!0})))}else if(l&&(k||C.buttons===4||C.shiftKey||e.fixed))e.panX=u(e.panX+_,-i.clientWidth*.75,i.clientWidth*.75),e.panY=u(e.panY+M,-i.clientHeight*.75,i.clientHeight*.75);else{let H=u(2.6/Math.max(1,i.clientWidth),.003,.007);e.yaw-=u(_,-60,60)*H,e.pitch=u(e.pitch+u(M,-60,60)*H,s,o)}}t()});function U(C){h.delete(C.pointerId)&&(C.type==="pointerup"&&g&&!d&&C.timeStamp-g.t<230&&Math.hypot(C.clientX-g.x,C.clientY-g.y)<7?f&&C.timeStamp-f.t<300&&Math.hypot(g.x-f.x,g.y-f.y)<24?(c?.(),f=null):f=g:f=null,g=null,h.size||(d=!1,i.style.cursor="grab"),t())}for(let C of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(C,U);return window.addEventListener("blur",E),i.addEventListener("wheel",C=>{C.preventDefault(),e.wheeling=!0,clearTimeout(m),m=setTimeout(()=>{e.wheeling=!1,t()},140),w(u(e.magnify*Math.exp(-u(C.deltaY,-240,240)*.0012),n,r),C.clientX,C.clientY),t()},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(()=>t()),e.observer.observe(i)):window.addEventListener("resize",t),e};function yf(i,e){let t={active:new Map,pending:0};function n(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{Object.assign(t,{yaw:-.77,pitch:.92,magnify:1,panX:0,panY:0}),n()},t.home(),globalThis.solarCamera(i,t,n,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home}),i.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),n()}),t}var ni=i=>new q(...i),eb=new q(0,1,0),tb=2*Math.PI,xf=(i,e,t)=>Math.max(e,Math.min(i,t));function T_(i,e,t,n,r,s,o){let a=Js(e,o),l=new Uint8Array(t*t),c=new Uint8Array(t*t),u=t/n;for(let[h,d,f]of a){if(d<=0){for(let g=0;g<l.length;g++)l[g]++;continue}c.fill(0);for(let{points:g,indices:x}of i){let p=new Float32Array(g.length);for(let m=0;m<g.length;m+=3)p[m]=(g[m]-g[m+1]*h/d-r)*u+t/2,p[m+1]=(g[m+2]-g[m+1]*f/d-s)*u+t/2;for(let m=0;m<x.length;m+=3){let w=3*x[m],b=3*x[m+1],E=3*x[m+2];p[w+1]>p[b+1]&&([w,b]=[b,w]),p[b+1]>p[E+1]&&([b,E]=[E,b]),p[w+1]>p[b+1]&&([w,b]=[b,w]);let U=p[w+1],C=p[b+1],R=p[E+1];if(!(R<=0||U>=t||U===R))for(let F=Math.max(0,Math.ceil(U-.5));F<Math.min(t,R-.5);F++){let j=F+.5,_=j<C?w:b,M=j<C?b:E,k=p[w]+(j-U)*(p[E]-p[w])/(R-U),z=p[_]+(j-p[_+1])*(p[M]-p[_])/(p[M+1]-p[_+1]),H=Math.max(0,Math.ceil(Math.min(k,z)-.5)),K=Math.min(t,Math.ceil(Math.max(k,z)-.5));H<K&&c.fill(1,F*t+H,F*t+K)}}}for(let g=0;g<l.length;g++)l[g]+=c[g]}return l}function Du(i,e=.34,t=.76){return new Fr({color:i,roughness:e,metalness:t,side:Dn})}function Uu(i){for(let e of[...i.children])e.geometry?.dispose(),e.material?.dispose(),i.remove(e)}function Ga(i,e,t,n){let r=new Ot(e,t);return r.position.copy(ni(n)),i.add(r),r}function C_(i){let e=i.geometry,t=e.attributes.position.clone().applyMatrix4(i.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(n,r)=>r),color:i.material.color}}function _f(i){let e=new Es,t=new Ss(-1,1,1,-1,.01,1e4),n,r;if(i.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){n=new Ra({canvas:i,antialias:!0,preserveDrawingBuffer:!0});let Pe=new Ha,N=new ws(n);e.environment=N.fromScene(Pe,.04).texture,Pe.dispose(),N.dispose(),e.environmentIntensity=.75,n.toneMapping=gu,n.toneMappingExposure=1.04}else r=i.getContext("2d");let s=new Ua(16775404,9008482,.9),o=new vo(16770747,3),a=new vo(13891327,2.4);a.position.set(-1,1,-2);let l=new vi,c=new vi,u=new vi;e.add(l,c,u,s,o,a);let h=document.createElement("canvas");h.width=h.height=512;let d=new mo(h);d.colorSpace=Yn;let f=new ti({map:d,side:Dn,toneMapped:!1}),g=Du(8873025),x,p,m,w=!1,b=document.createElement("canvas"),E=b.getContext("2d"),U=i.clientWidth<500?1152:1536,C=U;b.width=b.height=C;let R=new mo(b);R.colorSpace=Yn,R.anisotropy=4;let F=Ga(e,new bs(1,1),new ti({map:R,toneMapped:!1,side:Dn}),[0,0,0]);F.rotation.x=-Math.PI/2,e.background=new St(1449504);let j=yf(i,it),_=new Oa(l,14920258);_.visible=!1,e.add(_),i.addEventListener("part",Pe=>{let N=[l,p,c][Pe.detail];_.visible=!!N,N&&_.setFromObject(N),it()});let M;i.addEventListener("pointerdown",Pe=>M=[Pe.clientX,Pe.clientY]),i.addEventListener("pointerup",Pe=>{if(!M||Math.hypot(Pe.clientX-M[0],Pe.clientY-M[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let N=i.getBoundingClientRect(),nt=new Cs;nt.setFromCamera(new Tt(2*(Pe.clientX-N.left)/N.width-1,1-2*(Pe.clientY-N.top)/N.height),t);let Re=nt.intersectObjects([l,p,c].filter(Je=>Je?.visible),!0)[0];Re&&i.dispatchEvent(new CustomEvent("pick",{detail:Re.object===p?1:Re.object.parent===l?0:2}))});let k,z,H,K,G,te="scene",ie=[],Ae=new q,Me=150,X,le,ue,W,ne=!1,me,ye=12683846,Oe=1516327;function Ee(Pe,N,nt){H=Pe,K=N,me=nt,Uu(l);let Re=new Rn;Re.setAttribute("position",new _n(N.points,3)),Re.setIndex(new _n(N.indices,1));let Je=Re.toNonIndexed();Je.computeVertexNormals(),Re.dispose();let We=new St(nt),et=[],Ke=Je.attributes.position;for(let S=0;S<Ke.count;S+=3){let re=[S,S+1,S+2].every(ve=>Math.hypot(Ke.getY(ve),Ke.getZ(ve))>Pe.radius*.998)||[S,S+1,S+2].every(ve=>Math.abs(Ke.getX(ve))>Pe.length/2-.001)||[S,S+1,S+2].every(ve=>Ke.getY(ve)<.001),fe=We.clone().multiplyScalar(re?1.38:.055);for(let ve=0;ve<3;ve++)et.push(fe.r,fe.g,fe.b)}Je.setAttribute("color",new on(et,3));let I=Du(16777215,.34,.54);I.vertexColors=!0,I.envMapIntensity=.48,Ga(l,Je,I,[0,0,0])}function He(Pe,N,nt,Re){(N!==K||me!==Re.finish)&&Ee(Pe,N,Re.finish),G=nt,G.references=Re.references,te=Re.view,j.fixed=te==="shadow"||te==="sun",ne=Re.explode,Uu(u);let Je=Pe.radius,We=Pe.length,et=[[1,0,0],[0,1,0],[0,0,1]].map(de=>ni(nt.forward(de)));l.quaternion.setFromRotationMatrix(new Xt().makeBasis(...et));let Ke=et[0].y>=0?-1:1,I=Math.min(...[0,1].map(de=>de*et[1].y))-Math.abs(et[2].y),S=JSON.stringify([Re.receiver,et,We]);if(w=Re.follow,m!==S&&(p&&e.remove(p),x?.dispose(),p=null,x=Va(Re.receiver,Pe,nt),m=S,x)){let de=D=>nt.inverse(D);(x.vertices.some(D=>{let[Te,ee,ae]=de(D);return Math.abs(Te)<We/2&&ee>=0&&Math.hypot(ee,ae)<Je})||Re.receiver.r<=Je&&["coax","spiral"].includes(Re.receiver.kind))&&(x.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),p=new Ot(x.g,[f,g]),e.add(p),g.color.set({Cer\u00E1mica:15851448,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388}[Re.receiver.material]),g.transparent=f.transparent=Re.receiver.finish==="Transl\xFAcido",g.opacity=f.opacity=g.transparent?.65:1,g.roughness=Re.receiver.finish==="Mate"?.84:.32,g.metalness=Re.receiver.material==="Cer\xE1mica"?.05:.52}let re=JSON.stringify([et,We,Je,Re.post,Re.gap,Re.lift,Re.lat,Re.polar.forward([1,0,0]),Re.receiver,Re.mounts,Re.indexAngle,ne]);if(re!==z){if(Uu(c),k=lf(Ru(Re.lib,Pe,Re.gap,Re.post+Re.lift,0,Re.lat,!1,Re.indexAngle),Pe,nt,Re.polar,Re.lat),x&&Re.mounts){try{cf(Re.lib,k,x)}catch(de){k.mountError=de.message}k.mounts?.length!==2&&(x.warning="Apoyos incompletos. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.")}for(let de of k.parts){let Ve=new Rn;Ve.setAttribute("position",new on(de.mesh.vertices.flat(),3)),Ve.setIndex(de.mesh.faces.flat());let D=Ve.toNonIndexed();D.computeVertexNormals(),Ve.dispose();let Te={Lat\u00F3n:ye,Aluminio:4612959,Bronce:11959875,Acero:11188412}[de.material]||Oe;Ga(c,D,Du(Te),de.dir.map(ee=>ne?ee*9:0))}z=re}let fe=ni([0,k.H+8,0]);c.position.copy(fe),le=fe.clone().add(ni(k.center));let ve=le.y;if(l.position.copy(le),p&&(p.position.copy(le),ne&&(p.position.z+=Je*2)),ne&&l.position.addScaledVector(et[0],10),o.position.copy(ni(nt.world)).multiplyScalar(200),o.intensity=nt.alt>0?3.5:0,e.updateMatrixWorld(!0),ie=[...l.children,...c.children].map(C_),p){let de=p.geometry.attributes.position.clone().applyMatrix4(p.matrixWorld).array;ie.push({points:de,indices:p.geometry.index.array,color:g.color,wall:!0}),pf(x,ie,nt,le,h,Re.fast),d.needsUpdate=!0}let pe=ni(nt.world),Xe=de=>de.clone().addScaledVector(pe,-de.y/pe.y);X=nt.alt>.5?Xe(le):new q;let we=new ei;for(let de of[le,X,new q,fe])we.expandByPoint(de);let De=new ei;for(let de of[-We/2,We/2])for(let Ve of[-Je,Je]){let D=le.clone().addScaledVector(et[0],de).addScaledVector(et[2],Ve);we.expandByPoint(D),we.expandByPoint(D.clone().addScaledVector(et[1],Je)),nt.alt>2&&De.expandByPoint(Xe(D))}nt.alt>2&&we.union(De),Ae=we.getCenter(new q);let lt=we.getSize(new q);if(Me=Math.max(lt.x,lt.z,lt.y,We)*1.09,te==="detail"&&(Ae=le.clone().addScaledVector(et[1],Je*.4),Me=We*1.1),te==="shadow"&&nt.alt>2){Ae=X.clone();let de=De.getSize(new q);Me=Math.max(de.x,de.z,Je*2)*1.12}if(W=Ae.clone(),W.y=0,ue=Me*2.45,te==="scene"&&(Ae=le.clone().multiplyScalar(.5),Me=Math.max(We*2,ve*2),W=Ae.clone(),W.y=0,ue=Math.max(Me*3.2,...nt.references.filter(de=>de.alt>=12).map(de=>2.35*(ve+We/2+Je)/de.world[1]))),te==="scene"&&w&&!p&&nt.alt>0&&(W.copy(X).multiplyScalar(.5),W.y=0,ue=Math.max(ue,2.4*X.length()+We*2),Me=Math.max(Me,X.length())),te==="scene"&&p&&(ue=Math.max(ue,Math.max(...x.vertices.map(de=>ni(de).length()))*3)),Re.rays&&nt.alt>0&&!ne){let de=0,Ve=0;for(let D of Pe.cells){let Te=Sr(Pe,D,nt.local);if(Te.open?de>=16:Ve>=5)continue;Te.open?de++:Ve++;let ee=le.clone().add(ni(nt.forward([D.x,0,D.z]))),ae=Te.open&&x?.trace(ee.clone().sub(le),pe.clone().negate()),Le=ae?ae.point.clone().add(le):Te.open?Xe(ee):ee,Ne=ee.clone().addScaledVector(pe,Te.open?Je*2.35:Te.end/Math.max(.001,nt.local[1])),dt=new po(new Rn().setFromPoints([Ne,Le]),new As({color:Te.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));dt.renderOrder=5,u.add(dt),Te.open&&Ga(u,new La(.31,8,6),new ti({color:16757557}),Le)}}let _e=Re.fast;C=_e?Math.round(U*2/3):U,b.width!==C&&(R.dispose(),b.width=b.height=C);let ze=_e?1:7,ct=nt.alt>0?T_(ie,nt.world,C,ue,W.x,W.z,ze):null,at=E.createImageData(C,C),Fe=at.data,mt=327;for(let de=0;de<C*C;de++){let Ve=de%C/C-.5,D=Math.floor(de/C)/C-.5;mt=mt*16807%2147483647;let Te=(mt/2147483647*7-3.5)*xf((.5-Math.max(Math.abs(Ve),Math.abs(D)))*22,0,1),ee=ct?1-ct[de]/ze:0,ae=(ct?1:0)+xf((.5-Math.max(Math.abs(Ve),Math.abs(D)))*22,0,1)*(ee-(ct?1:0)+.012*Math.sin(75*Ve+12*D));Fe[4*de]=38+190*ae+Te,Fe[4*de+1]=42+171*ae+Te,Fe[4*de+2]=41+143*ae+Te,Fe[4*de+3]=255}return E.putImageData(at,0,0),R.wrapS=R.wrapT=Ui,F.position.copy(W),F.scale.set(ue,ue,1),e.background.set(nt.alt>0?14996920:2501161),R.needsUpdate=!0,it(),{receptor:x,height:ve,check:x&&!Re.fast?Us(x,Pe,nt):null}}function it(){if(!H||!i.clientWidth||!i.clientHeight)return;if(te==="flat"&&x){let we=document.getElementById("unfold");we.width=h.width,we.height=h.height,we.getContext("2d").drawImage(h,0,0),we.style.aspectRatio=x.width+"/"+x.height;return}let Pe=i.clientWidth,N=i.clientHeight,nt=Pe/N,{yaw:Re,pitch:Je}=j,We=new q(Math.sin(Re)*Math.cos(Je),Math.sin(Je),Math.cos(Re)*Math.cos(Je));te==="shadow"&&We.set(0,1,1e-5),te==="sun"&&(We=ni(G.world)),F.visible=te!=="sun",t.up.set(0,1,0),te==="shadow"&&t.up.set(...H.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(Ae).addScaledVector(We,Me*3),t.lookAt(Ae),t.updateMatrixWorld();let et=new ei,Ke=new q,I=ni(G.world),S=we=>et.expandByPoint(we.clone().applyMatrix4(t.matrixWorldInverse));for(let we of ie.slice(0,te==="detail"||te==="shadow"?1:ie.length)){let De=we.points;for(let lt=0;lt<De.length;lt+=3)Ke.fromArray(De,lt),te!=="shadow"&&S(Ke),te==="shadow"&&G.alt>2&&S(Ke.addScaledVector(I,-Ke.y/I.y))}if(te==="scene"&&!p)for(let we of w?[G]:G.references.slice(0,1)){if(we.alt<=(w?0:12))continue;let De=ni(we.world),lt=ie[0].points;for(let _e=0;_e<lt.length;_e+=3)Ke.fromArray(lt,_e),S(Ke.addScaledVector(De,-Ke.y/Math.max(De.y,.045)))}et.isEmpty()&&S(Ae);let re=et.getSize(new q),fe=et.getCenter(new q),ve=Math.max(H.radius*1.6,re.x/nt,re.y)*1.09/j.magnify,pe=fe.x-j.panX*ve/N,Xe=fe.y+j.panY*ve/N;if(Object.assign(t,{left:pe-ve*nt/2,right:pe+ve*nt/2,top:Xe+ve/2,bottom:Xe-ve/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),p&&(p.visible=te!=="shadow"),l.visible=c.visible=te!=="shadow",u.visible=te==="scene",n)n.setPixelRatio(j.active.size?1:Math.min(devicePixelRatio,2)),n.setSize(Pe,N,!1),n.render(e,t);else{i.width=Pe,i.height=N;let we=de=>{let Ve=de.project(t);return[(1+Ve.x)*Pe/2,(1-Ve.y)*N/2,Ve.z]},De=(de,Ve)=>we(W.clone().add(new q(de,0,Ve))),[lt,_e]=De(-ue/2,-ue/2),[ze,ct]=De(ue/2,-ue/2),[at,Fe]=De(-ue/2,ue/2);if(r.fillStyle=G.alt>0?"#e4d5b8":"#262a29",r.fillRect(0,0,Pe,N),r.save(),r.setTransform(ze-lt,ct-_e,at-lt,Fe-_e,lt,_e),F.visible&&r.drawImage(b,0,0,1,1),r.restore(),te==="shadow")return;let mt=[];for(let{points:de,indices:Ve,color:D,wall:Te}of ie){let ee=[];for(let ae=0;ae<de.length;ae+=3)ee.push(we(new q().fromArray(de,ae)));for(let ae=0;ae<Ve.length;ae+=3){let[Le,Ne,dt]=[ee[Ve[ae]],ee[Ve[ae+1]],ee[Ve[ae+2]]];if((Ne[0]-Le[0])*(dt[1]-Le[1])>(dt[0]-Le[0])*(Ne[1]-Le[1]))continue;let Bt=new Di(...[0,1,2].map(Gt=>new q().fromArray(de,Ve[ae+Gt]*3))).getNormal(new q);if(Te&&ae<x.inner.length*3){let Gt=x.g.attributes.uv,Mt=[Ve[ae],Ve[ae+1],Ve[ae+2]].map(Jt=>[Gt.getX(Jt)*512,(1-Gt.getY(Jt))*512]);mt.push([Le,Ne,dt,Le[2]+Ne[2]+dt[2],Mt]);continue}mt.push([Le,Ne,dt,Le[2]+Ne[2]+dt[2],(de===ie[0].points?new St(me):D.clone()).multiplyScalar(.45+Math.max(0,Bt.dot(ni(G.world)))).getStyle()])}}for(let[de,Ve,D,,Te]of mt.sort((ee,ae)=>ae[3]-ee[3])){if(Array.isArray(Te)){let Mt=function(dn){let fi=((Ve[dn]-de[dn])*(Bt-ae)-(D[dn]-de[dn])*(Ne-ae))/Gt,Zn=((D[dn]-de[dn])*(Le-ee)-(Ve[dn]-de[dn])*(dt-ee))/Gt;return[fi,Zn,de[dn]-fi*ee-Zn*ae]},[[ee,ae],[Le,Ne],[dt,Bt]]=Te,Gt=(Le-ee)*(Bt-ae)-(dt-ee)*(Ne-ae),Jt=Mt(0),Sn=Mt(1);r.save(),r.beginPath(),r.moveTo(de[0],de[1]),r.lineTo(Ve[0],Ve[1]),r.lineTo(D[0],D[1]),r.closePath(),r.clip(),r.setTransform(Jt[0],Sn[0],Jt[1],Sn[1],Jt[2],Sn[2]),r.drawImage(h,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=Te,r.lineWidth=.55,r.beginPath(),r.moveTo(...de.slice(0,2)),r.lineTo(...Ve.slice(0,2)),r.lineTo(...D.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let de of u.children.filter(Ve=>Ve.isLine)){let Ve=de.geometry.attributes.position;r.strokeStyle=de.material.color.getStyle(),r.beginPath();for(let D=0;D<2;D++)r.lineTo(...we(new q().fromBufferAttribute(Ve,D)).slice(0,2));r.stroke()}}}return{update:He,state:j,draw:it,webgl:!!n,get kit(){return k},get receiver(){return x},surface:h}}var Nu,Mf,B=i=>document.getElementById(i),Qa=i=>document.querySelector(i),Pn=i=>[Math.floor(i/60),i%60].map(e=>String(e).padStart(2,"0")).join(":"),bf=i=>Math.round(i*100)+" %",R_=[[41.65,-.89,"Europe/Madrid"],[40.42,-3.7,"Europe/Madrid"],[-.18,-78.47,"America/Guayaquil"],[-34.6,-58.38,"America/Argentina/Buenos_Aires"],[-33.87,151.21,"Australia/Sydney"]],P_=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function I_(i){return Array.from({length:5},(e,t)=>Array.from(i).flatMap(n=>{let r=P_[n===":"?10:+n][t];return n===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function L_(i){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,n)=>Array.from(i).flatMap(r=>{let s=e[r===":"?10:+r][n];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function Os(i,e,t,n){let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(n==="Serif"?"Georgia":n==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(i,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,l)=>Array.from({length:e},(c,u)=>+(o[4*(l*e+u)+3]>85)))}var el={digital:{name:"SunDigital",intro:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",frames:i=>i.map(e=>B("font").value==="Digital"?I_(Pn(e)):B("font").value==="Typewriter"?L_(Pn(e)):Os(Pn(e),31,13,B("font").value))},...window.solarModules},wf=!!window.solarModules,Zt=Object.prototype.hasOwnProperty.call(el,location.hash.slice(1))?location.hash.slice(1):"digital",tl=el[Zt];SunIdentity.mount(Zt,!1);document.title=tl.name+" \xB7 Taller solar";var dr=Zt==="calendar",gt=i=>Number(B(i).value),bo=new URL(".",document.currentScript.src);B("old").href=new URL(wf?"laminas.html":"sundigital/laminas.html",bo)+location.hash;Qa(".intro").textContent=tl.intro;B("date").value=new Date().toISOString().slice(0,10);B("trim").value=dr?0:Lt(B("date").value).toFixed(2);B("fontLabel").hidden=!["digital","poem"].includes(Zt);tl.setup?.({$:B,letters:Os,refresh:()=>gn(!1)});dr&&(B("trim").value=0,B("trim").disabled=!0,B("align").hidden=!0);B("designLabel").hidden=Zt!=="digital";Zt==="digital"?(B("designDelta").value=B("trim").value,B("trim").value=mi(gt("designDelta"),180).toFixed(2),B("center").value="13:00",B("count").value=19,B("width").value=.66):B("fit").hidden=!0;wf||(B("brand").href="/sunmagic/",Qa("#brand span").textContent="SunMagic");Zt!=="digital"&&(B("width").value=dr?.64:.52);ch(Zt);ef();uf();wh(B);B("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var Wa=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(i=>i.id),Bs=()=>Object.fromEntries(Wa.map(i=>[i.id,i.value])),Fu=Bs(),Ef="sunmagic.3."+Zt;function Vi(i){for(let e of Wa)typeof i?.[e.id]=="string"&&(e.value=i[e.id])}var D_=["lat","lon","city","zone","date","locality","elev"];try{let i=JSON.parse(localStorage.getItem(Ef));i&&!i.designDelta&&(B("designDelta").value=0),Vi(i),Vi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}var Mn=_f(B("scene"));B("render").textContent=Mn.webgl?"WebGL 2":"Canvas 3D";var Pt,Xa=0,ku=[],Mo,wt,hi,ki,di,kt,_i,bn,qa,Ya,mn=!1,hn=-1,Hi="scene",tn=0,Sf="",ii,$a,Fs=i=>B(i).getAttribute("aria-pressed")==="true",jn=(i,e)=>B(i).setAttribute("aria-pressed",String(e));function Vn(){clearTimeout(qa),qa=null,B("play").textContent="\u25B6 Simular"}function So(){cancelAnimationFrame(Ya),Ya=null,jn("spin",!1)}function ja(i){mn=!1,Xa++,Vn(),B("status").hidden=!1,B("status").textContent=i,B("scene").hidden=!hi,hi&&(B("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),B("fit").disabled=!0,B("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])B(e).disabled=!0}var bi=()=>B("program")?.value==="dual",fr=()=>({m:wt,mesh:hi,frames:ki,times:bi()&&kt?[...kt.slice(0,-1),...kt.map(i=>i+360)]:kt,position:ri,target:ks,lib:Mo,sun:ii,viewer:Mn,valid:mn,minute:bn,mode:Zt,center:di,step:_i});tf(fr,gn,Wr,Us);var U_=hf(fr,Wr),N_=uh(Zt,fr,gn),Dt,zi,Gr;function Hr(){if(B("sequenceData").value)return JSON.parse(B("sequenceData").value);let i=B("date").value,e=i.slice(0,4),t=gt("count"),n=parseInt(B("interval").value),r=Array.from({length:t},(o,a)=>B("center").valueAsNumber/6e4+(a-(t-1)/2)*n),s=lh(tl.frames(r,{$:B,letters:Os,clock:Pn,declination:Lt}),Zt,r,Os);return{date:i,n:t,step:n,center:B("center").value,kind:Zt==="calendar"?"point":"series",type:Zt==="digital"?"clock":"custom",preset:B("program").value,font:B("font").value,base:s,art:{},points:Zt==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:i,hour:B("center").value,duration:0}]}}function Ou(i,e=0){let t=Ji(i),n=B("font").value;B("font").value=i.font;let r=i.type==="clock"?el.digital.frames(t.map(l=>l.t+e)):i.base;B("font").value=n;let s=B("resolution").value==="native",o=s?r[0][0].length:gt("mx"),a=s?r[0].length:gt("my");if(!(o>=2&&o<=256&&a>=2&&a<=64))throw Error("Revisa la resoluci\xF3n");return t.map((l,c)=>yh(!e&&i.art[c]||r[c%r.length],o,a))}function zu(i){let e=Bo(i,gt("lat"));B("sequenceData").value=JSON.stringify(i),B("program").value=e.point?"custom":i.preset,B("font").value=i.font,B("center").value=Pn(e.center),B("count").value=e.slots.length,B("interval").value=i.step+" min",B("designDelta").value=e.slots[0].delta.toFixed(3)}function Af(i){mn&&(Vn(),i.date!==B("date").value?(B("date").value=i.date,bn=i.t,gn(!1)):zn(i.t))}var Vu=Mh(Zt,Ou,async i=>{let e=Bs(),t=hn;zu(i),B("date").value=Ji(i)[0].date,hn=-1;let n=tn+1;if(await gn(),tn!==n)return!1;if(!mn){let r=B("status").textContent;throw Vi(e),hn=t,await gn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},Af,Hr,(i,e)=>Os(i,Math.min(128,Math.max(32,i.length*7)),14,e==="Digital"?"Sans":e));function Za(i=!1){let e=Hr();zu(e),Vu.recover(e,i)}Za(!0);function Tf(){zi?.terminate(),zi=null,Gr?.(Error("C\xE1lculo cancelado")),Gr=null}var Mi=fl(Zt,bo,()=>{++tn,Tf(),gn(!1,!0)},()=>{mn&&zn(bn)});function F_(i){return new Promise((e,t)=>{zi??(zi=new Worker(new URL("worker.js?v=050",bo))),Gr=t,zi.onmessage=({data:n})=>{Gr=null,n.error?t(Error(n.error)):e(n.mesh)},zi.onerror=n=>{Gr=null,zi.terminate(),zi=null,t(Error(n.message||"Motor no disponible"))},zi.postMessage(i)})}async function gn(i=!0,e=!1){if(!Mo)return;B("fit").disabled=!1;let t=++tn;if(Gr&&Tf(),Mi.idle(),e){if(!Nu){ja("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),B("generate").disabled=!1;return}Vi(Nu),hn=Mf}Vn(),clearTimeout($a),B("report").textContent="";try{for(let u of Wa)u.removeAttribute("aria-invalid");let n=Wa.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(n){n.setAttribute("aria-invalid","true");for(let u=n.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((n.labels?.[0]?.firstChild.textContent.trim()||n.id)+" \xB7 "+(n.value||"vac\xEDo")+" \xB7 "+(n.min&&n.max?"Admite "+n.min+" a "+n.max+". "+n.validationMessage:n.validationMessage))}let r=Hr();Dt=Bo(r,gt("lat")),di=Dt.center,dr=Dt.calendar,_i=+r.step,kt=Dt.slots.map(u=>u.t);let s=kt.length;if(!Dt.point&&(s-1)*_i>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(Dt.point&&Dt.slots.some((u,h)=>Dt.slots.slice(0,h).some(d=>Math.hypot(u.delta-d.delta,(u.t-d.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(B("tracking").value==="auto"&&(B("trim").value=(Dt.point?Dt.tilt:mi(Lt(B("date").value),(s-1)*_i/2)).toFixed(2)),Ys(B("date").value,di,gt("lon"),B("zone").value),ki=Ou(r),bi()){let u=Ou(r,360);ki=ki.map((h,d)=>h.map((f,g)=>[...f,0,0,...u[d][g]]))}Mi.dimensions(ki[0]);let o=gt("webMin"),a=B("lockD").value==="yes",l=bh(ki[0].length,gt("diam"),gt("width"),gt("ratio"),o,a,B("lockW").value==="yes");if(a&&l.d>gt("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(l.d*100)/100+" mm o reduce filas.");a||(B("diam").value=Math.ceil(l.d*1e4)/1e4),B("width").value=Math.max(.05,l.w),Mi.dimensions(ki[0]);let c=JSON.stringify([o,ki,Dt.slots,Dt.point,gt("diam"),gt("width"),_i,hn,gt("ratio"),gt("designDelta")]);if(c!==Sf){let u=ml(ki,gt("diam")/2,gt("width"),_i,dr,hn);Dt.point?_h(u,Dt):gl(u,Dt.slots[0].delta,_i),u.seasonal=dr;let h=gt("ratio")/100;u.axial*=h,u.slot=Math.min(u.slot*h,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let f of u.columns)f.x*=h;for(let f of u.cells)f.x*=h;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.");if(u.columns.reduce((f,g)=>f+g.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");mn=!1;for(let f of["play","save","export","generate","fit","auto","audit","minute"])B(f).disabled=!0;Mi.busy("Generando "+u.columns.reduce((f,g)=>f+g.cuts.length,0)+" conductos");let d=await F_(u);if(t!==tn)return;hi=d,wt=u,Sf=c}for(let[u,h]of[["col",wt.cols],["row",wt.rows]])B(u).max=h,B(u).value=Math.max(1,Math.min(h,Math.round(gt(u))||1));Pt=oh(gt("lat"),Lt(B("date").value)),B("minute").min=Pt.start,B("minute").max=Pt.end,B("rise").textContent=Pt.kind==="normal"?"\u2191 "+Pn(Pt.start):Pt.kind==="day"?"D\xEDa polar":"Noche polar",B("set").textContent=(Pt.kind==="normal"?"\u2193 ":"")+Pn(Pt.end),B("minute").disabled=B("play").disabled=!1,B("strip").replaceChildren();for(let[u,h]of fr().times.entries()){let d=document.createElement("button");d.textContent=(Dt.point?Dt.slots[u].date.slice(5)+" \xB7 ":"")+Pn(h),d.disabled=!Dt.point&&(h<Pt.start||h>Pt.end||Pt.kind==="night"),d.onclick=()=>{Vn(),Dt.point?Af(Dt.slots[u]):zn(h)},B("strip").append(d)}B("span").textContent=wt.cols+" \xD7 "+wt.rows+" celdas \xB7 "+Pn(kt[0])+" \u2013 "+Pn(kt[s-1]+(bi()?360:0)),B("size").textContent=B("dimensions").textContent=wt.length.toFixed(1)+" \xD7 "+(2*wt.radius).toFixed(1)+" \xD7 "+wt.radius.toFixed(1)+" mm \xB7 Tabique "+(wt.axial-wt.slot).toFixed(2)+" mm \xB7 "+(hi.volume/1e3).toFixed(1)+" cm\xB3",B("status").textContent="",B("status").hidden=!0,B("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])B(u).disabled=!1;mn=!0,N_(),Vu.refresh(),Mi.sync(wt),U_(),ku=[],k_(++Xa),zn(i?kt[Dt.point?0:Math.floor(s/2)]:bn??di),Nu=Bs(),Mf=hn;try{localStorage.setItem(Ef,JSON.stringify(Bs())),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(D_.map(u=>[u,B(u).value]))))}catch{}}catch(n){if(t!==tn)return;ja(n instanceof RangeError?"Revisa fecha y zona horaria.":n.message)}finally{t===tn&&(Mi.idle(),B("generate").disabled=!1,B("fit").disabled=!mn)}}var ri=(i,e)=>br(gt("lat"),e,i,di+(bi()&&i>=720?360:0),gt("trim"),dr,gt("offset")),ks=(i,e)=>Dt.point?xh(Dt,i,e):dr?e<-11.72?0:e>11.72?2:1:Math.round((i-(bi()&&i>=720?360:0)-kt[0])/_i);function O_(i=!1){if(mn){Hi==="flat"&&B("receiver").value==="off"&&(Hi="scene",jn("flat",!1),jn("sceneView",!0)),B("scene").hidden=!1;let e=Mn.update(wt,hi,ii,{receiver:Lu(),indexAngle:-(di-720)/4+gt("offset"),mounts:B("mounts").value==="yes",lib:Mo,lat:gt("lat"),post:gt("post"),gap:gt("clearance"),polar:br(gt("lat"),0,720,di+(bi()&&bn>=720?360:0),0,!1,gt("offset")),follow:Fs("follow"),view:Hi,references:[720,di].map(t=>ri(t,Lt(B("date").value))),fast:i,rays:Fs("rays"),explode:Fs("explode"),lift:gt("lift"),finish:B("finish").value});mf(e,Hi==="flat")}}function zn(i,e=!1){if(!mn)return;bn=i=Math.min(Pt.end,Math.max(Pt.start,Math.round(i))),B("minute").value=i;let t=B("date").value,n=Lt(t);ii=ri(i,n);let r=Cf(i,n),s=Wn(wt,ii,r,!e);Sh(wt,r,s,Bu),B("state").textContent=B_[Yi(ii,s,r>=0)],Ka(),Qa("output").textContent=Pn(i),bi()&&(B("programHint").textContent=i<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),B("civil").textContent=Ys(t,i,gt("lon"),B("zone").value),B("metrics").innerHTML=["Altura "+ii.alt.toFixed(1)+"\xB0","Se\xF1al "+bf(s.signal),"Fuga "+bf(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+n.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),B("notice").textContent=[Mn.kit&&Mn.receiver&&Mn.kit.center[1]+Mn.kit.H+8+Mn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",ii.alt<=0?"Sol bajo el horizonte":ii.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",wt.axial-wt.slot<.35?"Tabiques menores de 0,35 mm":"",Fs("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",hn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(B("strip").children).forEach((a,l)=>a.setAttribute("aria-pressed",String(fr().times[l]===i&&(!Dt.point||l===r))));let o=B("strip").querySelector('[aria-pressed="true"]');if(o){let a=B("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}O_(e),Bu()}var Ja=()=>wt.cells[(gt("row")-1)*wt.cols+gt("col")-1];function Bu(){if(!mn||!Ja())return;let i=B("cut").getContext("2d"),e=Ja(),t=wt.radius,n=275/t;i.setTransform(1,0,0,1,0,0),i.fillStyle="#efe5cd",i.fillRect(0,0,600,340),i.translate(300,307),i.scale(n,-n),i.beginPath(),i.arc(0,0,t,0,Math.PI),i.closePath(),i.fillStyle="#263437",i.fill(),i.save(),i.clip(),i.fillStyle="#efe5cd";for(let{z:s,slope:o}of wt.columns[e.col].cuts)i.beginPath(),i.moveTo(s-wt.width/2,0),i.lineTo(s+wt.width/2,0),i.lineTo(s+wt.width/2+o*t,t),i.lineTo(s-wt.width/2+o*t,t),i.fill();i.restore();let r=Sr(wt,e,ii.local);i.lineWidth=3/n,i.strokeStyle=r.open?"#c06a00":"#fa5132",i.beginPath(),i.moveTo(e.z,0),i.lineTo(e.z+r.end*ii.local[2]/Math.max(ii.local[1],1e-8),r.end),i.stroke(),i.beginPath(),i.arc(e.z,0,5/n,0,Math.PI*2),i.fillStyle=i.strokeStyle,i.fill(),B("probe").textContent=ii.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",B("block").textContent=hn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}B("block").onclick=()=>{Ja()&&(hn=hn>=0?-1:Ja().id,gn(!1))};B("city").onchange=()=>{let i=R_[B("city").selectedIndex];i&&["lat","lon","zone"].forEach((e,t)=>B(e).value=i[t])};B("date").onchange=()=>gn(!1);Qa("aside").onchange=i=>{if(!["azimuth","spread","locality","editFrame"].includes(i.target.id)&&i.target.type!=="file"){if(i.target.id==="interval"&&Zt==="digital"){let e=(gt("count")-1)*_i/2;B("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(B("interval").value))))}if(["lat","lon","zone"].includes(i.target.id)&&(B("city").value="Personalizada"),["row","col"].includes(i.target.id))return Bu();["count","center","interval","font"].includes(i.target.id)&&(hn=-1),gn(["count","center","interval","program"].includes(i.target.id))}};B("align").onclick=()=>{B("tracking").value="auto",gn(!1)};B("auto").onclick=async()=>{if(Vn(),B("lockW").value==="yes"){B("notice").textContent="Libera la ranura para optimizar.";return}let i=++tn,e=Lt(B("date").value),t=Math.min(6,wt.pitch*.89,wt.pitch-gt("webMin"),wt.radius*Math.tan(_i*Math.PI/720)*1.32),n=-1/0,r=wt.width;B("auto").disabled=!0,B("audit").disabled=!0,B("fit").disabled=!0;let s=Math.max(1,Math.ceil((kt[kt.length-1]-kt[0])*wt.cells.length*kt.length/18e4));for(let o=4;o<=13;o++){if(B("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(u=>setTimeout(u,0)),i!==tn)return;let a={...wt,width:Math.max(.05,o*t/13)},l=0,c=new Set(fr().times);for(let u=kt[0];u<=kt[kt.length-1];u+=s)c.add(u);for(let{t:u,delta:h}of Dt.point?Dt.slots:[...c].map(d=>({t:d,delta:h}))){let d=Wn(a,ri(u,h),ks(u,h),!0);l+=(kt.includes(u)?3:1)*((jr(d)?1:0)+d.signal*.1-d.leak*.25)}l>n&&(n=l,r=a.width)}B("width").value=r.toFixed(3),gn(!1),B("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min."};B("minute").oninput=i=>{Vn(),zn(+i.target.value,!0),clearTimeout($a),$a=setTimeout(()=>zn(bn),160)};B("play").onclick=()=>{if(jn("explode",!1),clearTimeout($a),qa){Vn(),zn(bn);return}bn>=Pt.end&&zn(Pt.start,!0),B("play").textContent="\u2161 Pausa";let i=performance.now(),e=bn>=Pt.end?Pt.start:bn;function t(){let n=performance.now();if(e+=Math.min(1,(n-i)/1e3)*gt("speed"),i=n,e>=Pt.end){Vn(),zn(Pt.end);return}Math.floor(e)!==bn&&zn(Math.floor(e),!0),qa=setTimeout(t,32)}t()};B("scene").addEventListener("pointerdown",So);document.addEventListener("visibilitychange",()=>{document.hidden&&(Vn(),So())});function pr(i){Hi=i;for(let e of["sceneView","shadow","sun","detail","flat"])jn(e,(e==="sceneView"?"scene":e)===Hi);i!=="scene"&&(So(),jn("explode",!1),jn("rays",!1)),Mn.state.home(),zn(bn)}B("flat").onclick=()=>pr("flat");B("follow").onclick=()=>{jn("follow",!Fs("follow")),zn(bn)};B("sceneView").onclick=()=>pr("scene");B("detail").onclick=()=>pr("detail");B("shadow").onclick=()=>pr("shadow");B("sun").onclick=()=>pr("sun");for(let i of["rays","explode"])B(i).onclick=()=>{Vn();let e=Fs(i);Hi!=="scene"&&pr("scene"),jn(i,!e),jn(i==="rays"?"explode":"rays",!1),zn(bn)};B("spin").onclick=()=>{if(Ya)return So();Hi!=="scene"&&pr("scene"),jn("spin",!0);function i(){Mn.state.yaw+=.009,Mn.draw(),Ya=requestAnimationFrame(i)}i()};B("reset").onclick=()=>{So(),jn("explode",!1),jn("rays",!1),pr("scene")};for(let i of["minus","plus"])B(i).onclick=()=>{Mn.state.magnify=Math.max(.32,Math.min(8,Mn.state.magnify*(i==="plus"?1.25:.8))),Mn.draw()};B("audit").onclick=async()=>{if(Dt.point){let h=0,d=++tn;for(let[f,g]of Dt.slots.entries()){if(await new Promise(p=>setTimeout(p,0)),tn!==d)return;let x=ri(g.t,g.delta);x.alt>0&&jr(Wn(wt,x,f,!0))&&h++}B("report").textContent=h+" de "+Dt.slots.length+" fechas con lectura clara";return}let i=++tn,e=+B("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,n=jr,r=fr().times,s=[],o=0,a=0,l=0;B("audit").disabled=!0,B("auto").disabled=!0,B("fit").disabled=!0;let c=()=>new Promise(h=>setTimeout(h,0));for(let h=0;h<t;h++){if(h%8===0&&(B("report").textContent="D\xEDa "+(h+1)+" de "+t,await c(),i!==tn))return;let d=Lt(new Date(Date.UTC(e,0,h+1)).toISOString().slice(0,10));n(Wn(wt,ri(di,d),ks(di,d),!1))&&o++}let u=Lt(B("date").value);for(let h=r[0];h<=r[r.length-1];h++){if(h%5===0&&(B("report").textContent="Comprobando "+Pn(h),await c(),i!==tn))return;let d=n(Wn(wt,ri(h,u),ks(h,u),!0));d||a++,r.includes(h)&&(d?l++:s.push(Pn(h)))}B("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+l+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",B("audit").disabled=!1,B("auto").disabled=!1,B("fit").disabled=!1};function Wr(i,e,t="gnomon"){if(!mn)return;i==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:Zt,releases:Xi})+"</metadata>"));let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([e])),n.download="sun"+Zt+"-"+t+"."+i,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e4)}B("help").onclick=()=>{Vn(),location.href=new URL("guia.html?instrument="+Zt,bo)};B("export").onclick=()=>B("files").showModal();B("save").onclick=()=>Wr("json",JSON.stringify({mode:Zt,version:3,releases:Xi,values:Bs(),blocked:hn}));B("formats").onclick=i=>{if(i.target.tagName!=="BUTTON"||!mn)return;let e=i.target.textContent.toLowerCase();if(e==="json")return B("save").click();if(e==="png")return Mn.draw(),(Hi==="flat"?Mn.surface:B("scene")).toBlob(r=>Wr(e,r));if(e==="step"&&hi.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],n=[];for(let r=0;r<hi.points.length;r+=3)t.push(Array.from(hi.points.subarray(r,r+3)));for(let r=0;r<hi.indices.length;r+=3)n.push(Array.from(hi.indices.subarray(r,r+3)));if(e==="openscad")return Wr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(n.map(r=>r.reverse()))+",convexity=30);");Wr(e,(e==="step"?Ls:Vr)({vertices:t,faces:n}))};B("load").onchange=async i=>{let e=Bs(),t=hn;try{let n=i.target.files[0];if(!n||n.size>3e6)throw Error();let r=JSON.parse(await n.text());if(r.mode!==Zt||![2,3].includes(r.version)||typeof r.values!="object"||(Vi(Fu),r.version===2&&(delete r.values.width,Vi(Fu)),r.values.designDelta||(B("designDelta").value=0),Vi(r.values),hn=Number.isInteger(r.blocked)?r.blocked:-1,Za(),await gn(),!mn))throw Error();r.version===2&&alert("Se recuperaron los par\xE1metros comunes. Para los planos originales usa el taller de l\xE1minas.")}catch{Vi(e),hn=t,Za(),await gn(),alert("Proyecto incompatible. Se conserva el dise\xF1o anterior.")}i.target.value=""};B("defaults").onclick=()=>{Vi(Fu),hn=-1,Za(),gn(),B("reset").click()};B("tone").addEventListener("click",()=>{mn&&Ka()});var B_={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},Cf=(i,e)=>Dt.point?ks(i,e):i<kt[0]||i>kt[kt.length-1]+(bi()?360:0)?-1:ks(i,e);function Ka(){let i=B("curve"),e=Math.max(500,Math.round(i.clientWidth*1.8));i.width!==e&&(i.width=e);let t=i.getContext("2d"),n=i.width,r=i.height,s=l=>n*(l-Pt.start)/Math.max(1,Pt.end-Pt.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,n,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(kt[0]),0,s(kt[kt.length-1]+(bi()?360:0))-s(kt[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[l,c,u,h,d]of ku)t.fillStyle=a[h],t.fillRect(s(l),109,Math.ceil(s(l+d)-s(l)),10),t.fillStyle="#81d6bc",t.fillRect(s(l),104-c*96,Math.ceil(s(l+d)-s(l)),c*96),t.fillStyle="#ff857c",u&&t.fillRect(s(l),104-u*96,Math.ceil(s(l+d)-s(l)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let l=0;l<1440;l+=120)s(l)>29&&s(l)<n-29&&t.fillText(Pn(l),s(l),145);Number.isFinite(bn)&&(t.fillStyle="#fff",t.fillRect(Math.min(n-3,s(bn)),0,3,118))}async function k_(i){let e=Lt(B("date").value),t=Math.max(1,Math.ceil((Pt.end-Pt.start)/350));B("summary").textContent="Calculando el d\xEDa\u2026";let n=[...new Set([...fr().times.filter(a=>a>=Pt.start&&a<=Pt.end),Pt.end])];for(let a=Pt.start;a<Pt.end;a+=t)n.push(a);let r=[...new Set(n)].sort((a,l)=>a-l),s=0,o=performance.now();for(let[a,l]of r.entries()){if(i!==Xa)return;let c=ri(l,e),u=Cf(l,e),h=Wn(wt,c,u,!1),d=Yi(c,h,u>=0);ku.push([l,h.signal,h.leak,d,(r[a+1]??l+1)-l]),d==="clear"&&s++,performance.now()-o>14&&(Ka(),await new Promise(f=>setTimeout(f,10)),o=performance.now())}i===Xa&&(Ka(),B("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}B("curve").onclick=i=>{if(!mn)return;Vn();let e=i.target.getBoundingClientRect();zn(Pt.start+(Pt.end-Pt.start)*(i.clientX-e.left)/e.width)};B("six").hidden=Zt!=="digital";B("six").onclick=()=>{B("program").value="custom",B("center").value="13:00",B("count").value=1+360/parseInt(B("interval").value),hn=-1,B("lockW").value!=="yes"&&(B("width").value=(.66*gt("diam")/30).toFixed(3)),B("designDelta").value=Lt(B("date").value).toFixed(2),B("align").click()};B("fit").onclick=async()=>{if(!mn)return;if(Dt.point||Hr().type!=="clock"||Object.keys(Hr().art).length||B("lockW").value==="yes"){B("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(bi()||B("resolution").value!=="native"||B("patches").value!=="{}"||gt("webMin")){B("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Vn();let i=++tn,e=Lt(B("date").value),t=(kt[kt.length-1]-kt[0])/2,n=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];B("fit").disabled=!0,B("auto").disabled=B("audit").disabled=!0;try{for(let o of n){let a=Array.from({length:1+2*t/o},(c,u)=>di-t+u*o),l=el.digital.frames(a,{$:B,clock:Pn,letters:Os,declination:Lt});if(!(l.flat(2).reduce((c,u)=>c+u,0)>8500))for(let c of[...new Set(B("lockD").value==="yes"?[gt("diam")]:[18,24,30,40,gt("diam")])]){let u=ml(l,c/2,.5,o,!1,hn);gl(u,gt("designDelta"),o);let h=gt("ratio")/100;if(u.slot*=h,u.axial*=h,!(u.axial-u.slot<.35)){for(let d of B("lockW").value==="yes"?[gt("width")]:[.32,.48,.66,.72,1.05]){if(d>=u.pitch*.9)continue;u.width=d;let f=0,g=0,x=Math.ceil(a.length/13),p=0;for(let m=0;m<a.length;m+=x){let w=Wn(u,ri(a[m],e),m,!1),b=jr(w);if(b&&g++,f+=Number(b)+w.signal*.3-w.leak*.45,p++,m+1<a.length){let E=Wn(u,ri(a[m]+o*.35,e),m,!1);f+=.2*E.signal-.15*E.leak}}f=f/p-.003*c-.003*o,s.push({score:f,diameter:c,width:d,interval:o,count:a.length,clear:g,n:p,base:{...u},seq:a})}if(B("notice").textContent="Comparando \xD8 "+c+" mm \xB7 "+o+" min\u2026",await new Promise(d=>setTimeout(d,0)),i!==tn)return}}}for(let o of s.sort((a,l)=>l.score-a.score).slice(0,4)){let a=0;for(let[c,u]of o.seq.entries()){let h=Wn(o.base,ri(u,e),c,!0);if(jr(h)&&a++,c%3===0&&(B("notice").textContent="Validando finalistas \xB7 "+Pn(u),await new Promise(d=>setTimeout(d,0)),i!==tn))return}let l=o.score+2*a/o.count;(!r||l>r.score)&&(r={...o,score:l,clear:a,n:o.count})}if(!r){B("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}B("diam").value=r.diameter,B("width").value=r.width,B("count").value=r.count,B("interval").value=r.interval+" min",zu({...Hr(),n:r.count,step:r.interval,preset:"custom"}),Vu.recover(Hr()),await gn(!1),B("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{mn&&(B("fit").disabled=B("audit").disabled=B("auto").disabled=!1)}};gf({refresh:()=>gn(!1),save:Wr,viewer:Mn,get:()=>({m:wt,times:kt,position:i=>ri(i,Lt(B("date").value)),token:tn}),stop:Vn});for(let i of["inspect","package","formats","exportKit"]){let e=B(i),t=e?.onclick;t&&(e.onclick=async n=>{let r=tn;Mi.busy("Preparando "+(n.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===tn&&await t(n)}finally{r===tn&&Mi.idle()}})}for(let i of["fit","auto","audit","scan"]){let e=B(i).onclick;e&&(B(i).onclick=async t=>{Mi.busy(B(i).title||B(i).textContent);try{await e(t)}finally{Gr||Mi.idle()}})}ja("Preparando geometr\xEDa\u2026");vf({locateFile:()=>new URL("geometry.wasm",bo).href}).then(i=>{Mo=i,Mo.setup(),gn()}).catch(i=>{ja("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(i)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
