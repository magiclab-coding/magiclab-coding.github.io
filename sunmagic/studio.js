(()=>{var ng=Object.create;var ql=Object.defineProperty;var ig=Object.getOwnPropertyDescriptor;var rg=Object.getOwnPropertyNames;var sg=Object.getPrototypeOf,og=Object.prototype.hasOwnProperty;var ag=(n,e,t)=>e in n?ql(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var lg=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var xs=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var cg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of rg(e))!og.call(n,r)&&r!==t&&ql(n,r,{get:()=>e[r],enumerable:!(i=ig(e,r))||i.enumerable});return n};var qd=(n,e,t)=>(t=n!=null?ng(sg(n)):{},cg(e||!n||!n.__esModule?ql(t,"default",{value:n,enumerable:!0}):t,n));var Xd=(n,e,t)=>ag(n,typeof e!="symbol"?e+"":e,t);var rc=xs(mr=>{"use strict";Object.defineProperty(mr,"__esModule",{value:!0});mr.loop=mr.conditional=mr.parse=void 0;var Lg=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(o){return n(e,o,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};mr.parse=Lg;var Dg=function(e,t){return function(i,r,s,o){t(i,r,s)&&o(i,e,r,s)}};mr.conditional=Dg;var Ug=function(e,t){return function(i,r,s,o){for(var a=[],c=i.pos;t(i,r,s);){var l={};if(o(i,e,r,l),i.pos===c)break;c=i.pos,a.push(l)}return a}};mr.loop=Ug});var sc=xs(pn=>{"use strict";Object.defineProperty(pn,"__esModule",{value:!0});pn.readBits=pn.readArray=pn.readUnsigned=pn.readString=pn.peekBytes=pn.readBytes=pn.peekByte=pn.readByte=pn.buildStream=void 0;var Ng=function(e){return{data:e,pos:0}};pn.buildStream=Ng;var vh=function(){return function(e){return e.data[e.pos++]}};pn.readByte=vh;var Fg=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};pn.peekByte=Fg;var aa=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};pn.readBytes=aa;var Og=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};pn.peekBytes=Og;var Bg=function(e){return function(t){return Array.from(aa(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};pn.readString=Bg;var kg=function(e){return function(t){var i=aa(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};pn.readUnsigned=kg;var zg=function(e,t){return function(i,r,s){for(var o=typeof t=="function"?t(i,r,s):t,a=aa(e),c=new Array(o),l=0;l<o;l++)c[l]=a(i);return c}};pn.readArray=zg;var Vg=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},Hg=function(e){return function(t){for(var i=vh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(o,a){var c=e[a];return c.length?o[a]=Vg(r,c.index,c.length):o[a]=r[c.index],o},{})}};pn.readBits=Hg});var xh=xs(ca=>{"use strict";Object.defineProperty(ca,"__esModule",{value:!0});ca.default=void 0;var gr=rc(),Rt=sc(),la={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,o=(0,Rt.readByte)()(e);o!==t&&o;o=(0,Rt.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;i.push((0,Rt.readBytes)(a)(e)),s+=a;break}i.push((0,Rt.readBytes)(o)(e)),s+=o}for(var c=new Uint8Array(s),l=0,u=0;u<i.length;u++)c.set(i[u],l),l+=i[u].length;return c}},Gg=(0,gr.conditional)({gce:[{codes:(0,Rt.readBytes)(2)},{byteSize:(0,Rt.readByte)()},{extras:(0,Rt.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,Rt.readUnsigned)(!0)},{transparentColorIndex:(0,Rt.readByte)()},{terminator:(0,Rt.readByte)()}]},function(n){var e=(0,Rt.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),Wg=(0,gr.conditional)({image:[{code:(0,Rt.readByte)()},{descriptor:[{left:(0,Rt.readUnsigned)(!0)},{top:(0,Rt.readUnsigned)(!0)},{width:(0,Rt.readUnsigned)(!0)},{height:(0,Rt.readUnsigned)(!0)},{lct:(0,Rt.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,gr.conditional)({lct:(0,Rt.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,Rt.readByte)()},la]}]},function(n){return(0,Rt.peekByte)()(n)===44}),qg=(0,gr.conditional)({text:[{codes:(0,Rt.readBytes)(2)},{blockSize:(0,Rt.readByte)()},{preData:function(e,t,i){return(0,Rt.readBytes)(i.text.blockSize)(e)}},la]},function(n){var e=(0,Rt.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),Xg=(0,gr.conditional)({application:[{codes:(0,Rt.readBytes)(2)},{blockSize:(0,Rt.readByte)()},{id:function(e,t,i){return(0,Rt.readString)(i.blockSize)(e)}},la]},function(n){var e=(0,Rt.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),jg=(0,gr.conditional)({comment:[{codes:(0,Rt.readBytes)(2)},la]},function(n){var e=(0,Rt.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),Yg=[{header:[{signature:(0,Rt.readString)(3)},{version:(0,Rt.readString)(3)}]},{lsd:[{width:(0,Rt.readUnsigned)(!0)},{height:(0,Rt.readUnsigned)(!0)},{gct:(0,Rt.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,Rt.readByte)()},{pixelAspectRatio:(0,Rt.readByte)()}]},(0,gr.conditional)({gct:(0,Rt.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,gr.loop)([Gg,Xg,jg,Wg,qg],function(n){var e=(0,Rt.peekByte)()(n);return e===33||e===44})}],$g=Yg;ca.default=$g});var yh=xs(ua=>{"use strict";Object.defineProperty(ua,"__esModule",{value:!0});ua.deinterlace=void 0;var Zg=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(h,p){var v=e.slice(p*t,(p+1)*t);i.splice.apply(i,[h*t,t].concat(v))},o=[0,4,2,1],a=[8,8,4,2],c=0,l=0;l<4;l++)for(var u=o[l];u<r;u+=a[l])s(u,c),c++;return i};ua.deinterlace=Zg});var _h=xs(da=>{"use strict";Object.defineProperty(da,"__esModule",{value:!0});da.lzw=void 0;var Jg=function(e,t,i){var r=4096,s=-1,o=i,a,c,l,u,d,h,p,C,v,x,L,g,U,B,w,b,f=new Array(i),S=new Array(r),M=new Array(r),E=new Array(r+1);for(g=e,c=1<<g,d=c+1,a=c+2,p=s,u=g+1,l=(1<<u)-1,v=0;v<c;v++)S[v]=0,M[v]=v;var L,C,T,U,B,b,w;for(L=C=T=U=B=b=w=0,x=0;x<o;){if(B===0){if(C<u){L+=t[w]<<C,C+=8,w++;continue}if(v=L&l,L>>=u,C-=u,v>a||v==d)break;if(v==c){u=g+1,l=(1<<u)-1,a=c+2,p=s;continue}if(p==s){E[B++]=M[v],p=v,U=v;continue}for(h=v,v==a&&(E[B++]=U,v=p);v>c;)E[B++]=M[v],v=S[v];U=M[v]&255,E[B++]=U,a<r&&(S[a]=p,M[a]=U,a++,(a&l)===0&&a<r&&(u++,l+=a)),p=h}B--,f[b++]=E[B],x++}for(x=b;x<o;x++)f[x]=0;return f};da.lzw=Jg});var Mh=xs(vr=>{"use strict";Object.defineProperty(vr,"__esModule",{value:!0});vr.decompressFrames=vr.decompressFrame=vr.parseGIF=void 0;var Kg=i0(xh()),Qg=rc(),e0=sc(),t0=yh(),n0=_h();function i0(n){return n&&n.__esModule?n:{default:n}}var r0=function(e){var t=new Uint8Array(e);return(0,Qg.parse)((0,e0.buildStream)(t),Kg.default)};vr.parseGIF=r0;var s0=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];i[s]=a[0],i[s+1]=a[1],i[s+2]=a[2],i[s+3]=o!==e.transparentIndex?255:0}return i},bh=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,n0.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,t0.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),i&&(a.patch=s0(a)),a};vr.decompressFrame=bh;var o0=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return bh(i,e.gct,t)})};vr.decompressFrames=o0});var ug={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},dg={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function Xl(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&dg[r],o=s?5:3,a=s||ug[r];if(!a)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(a,c=>Array.from({length:o},(l,u)=>+c>>o-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(o=>[...o[s],0]).slice(0,-1))}function jd(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,o)=>Array.from({length:e},(a,c)=>n[o-r]?.[c-i]||0))}function hg(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),o=[],a=u=>u.toFixed(3)+" mm";i<e-1e-8&&o.push("Tabique axial "+a(i)),r<e-1e-8&&o.push("Tabique transversal "+a(r)),s<t-1e-8&&o.push("Abertura peque\xF1a "+a(s));let c=0,l=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let d=1;d<=16;d++){let h=n.radius*d/17,p=Math.sqrt(n.radius**2-h**2),v=u.cuts.filter(x=>Math.abs((x.axialSlope||0)*h)<=n.slot/2).map(x=>x.z+h*x.slope).filter(x=>Math.abs(x)<p+n.width/2).sort((x,g)=>x-g);for(let x=1;x<v.length;x++){let g=v[x]-v[x-1]-n.width;g>1e-6&&(l++,g<e-1e-8&&c++)}}return c&&o.push("Secciones interiores bajo el l\xEDmite en "+c+" de "+l+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&o.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||o.push("Matriz sin perforaciones"),{messages:o,thin:c,axial:i,transverse:r,detail:s}}function Yd(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";n("machine").insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function $d(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:o}=hg(e,t,i),a=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=a,n("buildReport").classList.toggle("warning",!!r.length);let c=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+o.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=c,n("exportAdvice").textContent=a+". "+c}var Ui={magic:"0.16.0",dial:"0.6.0",digital:"0.11.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.9.1",engine:"0.6.0",custom:"0.8.0",planar:"0.12.0",shadow:"0.4.1"};var Ct=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',St=n=>'<path d="'+n+'"/>',po=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',hn={place:St("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+po(146,34,5)+Ct("M214 14L156 31"),hours:St("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+Ct("M74 50V33",!1)+Ct("M194 50L208 38"),file:St("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+Ct("M148 50H196M184 38L196 50 184 62"),library:St("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+Ct("M136 50H186M174 38L186 50 174 62")+St("M200 26V74"),matrix:St("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+Ct("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:St("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+Ct("M66 10L122 50 178 90"),sequence:St("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+Ct("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:St("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+Ct("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:St("M38 80H230M38 80V16")+Ct("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:St("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+Ct("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:St("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+Ct("M84 66Q134 20 184 66")+St("M116 74H152"),mechanics:St("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+Ct("M142 50H70M80 42L70 50 80 58"),channel:St("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+Ct("M40 34L82 45 186 55 228 66"),warning:St("M88 14H122V86H88ZM132 14H166V86H132Z")+Ct("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:St("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+Ct("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:St("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+Ct("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:St("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+Ct("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+po(134,50,8),axis:St("M50 84H218M134 84L190 18M134 84V22")+Ct("M134 40A44 44 0 0 1 162 51"),balance:St("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+Ct("M134 18V82"),grating:St("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+Ct("M40 30L77 40 177 66 232 80"),hanging:St("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+Ct("M104 62Q134 78 164 54"),spindle:St("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+Ct("M60 26L128 50"),prism:St("M102 16H166L196 84H72Z")+Ct("M96 2L134 16 126 84"),ticks:St("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+Ct("M112 14L120 48"),band:St("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+Ct("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:St("M60 10L208 90")+po(134,50,12)+Ct("M92 34L112 44M156 56L176 66",!1),style:St("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+Ct("M126 28L150 56"),dome:St("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+Ct("M190 24L134 82 86 44"),height:St("M92 20H176V80H92Z")+Ct("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:St("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+Ct("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:St("M56 12V88H216")+Ct("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:St("M104 18H164V82H104Z")+Ct("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:St("M54 30H214V70H54ZM64 50h.1M204 50h.1")+Ct("M88 50H180"),silhouette:St("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+Ct("M100 50H124M116 43L124 50 116 57"),lamp:St("M236 10V90M124 28Q88 56 132 72L146 36Z")+po(20,50,8)+Ct("M32 48L232 14M32 52L232 86"),pieces:St("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+Ct("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:St("M40 8H236M88 8V42M186 8V42")+St("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+Ct("M128 66H148"),about:St("M42 84H226M134 84V36")+po(70,22,9)+Ct("M134 36L200 84")},pg=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),Zd=(n,e)=>{let t=pg(e);return n.filter(([i,,r])=>r||t.some(s=>s.startsWith(i))).map(i=>i.slice(0,2))},Jd={title:"Sol y ubicaci\xF3n",art:hn.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},mg=[[/^Secuenciador/,{art:hn.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:hn.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:hn.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:hn.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Di\xE1metro de la pantalla","Cu\xE1ntas veces mide lo que el gnomon, de 3 a 10. M\xE1s grande luce m\xE1s, pero difumina los bordes, porque el Sol no es un punto. El panel avisa si las cifras dejan de leerse."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","La cer\xE1mica es porcelana blanca con el borde dorado. Refleja mucha luz y se lee bien de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas se apoyan en dos ramas de cer\xE1mica que salen de debajo del gnomon y las abrazan por detr\xE1s, sin dar sombra en las cifras. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:hn.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:hn.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:hn.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:hn.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,Jd],[/^Inspección/,{art:hn.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:hn.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],gg={art:hn.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},vg={art:hn.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando un agujero de la primera queda alineado con otro de la segunda.",rows:[["Forma de las l\xE1minas","Planas, o curvas como dos trozos de tubo, uno dentro del otro. En las curvas la parte abombada mira al Sol."],["Arco","Cu\xE1nto se curvan. Autom\xE1tico usa el arco m\xE1s cerrado que conserva todas las horas."],["Abertura","Tama\xF1o de cada ventana. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},xg={art:hn.axis,lead:"Mueve el reloj como lo har\xEDas con las manos. El eje apunta al polo y el resto se ajusta a la fecha.",rows:[["Inclinaci\xF3n estacional","Inclina el gnomon para seguir la altura del Sol en cada \xE9poca."],["Giro polar","Gira el gnomon sobre su eje. Un grado son cuatro minutos."],["Elevaci\xF3n","Sube el conjunto sobre la mesa."],["Autom\xE1tico","Busca la posici\xF3n correcta para la fecha elegida.",!0]]},yg=[[/^Sol y aro/,{art:hn.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:hn.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:hn.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,Jd]];function jl(n,e,t){return e==="ring"?yg.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?xg:/^Instrumento/.test(n)?t?vg:gg:mg.find(([i])=>i.test(n))?.[1]}var Pb={title:"Simulaci\xF3n solar",art:hn.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},Ib={title:"Equilibrio",art:hn.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},Lb={title:"\xD3ptica y fabricaci\xF3n",art:hn.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var _g={planar:"Dos l\xE1minas, planas o curvas, con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},ze=n=>document.getElementById(n),bg={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},Kd=n=>bg[n]||"Sun"+n[0].toUpperCase()+n.slice(1),Mg=`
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
body #axes button.infoBtn svg{width:20px;height:20px;margin:0}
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
`;function wg(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector("aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let c=()=>r?n.querySelector("aside").offsetWidth:t.offsetHeight;function l(d,h=!0){let p=Math.round(Math.max(r?310:240,Math.min(d,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",p+"px"):t.style.setProperty("height",p+"px","important"),s.setAttribute("aria-valuenow",p),h&&localStorage.setItem(a,p)}let u=()=>{+localStorage.getItem(a)&&l(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=d=>{if(d.target!==s)return;d.preventDefault(),s.setPointerCapture(d.pointerId);let h=c(),p=r?d.clientX:d.clientY;s.onpointermove=v=>l(h+(r?p-v.clientX:v.clientY-p)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=d=>{d.key.startsWith("Arrow")&&(d.preventDefault(),l(c()+(/Left|Down/.test(d.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function Yl(n,e,t,i){let r=n==="ring",s=ze(r?"stage":"viewport"),o=ze(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:Mg})),wg(document.querySelector(r?".workspace":"main"),s,r?s:o),ze("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function a(){ze("follow")?.getAttribute("aria-pressed")==="true"&&ze("follow").click()}ze("pan").onclick=()=>{let I=ze("pan").getAttribute("aria-pressed")!=="true";ze("pan").setAttribute("aria-pressed",I),o.style.cursor=I?"move":"grab",ze("pan").title=I?"Volver a girar":"Desplazar vista",I&&(a(),r&&ze("turn")?.getAttribute("aria-pressed")==="true"&&ze("turn").click())},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let c=ze("infobox"),l=ze("working");l.querySelector("button").onclick=t;function u(I,F){c.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+F,c.querySelector("h2").textContent=I,c.querySelector("button").onclick=()=>c.close(),c.showModal()}let d=r?"guia.html":new URL("guia.html?instrument="+n,e).href,h=I=>I.textContent.trim().replace(/^⚠\s*/,""),p=I=>I.parentNode.parentNode.closest("details");function v(){for(let I of document.querySelectorAll("aside summary,#orn summary,#axes summary")){if(I.querySelector(".infoBtn")||p(I))continue;let F=I.textContent.trim();I.append(SunIdentity.infoButton(F,()=>{let X=I.textContent.trim(),$=document.body.dataset.family==="planar",ve=jl(X,n,$),ye=[...I.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(ge=>ge!==I&&!ge.parentNode.parentNode.closest("[hidden]")).map(ge=>({title:h(ge),...jl(ge.textContent.trim(),n,$)})).filter(ge=>ge.lead);ve&&SunIdentity.help({title:h(I),...ve,rows:Zd(ve.rows,I.parentNode),more:ye,link:["Manual de "+($?"SunPlanar":Kd(n)),d]})}))}}v(),new MutationObserver(v).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",I=>I.target.classList.add("modified"));let x=document.createElement("div");x.id="history",(r?document.querySelector(".left"):ze("render").parentElement).append(x);function g(I){x.replaceChildren();for(let F of["magic",...I?["planar"]:[],n,...r?[]:["engine"]]){let X=document.createElement("button"),$="read."+F,ve=Kd(F)+" "+Ui[F];X.textContent=ve+(localStorage.getItem($)===Ui[F]?"":" \u2022"),X.onclick=()=>{localStorage.setItem($,Ui[F]),X.textContent=ve,u(ve,"<p>"+(Ui[F]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+_g[F]+"</p><a href='"+new URL("changelog.html#"+F,e)+"'>Historial completo</a>")},x.append(X)}}g(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(I=>I.json()).then(I=>{if(I[n]!==Ui[n]){let F=document.createElement("button");F.textContent="Actualizar a "+I[n],F.onclick=()=>location.reload(),x.append(F)}}).catch(()=>{});let f=document.createElement("a");if(f.textContent="Cuaderno de uso \xB7 PDF",f.href=d+"#pdf",r?ze("outputs").before(f):ze("files").append(f),r)return;let S=I=>ze(I).closest("label");for(let I of["finish","lockD","lockW","tracking","trim","offset","lift"])S(I).hidden=!0;ze("dial").hidden=!0;let M=document.createElement("div");M.className="pair",ze("matrix").querySelector("summary").after(M),M.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(S)),M.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let E=!1,L=!1,C=1;function T(I,F){let X=document.createElement("button");X.className="lock",X.type="button";function $(){let ve=F?ze(F).value==="yes":I==="lengthMm"?E:L;X.title=(ve?"Desbloquear ":"Bloquear ")+(I==="mx"?"proporciones":S(I).firstChild.textContent),X.setAttribute("aria-label",X.title),X.setAttribute("aria-pressed",ve);let ye=I==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(ve?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):ve?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";X.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+ye+'"/></svg>'}return X.onclick=ve=>{ve.preventDefault(),F?ze(F).value=ze(F).value==="yes"?"no":"yes":I==="lengthMm"?E=!E:(L=!L,C=+ze("mx").value/+ze("my").value),$(),F&&ze(F).dispatchEvent(new Event("change",{bubbles:!0}))},ze(I).before(X),$(),$}let U=[T("diam","lockD"),T("width","lockW"),T("lengthMm"),T("mx")];for(let I of["mx","my"])ze(I).addEventListener("change",()=>{L&&(I==="mx"?ze("my").value=Math.round(ze("mx").value/C):ze("mx").value=Math.round(ze("my").value*C))},!0);ze("lengthMm").onchange=()=>{E=!0,U[2]()},ze("ratio").step="any",ze("trim").disabled=!1;let B=ze("align").parentElement;ze("matrix").append(B);for(let[I,F]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let X=ze(I);X.hidden=!1,X.title=X.textContent,X.setAttribute("aria-label",X.title),X.textContent=F}s.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Posici\xF3n del instrumento</summary><button id="axisReset">Restaurar posici\xF3n</button><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');let b=document.createElement("div");b.className="axisActions",ze("axes").querySelector("summary").after(b),b.append(ze("axisReset"),ze("tiltAuto"));function w(){ze("needle").setAttribute("transform","rotate("+ze("trim").value+" 85 42)"),ze("tiltAuto").setAttribute("aria-pressed",ze("tracking").value==="auto");for(let I of["trim","offset","lift"]){let F=ze(I).value;ze(I+"Range").value=F,ze(I+"Num").textContent=F+(I==="lift"?" mm":"\xB0")+(I==="offset"?" \xB7 "+(+F*4).toFixed(1)+" min":"")}}for(let[I,F]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let X=ze(I);ze("axes").insertAdjacentHTML("beforeend","<label>"+F+' <b id="'+I+'Num"></b><input type="range" min="'+X.min+'" max="'+X.max+'" step="'+(I==="lift"?1:.1)+'" id="'+I+'Range"></label>');let $=ze(I+"Range");$.oninput=()=>{X.value=$.value,I==="trim"&&(ze("tracking").value="manual"),w(),i()},$.onchange=()=>X.dispatchEvent(new Event("change",{bubbles:!0}))}ze("axes").querySelector("svg").setAttribute("viewBox","0 -24 170 78");let H=document.createElement("div");H.className="axisGrid",H.append(...ze("axes").querySelectorAll("label")),ze("axes").append(H),s.after(ze("axes")),ze("axisReset").onclick=()=>{for(let I of["trim","offset","lift"])ze(I).value=ze(I).defaultValue;ze("tracking").value="auto",w(),ze("reset").click(),ze("align").click()},ze("tiltAuto").title="Ajustar la inclinaci\xF3n a la fecha",ze("tiltAuto").onclick=()=>ze("align").click(),document.querySelector("aside").prepend(ze("matrix"),ze("sequence"));let O=[ze("matrix"),ze("panel"),document.querySelector("#matrix")];O[2]=[...document.querySelectorAll("aside details")].find(I=>/Mecánica/.test(I.querySelector("summary")?.textContent))||O[0],O.forEach((I,F)=>{for(let X of["pointerenter","pointerleave"])I.addEventListener(X,()=>o.dispatchEvent(new CustomEvent("part",{detail:X==="pointerenter"?F:-1})))}),o.addEventListener("pick",I=>{let F=O[I.detail];F.open=!0,F.scrollIntoView({block:"nearest"}),F.classList.add("lit"),setTimeout(()=>F.classList.remove("lit"),1300)});let z;return{profile(I,F){n=I,d=new URL("guia.html?instrument="+n+(F?"&family=planar":""),e).href,f.href=d+"#pdf",g(F),L=E=!1;for(let X of["diam","ratio","lengthMm"])S(X).hidden=F;S("width").querySelector("button").hidden=F;for(let X of["coupon","fit","auto","reviewLimits"])ze(X).hidden=F;ze("plates").hidden=!F},dimensions(I){if(E){let F=+ze("diam").value,X=(ze("lengthMm").value-.22*F)*100*I.length/(I[0].length*F*.68*.96);if(X<45||X>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");ze("ratio").value=X}},sync(I){U.forEach(F=>F()),w(),ze("resolution").value==="native"&&(ze("mx").value=I.cols,ze("my").value=I.rows),ze("lengthMm").value=I.length.toFixed(5),ze("dims").textContent=(I.planar?I.height.toFixed(1):" \xD8 "+I.radius*2)+" \xD7 "+I.length.toFixed(1)+" mm",ze("dimensions").textContent+=" \xB7 Paso "+I.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(I.pitch-I.width).toFixed(3)+" mm"},busy(I,F=!0){l.querySelector("button").hidden=!F,clearInterval(z);let X=performance.now();l.hidden=!1;function $(){l.firstChild.textContent=I+" \xB7 "+((performance.now()-X)/1e3).toFixed(1)+" s"}$(),z=setInterval($,200)},idle(){clearInterval(z),l.hidden=!0}}}if(ze("stage")&&ze("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0160",document.head.append(n);let e=ze("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}Yl("ring",new URL("/sunmagic/",location.href))}var Sg=Math.PI/180,{sin:mo,cos:go,tan:Ob,atan2:Bb,asin:kb,max:zb,min:Vb,abs:Hb}=Math;function Qt(n){let e=Date.parse(n+"T12:00Z"),t=new Date(e).getUTCFullYear(),i=Date.UTC(t,0,1,12),r=2*Math.PI*(e-i)/(Date.UTC(t+1,0,1,12)-i);return(.006918-.399912*go(r)+.070257*mo(r)-.006758*go(2*r)+907e-6*mo(2*r)-.002697*go(3*r)+.00148*mo(3*r))/Sg}function vo(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(n+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),c=229.18*(75e-6+.001868*go(a)-.032077*mo(a)-.014615*go(2*a)-.040849*mo(2*a)),l=new Date(o+Math.round(e-4*t-c)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(l)}var hr=Math.PI/180,{sin:xo,cos:yo,tan:Eg,sqrt:Qd,abs:$l,min:_o,max:Hr}=Math;function Qo(n,e,t){let i=t*hr,r=yo(i),s=xo(i),o=(e+1)%3,a=(e+2)%3,c=[...n];return c[o]=r*n[o]-s*n[a],c[a]=s*n[o]+r*n[a],c}function Gr(n,e,t,i,r,s=!1,o=0){let a=(t-720)/4,c=e*hr,l=Qo(Qo([xo(c),yo(c),0],0,-a),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+o],[2,n]],d=p=>u.reduce((v,[x,g])=>Qo(v,x,g),p),h=p=>u.reduceRight((v,[x,g])=>Qo(v,x,-g),p);return{world:l,forward:d,inverse:h,local:h(l),alt:Math.asin(_o(1,Hr(-1,l[1])))/hr}}function Zl(n,e,t,i,r=!1,s=-1){let o=n[0].length,a=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(v=>v.length!==o||v.some(x=>x.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let c=e*1.36/o,l=c*.96,u=l*.85,d=a*l+e*.44,h=Array.from({length:a},(v,x)=>({x:(x-(a-1)/2)*l,cuts:[]})),p=[];for(let v=0;v<o;v++)for(let x=0;x<a;x++){let g=h[x],f=(v-(o-1)/2)*c,S=v*a+x;p.push({id:S,x:g.x,z:f,col:x}),S!==s&&n.forEach((M,E)=>{M[v][x]&&g.cuts.push({z:f,slope:Eg((E-(n.length-1)/2)*(r?23.44:-i/4)*hr),id:S,k:E})})}return{rows:o,cols:a,columns:h,cells:p,radius:e,width:t,slot:u,length:d,pitch:c,axial:l,frames:n,block:s}}function Jl(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,c=(Qd((1+o*o)*n.radius*n.radius-a*a)-o*a)/(1+o*o);if(n.directions)return Ag(n,e.x+i,a,s,o,c);let l=$l(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/$l(s),u=0,d=[];for(let p of n.columns[e.col].cuts){let v=o-p.slope,x=p.z-a-n.width/2,g=x+n.width;if($l(v)<1e-10){x<=0&&g>=0&&d.push([0,c]);continue}let f=_o(x/v,g/v),S=Hr(x/v,g/v);S>=0&&f<=c&&d.push([f,S])}d.sort((p,v)=>p[0]-v[0]);for(let[p,v]of d)if(p>u+1e-8||(u=Hr(u,v),u>=c))break;let h=_o(c,l,u);return{open:h>=c-1e-8,end:h}}function Ag(n,e,t,i,r,s){let o=[];for(let c of n.columns)for(let l of c.cuts){let u=0,d=s,h=i-l.axialSlope,p=r-l.slope,v=c.x-e,x=l.z-t;if(Math.abs(h)<1e-10){if(Math.abs(v)>n.slot/2)continue}else{let g=v/h,f=n.slot/2/Math.abs(h);if(u=Hr(u,g-f),d=_o(d,g+f),u>d)continue}if(Math.abs(p)<1e-10){if(Math.abs(x)>n.width/2)continue}else{let g=x/p,f=n.width/2/Math.abs(p);if(u=Hr(u,g-f),d=_o(d,g+f),u>d)continue}if(u===0&&d>=s)return{open:!0,end:s};o.push([u,d])}o.sort((c,l)=>c[0]-l[0]);let a=0;for(let[c,l]of o){if(c>a+1e-8)break;a=Hr(a,l)}return{open:a>=s-1e-8,end:a}}function eh(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,o]=e[i.k];i.slope=o/s,i.axialSlope=r/s}return n.directions=e,n}function Wr(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,o=[0,r/s,-i/s],a=[-s,t*i/s,t*r/s];return Array.from({length:e},(c,l)=>{let u=2.39996323*l,d=Math.tan(.266*hr)*Qd(l/e);return n.map((h,p)=>h+d*(o[p]*yo(u)+a[p]*xo(u)))})}function th(n,e,t,i=!0){let r=Wr(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,c=0,l=0,u=0,d=n.frames[t]?.flat()??[];return{flux:n.cells.map(p=>{let v=0;if(e.alt>0)for(let g of r)for(let[f,S]of s)Jl(n,p,g,f*n.slot,S*n.width).open&&v++;let x=v/(r.length*s.length);return d[p.id]?(o++,a+=x,x<.25&&l++):(c=Hr(c,x),x>=.25&&u++),x}),signal:a/(o||1),leak:c,ghosts:u,lost:l}}function nh(n,e){let t=n*hr,i=e*hr,r=xo(t)*xo(i),s=yo(t)*yo(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/hr*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function fr(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}function qr(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function Kl(n,e,t){let i=(n.frames.length-1)/2,r=qr(e,i*t),s=n.frames.map((o,a)=>{let[c,l,u]=Gr(0,e,720+(a-i)*t,720,r).local;return u/l});for(let o of n.columns)for(let a of o.cuts)a.slope=s[a.k];return n}var Tg={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function Cg(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||Tg[e]||""}var ih=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],rh=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function sh({root:n,lat:e,lon:t,name:i,elev:r,zone:s,select:o,commit:a}){n.classList.add("sunPlace");let c=n.querySelector("#atlas"),l=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),c.after(u);let d,h=()=>d?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let x of[e,t])x.addEventListener("input",h),x.addEventListener("change",()=>{x.value&&x.checkValidity()&&(i.value="",o.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function p([x,g,f,S]){if(f<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",o.value="Personalizada";return}i.value=x,e.value=(+f).toFixed(4),t.value=(+S).toFixed(4),o.value="Personalizada",r.value=0,l.replaceChildren();let M=Cg(x,g,+S);M&&(s.value=M),u.textContent=M?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",h(),a()}if(!o.options.length)for(let x of[...ih.map(g=>g[0]),"Personalizada"])o.add(new Option(x,x));o.value="Personalizada",o.onchange=x=>{x.stopPropagation();let g=ih[o.selectedIndex];g&&p(g)};function v(){c.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let x=c.firstChild;d=x.lastChild,h(),x.onclick=g=>{let f=new DOMPoint(g.clientX,g.clientY).matrixTransform(x.getScreenCTM().inverse());p(["","",Math.max(-90,Math.min(90,90-f.y)),Math.max(-180,Math.min(180,f.x-180))])},i.oninput=()=>{let g=rh(i.value.trim());if(l.replaceChildren(),g.length<2)return;let f={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let S of cities.filter(M=>rh(M[0]).startsWith(g)||f[M[0]]?.startsWith(g)).slice(0,6)){let M=document.createElement("button");M.type="button",M.textContent=S[0]+" \xB7 "+S[1],M.onclick=()=>p(S),l.append(M)}}}if(typeof coast<"u"&&typeof cities<"u")v();else{let x=document.createElement("script");x.src="/sunring-design/atlas.js",x.onload=()=>{v(),document.dispatchEvent(new Event("solar-atlas"))},x.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(x)}return h}function Ql(n,e,t,i=[]){let r=[],s=[],o=new Map,a=new Map;function c(p,v){let x=p+","+v;return o.has(x)||(o.set(x,r.length),r.push([p,v,0],[p,v,t])),o.get(x)}let l=n[e],u=(p,v)=>p-v,d=[...new Set([0,n.height,...l.flatMap(p=>[p.y,p.y+p.h]),...i])].sort(u),h=d.map(p=>[0,...l.filter(v=>v.y<=p&&v.y+v.h>=p).flatMap(v=>[v.x,v.x+v.w]),n.length].sort(u));for(let p=1;p<d.length;p++){let v=d[p-1],x=d[p],g=[0,...l.filter(f=>f.y<=v&&f.y+f.h>=x).flatMap(f=>[f.x,f.x+f.w]),n.length].sort(u);for(let f=0;f<g.length;f+=2){let S=g[f],M=g[f+1],E=T=>h[T].filter(U=>U>=S&&U<=M).map(U=>c(U,d[T])),L=[...E(p-1),...E(p).reverse()],C=c((S+M)/2,(v+x)/2);L.forEach((T,U)=>{let B=L[(U+1)%L.length];s.push([B,T,C],[T+1,B+1,C+1]),a.delete(B+","+T)||a.set(T+","+B,[T,B])})}}for(let[p,v]of a.values())s.push([p,v,v+1],[p,v+1,p+1]);return{vertices:r,faces:s}}function Mi({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,c]=s.map(p=>n[p]),l=a.map((p,v)=>p-o[v]),u=c.map((p,v)=>p-o[v]),d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],h=Math.hypot(...d);if(!h)throw Error("Tri\xE1ngulo degenerado");for(let p of[...d.map(v=>v/h),...o,...a,...c])i.setFloat32(r,p,!0),r+=4;r+=2}return t}function Xr({vertices:n,faces:e}){let t=[];function i(E){let L="#"+(t.length+1);return t.push(L+"="+E+";"),L}let r=n.map(E=>i("CARTESIAN_POINT('',("+E.map(L=>L.toFixed(8)).join(",")+"))")),s=e.map(E=>{let L=i("POLY_LOOP('',("+E.map(F=>r[F]).join(",")+"))"),C=i("FACE_OUTER_BOUND('',"+L+",.T.)"),[T,U,B]=E.map(F=>n[F]),b=U.map((F,X)=>F-T[X]),w=B.map((F,X)=>F-T[X]),H=[b[1]*w[2]-b[2]*w[1],b[2]*w[0]-b[0]*w[2],b[0]*w[1]-b[1]*w[0]],O=F=>i("DIRECTION('',("+F.map(X=>(X/Math.hypot(...F)).toFixed(10)).join(",")+"))"),z=i("AXIS2_PLACEMENT_3D('',"+r[E[0]]+","+O(H)+","+O(b)+")"),I=i("PLANE('',"+z+")");return i("FACE_SURFACE('',("+C+"),"+I+",.T.)")}),o=i("CLOSED_SHELL('',("+s.join(",")+"))"),a=i("FACETED_BREP('SunMagic',"+o+")"),c=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),l=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),d=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[c,l,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),h=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+d+")"),p=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+p+")");let v=i("PRODUCT_CONTEXT('',"+p+",'mechanical')"),x=i("PRODUCT('Mask','Mask','',("+v+"))"),g=i("PRODUCT_DEFINITION_FORMATION('','',"+x+")"),f=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+p+",'design')"),S=i("PRODUCT_DEFINITION('','',"+g+","+f+")"),M=i("PRODUCT_DEFINITION_SHAPE('','',"+S+")");return i("SHAPE_DEFINITION_REPRESENTATION("+M+","+h+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}var{sin:Yr,cos:$r,asin:ea,atan2:Rg,hypot:ec,sqrt:jr,abs:Ni,min:ui,max:fn,PI:tc}=Math,nc=tc/180,ah=80*nc,ys={wall:2.4,cover:1.4,lip:1},lh=([,n,e])=>Rg(e,n),ta=n=>ea(fn(-1,ui(1,n)));function oh(n,e,t,i,r){let s=lh(e),o=e[0]/ec(e[1],e[2]),a=[t,t+r].map(v=>[v*Yr(n.lo-s),v*Yr(n.hi-s)]),c=fn(...a.map(v=>v[0])),l=ui(...a.map(v=>v[1])),u=l-c;if($r(n.phi-s)<$r(ah)||fn(Ni(c),Ni(l))>=t)return{clear:0};let d=(v,x)=>.0047*(jr(x*x-v*v)-jr(t*t-v*v))/jr(x*x-v*v),h=[],p=[];for(let v of[c,l])for(let x of[t+i,t+i+r]){h.push(s+ta(v/x)-d(v,x),s+ta(v/x)+d(v,x));for(let g of[t,t+r])p.push(o*(jr(x*x-v*v)-jr(g*g-v*v)))}for(let v of[c,l])for(let x of[t-ys.cover,t+i+r+ys.cover])h.push(s+ta(v/x));return{rail:fn(...h.map(Ni)),clear:fn(0,u)/ui(...a.map(v=>v[1]-v[0])),lo:ui(...h.slice(0,8)),hi:fn(...h.slice(0,8)),l:ui(...p),r:fn(...p)}}function Pg(n,e,t,i,r,s,o){let a=n.width/2,c=n.rows*o/2,l=c/Yr(s/2*nc),u=Array.from({length:n.rows},(v,x)=>{let g=(x-(n.rows-1)/2)*o,f={z:g,phi:ea(g/l)},S=a;for(let M=0;M<4;M++){f.lo=ea((g-S)/l),f.hi=ea((g+S)/l);let E=e.vectors.map(C=>oh(f,C.local,l,t,i)).filter(C=>C.clear>0).sort((C,T)=>C.lo-T.lo),L=0;for(let C=1;C<E.length;C++){let[T,U]=[E[C-1],E[C]];(U.lo-T.lo)*(l+t)>n.width/2&&(L=fn(L,n.width/3-(U.lo-T.hi)*(l+t)))}if(L<1e-4||S<=a*.6)break;S=fn(a*.6,S-L/2*$r(f.phi))}return f}),d=1/0,h=0,p=0;for(let[v,x]of u.entries()){x.beams=e.vectors.map((f,S)=>{let M=oh(x,f.local,l,t,i);return M.lost=M.clear<.5,M.lit=n.frames[S][v].some(Boolean),M});let g=x.beams.filter(f=>f.clear>0);if(x.from=ui(x.phi,...g.map(f=>f.lo)),x.to=fn(x.phi,...g.map(f=>f.hi)),p=fn(p,...g.map(f=>fn(Ni(f.l),Ni(f.r)))),h=fn(h,Ni(x.lo),Ni(x.hi),...g.map(f=>f.rail)),v){let f=u[v-1];d=ui(d,(x.from-f.to)*(l+t),(x.lo-f.hi)*l)}}return{R:l,rows:u,room:d,side:p,edge:h+(ys.lip+r)/l}}var na=[90,80,70,60,50,40,30,20];function Ig(n,e,t,i,r){let s;for(let o of na)try{let a=ic({...n,columns:n.columns.map(c=>({...c})),cells:n.cells.map(c=>({...c}))},e,t,i,r,o);if(o===na.at(-1)||!a.missed.length)return Object.assign(n,a)}catch(a){s=a}throw s}function ic(n,e,t,i,r,s){if(s==="auto")return Ig(n,e,t,i,r);let o=+s,a=fn(.4,r),c=n.width/2;if(!(o>=10&&o<=120))throw Error("El arco admite de 10\xB0 a 120\xB0.");for(let{local:[,b]}of e.vectors)if(b<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");for(let b of e.slots)if(Math.tan((b.duration||0)*tc/1440)*t>c)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");let l=b=>Pg(n,e,t,i,a,o,b),u=n.width+a,d=u;for(;l(d).room<a;)if(u=d,d*=1.3,d*n.rows>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");if(d>u)for(let b=0;b<24;b++){let w=(u+d)/2;l(w).room<a?u=w:d=w}let h=d,{R:p,rows:v,side:x,edge:g}=l(h);if(g>ah)throw Error("Las l\xE1minas se cierran demasiado. Reduce el arco o la separaci\xF3n.");let f=2*(c+x)+a,S=n.cols*f+4,M={front:p+i/2,back:p+t+i/2},E={front:2*g*M.front,back:2*g*M.back},L=2*(p+t+i)*Yr(g);if(fn(S,...Object.values(E))>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");let C=[],T=[],U=new Map;Object.assign(n,{planar:!0,curved:!0,arc:o,bend:p,edge:g,rowsAt:v,fold:M,spans:E,axial:f,pitch:h,length:S,height:L,radius:L/2,slot:n.width,separation:t,thickness:i,front:C,back:T,merged:0,web:a});let B=(b,w,H,O,z)=>({x:w+S/2,y:(H+g)*M[b],w:O,h:(z-H)*M[b]});for(let b of n.cells){let w=Math.floor(b.id/n.cols),H=v[w],O=b.x=(b.col-(n.cols-1)/2)*f;if(b.z=H.z,b.phi=H.phi,b.y=p*($r(H.phi)-1),n.columns[b.col].x=O,b.windows=[],n.block!==b.id){for(let[z,I]of H.beams.entries()){if(!n.frames[z][w][b.col])continue;if(I.lost){U.set(z,(U.get(z)||0)+1);continue}let F=O+I.l-c,X=O+I.r+c,{lo:$,hi:ve}=I;for(let ye=0;ye<b.windows.length;){let ge=b.windows[ye];if(ge.l>X+1e-6||F>ge.r+1e-6||ge.lo>ve+1e-8||$>ge.hi+1e-8){ye++;continue}F=ui(F,ge.l),X=fn(X,ge.r),$=ui($,ge.lo),ve=fn(ve,ge.hi),b.windows.splice(ye,1),n.merged++,ye=0}b.windows.push({l:F,r:X,lo:$,hi:ve})}if(b.windows.length){C.push(B("front",O-c,H.lo,n.width,H.hi));for(let z of b.windows){T.push(B("back",z.l,z.lo,z.r-z.l,z.hi));for(let I of b.windows)z!==I&&(n.web=ui(n.web,ec(fn(0,z.l-I.r,I.l-z.r),fn(0,z.lo-I.hi,I.lo-z.hi)*(p+t))))}}}}if(n.reach=ui(...v.flatMap(b=>b.beams.filter(w=>w.lit).map(w=>w.clear))),n.missed=[...U].map(([b,w])=>({k:b,cells:w})).sort((b,w)=>b.k-w.k),!C.length)throw Error(U.size?"Ninguna hora llega a las l\xE1minas. Reduce el arco.":"No hay puntos encendidos. Edita un fotograma.");if(T.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function ch(n,e,t,i=0,r=0){if(t[1]<=0||!e.windows.length)return{open:!1,end:0};let s=n.bend,o=n.separation,a=n.thickness,c=n.width/2,l=n.rowsAt[Math.floor(e.id/n.cols)];if(fn(Ni(i),Ni(r))>c)return{open:!1,end:0};let u=lh(t),d=ec(t[1],t[2]),h=(l.lo+l.hi)/2,p=h+(l.hi-l.lo)/2*r/c;if($r(p-u)<=0)return{open:!1,end:0};let v=s*Yr(p-u),x=jr(s*s-v*v),g=L=>{let C=jr(L*L-v*v)-x;return{phi:u+ta(v/L),x:e.x+i+C*t[0]/d,end:C*t[1]/d}},f=g(s+a);if(f.phi<l.lo-1e-12||f.phi>l.hi+1e-12||Ni(f.x-e.x)>c)return{open:!1,end:0};let S=g(s+o),M=g(s+o+a),E=Math.round(S.x/n.axial+(n.cols-1)/2);if(E>=0&&E<n.cols){for(let L=0;L<n.rows;L++)if(!(S.phi<n.rowsAt[L].from-.2||S.phi>n.rowsAt[L].to+.2)){for(let C of n.cells[L*n.cols+E].windows)if([S,M].every(T=>T.x>=C.l-1e-9&&T.x<=C.r+1e-9&&T.phi>=C.lo-1e-12&&T.phi<=C.hi+1e-12))return{open:!0,end:M.end}}}return{open:!1,end:S.end}}var uh=(n,e)=>{let t=Math.ceil(2*n.edge/(1.5*nc));return Array.from({length:t-1},(i,r)=>n.spans[e]*(r+1)/t)};function dh(n,e,[t,i,r]){let s=i/n.fold[e]-n.edge,o=n.bend+(e==="back"?n.separation:0)+r;return[t-n.length/2,o*$r(s)-n.bend,o*Yr(s)]}function hh(n,e,{wall:t,cover:i}){let r=n.bend-i,s=n.bend+n.separation+n.thickness+i,o=ui(tc/2,n.edge+(e+t)/n.bend);return{inner:r,outer:s,angle:o,lo:r*$r(o)-n.bend,hi:s-n.bend,half:s*Yr(o)}}function fh(n,e,t,i,r,s="flat",o="auto"){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");if(s==="curved")return ic(n,e,t,i,r,o);let a=e.vectors.map(({local:[S,M,E]},L)=>{if(M<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[L].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[S/M,E/M]}),c=n.width/2,l=Math.max(.4,r),u=S=>2*(c+Math.max(...a.map(M=>Math.abs(M[S])))*(t+i))+l,d=u(0),h=u(1),p=n.rows*h+4,v=n.cols*d+4;if(Math.max(v,p)>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz o intervalo.");let x=[],g=[];Object.assign(n,{planar:!0,axial:d,pitch:h,length:v,height:p,radius:p/2,slot:n.width,separation:t,thickness:i,front:x,back:g,merged:0,web:l});let f=(S,M,E,L)=>({x:S+v/2,y:M+p/2,w:E,h:L});for(let S of n.cells){let M=S.x=(S.col-(n.cols-1)/2)*d,E=S.z=(Math.floor(S.id/n.cols)-(n.rows-1)/2)*h;if(n.columns[S.col].x=M,S.windows=[],n.block===S.id)continue;let L=Math.floor(S.id/n.cols);for(let[C,[T,U]]of a.entries()){if(!n.frames[C][L][S.col])continue;let B=t+i/2,b=M+B*T-c-Math.abs(T)*i/2,w=M+B*T+c+Math.abs(T)*i/2,H=E+B*U-c-Math.abs(U)*i/2,O=E+B*U+c+Math.abs(U)*i/2;for(let z=0;z<S.windows.length;){let I=S.windows[z];if(I.l>w+1e-6||b>I.r+1e-6||I.lo>O+1e-6||H>I.hi+1e-6){z++;continue}b=Math.min(b,I.l),w=Math.max(w,I.r),H=Math.min(H,I.lo),O=Math.max(O,I.hi),S.windows.splice(z,1),n.merged++,z=0}S.windows.push({l:b,r:w,lo:H,hi:O})}if(S.windows.length){x.push(f(M-c,E-c,n.width,n.width));for(let C of S.windows){g.push(f(C.l,C.lo,C.r-C.l,C.hi-C.lo));for(let T of S.windows)C!==T&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,C.l-T.r,T.l-C.r),Math.max(0,C.lo-T.hi,T.lo-C.hi))))}}}if(!x.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(g.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function pr(n,e,t,i=0,r=0){if(!n.planar)return Jl(n,e,t,i,r);if(n.curved)return ch(n,e,t,i,r);let[s,o,a]=t,c=n.thickness,l=n.separation;if(o<=0||!e.windows.length)return{open:!1,end:0};let u=s/o,d=a/o;if(Math.max(Math.abs(i),Math.abs(r),Math.abs(i+u*c),Math.abs(r+d*c))>n.width/2)return{open:!1,end:0};let h=e.x+i+u*l,p=e.z+r+d*l,v=Math.round(h/n.axial+(n.cols-1)/2),x=Math.round(p/n.pitch+(n.rows-1)/2),g=v<0||v>=n.cols?[]:n.cells[x*n.cols+v]?.windows||[];for(let f of g)if(h>=f.l&&h<=f.r&&p>=f.lo&&p<=f.hi&&h+c*u>=f.l&&h+c*u<=f.r&&p+c*d>=f.lo&&p+c*d<=f.hi)return{open:!0,end:l+c};return{open:!1,end:l}}function ni(n,e,t,i=!0){if(!n.planar)return th(n,e,t,i);let r=Wr(e.local,i?7:1),s=n.width*.32,o=i?[[0,0],[s,s],[-s,s],[s,-s],[-s,-s]]:[[0,0]],a=n.frames[t]?.flat()||[],c=0,l=0,u=0,d=0,h=0;return{flux:n.cells.map(v=>{let x=0;if(e.alt>0)for(let f of r)for(let[S,M]of o)pr(n,v,f,S,M).open&&x++;let g=x/(r.length*o.length);return a[v.id]?(c++,l+=g,g<.25&&h++):(u=Math.max(u,g),g>=.25&&d++),g}),signal:l/(c||1),leak:u,ghosts:d,lost:h}}var ph=(n,e)=>({length:n.length,height:n.curved?n.spans[e]:n.height,[e]:n[e]});function ia(n,e){if(!n.curved)return Ql(n,e,n.thickness);let t=Ql(ph(n,e),e,n.thickness,uh(n,e));return{faces:t.faces,vertices:t.vertices.map(i=>{let[r,s,o]=dh(n,e,i);return[o,s,r+n.length/2]})}}function ra(n,e){let t=ph(n,e);return'<svg xmlns="http://www.w3.org/2000/svg" width="'+t.length+'mm" height="'+t.height+'mm" viewBox="0 0 '+t.length+" "+t.height+'"><g fill="none" stroke="black" stroke-width=".01"><rect width="'+t.length+'" height="'+t.height+'"/>'+t[e].map(i=>'<rect x="'+i.x+'" y="'+(t.height-i.y-i.h)+'" width="'+i.w+'" height="'+i.h+'"/>').join("")+"</g></svg>"}var He=n=>document.getElementById(n),_t=n=>He(n).value,cn=n=>+_t(n),bo=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",di=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',sa=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function oa(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let c=(a-11.5)/8,l=(7.5-s)/8,u=Math.hypot(c,l),d=c+.85-1.7*t;return n==="video"?+[Math.abs(l-Math.abs(d)*Math.cos(i))<.13&&Math.abs(d)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(l,c))),(c*c+l*l-.26-.09*Math.sin(i))**3<c*c*l*l*l,u<.75&&Math.hypot(d,l)>.62,u<.23||Math.hypot(c-Math.cos(i),l-.7*Math.sin(i))<.19][e]:+[Math.abs(l-(.67-Math.min(Math.abs(c-.42),Math.abs(c+.6))*1.6-.2*t))<.14||Math.hypot(d,l-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([h,p])=>Math.hypot(c-h,l-p)<.1+.05*t),(u<.61||Math.abs(c)>.28&&Math.abs(c)<.57&&l<.85&&l>0&&l<Math.abs(c)*1.6)&&Math.hypot(Math.abs(c)-.27,l-.12)>.12,u<.74&&Math.hypot(c-1.8*t,l)>.65,Math.abs(c)<(.9-l)*(.35+.1*t)&&l>-.5||Math.abs(c)<.1&&l<0][e]}))}function mh(){let n=(e,t)=>He(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+di("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+bo("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+di("mx","Columnas",24,2,128,1)+di("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",bo("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),He("trim").closest("label").insertAdjacentHTML("afterend",bo("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function gh(n,e){He("resolution").onchange=()=>{_t("resolution").includes("\xD7")&&([He("mx").value,He("my").value]=_t("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||_t("lockW")==="yes"||_t("resolution")!=="native"&&(He("width").value=Math.max(.05,Math.min(cn("width"),cn("diam")*.42/cn("my"))).toFixed(3))}for(let i of["mx","my"])He(i).onchange=()=>{He("resolution").value="Personalizada",t()};return He("trim").onchange=()=>He("tracking").value="manual",He("scan").onclick=async()=>{let{m:i,times:r,position:s,target:o}=n(),a=He("yearMap").getContext("2d"),c=_t("date").slice(0,4);if(!i)return;let l=i.seasonal?[720]:r;a.fillStyle="#132422",a.fillRect(0,0,540,300),a.font="15px system-ui";for(let u=0;u<12;u++){if(n().m!==i)return;let d=Qt(c+"-"+String(u+1).padStart(2,"0")+"-15");a.fillStyle="#ecd5ae",a.fillText(u+1,3,18+u*25),l.forEach((h,p)=>{let v=s(h,d),x=o(h,d),g=fr(v,ni(i,v,x,!1),!0);a.fillStyle=v.alt<=0?"#445255":g==="clear"?"#56be94":g==="weak"?"#e8b769":"#d66954",a.fillRect(32+505*p/l.length,u*25,505/l.length-1,23)}),await new Promise(requestAnimationFrame)}},He("compare").onclick=()=>{let{m:i,mesh:r,position:s,times:o,target:a}=n();if(!i)return;let c=0,l=0,u=Qt(_t("date")),d=i.seasonal?[720]:o;for(let p of d){let v=s(p,u),x=ni(i,v,a(p,u),!1);l+=x.signal-x.leak,c+=fr(v,x,!0)==="clear"}let h=document.createElement("p");h.textContent=_t("date")+(i.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*i.radius+" \xD7 "+i.length.toFixed(1)+" mm \xB7 "+(r.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+c+"/"+d.length+" claras \xB7 contraste medio "+Math.round(l*100/d.length)+" %",He("compareRows").prepend(h),He("compareRows").children.length>2&&He("compareRows").lastChild.remove()},sh({root:He("city").closest("details"),lat:He("lat"),lon:He("lon"),name:He("locality"),elev:He("elev"),zone:He("zone"),select:He("city"),commit:()=>e(!1)}),()=>{He("lat").dispatchEvent(new Event("input")),He("programHint").textContent=_t("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var fa=qd(Mh(),1),vt=n=>document.getElementById(n),Fi=n=>JSON.parse(JSON.stringify(n)),Mo=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),ha=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},Sh=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,o)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((o+.5)*n[0].length/e)]));function Xi(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:ha(r.hour),delta:Qt(r.date)}})}let e=+n.n,t=ha(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:Qt(n.date)}))}function pa(n,e){let t=Xi(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(c=>c.t))+Math.max(...t.map(c=>c.t)))/2):ha(n.center),s=i&&t.length>1&&t.every(c=>c.t===r),o=s?0:i?t.reduce((c,l)=>c+l.delta,0)/t.length:qr(t[0].delta,(n.n-1)*n.step/2),a=t.map(({t:c,delta:l})=>Gr(e,l,c,r,o,s));return{slots:t,point:i,calendar:s,center:r,tilt:o,vectors:a}}function Eh(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,i=a)}),r}function Ah(n,e){eh(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var wh=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function Th(n,e,t,i,r,s){let o=vt("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${wh([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${wh([5,10,15,20,30,60].map(K=>[K,K+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label>Tipograf\xEDa<select id="seqFont">${vt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map((K,ee)=>'<button data-pen="'+ee+'">'+K+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map((K,ee)=>'<option value="'+ee+'">'+K+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json"><div id="stored"></div></details>`;let c={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},l,u=0,d,h=[],p=new Set,v=60,x,g=[],f=[],S=1,M=!1,E="sunmagic.sequences",L=0,C="sunmagic.draft."+n;function T(K){vt("pending").textContent=K}function U(){M=!0;try{sessionStorage.setItem(C,JSON.stringify(l))}catch{}T("Cambios pendientes de aplicar")}function B(){for(let[ee,j]of Object.entries(c))vt(ee).value=l[j];let K=l.kind==="point";vt("seriesFields").hidden=K,vt("points").hidden=vt("addPoint").hidden=!K,vt("contentKind").closest("label").hidden=K,vt("preset").closest("label").hidden=l.type!=="clock",vt("points").replaceChildren(),K&&l.points.forEach((ee,j)=>{let re=document.createElement("div");re.className="eventRow",re.innerHTML='<button title="Seleccionar">'+(j+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[de,he,_e]=re.querySelectorAll("button");de.onclick=()=>H(j),re.querySelectorAll("input").forEach((Ce,Ve)=>{let $e=["date","hour","duration"][Ve];Ce.value=ee[$e],Ce.onchange=()=>{ee[$e]=Ve===2?+Ce.value:Ce.value,u=j,U(),O()}});function Te(Ce){if(!Ce&&l.points.length===1||Ce===2&&l.points.length>=97)return;let Ve=l.points.map((G,xt)=>l.texts?.[xt]);Ve.splice(j,1,...Array(Ce).fill(Ve[j])),l.texts=Object.fromEntries(Ve.map((G,xt)=>[xt,G]).filter(G=>G[1]));let $e=l.points.map((G,xt)=>l.art[xt]||h[xt]);$e.splice(j,1,...Array(Ce).fill($e[j])),l.points.splice(j,1,...Array.from({length:Ce},()=>Fi(ee))),l.art=Object.fromEntries($e.map((G,xt)=>[xt,G]).filter(G=>G[1])),U(),B(),O()}he.onclick=()=>Te(2),_e.onclick=()=>Te(0),vt("points").append(re)}),K&&vt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function b(K,ee){let j=K.getContext("2d");j.fillStyle="#101b20",j.fillRect(0,0,K.width,K.height),j.fillStyle="#f1c783";let re=K.width/ee[0].length,de=K.height/ee.length;ee.forEach((he,_e)=>he.forEach((Te,Ce)=>{j.fillStyle=Te?"#f1c783":"#213537",j.fillRect(re*Ce,de*_e,re*.92,de*.92)}))}function w(){if(!h.length)return;let K=h[u],ee=Xi(l)[u];b(vt("frame"),K),vt("frameLabel").textContent=u+1+" / "+h.length+" \xB7 "+ee.date+" \xB7 "+Mo(ee.t)+" \xB7 "+K[0].length+" \xD7 "+K.length+" \xB7 Declinaci\xF3n de dise\xF1o "+ee.delta.toFixed(2)+"\xB0",[...vt("timeline").children].forEach((j,re)=>{if(j.setAttribute("aria-pressed",re===u||p.has(re)),re===u){b(j.firstChild,K);let de=vt("timeline");de.scrollLeft+=j.getBoundingClientRect().left-de.getBoundingClientRect().left-(de.clientWidth-j.offsetWidth)/2}})}function H(K,ee=!0){h.length&&(u=(K+h.length)%h.length,w(),ee&&i(Xi(l)[u]))}function O(){try{let{slots:K,vectors:ee}=pa(l,+vt("lat").value);h=e(l),u=Math.min(u,h.length-1),vt("rangeInfo").textContent=Mo(K[0].t)+" \u2013 "+Mo(K[K.length-1].t)+" \xB7 "+K.length+" estados"+(l.kind==="series"?" \xB7 "+l.step/4+"\xB0 entre lecturas":""),ee.some(j=>j.alt<=0)&&(vt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),l.kind==="point"&&K.some((j,re)=>K.slice(0,re).some(de=>Math.hypot(j.delta-de.delta,(j.t-de.t)/4)<.53))&&(vt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),vt("timeline").replaceChildren(),h.forEach((j,re)=>{let de=document.createElement("button"),he=document.createElement("canvas");he.width=100,he.height=64,b(he,j),de.append(he,Mo(K[re].t)),de.onclick=_e=>{_e.ctrlKey||_e.shiftKey||_e.metaKey?p.has(re)?p.delete(re):p.add(re):p.clear(),H(re)},vt("timeline").append(de)}),w()}catch(K){h=[],T(K.message)}}function z(K,ee=!1){if(I(),l=Fi(K),M=!1,g=[],f=[],p.clear(),u=0,ee||sessionStorage.removeItem(C),ee)try{let j=sessionStorage.getItem(C);j&&(l=JSON.parse(j),M=!0)}catch{}B(),T(M?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),O()}a.addEventListener("change",K=>K.stopPropagation());for(let[K,ee]of Object.entries(c))vt(K).onchange=()=>{if(l[ee]=["step","n"].includes(ee)?+vt(K).value:vt(K).value,ee==="font")try{let j={...l.art};for(let[re,de]of Object.entries(l.texts||{}))j[re]=s(de,l.font);l.art=j}catch(j){T(j.message);return}["step","center","n","kind","type"].includes(ee)&&(l.preset="custom"),ee==="preset"&&l.preset!=="custom"&&(l.center=["am","dual"].includes(l.preset)?"09:00":l.preset==="pm"?"15:00":"12:00",l.step=20,l.n=l.preset==="full"?35:19),ee==="kind"&&l.kind==="point"&&(l.type==="clock"&&(l.base=Fi(h)),l.type="custom"),U(),B(),O()};vt("addPoint").onclick=()=>{if(l.points.length>=97)return;let K=l.points[l.points.length-1];l.points.push({...K,hour:Mo((ha(K.hour)+20)%1440)}),u=l.points.length-1,U(),B(),O()},vt("prev").onclick=()=>H(u-1),vt("next").onclick=()=>H(u+1);function I(){clearInterval(d),d=null,vt("previewPlay").textContent="\u25B6 Vista previa"}vt("previewPlay").onclick=()=>{if(d)return I();d=setInterval(()=>H(u+1,!1),420),vt("previewPlay").textContent="\u2161 Pausa"};for(let K of["grow","shrink"])vt(K).onclick=()=>{vt("timeline").style.setProperty("--thumb",(v=Math.min(150,Math.max(46,v+(K==="grow"?14:-14))))+"px")};function F(){g.push(Fi([l.art,l.texts||{}])),g.length>24&&g.shift(),f=[]}let X=vt("frame"),$=vt("paintTools");X.onkeydown=K=>{K.key==="Enter"&&($.hidden=!1)},X.onpointerdown=K=>{if(!h.length)return;if(I(),$.hidden){$.hidden=!1;return}X.setPointerCapture(K.pointerId),F(),l.texts&&delete l.texts[u];let ee=l.art[u]=Fi(h[u]);h[u]=ee;let j=re=>{let de=X.getBoundingClientRect(),he=Math.floor(ee[0].length*(re.clientX-de.left)/de.width),_e=Math.floor(ee.length*(re.clientY-de.top)/de.height);ee[_e]?.[he]!=null&&(ee[_e][he]=S,w(),U())};X.onpointermove=j,X.onlostpointercapture=()=>X.onpointermove=null,j(K)},$.onclick=K=>{if(!K.target.dataset.pen||!h.length)return;let ee=+K.target.dataset.pen;if(ee<2){S=1-ee;for(let j of $.children)j.setAttribute("aria-pressed",j===K.target);return}if(ee===8){$.hidden=!0;return}if(ee===4){x=Fi(h[u]);return}if(ee===6||ee===7){let j=ee===6?g:f,re=ee===6?f:g;if(!j.length)return;re.push(Fi([l.art,l.texts||{}])),[l.art,l.texts]=j.pop()}else{F();for(let j of new Set([u,...p]))h[j]&&(l.texts&&delete l.texts[j],l.art[j]=ee===5&&x?Fi(x):h[j].map(re=>re.map(de=>ee===2?1-de:ee===3?0:de)))}U(),O()};function ve(K,ee){!h.length||!K.length||(F(),K.slice(0,h.length-u).forEach((j,re)=>{l.art[u+re]=j,l.texts??(l.texts={}),ee?l.texts[u+re]=ee[re]:delete l.texts[u+re]}),U(),O(),K.length>h.length-u&&T("Se insertaron "+(h.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}vt("putText").onclick=()=>{try{let K=vt("caption").value.split(`
`);ve(K.map(ee=>s(ee,l.font)),K)}catch(K){T(K.message)}},vt("examples").onchange=K=>{if(!K.target.value)return;let ee=+K.target.value;ee>=10?(vt("caption").value=sa[ee-10],vt("putText").click()):ve(Array.from({length:ee<5?h.length-u:1},(j,re)=>oa(ee<5?"video":"picture",ee%5,re/Math.max(1,h.length-u-1)))),K.target.value=""},vt("importMedia").onchange=async K=>{let ee=L,j=[...K.target.files];K.target.value="";let re=document.createElement("canvas"),de=re.getContext("2d",{willReadFrequently:!0}),he=[];if(!h.length)return;re.width=h[0][0].length,re.height=h[0].length;function _e(Ce){if(ee!==L)throw Error();de.fillStyle="#000",de.fillRect(0,0,re.width,re.height),de.drawImage(Ce,0,0,re.width,re.height);let Ve=de.getImageData(0,0,re.width,re.height).data;he.push(h[0].map(($e,G)=>$e.map((xt,pt)=>{let ht=4*(pt+G*re.width);return+(Ve[ht]*.3+Ve[ht+1]*.59+Ve[ht+2]*.11>127)})))}let Te=h.length-u;try{T("Leyendo archivos\u2026");for(let Ce of j){if(he.length>=Te)break;if(Ce.type==="image/gif"){let Ve=(0,fa.parseGIF)(await Ce.arrayBuffer()),$e=document.createElement("canvas"),G=$e.getContext("2d");if($e.width=Ve.lsd.width,$e.height=Ve.lsd.height,$e.width*$e.height*Ve.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let xt of(0,fa.decompressFrames)(Ve,!0)){let{left:pt,top:ht,width:we,height:We}=xt.dims,Ie=document.createElement("canvas");Ie.width=we,Ie.height=We,Ie.getContext("2d").putImageData(new ImageData(xt.patch,we,We),0,0);let R=xt.disposalType===3?G.getImageData(0,0,$e.width,$e.height):null;if(G.drawImage(Ie,pt,ht),_e($e),he.length>=Te)break;xt.disposalType===2&&G.clearRect(pt,ht,we,We),R&&G.putImageData(R,0,0)}}else if(Ce.type.startsWith("video")){let Ve=document.createElement("video"),$e=URL.createObjectURL(Ce);try{await new Promise((xt,pt)=>{Ve.onloadeddata=xt,Ve.onerror=pt,Ve.src=$e});let G=Te-he.length;for(let xt=0;xt<G;xt++)await new Promise((pt,ht)=>{Ve.onseeked=pt,Ve.onerror=ht,Ve.currentTime=Ve.duration*(xt+.5)/G}),_e(Ve)}finally{URL.revokeObjectURL($e)}}else{let Ve=await createImageBitmap(Ce);_e(Ve),Ve.close()}}ee===L&&ve(he)}catch(Ce){ee===L&&T(Ce.message||"No se pudo leer el archivo.")}};function ye(K){if(Xi(K),!["series","point"].includes(K.kind)||!["clock","custom"].includes(K.type)||!Array.isArray(K.points)||!K.points.length||K.points.length>97)throw Error();if(e(K),!Array.isArray(K.points)||!K.art||!Array.isArray(K.base)||!K.base.length)throw Error("Formato incompatible");z(K),U()}function ge(){let K=JSON.parse(localStorage.getItem(E)||"[]");return vt("stored").replaceChildren(),K.forEach((ee,j)=>{let re=document.createElement("button");re.textContent=ee.name,re.onclick=()=>ye(ee.data),vt("stored").append(re)}),K}vt("storeSeq").onclick=()=>{let K=prompt("Nombre de la secuencia");if(K)try{localStorage.setItem(E,JSON.stringify([{name:K,data:l},...ge().filter(ee=>ee.name!==K)])),ge()}catch{T("Sin espacio. Exporta el JSON.")}},vt("downloadSeq").onclick=()=>{let K=document.createElement("a");K.href=URL.createObjectURL(new Blob([JSON.stringify(l)],{type:"application/json"})),K.download="secuencia-solar.json",K.click(),setTimeout(()=>URL.revokeObjectURL(K.href),3e3)},vt("loadSeq").onchange=async K=>{try{ye(JSON.parse(await K.target.files[0].text()))}catch{T("Secuencia incompatible.")}K.target.value=""};try{ge()}catch{}return vt("discard").onclick=()=>{I(),sessionStorage.removeItem(C),z(r())},vt("generate").onclick=async()=>{I();let K=L;try{Xi(l);let ee=JSON.stringify(l);T("Calculando geometr\xEDa\u2026");let j=await t(Fi(l));if(K!==L)return;j&&JSON.stringify(l)===ee?(M=!1,sessionStorage.removeItem(C),T("Modelo actualizado.")):T("Revisa los cambios pendientes.")}catch(ee){T(ee.message)}},{recover:z,refresh:O,pause:I,loadDraft:ye,snapshot(){return Xi(l),e(l),Fi(l)},profile(K){L++,I(),C="sunmagic.draft."+K,x=null,$.hidden=!0}}}var _s=n=>fr({alt:1},n,!0)==="clear";function Ch(n,e,t,i,r,s,o){let a=.68/n,c=a*.96*i/100;if(r>0){let l=Math.max((r+.05)/a,(r+.05)/c);if(e=Math.max(e,o?(t+r)/a:0,l),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function Rh(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let o=294/n.cols,a=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let c=n.frames[e]?.flat()||[];t.flux.forEach((l,u)=>{let d=10+u%n.cols*o,h=40+Math.floor(u/n.cols)*a;s.fillStyle=c[u]?"#f5da99":"#283537",s.fillRect(d,h,o*.92,a*.92),s.fillStyle=c[u]?l<.25?"#eb995e":"#72d9c3":l>=.25?"#ff6576":"#283537",s.fillRect(d+309,h,o*.92,a*.92)}),r.onclick=l=>{let u=r.getBoundingClientRect(),d=Math.floor(((l.clientX-u.left)*620/u.width%309-10)/o),h=Math.floor(((l.clientY-u.top)*r.height/u.height-40)/a);if(d<0||h<0||d>=n.cols||h>=n.rows)return;let p=document.getElementById("col");p.value=d+1,document.getElementById("row").value=h+1,p.closest("details").open=!0,i(),p.scrollIntoView({block:"center"})}}function Ph(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div><div id="motion"></div></div>'),n("viewport").prepend(n("scene"));for(let o of["plus","minus","reset"])n("lens").append(n(o));for(let o of["spin","rays","explode"])n("motion").append(n(o));n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=["flat","axial","screen"].includes(n("receiver").value)};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var a0=0,Ih=1,l0=2;var Of=1,c0=2,Ki=3,Tr=0,zn=1,Dn=2,Er=0,Fs=1,Lh=2,Dh=3,Uh=4,u0=5,is=100,d0=101,h0=102,f0=103,p0=104,m0=200,g0=201,v0=202,x0=203,zc=204,Vc=205,y0=206,_0=207,b0=208,M0=209,w0=210,S0=211,E0=212,A0=213,T0=214,Hc=0,Gc=1,Wc=2,zs=3,qc=4,Xc=5,jc=6,Yc=7,Bf=0,C0=1,R0=2,Ar=0,P0=1,I0=2,L0=3,id=4,D0=5,U0=6,N0=7;var kf=300,Vs=301,Hs=302,$c=303,Zc=304,ml=306,Jc=1e3,tr=1001,Kc=1002,fi=1003,F0=1004;var ma=1005;var Ai=1006,oc=1007;var ss=1008;var rr=1009,zf=1010,Vf=1011,Do=1012,rd=1013,os=1014,nr=1015,Vo=1016,sd=1017,od=1018,Gs=1020,Hf=35902,Gf=1021,Wf=1022,Ti=1023,qf=1024,Xf=1025,Os=1026,Ws=1027,jf=1028,ad=1029,Yf=1030,ld=1031;var cd=1033,za=33776,Va=33777,Ha=33778,Ga=33779,Qc=35840,eu=35841,tu=35842,nu=35843,iu=36196,ru=37492,su=37496,ou=37808,au=37809,lu=37810,cu=37811,uu=37812,du=37813,hu=37814,fu=37815,pu=37816,mu=37817,gu=37818,vu=37819,xu=37820,yu=37821,Wa=36492,_u=36494,bu=36495,$f=36283,Mu=36284,wu=36285,Su=36286;var Xa=2300,Eu=2301,ac=2302,Nh=2400,Fh=2401,Oh=2402;var O0=3200,B0=3201;var Zf=0,k0=1,Sr="",si="srgb",Lr="srgb-linear",ud="display-p3",gl="display-p3-linear",ja="linear",en="srgb",Ya="rec709",$a="p3";var bs=7680;var Bh=519,z0=512,V0=513,H0=514,Jf=515,G0=516,W0=517,q0=518,X0=519,kh=35044;var zh="300 es",ir=2e3,Za=2001,Cr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lc=Math.PI/180,Au=180/Math.PI;function Ho(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function qn(n,e,t){return Math.max(e,Math.min(t,n))}function j0(n,e){return(n%e+e)%e}function cc(n,e,t){return(1-t)*n+t*e}function wo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ut=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],p=i[5],v=i[8],x=r[0],g=r[3],f=r[6],S=r[1],M=r[4],E=r[7],L=r[2],C=r[5],T=r[8];return s[0]=o*x+a*S+c*L,s[3]=o*g+a*M+c*C,s[6]=o*f+a*E+c*T,s[1]=l*x+u*S+d*L,s[4]=l*g+u*M+d*C,s[7]=l*f+u*E+d*T,s[2]=h*x+p*S+v*L,s[5]=h*g+p*M+v*C,s[8]=h*f+p*E+v*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*s,p=l*s-o*c,v=t*d+i*h+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=d*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(uc.makeScale(e,t)),this}rotate(e){return this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uc=new At;function Kf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Y0(){let n=Ja("canvas");return n.style.display="block",n}var Vh={};function qa(n){n in Vh||(Vh[n]=!0,console.warn(n))}function $0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Z0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function J0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Hh=new At().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gh=new At().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),So={[Lr]:{transfer:ja,primaries:Ya,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[si]:{transfer:en,primaries:Ya,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[gl]:{transfer:ja,primaries:$a,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Gh),fromReference:n=>n.applyMatrix3(Hh)},[ud]:{transfer:en,primaries:$a,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Gh),fromReference:n=>n.applyMatrix3(Hh).convertLinearToSRGB()}},K0=new Set([Lr,gl]),qt={enabled:!0,_workingColorSpace:Lr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!K0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=So[e].toReference,r=So[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return So[n].primaries},getTransfer:function(n){return n===Sr?ja:So[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(So[e].luminanceCoefficients)}};function Bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ms,Tu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ms===void 0&&(Ms=Ja("canvas")),Ms.width=e.width,Ms.height=e.height;let i=Ms.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ms}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ja("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Bs(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bs(t[i]/255)*255):t[i]=Bs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Q0=0,Ka=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Ho(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(hc(r[o].image)):s.push(hc(r[o]))}else s=hc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function hc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ev=0,oi=class n extends Cr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=tr,r=tr,s=Ai,o=ss,a=Ti,c=rr,l=n.DEFAULT_ANISOTROPY,u=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Ho(),this.name="",this.source=new Ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jc:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case Kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jc:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case Kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=kf;oi.DEFAULT_ANISOTROPY=1;var Yt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],v=c[9],x=c[2],g=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(v+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,E=(p+1)/2,L=(f+1)/2,C=(u+h)/4,T=(d+x)/4,U=(v+g)/4;return M>E&&M>L?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=C/i,s=T/i):E>L?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=C/r,s=U/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=T/s,r=U/s),this.set(i,r,s,t),this}let S=Math.sqrt((g-v)*(g-v)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(g-v)/S,this.y=(d-x)/S,this.z=(h-u)/S,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cu=class extends Cr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new oi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ka(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sr=class extends Cu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qa=class extends oi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ru=class extends oi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],p=s[o+1],v=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=v,e[t+3]=x;return}if(d!==x||c!==h||l!==p||u!==v){let g=1-a,f=c*h+l*p+u*v+d*x,S=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let L=Math.sqrt(M),C=Math.atan2(L,f*S);g=Math.sin(g*C)/L,a=Math.sin(a*C)/L}let E=a*S;if(c=c*g+h*E,l=l*g+p*E,u=u*g+v*E,d=d*g+x*E,g===1-a){let L=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=L,l*=L,u*=L,d*=L}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[o],h=s[o+1],p=s[o+2],v=s[o+3];return e[t]=a*v+u*d+c*p-l*h,e[t+1]=c*v+u*h+l*d-a*p,e[t+2]=l*v+u*p+a*h-c*d,e[t+3]=u*v-a*d-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),h=c(i/2),p=c(r/2),v=c(s/2);switch(o){case"XYZ":this._x=h*u*d+l*p*v,this._y=l*p*d-h*u*v,this._z=l*u*v+h*p*d,this._w=l*u*d-h*p*v;break;case"YXZ":this._x=h*u*d+l*p*v,this._y=l*p*d-h*u*v,this._z=l*u*v-h*p*d,this._w=l*u*d+h*p*v;break;case"ZXY":this._x=h*u*d-l*p*v,this._y=l*p*d+h*u*v,this._z=l*u*v+h*p*d,this._w=l*u*d-h*p*v;break;case"ZYX":this._x=h*u*d-l*p*v,this._y=l*p*d+h*u*v,this._z=l*u*v-h*p*d,this._w=l*u*d+h*p*v;break;case"YZX":this._x=h*u*d+l*p*v,this._y=l*p*d+h*u*v,this._z=l*u*v-h*p*d,this._w=l*u*d-h*p*v;break;case"XZY":this._x=h*u*d-l*p*v,this._y=l*p*d-h*u*v,this._z=l*u*v+h*p*d,this._w=l*u*d+h*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fc=new Z,Wh=new Rr,pi=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(s,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),va.subVectors(this.max,Eo),ws.subVectors(e.a,Eo),Ss.subVectors(e.b,Eo),Es.subVectors(e.c,Eo),xr.subVectors(Ss,ws),yr.subVectors(Es,Ss),Zr.subVectors(ws,Es);let t=[0,-xr.z,xr.y,0,-yr.z,yr.y,0,-Zr.z,Zr.y,xr.z,0,-xr.x,yr.z,0,-yr.x,Zr.z,0,-Zr.x,-xr.y,xr.x,0,-yr.y,yr.x,0,-Zr.y,Zr.x,0];return!pc(t,ws,Ss,Es,va)||(t=[1,0,0,0,1,0,0,0,1],!pc(t,ws,Ss,Es,va))?!1:(xa.crossVectors(xr,yr),t=[xa.x,xa.y,xa.z],pc(t,ws,Ss,Es,va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ji=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],wi=new Z,ga=new pi,ws=new Z,Ss=new Z,Es=new Z,xr=new Z,yr=new Z,Zr=new Z,Eo=new Z,va=new Z,xa=new Z,Jr=new Z;function pc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Jr.fromArray(n,s);let a=r.x*Math.abs(Jr.x)+r.y*Math.abs(Jr.y)+r.z*Math.abs(Jr.z),c=e.dot(Jr),l=t.dot(Jr),u=i.dot(Jr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var tv=new pi,Ao=new Z,mc=new Z,qs=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ao,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(mc)),this.expandByPoint(Ao.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yi=new Z,gc=new Z,ya=new Z,_r=new Z,vc=new Z,_a=new Z,xc=new Z,Uo=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){gc.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(gc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ya),a=_r.dot(this.direction),c=-_r.dot(ya),l=_r.lengthSq(),u=Math.abs(1-o*o),d,h,p,v;if(u>0)if(d=o*c-a,h=o*a-c,v=s*u,d>=0)if(h>=-v)if(h<=v){let x=1/u;d*=x,h*=x,p=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;else h<=-v?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l):h<=v?(d=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(gc).addScaledVector(ya,h),p}intersectSphere(e,t){Yi.subVectors(e.center,this.origin);let i=Yi.dot(this.direction),r=Yi.dot(Yi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,i,r,s){vc.subVectors(t,e),_a.subVectors(i,e),xc.crossVectors(vc,_a);let o=this.direction.dot(xc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_r.subVectors(this.origin,e);let c=a*this.direction.dot(_a.crossVectors(_r,_a));if(c<0)return null;let l=a*this.direction.dot(vc.cross(_r));if(l<0||c+l>o)return null;let u=-a*_r.dot(xc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class n{constructor(e,t,i,r,s,o,a,c,l,u,d,h,p,v,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,d,h,p,v,x,g)}set(e,t,i,r,s,o,a,c,l,u,d,h,p,v,x,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=v,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/As.setFromMatrixColumn(e,0).length(),s=1/As.setFromMatrixColumn(e,1).length(),o=1/As.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,p=o*d,v=a*u,x=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+v*l,t[5]=h-x*l,t[9]=-a*c,t[2]=x-h*l,t[6]=v+p*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,p=c*d,v=l*u,x=l*d;t[0]=h+x*a,t[4]=v*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-v,t[6]=x+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,p=c*d,v=l*u,x=l*d;t[0]=h-x*a,t[4]=-o*d,t[8]=v+p*a,t[1]=p+v*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,p=o*d,v=a*u,x=a*d;t[0]=c*u,t[4]=v*l-p,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=p*l-v,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,p=o*l,v=a*c,x=a*l;t[0]=c*u,t[4]=x-h*d,t[8]=v*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+v,t[10]=h-x*d}else if(e.order==="XZY"){let h=o*c,p=o*l,v=a*c,x=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=o*u,t[9]=p*d-v,t[2]=v*d-p,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nv,e,iv)}lookAt(e,t,i){let r=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),br.crossVectors(i,ii),br.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),br.crossVectors(i,ii)),br.normalize(),ba.crossVectors(ii,br),r[0]=br.x,r[4]=ba.x,r[8]=ii.x,r[1]=br.y,r[5]=ba.y,r[9]=ii.y,r[2]=br.z,r[6]=ba.z,r[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],p=i[13],v=i[2],x=i[6],g=i[10],f=i[14],S=i[3],M=i[7],E=i[11],L=i[15],C=r[0],T=r[4],U=r[8],B=r[12],b=r[1],w=r[5],H=r[9],O=r[13],z=r[2],I=r[6],F=r[10],X=r[14],$=r[3],ve=r[7],ye=r[11],ge=r[15];return s[0]=o*C+a*b+c*z+l*$,s[4]=o*T+a*w+c*I+l*ve,s[8]=o*U+a*H+c*F+l*ye,s[12]=o*B+a*O+c*X+l*ge,s[1]=u*C+d*b+h*z+p*$,s[5]=u*T+d*w+h*I+p*ve,s[9]=u*U+d*H+h*F+p*ye,s[13]=u*B+d*O+h*X+p*ge,s[2]=v*C+x*b+g*z+f*$,s[6]=v*T+x*w+g*I+f*ve,s[10]=v*U+x*H+g*F+f*ye,s[14]=v*B+x*O+g*X+f*ge,s[3]=S*C+M*b+E*z+L*$,s[7]=S*T+M*w+E*I+L*ve,s[11]=S*U+M*H+E*F+L*ye,s[15]=S*B+M*O+E*X+L*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],p=e[14],v=e[3],x=e[7],g=e[11],f=e[15];return v*(+s*c*d-r*l*d-s*a*h+i*l*h+r*a*p-i*c*p)+x*(+t*c*p-t*l*h+s*o*h-r*o*p+r*l*u-s*c*u)+g*(+t*l*d-t*a*p-s*o*d+i*o*p+s*a*u-i*l*u)+f*(-r*a*u-t*c*d+t*a*h+r*o*d-i*o*h+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],p=e[11],v=e[12],x=e[13],g=e[14],f=e[15],S=d*g*l-x*h*l+x*c*p-a*g*p-d*c*f+a*h*f,M=v*h*l-u*g*l-v*c*p+o*g*p+u*c*f-o*h*f,E=u*x*l-v*d*l+v*a*p-o*x*p-u*a*f+o*d*f,L=v*d*c-u*x*c-v*a*h+o*x*h+u*a*g-o*d*g,C=t*S+i*M+r*E+s*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return e[0]=S*T,e[1]=(x*h*s-d*g*s-x*r*p+i*g*p+d*r*f-i*h*f)*T,e[2]=(a*g*s-x*c*s+x*r*l-i*g*l-a*r*f+i*c*f)*T,e[3]=(d*c*s-a*h*s-d*r*l+i*h*l+a*r*p-i*c*p)*T,e[4]=M*T,e[5]=(u*g*s-v*h*s+v*r*p-t*g*p-u*r*f+t*h*f)*T,e[6]=(v*c*s-o*g*s-v*r*l+t*g*l+o*r*f-t*c*f)*T,e[7]=(o*h*s-u*c*s+u*r*l-t*h*l-o*r*p+t*c*p)*T,e[8]=E*T,e[9]=(v*d*s-u*x*s-v*i*p+t*x*p+u*i*f-t*d*f)*T,e[10]=(o*x*s-v*a*s+v*i*l-t*x*l-o*i*f+t*a*f)*T,e[11]=(u*a*s-o*d*s-u*i*l+t*d*l+o*i*p-t*a*p)*T,e[12]=L*T,e[13]=(u*x*r-v*d*r+v*i*h-t*x*h-u*i*g+t*d*g)*T,e[14]=(v*a*r-o*x*r-v*i*c+t*x*c+o*i*g-t*a*g)*T,e[15]=(o*d*r-u*a*r+u*i*c-t*d*c-o*i*h+t*a*h)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,h=s*l,p=s*u,v=s*d,x=o*u,g=o*d,f=a*d,S=c*l,M=c*u,E=c*d,L=i.x,C=i.y,T=i.z;return r[0]=(1-(x+f))*L,r[1]=(p+E)*L,r[2]=(v-M)*L,r[3]=0,r[4]=(p-E)*C,r[5]=(1-(h+f))*C,r[6]=(g+S)*C,r[7]=0,r[8]=(v+M)*T,r[9]=(g-S)*T,r[10]=(1-(h+x))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=As.set(r[0],r[1],r[2]).length(),o=As.set(r[4],r[5],r[6]).length(),a=As.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Si.copy(this);let l=1/s,u=1/o,d=1/a;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,t.setFromRotationMatrix(Si),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=ir){let c=this.elements,l=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),p,v;if(a===ir)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Za)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ir){let c=this.elements,l=1/(t-e),u=1/(i-r),d=1/(o-s),h=(t+e)*l,p=(i+r)*u,v,x;if(a===ir)v=(o+s)*d,x=-2*d;else if(a===Za)v=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},As=new Z,Si=new Kt,nv=new Z(0,0,0),iv=new Z(1,1,1),br=new Z,ba=new Z,ii=new Z,qh=new Kt,Xh=new Rr,ki=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(qn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-qn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-qn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rv=0,jh=new Z,Ts=new Rr,$i=new Kt,Ma=new Z,To=new Z,sv=new Z,ov=new Rr,Yh=new Z(1,0,0),$h=new Z(0,1,0),Zh=new Z(0,0,1),Jh={type:"added"},av={type:"removed"},Cs={type:"childadded",child:null},yc={type:"childremoved",child:null},Vn=class n extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Z,t=new ki,i=new Rr,r=new Z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Kt},normalMatrix:{value:new At}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(Yh,e)}rotateY(e){return this.rotateOnAxis($h,e)}rotateZ(e){return this.rotateOnAxis(Zh,e)}translateOnAxis(e,t){return jh.copy(e).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yh,e)}translateY(e){return this.translateOnAxis($h,e)}translateZ(e){return this.translateOnAxis(Zh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ma.copy(e):Ma.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(To,Ma,this.up):$i.lookAt(Ma,To,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),Ts.setFromRotationMatrix($i),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(av),yc.child=e,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,sv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,ov,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Vn.DEFAULT_UP=new Z(0,1,0);Vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new Z,Zi=new Z,_c=new Z,Ji=new Z,Rs=new Z,Ps=new Z,Kh=new Z,bc=new Z,Mc=new Z,wc=new Z,Sc=new Yt,Ec=new Yt,Ac=new Yt,er=class n{constructor(e=new Z,t=new Z,i=new Z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ei.subVectors(e,t),r.cross(Ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ei.subVectors(r,t),Zi.subVectors(i,t),_c.subVectors(e,t);let o=Ei.dot(Ei),a=Ei.dot(Zi),c=Ei.dot(_c),l=Zi.dot(Zi),u=Zi.dot(_c),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,p=(l*c-a*u)*h,v=(o*u-a*c)*h;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ji.x),c.addScaledVector(o,Ji.y),c.addScaledVector(a,Ji.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Sc.setScalar(0),Ec.setScalar(0),Ac.setScalar(0),Sc.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,i),Ac.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Sc,s.x),o.addScaledVector(Ec,s.y),o.addScaledVector(Ac,s.z),o}static isFrontFacing(e,t,i,r){return Ei.subVectors(i,t),Zi.subVectors(e,t),Ei.cross(Zi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Ei.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Rs.subVectors(r,i),Ps.subVectors(s,i),bc.subVectors(e,i);let c=Rs.dot(bc),l=Ps.dot(bc);if(c<=0&&l<=0)return t.copy(i);Mc.subVectors(e,r);let u=Rs.dot(Mc),d=Ps.dot(Mc);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Rs,o);wc.subVectors(e,s);let p=Rs.dot(wc),v=Ps.dot(wc);if(v>=0&&p<=v)return t.copy(s);let x=p*l-c*v;if(x<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(i).addScaledVector(Ps,a);let g=u*v-p*d;if(g<=0&&d-u>=0&&p-v>=0)return Kh.subVectors(s,r),a=(d-u)/(d-u+(p-v)),t.copy(r).addScaledVector(Kh,a);let f=1/(g+x+h);return o=x*f,a=h*f,t.copy(i).addScaledVector(Rs,o).addScaledVector(Ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},wa={h:0,s:0,l:0};function Tc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var wt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=qt.workingColorSpace){return this.r=e,this.g=t,this.b=i,qt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=qt.workingColorSpace){if(e=j0(e,1),t=qn(t,0,1),i=qn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Tc(o,s,e+1/3),this.g=Tc(o,s,e),this.b=Tc(o,s,e-1/3)}return qt.toWorkingColorSpace(this,r),this}setStyle(e,t=si){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){let i=Qf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}copyLinearToSRGB(e){return this.r=dc(e.r),this.g=dc(e.g),this.b=dc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return qt.fromWorkingColorSpace(kn.copy(this),e),Math.round(qn(kn.r*255,0,255))*65536+Math.round(qn(kn.g*255,0,255))*256+Math.round(qn(kn.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qt.workingColorSpace){qt.fromWorkingColorSpace(kn.copy(this),t);let i=kn.r,r=kn.g,s=kn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=qt.workingColorSpace){return qt.fromWorkingColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=si){qt.fromWorkingColorSpace(kn.copy(this),e);let t=kn.r,i=kn.g,r=kn.b;return e!==si?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(wa);let i=cc(Mr.h,wa.h,t),r=cc(Mr.s,wa.s,t),s=cc(Mr.l,wa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new wt;wt.NAMES=Qf;var lv=0,Pr=class extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Ho(),this.name="",this.type="Material",this.blending=Fs,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Vc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(i.blending=this.blending),this.side!==Tr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zc&&(i.blendSrc=this.blendSrc),this.blendDst!==Vc&&(i.blendDst=this.blendDst),this.blendEquation!==is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ai=class extends Pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var mn=new Z,Sa=new Ut,bn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kh,this.updateRanges=[],this.gpuType=nr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Jn(t,this.array),i=Jn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Jn(t,this.array),i=Jn(i,this.array),r=Jn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Jn(t,this.array),i=Jn(i,this.array),r=Jn(r,this.array),s=Jn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kh&&(e.usage=this.usage),e}};var el=class extends bn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var tl=class extends bn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var un=class extends bn{constructor(e,t,i){super(new Float32Array(e),t,i)}},cv=0,hi=new Kt,Cc=new Vn,Is=new Z,ri=new pi,Co=new pi,An=new Z,Un=class n extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=Ho(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kf(e)?tl:el)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new At().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return Cc.lookAt(e),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new un(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(ri.min,Co.min),ri.expandByPoint(An),An.addVectors(ri.max,Co.max),ri.expandByPoint(An)):(ri.expandByPoint(Co.min),ri.expandByPoint(Co.max))}ri.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)An.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(An));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)An.fromBufferAttribute(a,l),c&&(Is.fromBufferAttribute(e,l),An.add(Is)),r=Math.max(r,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new Z,c[U]=new Z;let l=new Z,u=new Z,d=new Z,h=new Ut,p=new Ut,v=new Ut,x=new Z,g=new Z;function f(U,B,b){l.fromBufferAttribute(i,U),u.fromBufferAttribute(i,B),d.fromBufferAttribute(i,b),h.fromBufferAttribute(s,U),p.fromBufferAttribute(s,B),v.fromBufferAttribute(s,b),u.sub(l),d.sub(l),p.sub(h),v.sub(h);let w=1/(p.x*v.y-v.x*p.y);isFinite(w)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(w),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(w),a[U].add(x),a[B].add(x),a[b].add(x),c[U].add(g),c[B].add(g),c[b].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,B=S.length;U<B;++U){let b=S[U],w=b.start,H=b.count;for(let O=w,z=w+H;O<z;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new Z,E=new Z,L=new Z,C=new Z;function T(U){L.fromBufferAttribute(r,U),C.copy(L);let B=a[U];M.copy(B),M.sub(L.multiplyScalar(L.dot(B))).normalize(),E.crossVectors(C,B);let w=E.dot(c[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,w)}for(let U=0,B=S.length;U<B;++U){let b=S[U],w=b.start,H=b.count;for(let O=w,z=w+H;O<z;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new Z,s=new Z,o=new Z,a=new Z,c=new Z,l=new Z,u=new Z,d=new Z;if(e)for(let h=0,p=e.count;h<p;h+=3){let v=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),p=0,v=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*u;for(let f=0;f<u;f++)h[v++]=l[p++]}return new bn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],p=e(h,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qh=new Kt,Kr=new Uo,Ea=new qs,ef=new Z,Aa=new Z,Ta=new Z,Ca=new Z,Rc=new Z,Ra=new Z,tf=new Z,Pa=new Z,Xt=class extends Vn{constructor(e=new Un,t=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ra.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(Rc.fromBufferAttribute(d,e),o?Ra.addScaledVector(Rc,u):Ra.addScaledVector(Rc.sub(t),u))}t.add(Ra)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Kr.copy(e.ray).recast(e.near),!(Ea.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(Ea,ef)===null||Kr.origin.distanceToSquared(ef)>(e.far-e.near)**2))&&(Qh.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(Qh),!(i.boundingBox!==null&&Kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Kr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=h.length;v<x;v++){let g=h[v],f=o[g.materialIndex],S=Math.max(g.start,p.start),M=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let E=S,L=M;E<L;E+=3){let C=a.getX(E),T=a.getX(E+1),U=a.getX(E+2);r=Ia(this,f,e,i,l,u,d,C,T,U),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=v,f=x;g<f;g+=3){let S=a.getX(g),M=a.getX(g+1),E=a.getX(g+2);r=Ia(this,o,e,i,l,u,d,S,M,E),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,x=h.length;v<x;v++){let g=h[v],f=o[g.materialIndex],S=Math.max(g.start,p.start),M=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let E=S,L=M;E<L;E+=3){let C=E,T=E+1,U=E+2;r=Ia(this,f,e,i,l,u,d,C,T,U),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=v,f=x;g<f;g+=3){let S=g,M=g+1,E=g+2;r=Ia(this,o,e,i,l,u,d,S,M,E),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function uv(n,e,t,i,r,s,o,a){let c;if(e.side===zn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Tr,a),c===null)return null;Pa.copy(a),Pa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Pa);return l<t.near||l>t.far?null:{distance:l,point:Pa.clone(),object:n}}function Ia(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Aa),n.getVertexPosition(c,Ta),n.getVertexPosition(l,Ca);let u=uv(n,e,t,i,Aa,Ta,Ca,tf);if(u){let d=new Z;er.getBarycoord(tf,Aa,Ta,Ca,d),r&&(u.uv=er.getInterpolatedAttribute(r,a,c,l,d,new Ut)),s&&(u.uv1=er.getInterpolatedAttribute(s,a,c,l,d,new Ut)),o&&(u.normal=er.getInterpolatedAttribute(o,a,c,l,d,new Z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new Z,materialIndex:0};er.getNormal(Aa,Ta,Ca,h.normal),u.face=h,u.barycoord=d}return u}var as=class n extends Un{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,p=0;v("z","y","x",-1,-1,i,t,e,o,s,0),v("z","y","x",1,-1,i,t,-e,o,s,1),v("x","z","y",1,1,e,i,t,r,o,2),v("x","z","y",1,-1,e,i,-t,r,o,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new un(l,3)),this.setAttribute("normal",new un(u,3)),this.setAttribute("uv",new un(d,2));function v(x,g,f,S,M,E,L,C,T,U,B){let b=E/T,w=L/U,H=E/2,O=L/2,z=C/2,I=T+1,F=U+1,X=0,$=0,ve=new Z;for(let ye=0;ye<F;ye++){let ge=ye*w-O;for(let K=0;K<I;K++){let ee=K*b-H;ve[x]=ee*S,ve[g]=ge*M,ve[f]=z,l.push(ve.x,ve.y,ve.z),ve[x]=0,ve[g]=0,ve[f]=C>0?1:-1,u.push(ve.x,ve.y,ve.z),d.push(K/T),d.push(1-ye/U),X+=1}}for(let ye=0;ye<U;ye++)for(let ge=0;ge<T;ge++){let K=h+ge+I*ye,ee=h+ge+I*(ye+1),j=h+(ge+1)+I*(ye+1),re=h+(ge+1)+I*ye;c.push(K,ee,re),c.push(ee,j,re),$+=6}a.addGroup(p,$,B),p+=$,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Wn(n){let e={};for(let t=0;t<n.length;t++){let i=Xs(n[t]);for(let r in i)e[r]=i[r]}return e}function dv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ep(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qt.workingColorSpace}var hv={clone:Xs,merge:Wn},fv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fv,this.fragmentShader=pv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=dv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},nl=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=ir}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wr=new Z,nf=new Ut,rf=new Ut,Kn=class extends nl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Au*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Au*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wr.x,wr.y).multiplyScalar(-e/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wr.x,wr.y).multiplyScalar(-e/wr.z)}getViewSize(e,t){return this.getViewBounds(e,nf,rf),t.subVectors(rf,nf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ls=-90,Ds=1,Pu=class extends Vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kn(Ls,Ds,e,t);r.layers=this.layers,this.add(r);let s=new Kn(Ls,Ds,e,t);s.layers=this.layers,this.add(s);let o=new Kn(Ls,Ds,e,t);o.layers=this.layers,this.add(o);let a=new Kn(Ls,Ds,e,t);a.layers=this.layers,this.add(a);let c=new Kn(Ls,Ds,e,t);c.layers=this.layers,this.add(c);let l=new Kn(Ls,Ds,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===ir)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Za)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},il=class extends oi{constructor(e,t,i,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Vs,super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Iu=class extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new il(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new as(5,5,5),s=new zi({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:Er});s.uniforms.tEquirect.value=t;let o=new Xt(r,s),a=t.minFilter;return t.minFilter===ss&&(t.minFilter=Ai),new Pu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Pc=new Z,mv=new Z,gv=new At,Qi=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Pc.subVectors(i,t).cross(mv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Pc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gv.getNormalMatrix(e),r=this.coplanarPoint(Pc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qr=new qs,La=new Z,Fo=class{constructor(e=new Qi,t=new Qi,i=new Qi,r=new Qi,s=new Qi,o=new Qi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ir){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],d=r[6],h=r[7],p=r[8],v=r[9],x=r[10],g=r[11],f=r[12],S=r[13],M=r[14],E=r[15];if(i[0].setComponents(c-s,h-l,g-p,E-f).normalize(),i[1].setComponents(c+s,h+l,g+p,E+f).normalize(),i[2].setComponents(c+o,h+u,g+v,E+S).normalize(),i[3].setComponents(c-o,h-u,g-v,E-S).normalize(),i[4].setComponents(c-a,h-d,g-x,E-M).normalize(),t===ir)i[5].setComponents(c+a,h+d,g+x,E+M).normalize();else if(t===Za)i[5].setComponents(a,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){return Qr.center.set(0,0,0),Qr.radius=.7071067811865476,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(La.x=r.normal.x>0?e.max.x:e.min.x,La.y=r.normal.y>0?e.max.y:e.min.y,La.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function vv(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,v)=>p.start-v.start);let h=0;for(let p=1;p<d.length;p++){let v=d[h],x=d[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,v=d.length;p<v;p++){let x=d[p];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var js=class n extends Un{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,h=t/c,p=[],v=[],x=[],g=[];for(let f=0;f<u;f++){let S=f*h-o;for(let M=0;M<l;M++){let E=M*d-s;v.push(E,-S,0),x.push(0,0,1),g.push(M/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<a;S++){let M=S+l*f,E=S+l*(f+1),L=S+1+l*(f+1),C=S+1+l*f;p.push(M,E,C),p.push(E,L,C)}this.setIndex(p),this.setAttribute("position",new un(v,3)),this.setAttribute("normal",new un(x,3)),this.setAttribute("uv",new un(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},xv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yv=`#ifdef USE_ALPHAHASH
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
#endif`,_v=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sv=`#ifdef USE_AOMAP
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
#endif`,Ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Av=`#ifdef USE_BATCHING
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
#endif`,Tv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Iv=`#ifdef USE_IRIDESCENCE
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
#endif`,Lv=`#ifdef USE_BUMPMAP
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
#endif`,Dv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ov=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vv=`#define PI 3.141592653589793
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
} // validated`,Hv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gv=`vec3 transformedNormal = objectNormal;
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
#endif`,Wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yv="gl_FragColor = linearToOutputTexel( gl_FragColor );",$v=`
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
}`,Zv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sx=`#ifdef USE_GRADIENTMAP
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
}`,ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cx=`uniform bool receiveShadow;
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
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mx=`PhysicalMaterial material;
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
#endif`,gx=`struct PhysicalMaterial {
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
}`,vx=`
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,yx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_x=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tx=`#if defined( USE_POINTS_UV )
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
#endif`,Cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ix=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zx=`#ifdef USE_NORMALMAP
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
#endif`,Vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ny=`float getShadowMask() {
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
}`,iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xy=`uniform sampler2D t2D;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`#ifdef ENVMAP_TYPE_CUBE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`#include <common>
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
}`,Sy=`#if DEPTH_PACKING == 3200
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
}`,Ey=`#define DISTANCE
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
}`,Ay=`#define DISTANCE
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`uniform float scale;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#define LAMBERT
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
}`,Uy=`#define LAMBERT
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
}`,Ny=`#define MATCAP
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
}`,Fy=`#define MATCAP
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
}`,Oy=`#define NORMAL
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
}`,By=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,zy=`#define PHONG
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
}`,Vy=`#define STANDARD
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
}`,Hy=`#define STANDARD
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
}`,Gy=`#define TOON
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
}`,Wy=`#define TOON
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
}`,qy=`uniform float size;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Yy=`uniform vec3 color;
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
}`,$y=`uniform float rotation;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:xv,alphahash_pars_fragment:yv,alphamap_fragment:_v,alphamap_pars_fragment:bv,alphatest_fragment:Mv,alphatest_pars_fragment:wv,aomap_fragment:Sv,aomap_pars_fragment:Ev,batching_pars_vertex:Av,batching_vertex:Tv,begin_vertex:Cv,beginnormal_vertex:Rv,bsdfs:Pv,iridescence_fragment:Iv,bumpmap_pars_fragment:Lv,clipping_planes_fragment:Dv,clipping_planes_pars_fragment:Uv,clipping_planes_pars_vertex:Nv,clipping_planes_vertex:Fv,color_fragment:Ov,color_pars_fragment:Bv,color_pars_vertex:kv,color_vertex:zv,common:Vv,cube_uv_reflection_fragment:Hv,defaultnormal_vertex:Gv,displacementmap_pars_vertex:Wv,displacementmap_vertex:qv,emissivemap_fragment:Xv,emissivemap_pars_fragment:jv,colorspace_fragment:Yv,colorspace_pars_fragment:$v,envmap_fragment:Zv,envmap_common_pars_fragment:Jv,envmap_pars_fragment:Kv,envmap_pars_vertex:Qv,envmap_physical_pars_fragment:ux,envmap_vertex:ex,fog_vertex:tx,fog_pars_vertex:nx,fog_fragment:ix,fog_pars_fragment:rx,gradientmap_pars_fragment:sx,lightmap_pars_fragment:ox,lights_lambert_fragment:ax,lights_lambert_pars_fragment:lx,lights_pars_begin:cx,lights_toon_fragment:dx,lights_toon_pars_fragment:hx,lights_phong_fragment:fx,lights_phong_pars_fragment:px,lights_physical_fragment:mx,lights_physical_pars_fragment:gx,lights_fragment_begin:vx,lights_fragment_maps:xx,lights_fragment_end:yx,logdepthbuf_fragment:_x,logdepthbuf_pars_fragment:bx,logdepthbuf_pars_vertex:Mx,logdepthbuf_vertex:wx,map_fragment:Sx,map_pars_fragment:Ex,map_particle_fragment:Ax,map_particle_pars_fragment:Tx,metalnessmap_fragment:Cx,metalnessmap_pars_fragment:Rx,morphinstance_vertex:Px,morphcolor_vertex:Ix,morphnormal_vertex:Lx,morphtarget_pars_vertex:Dx,morphtarget_vertex:Ux,normal_fragment_begin:Nx,normal_fragment_maps:Fx,normal_pars_fragment:Ox,normal_pars_vertex:Bx,normal_vertex:kx,normalmap_pars_fragment:zx,clearcoat_normal_fragment_begin:Vx,clearcoat_normal_fragment_maps:Hx,clearcoat_pars_fragment:Gx,iridescence_pars_fragment:Wx,opaque_fragment:qx,packing:Xx,premultiplied_alpha_fragment:jx,project_vertex:Yx,dithering_fragment:$x,dithering_pars_fragment:Zx,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:Kx,shadowmap_pars_fragment:Qx,shadowmap_pars_vertex:ey,shadowmap_vertex:ty,shadowmask_pars_fragment:ny,skinbase_vertex:iy,skinning_pars_vertex:ry,skinning_vertex:sy,skinnormal_vertex:oy,specularmap_fragment:ay,specularmap_pars_fragment:ly,tonemapping_fragment:cy,tonemapping_pars_fragment:uy,transmission_fragment:dy,transmission_pars_fragment:hy,uv_pars_fragment:fy,uv_pars_vertex:py,uv_vertex:my,worldpos_vertex:gy,background_vert:vy,background_frag:xy,backgroundCube_vert:yy,backgroundCube_frag:_y,cube_vert:by,cube_frag:My,depth_vert:wy,depth_frag:Sy,distanceRGBA_vert:Ey,distanceRGBA_frag:Ay,equirect_vert:Ty,equirect_frag:Cy,linedashed_vert:Ry,linedashed_frag:Py,meshbasic_vert:Iy,meshbasic_frag:Ly,meshlambert_vert:Dy,meshlambert_frag:Uy,meshmatcap_vert:Ny,meshmatcap_frag:Fy,meshnormal_vert:Oy,meshnormal_frag:By,meshphong_vert:ky,meshphong_frag:zy,meshphysical_vert:Vy,meshphysical_frag:Hy,meshtoon_vert:Gy,meshtoon_frag:Wy,points_vert:qy,points_frag:Xy,shadow_vert:jy,shadow_frag:Yy,sprite_vert:$y,sprite_frag:Zy},Xe={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},Oi={basic:{uniforms:Wn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Wn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new wt(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Wn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Wn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Wn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new wt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Wn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Wn([Xe.points,Xe.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Wn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Wn([Xe.common,Xe.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Wn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Wn([Xe.sprite,Xe.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:Wn([Xe.common,Xe.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:Wn([Xe.lights,Xe.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Oi.physical={uniforms:Wn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var Da={r:0,b:0,g:0},es=new ki,Jy=new Kt;function Ky(n,e,t,i,r,s,o){let a=new wt(0),c=s===!0?0:1,l,u,d=null,h=0,p=null;function v(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function x(S){let M=!1,E=v(S);E===null?f(a,c):E&&E.isColor&&(f(E,1),M=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,M){let E=v(M);E&&(E.isCubeTexture||E.mapping===ml)?(u===void 0&&(u=new Xt(new as(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:Xs(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),es.copy(M.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(es)),u.material.toneMapped=qt.getTransfer(E.colorSpace)!==en,(d!==E||h!==E.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=E,h=E.version,p=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Xt(new js(2,2),new zi({name:"BackgroundMaterial",uniforms:Xs(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=qt.getTransfer(E.colorSpace)!==en,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||h!==E.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=E,h=E.version,p=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,M){S.getRGB(Da,ep(n)),i.buffers.color.setClear(Da.r,Da.g,Da.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,f(a,c)},render:x,addToRenderList:g}}function Qy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(b,w,H,O,z){let I=!1,F=d(O,H,w);s!==F&&(s=F,l(s.object)),I=p(b,O,H,z),I&&v(b,O,H,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,E(b,w,H,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,w,H){let O=H.wireframe===!0,z=i[b.id];z===void 0&&(z={},i[b.id]=z);let I=z[w.id];I===void 0&&(I={},z[w.id]=I);let F=I[O];return F===void 0&&(F=h(c()),I[O]=F),F}function h(b){let w=[],H=[],O=[];for(let z=0;z<t;z++)w[z]=0,H[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:H,attributeDivisors:O,object:b,attributes:{},index:null}}function p(b,w,H,O){let z=s.attributes,I=w.attributes,F=0,X=H.getAttributes();for(let $ in X)if(X[$].location>=0){let ye=z[$],ge=I[$];if(ge===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ge=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ge=b.instanceColor)),ye===void 0||ye.attribute!==ge||ge&&ye.data!==ge.data)return!0;F++}return s.attributesNum!==F||s.index!==O}function v(b,w,H,O){let z={},I=w.attributes,F=0,X=H.getAttributes();for(let $ in X)if(X[$].location>=0){let ye=I[$];ye===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor));let ge={};ge.attribute=ye,ye&&ye.data&&(ge.data=ye.data),z[$]=ge,F++}s.attributes=z,s.attributesNum=F,s.index=O}function x(){let b=s.newAttributes;for(let w=0,H=b.length;w<H;w++)b[w]=0}function g(b){f(b,0)}function f(b,w){let H=s.newAttributes,O=s.enabledAttributes,z=s.attributeDivisors;H[b]=1,O[b]===0&&(n.enableVertexAttribArray(b),O[b]=1),z[b]!==w&&(n.vertexAttribDivisor(b,w),z[b]=w)}function S(){let b=s.newAttributes,w=s.enabledAttributes;for(let H=0,O=w.length;H<O;H++)w[H]!==b[H]&&(n.disableVertexAttribArray(H),w[H]=0)}function M(b,w,H,O,z,I,F){F===!0?n.vertexAttribIPointer(b,w,H,z,I):n.vertexAttribPointer(b,w,H,O,z,I)}function E(b,w,H,O){x();let z=O.attributes,I=H.getAttributes(),F=w.defaultAttributeValues;for(let X in I){let $=I[X];if($.location>=0){let ve=z[X];if(ve===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor)),ve!==void 0){let ye=ve.normalized,ge=ve.itemSize,K=e.get(ve);if(K===void 0)continue;let ee=K.buffer,j=K.type,re=K.bytesPerElement,de=j===n.INT||j===n.UNSIGNED_INT||ve.gpuType===rd;if(ve.isInterleavedBufferAttribute){let he=ve.data,_e=he.stride,Te=ve.offset;if(he.isInstancedInterleavedBuffer){for(let Ce=0;Ce<$.locationSize;Ce++)f($.location+Ce,he.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ce=0;Ce<$.locationSize;Ce++)g($.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Ce=0;Ce<$.locationSize;Ce++)M($.location+Ce,ge/$.locationSize,j,ye,_e*re,(Te+ge/$.locationSize*Ce)*re,de)}else{if(ve.isInstancedBufferAttribute){for(let he=0;he<$.locationSize;he++)f($.location+he,ve.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let he=0;he<$.locationSize;he++)g($.location+he);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let he=0;he<$.locationSize;he++)M($.location+he,ge/$.locationSize,j,ye,ge*re,ge/$.locationSize*he*re,de)}}else if(F!==void 0){let ye=F[X];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv($.location,ye);break;case 3:n.vertexAttrib3fv($.location,ye);break;case 4:n.vertexAttrib4fv($.location,ye);break;default:n.vertexAttrib1fv($.location,ye)}}}}S()}function L(){U();for(let b in i){let w=i[b];for(let H in w){let O=w[H];for(let z in O)u(O[z].object),delete O[z];delete w[H]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;let w=i[b.id];for(let H in w){let O=w[H];for(let z in O)u(O[z].object),delete O[z];delete w[H]}delete i[b.id]}function T(b){for(let w in i){let H=i[w];if(H[b.id]===void 0)continue;let O=H[b.id];for(let z in O)u(O[z].object),delete O[z];delete H[b.id]}}function U(){B(),o=!0,s!==r&&(s=r,l(s.object))}function B(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:U,resetDefaultState:B,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function e_(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let v=0;v<d;v++)p+=u[v];t.update(p,i,1)}function c(l,u,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<l.length;v++)o(l[v],u[v],h[v]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let v=0;for(let x=0;x<d;x++)v+=u[x];for(let x=0;x<h.length;x++)t.update(v,i,h[x])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function t_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Ti&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let U=T===Vo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==rr&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==nr&&!U)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(h===!0){let T=e.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=v>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:E,vertexTextures:L,maxSamples:C}}function n_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Qi,a=new At,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let v=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,f=n.get(d);if(!r||v===null||v.length===0||s&&!g)s?u(null):l();else{let S=s?0:i,M=S*4,E=f.clippingState||null;c.value=E,E=u(v,h,M,p);for(let L=0;L!==M;++L)E[L]=t[L];f.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,v){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,v!==!0||g===null){let f=p+x*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,E=p;M!==x;++M,E+=4)o.copy(d[M]).applyMatrix4(S,a),o.normal.toArray(g,E),g[E+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function i_(n){let e=new WeakMap;function t(o,a){return a===$c?o.mapping=Vs:a===Zc&&(o.mapping=Hs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===Zc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Iu(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ys=class extends nl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ns=4,sf=[.125,.215,.35,.446,.526,.582],rs=20,Ic=new Ys,of=new wt,Lc=null,Dc=0,Uc=0,Nc=!1,ns=(1+Math.sqrt(5))/2,Us=1/ns,af=[new Z(-ns,Us,0),new Z(ns,Us,0),new Z(-Us,0,ns),new Z(Us,0,ns),new Z(0,ns,-Us),new Z(0,ns,Us),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],$s=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Lc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lc,Dc,Uc),this._renderer.xr.enabled=Nc,e.scissorTest=!1,Ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:Vo,format:Ti,colorSpace:Lr,depthBuffer:!1},r=lf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lf(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r_(s)),this._blurMaterial=s_(s,e,t)}return r}_compileMaterial(e){let t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,Ic)}_sceneToCubeUV(e,t,i,r){let a=new Kn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(of),u.toneMapping=Ar,u.autoClear=!1;let p=new ai({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),v=new Xt(new as,p),x=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,x=!0):(p.color.copy(of),x=!0);for(let f=0;f<6;f++){let S=f%3;S===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):S===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let M=this._cubeSize;Ua(r,S*M,f>2?M:0,M,M),u.setRenderTarget(r),x&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Vs||e.mapping===Hs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Ua(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ic)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=af[(r-s-1)%af.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Xt(this._lodPlanes[r],l),h=l.uniforms,p=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*rs-1),x=s/v,g=isFinite(s)?1+Math.floor(u*x):rs;g>rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${rs}`);let f=[],S=0;for(let T=0;T<rs;++T){let U=T/x,B=Math.exp(-U*U/2);f.push(B),T===0?S+=B:T<g&&(S+=2*B)}for(let T=0;T<f.length;T++)f[T]=f[T]/S;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=f,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:M}=this;h.dTheta.value=v,h.mipInt.value=M-i;let E=this._sizeLods[r],L=3*E*(r>M-Ns?r-M+Ns:0),C=4*(this._cubeSize-E);Ua(t,L,C,3*E,2*E),c.setRenderTarget(t),c.render(d,Ic)}};function r_(n){let e=[],t=[],i=[],r=n,s=n-Ns+1+sf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Ns?c=sf[o-n+Ns-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,v=6,x=3,g=2,f=1,S=new Float32Array(x*v*p),M=new Float32Array(g*v*p),E=new Float32Array(f*v*p);for(let C=0;C<p;C++){let T=C%3*2/3-1,U=C>2?0:-1,B=[T,U,0,T+2/3,U,0,T+2/3,U+1,0,T,U,0,T+2/3,U+1,0,T,U+1,0];S.set(B,x*v*C),M.set(h,g*v*C);let b=[C,C,C,C,C,C];E.set(b,f*v*C)}let L=new Un;L.setAttribute("position",new bn(S,x)),L.setAttribute("uv",new bn(M,g)),L.setAttribute("faceIndex",new bn(E,f)),e.push(L),r>Ns&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function lf(n,e,t){let i=new sr(n,e,t);return i.texture.mapping=ml,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ua(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function s_(n,e,t){let i=new Float32Array(rs),r=new Z(0,1,0);return new zi({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:dd(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function cf(){return new zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dd(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function uf(){return new zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function dd(){return`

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
	`}function o_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===$c||c===Zc,u=c===Vs||c===Hs;if(l||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new $s(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new $s(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function a_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&qa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function l_(n,e,t,i){let r={},s=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let v in h.attributes)e.remove(h.attributes[v]);for(let v in h.morphAttributes){let x=h.morphAttributes[v];for(let g=0,f=x.length;g<f;g++)e.remove(x[g])}h.removeEventListener("dispose",o),delete r[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let v in h)e.update(h[v],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let v in p){let x=p[v];for(let g=0,f=x.length;g<f;g++)e.update(x[g],n.ARRAY_BUFFER)}}function l(d){let h=[],p=d.index,v=d.attributes.position,x=0;if(p!==null){let S=p.array;x=p.version;for(let M=0,E=S.length;M<E;M+=3){let L=S[M+0],C=S[M+1],T=S[M+2];h.push(L,C,C,T,T,L)}}else if(v!==void 0){let S=v.array;x=v.version;for(let M=0,E=S.length/3-1;M<E;M+=3){let L=M+0,C=M+1,T=M+2;h.push(L,C,C,T,T,L)}}else return;let g=new(Kf(h)?tl:el)(h,1);g.version=x;let f=s.get(d);f&&e.remove(f),s.set(d,g)}function u(d){let h=s.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function c_(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,p){n.drawElements(i,p,s,h*o),t.update(p,i,1)}function l(h,p,v){v!==0&&(n.drawElementsInstanced(i,p,s,h*o,v),t.update(p,i,v))}function u(h,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,v);let g=0;for(let f=0;f<v;f++)g+=p[f];t.update(g,i,1)}function d(h,p,v,x){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<h.length;f++)l(h[f]/o,p[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,x,0,v);let f=0;for(let S=0;S<v;S++)f+=p[S];for(let S=0;S<x.length;S++)t.update(f,i,x[S])}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function u_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function d_(n,e,t){let i=new WeakMap,r=new Yt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let B=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;p===!0&&(M=1),v===!0&&(M=2),x===!0&&(M=3);let E=a.attributes.position.count*M,L=1;E>e.maxTextureSize&&(L=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let C=new Float32Array(E*L*4*d),T=new Qa(C,E,L,d);T.type=nr,T.needsUpdate=!0;let U=M*4;for(let b=0;b<d;b++){let w=g[b],H=f[b],O=S[b],z=E*L*4*b;for(let I=0;I<w.count;I++){let F=I*U;p===!0&&(r.fromBufferAttribute(w,I),C[z+F+0]=r.x,C[z+F+1]=r.y,C[z+F+2]=r.z,C[z+F+3]=0),v===!0&&(r.fromBufferAttribute(H,I),C[z+F+4]=r.x,C[z+F+5]=r.y,C[z+F+6]=r.z,C[z+F+7]=0),x===!0&&(r.fromBufferAttribute(O,I),C[z+F+8]=r.x,C[z+F+9]=r.y,C[z+F+10]=r.z,C[z+F+11]=O.itemSize===4?r.w:1)}}h={count:d,texture:T,size:new Ut(E,L)},i.set(a,h),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function h_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return d}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var rl=class extends oi{constructor(e,t,i,r,s,o,a,c,l,u=Os){if(u!==Os&&u!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Os&&(i=os),i===void 0&&u===Ws&&(i=Gs),super(null,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:fi,this.minFilter=c!==void 0?c:fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},np=new oi,df=new rl(1,1),ip=new Qa,rp=new Ru,sp=new il,hf=[],ff=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function Qs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=hf[r];if(s===void 0&&(s=new Float32Array(r),hf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vl(n,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function v_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Mn(t,i))return;gf.set(i),n.uniformMatrix2fv(this.addr,!1,gf),wn(t,i)}}function x_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Mn(t,i))return;mf.set(i),n.uniformMatrix3fv(this.addr,!1,mf),wn(t,i)}}function y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Mn(t,i))return;pf.set(i),n.uniformMatrix4fv(this.addr,!1,pf),wn(t,i)}}function __(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function S_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function C_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(df.compareFunction=Jf,s=df):s=np,t.setTexture2D(e||s,r)}function R_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rp,r)}function P_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||sp,r)}function I_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ip,r)}function L_(n){switch(n){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return v_;case 35675:return x_;case 35676:return y_;case 5124:case 35670:return __;case 35667:case 35671:return b_;case 35668:case 35672:return M_;case 35669:case 35673:return w_;case 5125:return S_;case 36294:return E_;case 36295:return A_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}function D_(n,e){n.uniform1fv(this.addr,e)}function U_(n,e){let t=Qs(e,this.size,2);n.uniform2fv(this.addr,t)}function N_(n,e){let t=Qs(e,this.size,3);n.uniform3fv(this.addr,t)}function F_(n,e){let t=Qs(e,this.size,4);n.uniform4fv(this.addr,t)}function O_(n,e){let t=Qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function B_(n,e){let t=Qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function k_(n,e){let t=Qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function z_(n,e){n.uniform1iv(this.addr,e)}function V_(n,e){n.uniform2iv(this.addr,e)}function H_(n,e){n.uniform3iv(this.addr,e)}function G_(n,e){n.uniform4iv(this.addr,e)}function W_(n,e){n.uniform1uiv(this.addr,e)}function q_(n,e){n.uniform2uiv(this.addr,e)}function X_(n,e){n.uniform3uiv(this.addr,e)}function j_(n,e){n.uniform4uiv(this.addr,e)}function Y_(n,e,t){let i=this.cache,r=e.length,s=vl(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||np,s[o])}function $_(n,e,t){let i=this.cache,r=e.length,s=vl(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||rp,s[o])}function Z_(n,e,t){let i=this.cache,r=e.length,s=vl(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||sp,s[o])}function J_(n,e,t){let i=this.cache,r=e.length,s=vl(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ip,s[o])}function K_(n){switch(n){case 5126:return D_;case 35664:return U_;case 35665:return N_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return k_;case 5124:case 35670:return z_;case 35667:case 35671:return V_;case 35668:case 35672:return H_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return q_;case 36295:return X_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}var Lu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=L_(t.type)}},Du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K_(t.type)}},Uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function vf(n,e){n.seq.push(e),n.map[e.id]=e}function Q_(n,e,t){let i=n.name,r=i.length;for(Fc.lastIndex=0;;){let s=Fc.exec(i),o=Fc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){vf(t,l===void 0?new Lu(a,n,e):new Du(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Uu(a),vf(t,d)),t=d}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Q_(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function xf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var e1=37297,t1=0;function n1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function i1(n){let e=qt.getPrimaries(qt.workingColorSpace),t=qt.getPrimaries(n),i;switch(e===t?i="":e===$a&&t===Ya?i="LinearDisplayP3ToLinearSRGB":e===Ya&&t===$a&&(i="LinearSRGBToLinearDisplayP3"),n){case Lr:case gl:return[i,"LinearTransferOETF"];case si:case ud:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function yf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+n1(n.getShaderSource(e),o)}else return r}function r1(n,e){let t=i1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function s1(n,e){let t;switch(e){case P0:t="Linear";break;case I0:t="Reinhard";break;case L0:t="Cineon";break;case id:t="ACESFilmic";break;case U0:t="AgX";break;case N0:t="Neutral";break;case D0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Na=new Z;function o1(){qt.getLuminanceCoefficients(Na);let n=Na.x.toFixed(4),e=Na.y.toFixed(4),t=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function l1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function c1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Io(n){return n!==""}function _f(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(n){return n.replace(u1,h1)}var d1=new Map;function h1(n,e){let t=Et[e];if(t===void 0){let i=d1.get(e);if(i!==void 0)t=Et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Nu(t)}var f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(n){return n.replace(f1,p1)}function p1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function m1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Of?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===c0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ki&&(e="SHADOWMAP_TYPE_VSM"),e}function g1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vs:case Hs:e="ENVMAP_TYPE_CUBE";break;case ml:e="ENVMAP_TYPE_CUBE_UV";break}return e}function v1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Hs&&(e="ENVMAP_MODE_REFRACTION"),e}function x1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bf:e="ENVMAP_BLENDING_MULTIPLY";break;case C0:e="ENVMAP_BLENDING_MIX";break;case R0:e="ENVMAP_BLENDING_ADD";break}return e}function y1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function _1(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=m1(t),l=g1(t),u=v1(t),d=x1(t),h=y1(t),p=a1(t),v=l1(s),x=r.createProgram(),g,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Io).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Io).join(`
`),f.length>0&&(f+=`
`)):(g=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),f=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ar?"#define TONE_MAPPING":"",t.toneMapping!==Ar?Et.tonemapping_pars_fragment:"",t.toneMapping!==Ar?s1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,r1("linearToOutputTexel",t.outputColorSpace),o1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),o=Nu(o),o=_f(o,t),o=bf(o,t),a=Nu(a),a=_f(a,t),a=bf(a,t),o=Mf(o),a=Mf(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=S+g+o,E=S+f+a,L=xf(r,r.VERTEX_SHADER,M),C=xf(r,r.FRAGMENT_SHADER,E);r.attachShader(x,L),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(w){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(x).trim(),O=r.getShaderInfoLog(L).trim(),z=r.getShaderInfoLog(C).trim(),I=!0,F=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,L,C);else{let X=yf(r,L,"vertex"),$=yf(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+H+`
`+X+`
`+$)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||z==="")&&(F=!1);F&&(w.diagnostics={runnable:I,programLog:H,vertexShader:{log:O,prefix:g},fragmentShader:{log:z,prefix:f}})}r.deleteShader(L),r.deleteShader(C),U=new ks(r,x),B=c1(r,x)}let U;this.getUniforms=function(){return U===void 0&&T(this),U};let B;this.getAttributes=function(){return B===void 0&&T(this),B};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,e1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=C,this}var b1=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ou(e),t.set(e,i)),i}},Ou=class{constructor(e){this.id=b1++,this.code=e,this.usedTimes=0}};function M1(n,e,t,i,r,s,o){let a=new No,c=new Fu,l=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.reverseDepthBuffer,p=r.vertexTextures,v=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function f(b,w,H,O,z){let I=O.fog,F=z.geometry,X=b.isMeshStandardMaterial?O.environment:null,$=(b.isMeshStandardMaterial?t:e).get(b.envMap||X),ve=$&&$.mapping===ml?$.image.height:null,ye=x[b.type];b.precision!==null&&(v=r.getMaxPrecision(b.precision),v!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",v,"instead."));let ge=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,K=ge!==void 0?ge.length:0,ee=0;F.morphAttributes.position!==void 0&&(ee=1),F.morphAttributes.normal!==void 0&&(ee=2),F.morphAttributes.color!==void 0&&(ee=3);let j,re,de,he;if(ye){let Dt=Oi[ye];j=Dt.vertexShader,re=Dt.fragmentShader}else j=b.vertexShader,re=b.fragmentShader,c.update(b),de=c.getVertexShaderID(b),he=c.getFragmentShaderID(b);let _e=n.getRenderTarget(),Te=z.isInstancedMesh===!0,Ce=z.isBatchedMesh===!0,Ve=!!b.map,$e=!!b.matcap,G=!!$,xt=!!b.aoMap,pt=!!b.lightMap,ht=!!b.bumpMap,we=!!b.normalMap,We=!!b.displacementMap,Ie=!!b.emissiveMap,R=!!b.metalnessMap,A=!!b.roughnessMap,J=b.anisotropy>0,ae=b.clearcoat>0,xe=b.dispersion>0,me=b.iridescence>0,De=b.sheen>0,Fe=b.transmission>0,Oe=J&&!!b.anisotropyMap,st=ae&&!!b.clearcoatMap,Se=ae&&!!b.clearcoatNormalMap,Ge=ae&&!!b.clearcoatRoughnessMap,lt=me&&!!b.iridescenceMap,Je=me&&!!b.iridescenceThicknessMap,Ue=De&&!!b.sheenColorMap,ft=De&&!!b.sheenRoughnessMap,qe=!!b.specularMap,Tt=!!b.specularColorMap,q=!!b.specularIntensityMap,je=Fe&&!!b.transmissionMap,le=Fe&&!!b.thicknessMap,be=!!b.gradientMap,ue=!!b.alphaMap,Me=b.alphaTest>0,Be=!!b.alphaHash,ot=!!b.extensions,yt=Ar;b.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(yt=n.toneMapping);let et={shaderID:ye,shaderType:b.type,shaderName:b.name,vertexShader:j,fragmentShader:re,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:he,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:v,batching:Ce,batchingColor:Ce&&z._colorsTexture!==null,instancing:Te,instancingColor:Te&&z.instanceColor!==null,instancingMorph:Te&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Lr,alphaToCoverage:!!b.alphaToCoverage,map:Ve,matcap:$e,envMap:G,envMapMode:G&&$.mapping,envMapCubeUVHeight:ve,aoMap:xt,lightMap:pt,bumpMap:ht,normalMap:we,displacementMap:p&&We,emissiveMap:Ie,normalMapObjectSpace:we&&b.normalMapType===k0,normalMapTangentSpace:we&&b.normalMapType===Zf,metalnessMap:R,roughnessMap:A,anisotropy:J,anisotropyMap:Oe,clearcoat:ae,clearcoatMap:st,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ge,dispersion:xe,iridescence:me,iridescenceMap:lt,iridescenceThicknessMap:Je,sheen:De,sheenColorMap:Ue,sheenRoughnessMap:ft,specularMap:qe,specularColorMap:Tt,specularIntensityMap:q,transmission:Fe,transmissionMap:je,thicknessMap:le,gradientMap:be,opaque:b.transparent===!1&&b.blending===Fs&&b.alphaToCoverage===!1,alphaMap:ue,alphaTest:Me,alphaHash:Be,combine:b.combine,mapUv:Ve&&g(b.map.channel),aoMapUv:xt&&g(b.aoMap.channel),lightMapUv:pt&&g(b.lightMap.channel),bumpMapUv:ht&&g(b.bumpMap.channel),normalMapUv:we&&g(b.normalMap.channel),displacementMapUv:We&&g(b.displacementMap.channel),emissiveMapUv:Ie&&g(b.emissiveMap.channel),metalnessMapUv:R&&g(b.metalnessMap.channel),roughnessMapUv:A&&g(b.roughnessMap.channel),anisotropyMapUv:Oe&&g(b.anisotropyMap.channel),clearcoatMapUv:st&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Se&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(b.sheenRoughnessMap.channel),specularMapUv:qe&&g(b.specularMap.channel),specularColorMapUv:Tt&&g(b.specularColorMap.channel),specularIntensityMapUv:q&&g(b.specularIntensityMap.channel),transmissionMapUv:je&&g(b.transmissionMap.channel),thicknessMapUv:le&&g(b.thicknessMap.channel),alphaMapUv:ue&&g(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(we||J),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!F.attributes.uv&&(Ve||ue),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:h,skinning:z.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ee,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:Ve&&b.map.isVideoTexture===!0&&qt.getTransfer(b.map.colorSpace)===en,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Dn,flipSided:b.side===zn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ot&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&b.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function S(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let H in b.defines)w.push(H),w.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(M(w,b),E(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function M(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function E(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),b.push(a.mask)}function L(b){let w=x[b.type],H;if(w){let O=Oi[w];H=hv.clone(O.uniforms)}else H=b.uniforms;return H}function C(b,w){let H;for(let O=0,z=u.length;O<z;O++){let I=u[O];if(I.cacheKey===w){H=I,++H.usedTimes;break}}return H===void 0&&(H=new _1(n,w,b,s),u.push(H)),H}function T(b){if(--b.usedTimes===0){let w=u.indexOf(b);u[w]=u[u.length-1],u.pop(),b.destroy()}}function U(b){c.remove(b)}function B(){c.dispose()}return{getParameters:f,getProgramCacheKey:S,getUniforms:L,acquireProgram:C,releaseProgram:T,releaseShaderCache:U,programs:u,dispose:B}}function w1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function S1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Sf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ef(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,h,p,v,x,g){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:v,renderOrder:d.renderOrder,z:x,group:g},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=v,f.renderOrder=d.renderOrder,f.z=x,f.group=g),e++,f}function a(d,h,p,v,x,g){let f=o(d,h,p,v,x,g);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(d,h,p,v,x,g){let f=o(d,h,p,v,x,g);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(d,h){t.length>1&&t.sort(d||S1),i.length>1&&i.sort(h||Sf),r.length>1&&r.sort(h||Sf)}function u(){for(let d=e,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function E1(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Ef,n.set(i,[o])):r>=s.length?(o=new Ef,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function A1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new wt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":t={color:new wt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function T1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var C1=0;function R1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function P1(n){let e=new A1,t=T1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Z);let r=new Z,s=new Kt,o=new Kt;function a(l){let u=0,d=0,h=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let p=0,v=0,x=0,g=0,f=0,S=0,M=0,E=0,L=0,C=0,T=0;l.sort(R1);for(let B=0,b=l.length;B<b;B++){let w=l[B],H=w.color,O=w.intensity,z=w.distance,I=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=H.r*O,d+=H.g*O,h+=H.b*O;else if(w.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(w.sh.coefficients[F],O);T++}else if(w.isDirectionalLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let X=w.shadow,$=t.get(w);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=w.shadow.matrix,S++}i.directional[p]=F,p++}else if(w.isSpotLight){let F=e.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(H).multiplyScalar(O),F.distance=z,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,i.spot[x]=F;let X=w.shadow;if(w.map&&(i.spotLightMap[L]=w.map,L++,X.updateMatrices(w),w.castShadow&&C++),i.spotLightMatrix[x]=X.matrix,w.castShadow){let $=t.get(w);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.spotShadow[x]=$,i.spotShadowMap[x]=I,E++}x++}else if(w.isRectAreaLight){let F=e.get(w);F.color.copy(H).multiplyScalar(O),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=F,g++}else if(w.isPointLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){let X=w.shadow,$=t.get(w);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,i.pointShadow[v]=$,i.pointShadowMap[v]=I,i.pointShadowMatrix[v]=w.shadow.matrix,M++}i.point[v]=F,v++}else if(w.isHemisphereLight){let F=e.get(w);F.skyColor.copy(w.color).multiplyScalar(O),F.groundColor.copy(w.groundColor).multiplyScalar(O),i.hemi[f]=F,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xe.LTC_FLOAT_1,i.rectAreaLTC2=Xe.LTC_FLOAT_2):(i.rectAreaLTC1=Xe.LTC_HALF_1,i.rectAreaLTC2=Xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let U=i.hash;(U.directionalLength!==p||U.pointLength!==v||U.spotLength!==x||U.rectAreaLength!==g||U.hemiLength!==f||U.numDirectionalShadows!==S||U.numPointShadows!==M||U.numSpotShadows!==E||U.numSpotMaps!==L||U.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=E+L-C,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,U.directionalLength=p,U.pointLength=v,U.spotLength=x,U.rectAreaLength=g,U.hemiLength=f,U.numDirectionalShadows=S,U.numPointShadows=M,U.numSpotShadows=E,U.numSpotMaps=L,U.numLightProbes=T,i.version=C1++)}function c(l,u){let d=0,h=0,p=0,v=0,x=0,g=u.matrixWorldInverse;for(let f=0,S=l.length;f<S;f++){let M=l[f];if(M.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),d++}else if(M.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let E=i.point[h];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){let E=i.hemi[x];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function Af(n){let e=new P1(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function I1(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Af(n),e.set(r,[a])):s>=o.length?(a=new Af(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Bu=class extends Pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ku=class extends Pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`;function U1(n,e,t){let i=new Fo,r=new Ut,s=new Ut,o=new Yt,a=new Bu({depthPacking:B0}),c=new ku,l={},u=t.maxTextureSize,d={[Tr]:zn,[zn]:Tr,[Dn]:Dn},h=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:L1,fragmentShader:D1}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let v=new Un;v.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Of;let f=this.type;this.render=function(C,T,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let B=n.getRenderTarget(),b=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Er),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=f!==Ki&&this.type===Ki,z=f===Ki&&this.type!==Ki;for(let I=0,F=C.length;I<F;I++){let X=C[I],$=X.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let ve=$.getFrameExtents();if(r.multiply(ve),s.copy($.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ve.x),r.x=s.x*ve.x,$.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ve.y),r.y=s.y*ve.y,$.mapSize.y=s.y)),$.map===null||O===!0||z===!0){let ge=this.type!==Ki?{minFilter:fi,magFilter:fi}:{};$.map!==null&&$.map.dispose(),$.map=new sr(r.x,r.y,ge),$.map.texture.name=X.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();let ye=$.getViewportCount();for(let ge=0;ge<ye;ge++){let K=$.getViewport(ge);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),H.viewport(o),$.updateMatrices(X,ge),i=$.getFrustum(),E(T,U,$.camera,X,this.type)}$.isPointLightShadow!==!0&&this.type===Ki&&S($,U),$.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(B,b,w)};function S(C,T){let U=e.update(x);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new sr(r.x,r.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(T,null,U,h,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(T,null,U,p,x,null)}function M(C,T,U,B){let b=null,w=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)b=w;else if(b=U.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let H=b.uuid,O=T.uuid,z=l[H];z===void 0&&(z={},l[H]=z);let I=z[O];I===void 0&&(I=b.clone(),z[O]=I,T.addEventListener("dispose",L)),b=I}if(b.visible=T.visible,b.wireframe=T.wireframe,B===Ki?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:d[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let H=n.properties.get(b);H.light=U}return b}function E(C,T,U,B,b){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Ki)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);let O=e.update(C),z=C.material;if(Array.isArray(z)){let I=O.groups;for(let F=0,X=I.length;F<X;F++){let $=I[F],ve=z[$.materialIndex];if(ve&&ve.visible){let ye=M(C,ve,B,b);C.onBeforeShadow(n,C,T,U,O,ye,$),n.renderBufferDirect(U,null,O,ye,C,$),C.onAfterShadow(n,C,T,U,O,ye,$)}}}else if(z.visible){let I=M(C,z,B,b);C.onBeforeShadow(n,C,T,U,O,I,null),n.renderBufferDirect(U,null,O,I,C,null),C.onAfterShadow(n,C,T,U,O,I,null)}}let H=C.children;for(let O=0,z=H.length;O<z;O++)E(H[O],T,U,B,b)}function L(C){C.target.removeEventListener("dispose",L);for(let U in l){let B=l[U],b=C.target.uuid;b in B&&(B[b].dispose(),delete B[b])}}}var N1={[Hc]:Gc,[Wc]:jc,[qc]:Yc,[zs]:Xc,[Gc]:Hc,[jc]:Wc,[Yc]:qc,[Xc]:zs};function F1(n){function e(){let q=!1,je=new Yt,le=null,be=new Yt(0,0,0,0);return{setMask:function(ue){le!==ue&&!q&&(n.colorMask(ue,ue,ue,ue),le=ue)},setLocked:function(ue){q=ue},setClear:function(ue,Me,Be,ot,yt){yt===!0&&(ue*=ot,Me*=ot,Be*=ot),je.set(ue,Me,Be,ot),be.equals(je)===!1&&(n.clearColor(ue,Me,Be,ot),be.copy(je))},reset:function(){q=!1,le=null,be.set(-1,0,0,0)}}}function t(){let q=!1,je=!1,le=null,be=null,ue=null;return{setReversed:function(Me){je=Me},setTest:function(Me){Me?de(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(Me){le!==Me&&!q&&(n.depthMask(Me),le=Me)},setFunc:function(Me){if(je&&(Me=N1[Me]),be!==Me){switch(Me){case Hc:n.depthFunc(n.NEVER);break;case Gc:n.depthFunc(n.ALWAYS);break;case Wc:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case qc:n.depthFunc(n.EQUAL);break;case Xc:n.depthFunc(n.GEQUAL);break;case jc:n.depthFunc(n.GREATER);break;case Yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Me}},setLocked:function(Me){q=Me},setClear:function(Me){ue!==Me&&(n.clearDepth(Me),ue=Me)},reset:function(){q=!1,le=null,be=null,ue=null}}}function i(){let q=!1,je=null,le=null,be=null,ue=null,Me=null,Be=null,ot=null,yt=null;return{setTest:function(et){q||(et?de(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(et){je!==et&&!q&&(n.stencilMask(et),je=et)},setFunc:function(et,Dt,zt){(le!==et||be!==Dt||ue!==zt)&&(n.stencilFunc(et,Dt,zt),le=et,be=Dt,ue=zt)},setOp:function(et,Dt,zt){(Me!==et||Be!==Dt||ot!==zt)&&(n.stencilOp(et,Dt,zt),Me=et,Be=Dt,ot=zt)},setLocked:function(et){q=et},setClear:function(et){yt!==et&&(n.clearStencil(et),yt=et)},reset:function(){q=!1,je=null,le=null,be=null,ue=null,Me=null,Be=null,ot=null,yt=null}}}let r=new e,s=new t,o=new i,a=new WeakMap,c=new WeakMap,l={},u={},d=new WeakMap,h=[],p=null,v=!1,x=null,g=null,f=null,S=null,M=null,E=null,L=null,C=new wt(0,0,0),T=0,U=!1,B=null,b=null,w=null,H=null,O=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,F=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(X)[1]),I=F>=1):X.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),I=F>=2);let $=null,ve={},ye=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),K=new Yt().fromArray(ye),ee=new Yt().fromArray(ge);function j(q,je,le,be){let ue=new Uint8Array(4),Me=n.createTexture();n.bindTexture(q,Me),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<le;Be++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(je,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(je+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return Me}let re={};re[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),de(n.DEPTH_TEST),s.setFunc(zs),pt(!1),ht(Ih),de(n.CULL_FACE),G(Er);function de(q){l[q]!==!0&&(n.enable(q),l[q]=!0)}function he(q){l[q]!==!1&&(n.disable(q),l[q]=!1)}function _e(q,je){return u[q]!==je?(n.bindFramebuffer(q,je),u[q]=je,q===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=je),q===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=je),!0):!1}function Te(q,je){let le=h,be=!1;if(q){le=d.get(je),le===void 0&&(le=[],d.set(je,le));let ue=q.textures;if(le.length!==ue.length||le[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Be=ue.length;Me<Be;Me++)le[Me]=n.COLOR_ATTACHMENT0+Me;le.length=ue.length,be=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,be=!0);be&&n.drawBuffers(le)}function Ce(q){return p!==q?(n.useProgram(q),p=q,!0):!1}let Ve={[is]:n.FUNC_ADD,[d0]:n.FUNC_SUBTRACT,[h0]:n.FUNC_REVERSE_SUBTRACT};Ve[f0]=n.MIN,Ve[p0]=n.MAX;let $e={[m0]:n.ZERO,[g0]:n.ONE,[v0]:n.SRC_COLOR,[zc]:n.SRC_ALPHA,[w0]:n.SRC_ALPHA_SATURATE,[b0]:n.DST_COLOR,[y0]:n.DST_ALPHA,[x0]:n.ONE_MINUS_SRC_COLOR,[Vc]:n.ONE_MINUS_SRC_ALPHA,[M0]:n.ONE_MINUS_DST_COLOR,[_0]:n.ONE_MINUS_DST_ALPHA,[S0]:n.CONSTANT_COLOR,[E0]:n.ONE_MINUS_CONSTANT_COLOR,[A0]:n.CONSTANT_ALPHA,[T0]:n.ONE_MINUS_CONSTANT_ALPHA};function G(q,je,le,be,ue,Me,Be,ot,yt,et){if(q===Er){v===!0&&(he(n.BLEND),v=!1);return}if(v===!1&&(de(n.BLEND),v=!0),q!==u0){if(q!==x||et!==U){if((g!==is||M!==is)&&(n.blendEquation(n.FUNC_ADD),g=is,M=is),et)switch(q){case Fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFunc(n.ONE,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}f=null,S=null,E=null,L=null,C.set(0,0,0),T=0,x=q,U=et}return}ue=ue||je,Me=Me||le,Be=Be||be,(je!==g||ue!==M)&&(n.blendEquationSeparate(Ve[je],Ve[ue]),g=je,M=ue),(le!==f||be!==S||Me!==E||Be!==L)&&(n.blendFuncSeparate($e[le],$e[be],$e[Me],$e[Be]),f=le,S=be,E=Me,L=Be),(ot.equals(C)===!1||yt!==T)&&(n.blendColor(ot.r,ot.g,ot.b,yt),C.copy(ot),T=yt),x=q,U=!1}function xt(q,je){q.side===Dn?he(n.CULL_FACE):de(n.CULL_FACE);let le=q.side===zn;je&&(le=!le),pt(le),q.blending===Fs&&q.transparent===!1?G(Er):G(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),s.setFunc(q.depthFunc),s.setTest(q.depthTest),s.setMask(q.depthWrite),r.setMask(q.colorWrite);let be=q.stencilWrite;o.setTest(be),be&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),We(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(q){B!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),B=q)}function ht(q){q!==a0?(de(n.CULL_FACE),q!==b&&(q===Ih?n.cullFace(n.BACK):q===l0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),b=q}function we(q){q!==w&&(I&&n.lineWidth(q),w=q)}function We(q,je,le){q?(de(n.POLYGON_OFFSET_FILL),(H!==je||O!==le)&&(n.polygonOffset(je,le),H=je,O=le)):he(n.POLYGON_OFFSET_FILL)}function Ie(q){q?de(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function R(q){q===void 0&&(q=n.TEXTURE0+z-1),$!==q&&(n.activeTexture(q),$=q)}function A(q,je,le){le===void 0&&($===null?le=n.TEXTURE0+z-1:le=$);let be=ve[le];be===void 0&&(be={type:void 0,texture:void 0},ve[le]=be),(be.type!==q||be.texture!==je)&&($!==le&&(n.activeTexture(le),$=le),n.bindTexture(q,je||re[q]),be.type=q,be.texture=je)}function J(){let q=ve[$];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ae(){try{n.compressedTexImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function me(){try{n.texSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Fe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function st(){try{n.texStorage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Se(){try{n.texStorage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ge(){try{n.texImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function lt(){try{n.texImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Je(q){K.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),K.copy(q))}function Ue(q){ee.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),ee.copy(q))}function ft(q,je){let le=c.get(je);le===void 0&&(le=new WeakMap,c.set(je,le));let be=le.get(q);be===void 0&&(be=n.getUniformBlockIndex(je,q.name),le.set(q,be))}function qe(q,je){let be=c.get(je).get(q);a.get(je)!==be&&(n.uniformBlockBinding(je,be,q.__bindingPointIndex),a.set(je,be))}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},$=null,ve={},u={},d=new WeakMap,h=[],p=null,v=!1,x=null,g=null,f=null,S=null,M=null,E=null,L=null,C=new wt(0,0,0),T=0,U=!1,B=null,b=null,w=null,H=null,O=null,K.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:de,disable:he,bindFramebuffer:_e,drawBuffers:Te,useProgram:Ce,setBlending:G,setMaterial:xt,setFlipSided:pt,setCullFace:ht,setLineWidth:we,setPolygonOffset:We,setScissorTest:Ie,activeTexture:R,bindTexture:A,unbindTexture:J,compressedTexImage2D:ae,compressedTexImage3D:xe,texImage2D:Ge,texImage3D:lt,updateUBOMapping:ft,uniformBlockBinding:qe,texStorage2D:st,texStorage3D:Se,texSubImage2D:me,texSubImage3D:De,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Oe,scissor:Je,viewport:Ue,reset:Tt}}function Tf(n,e,t,i){let r=O1(i);switch(t){case Gf:return n*e;case qf:return n*e;case Xf:return n*e*2;case jf:return n*e/r.components*r.byteLength;case ad:return n*e/r.components*r.byteLength;case Yf:return n*e*2/r.components*r.byteLength;case ld:return n*e*2/r.components*r.byteLength;case Wf:return n*e*3/r.components*r.byteLength;case Ti:return n*e*4/r.components*r.byteLength;case cd:return n*e*4/r.components*r.byteLength;case za:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eu:case nu:return Math.max(n,16)*Math.max(e,8)/4;case Qc:case tu:return Math.max(n,8)*Math.max(e,8)/2;case iu:case ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case lu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case uu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case du:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wa:case _u:case bu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $f:case Mu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wu:case Su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function O1(n){switch(n){case rr:case zf:return{byteLength:1,components:1};case Do:case Vf:case Vo:return{byteLength:2,components:1};case sd:case od:return{byteLength:2,components:4};case os:case rd:case nr:return{byteLength:4,components:1};case Hf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function B1(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ut,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,A){return p?new OffscreenCanvas(R,A):Ja("canvas")}function x(R,A,J){let ae=1,xe=Ie(R);if((xe.width>J||xe.height>J)&&(ae=J/Math.max(xe.width,xe.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let me=Math.floor(ae*xe.width),De=Math.floor(ae*xe.height);d===void 0&&(d=v(me,De));let Fe=A?v(me,De):d;return Fe.width=me,Fe.height=De,Fe.getContext("2d").drawImage(R,0,0,me,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+me+"x"+De+")."),Fe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),R;return R}function g(R){return R.generateMipmaps&&R.minFilter!==fi&&R.minFilter!==Ai}function f(R){n.generateMipmap(R)}function S(R,A,J,ae,xe=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me=A;if(A===n.RED&&(J===n.FLOAT&&(me=n.R32F),J===n.HALF_FLOAT&&(me=n.R16F),J===n.UNSIGNED_BYTE&&(me=n.R8)),A===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(me=n.R8UI),J===n.UNSIGNED_SHORT&&(me=n.R16UI),J===n.UNSIGNED_INT&&(me=n.R32UI),J===n.BYTE&&(me=n.R8I),J===n.SHORT&&(me=n.R16I),J===n.INT&&(me=n.R32I)),A===n.RG&&(J===n.FLOAT&&(me=n.RG32F),J===n.HALF_FLOAT&&(me=n.RG16F),J===n.UNSIGNED_BYTE&&(me=n.RG8)),A===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(me=n.RG8UI),J===n.UNSIGNED_SHORT&&(me=n.RG16UI),J===n.UNSIGNED_INT&&(me=n.RG32UI),J===n.BYTE&&(me=n.RG8I),J===n.SHORT&&(me=n.RG16I),J===n.INT&&(me=n.RG32I)),A===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(me=n.RGB8UI),J===n.UNSIGNED_SHORT&&(me=n.RGB16UI),J===n.UNSIGNED_INT&&(me=n.RGB32UI),J===n.BYTE&&(me=n.RGB8I),J===n.SHORT&&(me=n.RGB16I),J===n.INT&&(me=n.RGB32I)),A===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(me=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(me=n.RGBA16UI),J===n.UNSIGNED_INT&&(me=n.RGBA32UI),J===n.BYTE&&(me=n.RGBA8I),J===n.SHORT&&(me=n.RGBA16I),J===n.INT&&(me=n.RGBA32I)),A===n.RGB&&J===n.UNSIGNED_INT_5_9_9_9_REV&&(me=n.RGB9_E5),A===n.RGBA){let De=xe?ja:qt.getTransfer(ae);J===n.FLOAT&&(me=n.RGBA32F),J===n.HALF_FLOAT&&(me=n.RGBA16F),J===n.UNSIGNED_BYTE&&(me=De===en?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return(me===n.R16F||me===n.R32F||me===n.RG16F||me===n.RG32F||me===n.RGBA16F||me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function M(R,A){let J;return R?A===null||A===os||A===Gs?J=n.DEPTH24_STENCIL8:A===nr?J=n.DEPTH32F_STENCIL8:A===Do&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===os||A===Gs?J=n.DEPTH_COMPONENT24:A===nr?J=n.DEPTH_COMPONENT32F:A===Do&&(J=n.DEPTH_COMPONENT16),J}function E(R,A){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==fi&&R.minFilter!==Ai?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function L(R){let A=R.target;A.removeEventListener("dispose",L),T(A),A.isVideoTexture&&u.delete(A)}function C(R){let A=R.target;A.removeEventListener("dispose",C),B(A)}function T(R){let A=i.get(R);if(A.__webglInit===void 0)return;let J=R.source,ae=h.get(J);if(ae){let xe=ae[A.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&U(R),Object.keys(ae).length===0&&h.delete(J)}i.remove(R)}function U(R){let A=i.get(R);n.deleteTexture(A.__webglTexture);let J=R.source,ae=h.get(J);delete ae[A.__cacheKey],o.memory.textures--}function B(R){let A=i.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(A.__webglFramebuffer[ae]))for(let xe=0;xe<A.__webglFramebuffer[ae].length;xe++)n.deleteFramebuffer(A.__webglFramebuffer[ae][xe]);else n.deleteFramebuffer(A.__webglFramebuffer[ae]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ae])}else{if(Array.isArray(A.__webglFramebuffer))for(let ae=0;ae<A.__webglFramebuffer.length;ae++)n.deleteFramebuffer(A.__webglFramebuffer[ae]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ae=0;ae<A.__webglColorRenderbuffer.length;ae++)A.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ae]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let J=R.textures;for(let ae=0,xe=J.length;ae<xe;ae++){let me=i.get(J[ae]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),o.memory.textures--),i.remove(J[ae])}i.remove(R)}let b=0;function w(){b=0}function H(){let R=b;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),b+=1,R}function O(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function z(R,A){let J=i.get(R);if(R.isVideoTexture&&we(R),R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){let ae=R.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(J,R,A);return}}t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+A)}function I(R,A){let J=i.get(R);if(R.version>0&&J.__version!==R.version){ee(J,R,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+A)}function F(R,A){let J=i.get(R);if(R.version>0&&J.__version!==R.version){ee(J,R,A);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+A)}function X(R,A){let J=i.get(R);if(R.version>0&&J.__version!==R.version){j(J,R,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+A)}let $={[Jc]:n.REPEAT,[tr]:n.CLAMP_TO_EDGE,[Kc]:n.MIRRORED_REPEAT},ve={[fi]:n.NEAREST,[F0]:n.NEAREST_MIPMAP_NEAREST,[ma]:n.NEAREST_MIPMAP_LINEAR,[Ai]:n.LINEAR,[oc]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},ye={[z0]:n.NEVER,[X0]:n.ALWAYS,[V0]:n.LESS,[Jf]:n.LEQUAL,[H0]:n.EQUAL,[q0]:n.GEQUAL,[G0]:n.GREATER,[W0]:n.NOTEQUAL};function ge(R,A){if(A.type===nr&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ai||A.magFilter===oc||A.magFilter===ma||A.magFilter===ss||A.minFilter===Ai||A.minFilter===oc||A.minFilter===ma||A.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,$[A.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,$[A.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,$[A.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ve[A.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ve[A.minFilter]),A.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ye[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fi||A.minFilter!==ma&&A.minFilter!==ss||A.type===nr&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function K(R,A){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",L));let ae=A.source,xe=h.get(ae);xe===void 0&&(xe={},h.set(ae,xe));let me=O(A);if(me!==R.__cacheKey){xe[me]===void 0&&(xe[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),xe[me].usedTimes++;let De=xe[R.__cacheKey];De!==void 0&&(xe[R.__cacheKey].usedTimes--,De.usedTimes===0&&U(A)),R.__cacheKey=me,R.__webglTexture=xe[me].texture}return J}function ee(R,A,J){let ae=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ae=n.TEXTURE_3D);let xe=K(R,A),me=A.source;t.bindTexture(ae,R.__webglTexture,n.TEXTURE0+J);let De=i.get(me);if(me.version!==De.__version||xe===!0){t.activeTexture(n.TEXTURE0+J);let Fe=qt.getPrimaries(qt.workingColorSpace),Oe=A.colorSpace===Sr?null:qt.getPrimaries(A.colorSpace),st=A.colorSpace===Sr||Fe===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Se=x(A.image,!1,r.maxTextureSize);Se=We(A,Se);let Ge=s.convert(A.format,A.colorSpace),lt=s.convert(A.type),Je=S(A.internalFormat,Ge,lt,A.colorSpace,A.isVideoTexture);ge(ae,A);let Ue,ft=A.mipmaps,qe=A.isVideoTexture!==!0,Tt=De.__version===void 0||xe===!0,q=me.dataReady,je=E(A,Se);if(A.isDepthTexture)Je=M(A.format===Ws,A.type),Tt&&(qe?t.texStorage2D(n.TEXTURE_2D,1,Je,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,Je,Se.width,Se.height,0,Ge,lt,null));else if(A.isDataTexture)if(ft.length>0){qe&&Tt&&t.texStorage2D(n.TEXTURE_2D,je,Je,ft[0].width,ft[0].height);for(let le=0,be=ft.length;le<be;le++)Ue=ft[le],qe?q&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ue.width,Ue.height,Ge,lt,Ue.data):t.texImage2D(n.TEXTURE_2D,le,Je,Ue.width,Ue.height,0,Ge,lt,Ue.data);A.generateMipmaps=!1}else qe?(Tt&&t.texStorage2D(n.TEXTURE_2D,je,Je,Se.width,Se.height),q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se.width,Se.height,Ge,lt,Se.data)):t.texImage2D(n.TEXTURE_2D,0,Je,Se.width,Se.height,0,Ge,lt,Se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){qe&&Tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,Je,ft[0].width,ft[0].height,Se.depth);for(let le=0,be=ft.length;le<be;le++)if(Ue=ft[le],A.format!==Ti)if(Ge!==null)if(qe){if(q)if(A.layerUpdates.size>0){let ue=Tf(Ue.width,Ue.height,A.format,A.type);for(let Me of A.layerUpdates){let Be=Ue.data.subarray(Me*ue/Ue.data.BYTES_PER_ELEMENT,(Me+1)*ue/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Me,Ue.width,Ue.height,1,Ge,Be,0,0)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Ue.width,Ue.height,Se.depth,Ge,Ue.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Je,Ue.width,Ue.height,Se.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Ue.width,Ue.height,Se.depth,Ge,lt,Ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Je,Ue.width,Ue.height,Se.depth,0,Ge,lt,Ue.data)}else{qe&&Tt&&t.texStorage2D(n.TEXTURE_2D,je,Je,ft[0].width,ft[0].height);for(let le=0,be=ft.length;le<be;le++)Ue=ft[le],A.format!==Ti?Ge!==null?qe?q&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Ue.width,Ue.height,Ge,Ue.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Je,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?q&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ue.width,Ue.height,Ge,lt,Ue.data):t.texImage2D(n.TEXTURE_2D,le,Je,Ue.width,Ue.height,0,Ge,lt,Ue.data)}else if(A.isDataArrayTexture)if(qe){if(Tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,Je,Se.width,Se.height,Se.depth),q)if(A.layerUpdates.size>0){let le=Tf(Se.width,Se.height,A.format,A.type);for(let be of A.layerUpdates){let ue=Se.data.subarray(be*le/Se.data.BYTES_PER_ELEMENT,(be+1)*le/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,Se.width,Se.height,1,Ge,lt,ue)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ge,lt,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Je,Se.width,Se.height,Se.depth,0,Ge,lt,Se.data);else if(A.isData3DTexture)qe?(Tt&&t.texStorage3D(n.TEXTURE_3D,je,Je,Se.width,Se.height,Se.depth),q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ge,lt,Se.data)):t.texImage3D(n.TEXTURE_3D,0,Je,Se.width,Se.height,Se.depth,0,Ge,lt,Se.data);else if(A.isFramebufferTexture){if(Tt)if(qe)t.texStorage2D(n.TEXTURE_2D,je,Je,Se.width,Se.height);else{let le=Se.width,be=Se.height;for(let ue=0;ue<je;ue++)t.texImage2D(n.TEXTURE_2D,ue,Je,le,be,0,Ge,lt,null),le>>=1,be>>=1}}else if(ft.length>0){if(qe&&Tt){let le=Ie(ft[0]);t.texStorage2D(n.TEXTURE_2D,je,Je,le.width,le.height)}for(let le=0,be=ft.length;le<be;le++)Ue=ft[le],qe?q&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ge,lt,Ue):t.texImage2D(n.TEXTURE_2D,le,Je,Ge,lt,Ue);A.generateMipmaps=!1}else if(qe){if(Tt){let le=Ie(Se);t.texStorage2D(n.TEXTURE_2D,je,Je,le.width,le.height)}q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ge,lt,Se)}else t.texImage2D(n.TEXTURE_2D,0,Je,Ge,lt,Se);g(A)&&f(ae),De.__version=me.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function j(R,A,J){if(A.image.length!==6)return;let ae=K(R,A),xe=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+J);let me=i.get(xe);if(xe.version!==me.__version||ae===!0){t.activeTexture(n.TEXTURE0+J);let De=qt.getPrimaries(qt.workingColorSpace),Fe=A.colorSpace===Sr?null:qt.getPrimaries(A.colorSpace),Oe=A.colorSpace===Sr||De===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let st=A.isCompressedTexture||A.image[0].isCompressedTexture,Se=A.image[0]&&A.image[0].isDataTexture,Ge=[];for(let be=0;be<6;be++)!st&&!Se?Ge[be]=x(A.image[be],!0,r.maxCubemapSize):Ge[be]=Se?A.image[be].image:A.image[be],Ge[be]=We(A,Ge[be]);let lt=Ge[0],Je=s.convert(A.format,A.colorSpace),Ue=s.convert(A.type),ft=S(A.internalFormat,Je,Ue,A.colorSpace),qe=A.isVideoTexture!==!0,Tt=me.__version===void 0||ae===!0,q=xe.dataReady,je=E(A,lt);ge(n.TEXTURE_CUBE_MAP,A);let le;if(st){qe&&Tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,je,ft,lt.width,lt.height);for(let be=0;be<6;be++){le=Ge[be].mipmaps;for(let ue=0;ue<le.length;ue++){let Me=le[ue];A.format!==Ti?Je!==null?qe?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ue,0,0,Me.width,Me.height,Je,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ue,ft,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ue,0,0,Me.width,Me.height,Je,Ue,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ue,ft,Me.width,Me.height,0,Je,Ue,Me.data)}}}else{if(le=A.mipmaps,qe&&Tt){le.length>0&&je++;let be=Ie(Ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,je,ft,be.width,be.height)}for(let be=0;be<6;be++)if(Se){qe?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Ge[be].width,Ge[be].height,Je,Ue,Ge[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ft,Ge[be].width,Ge[be].height,0,Je,Ue,Ge[be].data);for(let ue=0;ue<le.length;ue++){let Be=le[ue].image[be].image;qe?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ue+1,0,0,Be.width,Be.height,Je,Ue,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ue+1,ft,Be.width,Be.height,0,Je,Ue,Be.data)}}else{qe?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Je,Ue,Ge[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ft,Je,Ue,Ge[be]);for(let ue=0;ue<le.length;ue++){let Me=le[ue];qe?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ue+1,0,0,Je,Ue,Me.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ue+1,ft,Je,Ue,Me.image[be])}}}g(A)&&f(n.TEXTURE_CUBE_MAP),me.__version=xe.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function re(R,A,J,ae,xe,me){let De=s.convert(J.format,J.colorSpace),Fe=s.convert(J.type),Oe=S(J.internalFormat,De,Fe,J.colorSpace);if(!i.get(A).__hasExternalTextures){let Se=Math.max(1,A.width>>me),Ge=Math.max(1,A.height>>me);xe===n.TEXTURE_3D||xe===n.TEXTURE_2D_ARRAY?t.texImage3D(xe,me,Oe,Se,Ge,A.depth,0,De,Fe,null):t.texImage2D(xe,me,Oe,Se,Ge,0,De,Fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ht(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,xe,i.get(J).__webglTexture,0,pt(A)):(xe===n.TEXTURE_2D||xe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,xe,i.get(J).__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(R,A,J){if(n.bindRenderbuffer(n.RENDERBUFFER,R),A.depthBuffer){let ae=A.depthTexture,xe=ae&&ae.isDepthTexture?ae.type:null,me=M(A.stencilBuffer,xe),De=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=pt(A);ht(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,me,A.width,A.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,me,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,me,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,R)}else{let ae=A.textures;for(let xe=0;xe<ae.length;xe++){let me=ae[xe],De=s.convert(me.format,me.colorSpace),Fe=s.convert(me.type),Oe=S(me.internalFormat,De,Fe,me.colorSpace),st=pt(A);J&&ht(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,Oe,A.width,A.height):ht(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,Oe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Oe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z(A.depthTexture,0);let ae=i.get(A.depthTexture).__webglTexture,xe=pt(A);if(A.depthTexture.format===Os)ht(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(A.depthTexture.format===Ws)ht(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function _e(R){let A=i.get(R),J=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let ae=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ae){let xe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ae.removeEventListener("dispose",xe)};ae.addEventListener("dispose",xe),A.__depthDisposeCallback=xe}A.__boundDepthTexture=ae}if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");he(A.__webglFramebuffer,R)}else if(J){A.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ae]),A.__webglDepthbuffer[ae]===void 0)A.__webglDepthbuffer[ae]=n.createRenderbuffer(),de(A.__webglDepthbuffer[ae],R,!1);else{let xe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,me)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),de(A.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(R,A,J){let ae=i.get(R);A!==void 0&&re(ae.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&_e(R)}function Ce(R){let A=R.texture,J=i.get(R),ae=i.get(A);R.addEventListener("dispose",C);let xe=R.textures,me=R.isWebGLCubeRenderTarget===!0,De=xe.length>1;if(De||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=A.version,o.memory.textures++),me){J.__webglFramebuffer=[];for(let Fe=0;Fe<6;Fe++)if(A.mipmaps&&A.mipmaps.length>0){J.__webglFramebuffer[Fe]=[];for(let Oe=0;Oe<A.mipmaps.length;Oe++)J.__webglFramebuffer[Fe][Oe]=n.createFramebuffer()}else J.__webglFramebuffer[Fe]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){J.__webglFramebuffer=[];for(let Fe=0;Fe<A.mipmaps.length;Fe++)J.__webglFramebuffer[Fe]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(De)for(let Fe=0,Oe=xe.length;Fe<Oe;Fe++){let st=i.get(xe[Fe]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ht(R)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Fe=0;Fe<xe.length;Fe++){let Oe=xe[Fe];J.__webglColorRenderbuffer[Fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[Fe]);let st=s.convert(Oe.format,Oe.colorSpace),Se=s.convert(Oe.type),Ge=S(Oe.internalFormat,st,Se,Oe.colorSpace,R.isXRRenderTarget===!0),lt=pt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,Ge,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,J.__webglColorRenderbuffer[Fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),de(J.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),ge(n.TEXTURE_CUBE_MAP,A);for(let Fe=0;Fe<6;Fe++)if(A.mipmaps&&A.mipmaps.length>0)for(let Oe=0;Oe<A.mipmaps.length;Oe++)re(J.__webglFramebuffer[Fe][Oe],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Oe);else re(J.__webglFramebuffer[Fe],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0);g(A)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Fe=0,Oe=xe.length;Fe<Oe;Fe++){let st=xe[Fe],Se=i.get(st);t.bindTexture(n.TEXTURE_2D,Se.__webglTexture),ge(n.TEXTURE_2D,st),re(J.__webglFramebuffer,R,st,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,0),g(st)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Fe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Fe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Fe,ae.__webglTexture),ge(Fe,A),A.mipmaps&&A.mipmaps.length>0)for(let Oe=0;Oe<A.mipmaps.length;Oe++)re(J.__webglFramebuffer[Oe],R,A,n.COLOR_ATTACHMENT0,Fe,Oe);else re(J.__webglFramebuffer,R,A,n.COLOR_ATTACHMENT0,Fe,0);g(A)&&f(Fe),t.unbindTexture()}R.depthBuffer&&_e(R)}function Ve(R){let A=R.textures;for(let J=0,ae=A.length;J<ae;J++){let xe=A[J];if(g(xe)){let me=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,De=i.get(xe).__webglTexture;t.bindTexture(me,De),f(me),t.unbindTexture()}}}let $e=[],G=[];function xt(R){if(R.samples>0){if(ht(R)===!1){let A=R.textures,J=R.width,ae=R.height,xe=n.COLOR_BUFFER_BIT,me=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(R),Fe=A.length>1;if(Fe)for(let Oe=0;Oe<A.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Oe=0;Oe<A.length;Oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(xe|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(xe|=n.STENCIL_BUFFER_BIT)),Fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Oe]);let st=i.get(A[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,J,ae,0,0,J,ae,xe,n.NEAREST),c===!0&&($e.length=0,G.length=0,$e.push(n.COLOR_ATTACHMENT0+Oe),R.depthBuffer&&R.resolveDepthBuffer===!1&&($e.push(me),G.push(me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Fe)for(let Oe=0;Oe<A.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,De.__webglColorRenderbuffer[Oe]);let st=i.get(A[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let A=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function pt(R){return Math.min(r.maxSamples,R.samples)}function ht(R){let A=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function we(R){let A=o.render.frame;u.get(R)!==A&&(u.set(R,A),R.update())}function We(R,A){let J=R.colorSpace,ae=R.format,xe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==Lr&&J!==Sr&&(qt.getTransfer(J)===en?(ae!==Ti||xe!==rr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),A}function Ie(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=w,this.setTexture2D=z,this.setTexture2DArray=I,this.setTexture3D=F,this.setTextureCube=X,this.rebindTextures=Te,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ht}function k1(n,e){function t(i,r=Sr){let s,o=qt.getTransfer(r);if(i===rr)return n.UNSIGNED_BYTE;if(i===sd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===od)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zf)return n.BYTE;if(i===Vf)return n.SHORT;if(i===Do)return n.UNSIGNED_SHORT;if(i===rd)return n.INT;if(i===os)return n.UNSIGNED_INT;if(i===nr)return n.FLOAT;if(i===Vo)return n.HALF_FLOAT;if(i===Gf)return n.ALPHA;if(i===Wf)return n.RGB;if(i===Ti)return n.RGBA;if(i===qf)return n.LUMINANCE;if(i===Xf)return n.LUMINANCE_ALPHA;if(i===Os)return n.DEPTH_COMPONENT;if(i===Ws)return n.DEPTH_STENCIL;if(i===jf)return n.RED;if(i===ad)return n.RED_INTEGER;if(i===Yf)return n.RG;if(i===ld)return n.RG_INTEGER;if(i===cd)return n.RGBA_INTEGER;if(i===za||i===Va||i===Ha||i===Ga)if(o===en)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===za)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===za)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qc||i===eu||i===tu||i===nu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===iu||i===ru||i===su)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===iu||i===ru)return o===en?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===su)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ou||i===au||i===lu||i===cu||i===uu||i===du||i===hu||i===fu||i===pu||i===mu||i===gu||i===vu||i===xu||i===yu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ou)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===au)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===du)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wa||i===_u||i===bu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Wa)return o===en?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_u)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$f||i===Mu||i===wu||i===Su)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Wa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Mu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Su)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var zu=class extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Bi=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},z1={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),f=this._getHandJoint(l,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,v=.005;l.inputState.pinching&&h>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z1)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new oi,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zi({vertexShader:V1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new js(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends Cr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,v=null,x=new Vu,g=t.getContextAttributes(),f=null,S=null,M=[],E=[],L=new Ut,C=null,T=new Kn;T.layers.enable(1),T.viewport=new Yt;let U=new Kn;U.layers.enable(2),U.viewport=new Yt;let B=[T,U],b=new zu;b.layers.enable(1),b.layers.enable(2);let w=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let re=M[j];return re===void 0&&(re=new Lo,M[j]=re),re.getTargetRaySpace()},this.getControllerGrip=function(j){let re=M[j];return re===void 0&&(re=new Lo,M[j]=re),re.getGripSpace()},this.getHand=function(j){let re=M[j];return re===void 0&&(re=new Lo,M[j]=re),re.getHandSpace()};function O(j){let re=E.indexOf(j.inputSource);if(re===-1)return;let de=M[re];de!==void 0&&(de.update(j.inputSource,j.frame,l||o),de.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",I);for(let j=0;j<M.length;j++){let re=E[j];re!==null&&(E[j]=null,M[j].disconnect(re))}w=null,H=null,x.reset(),e.setRenderTarget(f),p=null,h=null,d=null,r=null,S=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",z),r.addEventListener("inputsourceschange",I),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){let re={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new sr(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:rr,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let re=null,de=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=g.stencil?Ws:Os,de=g.stencil?Gs:os);let _e={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};d=new XRWebGLBinding(r,t),h=d.createProjectionLayer(_e),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new sr(h.textureWidth,h.textureHeight,{format:Ti,type:rr,depthTexture:new rl(h.textureWidth,h.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ee.setContext(r),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function I(j){for(let re=0;re<j.removed.length;re++){let de=j.removed[re],he=E.indexOf(de);he>=0&&(E[he]=null,M[he].disconnect(de))}for(let re=0;re<j.added.length;re++){let de=j.added[re],he=E.indexOf(de);if(he===-1){for(let Te=0;Te<M.length;Te++)if(Te>=E.length){E.push(de),he=Te;break}else if(E[Te]===null){E[Te]=de,he=Te;break}if(he===-1)break}let _e=M[he];_e&&_e.connect(de)}}let F=new Z,X=new Z;function $(j,re,de){F.setFromMatrixPosition(re.matrixWorld),X.setFromMatrixPosition(de.matrixWorld);let he=F.distanceTo(X),_e=re.projectionMatrix.elements,Te=de.projectionMatrix.elements,Ce=_e[14]/(_e[10]-1),Ve=_e[14]/(_e[10]+1),$e=(_e[9]+1)/_e[5],G=(_e[9]-1)/_e[5],xt=(_e[8]-1)/_e[0],pt=(Te[8]+1)/Te[0],ht=Ce*xt,we=Ce*pt,We=he/(-xt+pt),Ie=We*-xt;if(re.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ie),j.translateZ(We),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),_e[10]===-1)j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let R=Ce+We,A=Ve+We,J=ht-Ie,ae=we+(he-Ie),xe=$e*Ve/A*R,me=G*Ve/A*R;j.projectionMatrix.makePerspective(J,ae,xe,me,R,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ve(j,re){re===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(re.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let re=j.near,de=j.far;x.texture!==null&&(x.depthNear>0&&(re=x.depthNear),x.depthFar>0&&(de=x.depthFar)),b.near=U.near=T.near=re,b.far=U.far=T.far=de,(w!==b.near||H!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),w=b.near,H=b.far);let he=j.parent,_e=b.cameras;ve(b,he);for(let Te=0;Te<_e.length;Te++)ve(_e[Te],he);_e.length===2?$(b,T,U):b.projectionMatrix.copy(T.projectionMatrix),ye(j,b,he)};function ye(j,re,de){de===null?j.matrix.copy(re.matrixWorld):(j.matrix.copy(de.matrixWorld),j.matrix.invert(),j.matrix.multiply(re.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Au*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(j){c=j,h!==null&&(h.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let ge=null;function K(j,re){if(u=re.getViewerPose(l||o),v=re,u!==null){let de=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let he=!1;de.length!==b.cameras.length&&(b.cameras.length=0,he=!0);for(let Te=0;Te<de.length;Te++){let Ce=de[Te],Ve=null;if(p!==null)Ve=p.getViewport(Ce);else{let G=d.getViewSubImage(h,Ce);Ve=G.viewport,Te===0&&(e.setRenderTargetTextures(S,G.colorTexture,h.ignoreDepthValues?void 0:G.depthStencilTexture),e.setRenderTarget(S))}let $e=B[Te];$e===void 0&&($e=new Kn,$e.layers.enable(Te),$e.viewport=new Yt,B[Te]=$e),$e.matrix.fromArray(Ce.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(Ce.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Te===0&&(b.matrix.copy($e.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),he===!0&&b.cameras.push($e)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let Te=d.getDepthInformation(de[0]);Te&&Te.isValid&&Te.texture&&x.init(e,Te,r.renderState)}}for(let de=0;de<M.length;de++){let he=E[de],_e=M[de];he!==null&&_e!==void 0&&_e.update(he,re,l||o)}ge&&ge(j,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),v=null}let ee=new tp;ee.setAnimationLoop(K),this.setAnimationLoop=function(j){ge=j},this.dispose=function(){}}},ts=new ki,G1=new Kt;function W1(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,ep(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,S,M,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),d(g,f)):f.isMeshPhongMaterial?(s(g,f),u(g,f)):f.isMeshStandardMaterial?(s(g,f),h(g,f),f.isMeshPhysicalMaterial&&p(g,f,E)):f.isMeshMatcapMaterial?(s(g,f),v(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),x(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,S,M):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===zn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===zn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let S=e.get(f),M=S.envMap,E=S.envMapRotation;M&&(g.envMap.value=M,ts.copy(E),ts.x*=-1,ts.y*=-1,ts.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),g.envMapRotation.value.setFromMatrix4(G1.makeRotationFromEuler(ts)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,S,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*S,g.scale.value=M*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,S){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let S=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function q1(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let E=M.program;i.uniformBlockBinding(S,E)}function l(S,M){let E=r[S.id];E===void 0&&(v(S),E=u(S),r[S.id]=E,S.addEventListener("dispose",g));let L=M.program;i.updateUBOMapping(S,L);let C=e.render.frame;s[S.id]!==C&&(h(S),s[S.id]=C)}function u(S){let M=d();S.__bindingPointIndex=M;let E=n.createBuffer(),L=S.__size,C=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,L,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,E),E}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){let M=r[S.id],E=S.uniforms,L=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let C=0,T=E.length;C<T;C++){let U=Array.isArray(E[C])?E[C]:[E[C]];for(let B=0,b=U.length;B<b;B++){let w=U[B];if(p(w,C,B,L)===!0){let H=w.__offset,O=Array.isArray(w.value)?w.value:[w.value],z=0;for(let I=0;I<O.length;I++){let F=O[I],X=x(F);typeof F=="number"||typeof F=="boolean"?(w.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,H+z,w.__data)):F.isMatrix3?(w.__data[0]=F.elements[0],w.__data[1]=F.elements[1],w.__data[2]=F.elements[2],w.__data[3]=0,w.__data[4]=F.elements[3],w.__data[5]=F.elements[4],w.__data[6]=F.elements[5],w.__data[7]=0,w.__data[8]=F.elements[6],w.__data[9]=F.elements[7],w.__data[10]=F.elements[8],w.__data[11]=0):(F.toArray(w.__data,z),z+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,M,E,L){let C=S.value,T=M+"_"+E;if(L[T]===void 0)return typeof C=="number"||typeof C=="boolean"?L[T]=C:L[T]=C.clone(),!0;{let U=L[T];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return L[T]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function v(S){let M=S.uniforms,E=0,L=16;for(let T=0,U=M.length;T<U;T++){let B=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,w=B.length;b<w;b++){let H=B[b],O=Array.isArray(H.value)?H.value:[H.value];for(let z=0,I=O.length;z<I;z++){let F=O[z],X=x(F),$=E%L,ve=$%X.boundary,ye=$+ve;E+=ve,ye!==0&&L-ye<X.storage&&(E+=L-ye),H.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=E,E+=X.storage}}}let C=E%L;return C>0&&(E+=L-C),S.__size=E,S.__cache={},this}function x(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){let M=S.target;M.removeEventListener("dispose",g);let E=o.indexOf(M.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(let S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}var sl=class{constructor(e={}){let{canvas:t=Y0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let p=new Uint32Array(4),v=new Int32Array(4),x=null,g=null,f=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=si,this.toneMapping=Ar,this.toneMappingExposure=1;let M=this,E=!1,L=0,C=0,T=null,U=-1,B=null,b=new Yt,w=new Yt,H=null,O=new wt(0),z=0,I=t.width,F=t.height,X=1,$=null,ve=null,ye=new Yt(0,0,I,F),ge=new Yt(0,0,I,F),K=!1,ee=new Fo,j=!1,re=!1,de=new Kt,he=new Kt,_e=new Z,Te=new Yt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function $e(){return T===null?X:1}let G=i;function xt(D,Q){return t.getContext(D,Q)}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",Me,!1),G===null){let Q="webgl2";if(G=xt(Q,D),G===null)throw xt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let pt,ht,we,We,Ie,R,A,J,ae,xe,me,De,Fe,Oe,st,Se,Ge,lt,Je,Ue,ft,qe,Tt,q;function je(){pt=new a_(G),pt.init(),qe=new k1(G,pt),ht=new t_(G,pt,e,qe),we=new F1(G),ht.reverseDepthBuffer&&we.buffers.depth.setReversed(!0),We=new u_(G),Ie=new w1,R=new B1(G,pt,we,Ie,ht,qe,We),A=new i_(M),J=new o_(M),ae=new vv(G),Tt=new Qy(G,ae),xe=new l_(G,ae,We,Tt),me=new h_(G,xe,ae,We),Je=new d_(G,ht,R),Se=new n_(Ie),De=new M1(M,A,J,pt,ht,Tt,Se),Fe=new W1(M,Ie),Oe=new E1,st=new I1(pt),lt=new Ky(M,A,J,we,me,h,c),Ge=new U1(M,me,ht),q=new q1(G,We,ht,we),Ue=new e_(G,pt,We),ft=new c_(G,pt,We),We.programs=De.programs,M.capabilities=ht,M.extensions=pt,M.properties=Ie,M.renderLists=Oe,M.shadowMap=Ge,M.state=we,M.info=We}je();let le=new Hu(M,G);this.xr=le,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let D=pt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=pt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(D){D!==void 0&&(X=D,this.setSize(I,F,!1))},this.getSize=function(D){return D.set(I,F)},this.setSize=function(D,Q,oe=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=D,F=Q,t.width=Math.floor(D*X),t.height=Math.floor(Q*X),oe===!0&&(t.style.width=D+"px",t.style.height=Q+"px"),this.setViewport(0,0,D,Q)},this.getDrawingBufferSize=function(D){return D.set(I*X,F*X).floor()},this.setDrawingBufferSize=function(D,Q,oe){I=D,F=Q,X=oe,t.width=Math.floor(D*oe),t.height=Math.floor(Q*oe),this.setViewport(0,0,D,Q)},this.getCurrentViewport=function(D){return D.copy(b)},this.getViewport=function(D){return D.copy(ye)},this.setViewport=function(D,Q,oe,ce){D.isVector4?ye.set(D.x,D.y,D.z,D.w):ye.set(D,Q,oe,ce),we.viewport(b.copy(ye).multiplyScalar(X).round())},this.getScissor=function(D){return D.copy(ge)},this.setScissor=function(D,Q,oe,ce){D.isVector4?ge.set(D.x,D.y,D.z,D.w):ge.set(D,Q,oe,ce),we.scissor(w.copy(ge).multiplyScalar(X).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(D){we.setScissorTest(K=D)},this.setOpaqueSort=function(D){$=D},this.setTransparentSort=function(D){ve=D},this.getClearColor=function(D){return D.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(D=!0,Q=!0,oe=!0){let ce=0;if(D){let ie=!1;if(T!==null){let Ne=T.texture.format;ie=Ne===cd||Ne===ld||Ne===ad}if(ie){let Ne=T.texture.type,Ze=Ne===rr||Ne===os||Ne===Do||Ne===Gs||Ne===sd||Ne===od,tt=lt.getClearColor(),it=lt.getClearAlpha(),dt=tt.r,gt=tt.g,at=tt.b;Ze?(p[0]=dt,p[1]=gt,p[2]=at,p[3]=it,G.clearBufferuiv(G.COLOR,0,p)):(v[0]=dt,v[1]=gt,v[2]=at,v[3]=it,G.clearBufferiv(G.COLOR,0,v))}else ce|=G.COLOR_BUFFER_BIT}Q&&(ce|=G.DEPTH_BUFFER_BIT,G.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),oe&&(ce|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Oe.dispose(),st.dispose(),Ie.dispose(),A.dispose(),J.dispose(),me.dispose(),Tt.dispose(),q.dispose(),De.dispose(),le.dispose(),le.removeEventListener("sessionstart",ln),le.removeEventListener("sessionend",ci),Rn.stop()};function be(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let D=We.autoReset,Q=Ge.enabled,oe=Ge.autoUpdate,ce=Ge.needsUpdate,ie=Ge.type;je(),We.autoReset=D,Ge.enabled=Q,Ge.autoUpdate=oe,Ge.needsUpdate=ce,Ge.type=ie}function Me(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Be(D){let Q=D.target;Q.removeEventListener("dispose",Be),ot(Q)}function ot(D){yt(D),Ie.remove(D)}function yt(D){let Q=Ie.get(D).programs;Q!==void 0&&(Q.forEach(function(oe){De.releaseProgram(oe)}),D.isShaderMaterial&&De.releaseShaderCache(D))}this.renderBufferDirect=function(D,Q,oe,ce,ie,Ne){Q===null&&(Q=Ce);let Ze=ie.isMesh&&ie.matrixWorld.determinant()<0,tt=Nl(D,Q,oe,ce,ie);we.setMaterial(ce,Ze);let it=oe.index,dt=1;if(ce.wireframe===!0){if(it=xe.getWireframeAttribute(oe),it===void 0)return;dt=2}let gt=oe.drawRange,at=oe.attributes.position,Nt=gt.start*dt,jt=(gt.start+gt.count)*dt;Ne!==null&&(Nt=Math.max(Nt,Ne.start*dt),jt=Math.min(jt,(Ne.start+Ne.count)*dt)),it!==null?(Nt=Math.max(Nt,0),jt=Math.min(jt,it.count)):at!=null&&(Nt=Math.max(Nt,0),jt=Math.min(jt,at.count));let $t=jt-Nt;if($t<0||$t===1/0)return;Tt.setup(ie,ce,tt,oe,it);let Gn,Bt=Ue;if(it!==null&&(Gn=ae.get(it),Bt=ft,Bt.setIndex(Gn)),ie.isMesh)ce.wireframe===!0?(we.setLineWidth(ce.wireframeLinewidth*$e()),Bt.setMode(G.LINES)):Bt.setMode(G.TRIANGLES);else if(ie.isLine){let Qe=ce.linewidth;Qe===void 0&&(Qe=1),we.setLineWidth(Qe*$e()),ie.isLineSegments?Bt.setMode(G.LINES):ie.isLineLoop?Bt.setMode(G.LINE_LOOP):Bt.setMode(G.LINE_STRIP)}else ie.isPoints?Bt.setMode(G.POINTS):ie.isSprite&&Bt.setMode(G.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Bt.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Qe=ie._multiDrawStarts,yn=ie._multiDrawCounts,Ot=ie._multiDrawCount,On=it?ae.get(it).bytesPerElement:1,dr=Ie.get(ce).currentProgram.getUniforms();for(let Pn=0;Pn<Ot;Pn++)dr.setValue(G,"_gl_DrawID",Pn),Bt.render(Qe[Pn]/On,yn[Pn])}else if(ie.isInstancedMesh)Bt.renderInstances(Nt,$t,ie.count);else if(oe.isInstancedBufferGeometry){let Qe=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,yn=Math.min(oe.instanceCount,Qe);Bt.renderInstances(Nt,$t,yn)}else Bt.render(Nt,$t)};function et(D,Q,oe){D.transparent===!0&&D.side===Dn&&D.forceSinglePass===!1?(D.side=zn,D.needsUpdate=!0,Li(D,Q,oe),D.side=Tr,D.needsUpdate=!0,Li(D,Q,oe),D.side=Dn):Li(D,Q,oe)}this.compile=function(D,Q,oe=null){oe===null&&(oe=D),g=st.get(oe),g.init(Q),S.push(g),oe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Q.layers)&&(g.pushLight(ie),ie.castShadow&&g.pushShadow(ie))}),D!==oe&&D.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Q.layers)&&(g.pushLight(ie),ie.castShadow&&g.pushShadow(ie))}),g.setupLights();let ce=new Set;return D.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ne=ie.material;if(Ne)if(Array.isArray(Ne))for(let Ze=0;Ze<Ne.length;Ze++){let tt=Ne[Ze];et(tt,oe,ie),ce.add(tt)}else et(Ne,oe,ie),ce.add(Ne)}),S.pop(),g=null,ce},this.compileAsync=function(D,Q,oe=null){let ce=this.compile(D,Q,oe);return new Promise(ie=>{function Ne(){if(ce.forEach(function(Ze){Ie.get(Ze).currentProgram.isReady()&&ce.delete(Ze)}),ce.size===0){ie(D);return}setTimeout(Ne,10)}pt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Dt=null;function zt(D){Dt&&Dt(D)}function ln(){Rn.stop()}function ci(){Rn.start()}let Rn=new tp;Rn.setAnimationLoop(zt),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(D){Dt=D,le.setAnimationLoop(D),D===null?Rn.stop():Rn.start()},le.addEventListener("sessionstart",ln),le.addEventListener("sessionend",ci),this.render=function(D,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(Q),Q=le.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,Q,T),g=st.get(D,S.length),g.init(Q),S.push(g),he.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),ee.setFromProjectionMatrix(he),re=this.localClippingEnabled,j=Se.init(this.clippingPlanes,re),x=Oe.get(D,f.length),x.init(),f.push(x),le.enabled===!0&&le.isPresenting===!0){let Ne=M.xr.getDepthSensingMesh();Ne!==null&&yi(Ne,Q,-1/0,M.sortObjects)}yi(D,Q,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort($,ve),Ve=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ve&&lt.addToRenderList(x,D),this.info.render.frame++,j===!0&&Se.beginShadows();let oe=g.state.shadowsArray;Ge.render(oe,D,Q),j===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=x.opaque,ie=x.transmissive;if(g.setupLights(),Q.isArrayCamera){let Ne=Q.cameras;if(ie.length>0)for(let Ze=0,tt=Ne.length;Ze<tt;Ze++){let it=Ne[Ze];bi(ce,ie,D,it)}Ve&&lt.render(D);for(let Ze=0,tt=Ne.length;Ze<tt;Ze++){let it=Ne[Ze];_i(x,D,it,it.viewport)}}else ie.length>0&&bi(ce,ie,D,Q),Ve&&lt.render(D),_i(x,D,Q);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),D.isScene===!0&&D.onAfterRender(M,D,Q),Tt.resetDefaultState(),U=-1,B=null,S.pop(),S.length>0?(g=S[S.length-1],j===!0&&Se.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function yi(D,Q,oe,ce){if(D.visible===!1)return;if(D.layers.test(Q.layers)){if(D.isGroup)oe=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Q);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||ee.intersectsSprite(D)){ce&&Te.setFromMatrixPosition(D.matrixWorld).applyMatrix4(he);let Ze=me.update(D),tt=D.material;tt.visible&&x.push(D,Ze,tt,oe,Te.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||ee.intersectsObject(D))){let Ze=me.update(D),tt=D.material;if(ce&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Te.copy(D.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),Te.copy(Ze.boundingSphere.center)),Te.applyMatrix4(D.matrixWorld).applyMatrix4(he)),Array.isArray(tt)){let it=Ze.groups;for(let dt=0,gt=it.length;dt<gt;dt++){let at=it[dt],Nt=tt[at.materialIndex];Nt&&Nt.visible&&x.push(D,Ze,Nt,oe,Te.z,at)}}else tt.visible&&x.push(D,Ze,tt,oe,Te.z,null)}}let Ne=D.children;for(let Ze=0,tt=Ne.length;Ze<tt;Ze++)yi(Ne[Ze],Q,oe,ce)}function _i(D,Q,oe,ce){let ie=D.opaque,Ne=D.transmissive,Ze=D.transparent;g.setupLightsView(oe),j===!0&&Se.setGlobalState(M.clippingPlanes,oe),ce&&we.viewport(b.copy(ce)),ie.length>0&&xn(ie,Q,oe),Ne.length>0&&xn(Ne,Q,oe),Ze.length>0&&xn(Ze,Q,oe),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function bi(D,Q,oe,ce){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ce.id]===void 0&&(g.state.transmissionRenderTarget[ce.id]=new sr(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Vo:rr,minFilter:ss,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let Ne=g.state.transmissionRenderTarget[ce.id],Ze=ce.viewport||b;Ne.setSize(Ze.z,Ze.w);let tt=M.getRenderTarget();M.setRenderTarget(Ne),M.getClearColor(O),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),Ve&&lt.render(oe);let it=M.toneMapping;M.toneMapping=Ar;let dt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),g.setupLightsView(ce),j===!0&&Se.setGlobalState(M.clippingPlanes,ce),xn(D,oe,ce),R.updateMultisampleRenderTarget(Ne),R.updateRenderTargetMipmap(Ne),pt.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let at=0,Nt=Q.length;at<Nt;at++){let jt=Q[at],$t=jt.object,Gn=jt.geometry,Bt=jt.material,Qe=jt.group;if(Bt.side===Dn&&$t.layers.test(ce.layers)){let yn=Bt.side;Bt.side=zn,Bt.needsUpdate=!0,cr($t,oe,ce,Gn,Bt,Qe),Bt.side=yn,Bt.needsUpdate=!0,gt=!0}}gt===!0&&(R.updateMultisampleRenderTarget(Ne),R.updateRenderTargetMipmap(Ne))}M.setRenderTarget(tt),M.setClearColor(O,z),dt!==void 0&&(ce.viewport=dt),M.toneMapping=it}function xn(D,Q,oe){let ce=Q.isScene===!0?Q.overrideMaterial:null;for(let ie=0,Ne=D.length;ie<Ne;ie++){let Ze=D[ie],tt=Ze.object,it=Ze.geometry,dt=ce===null?Ze.material:ce,gt=Ze.group;tt.layers.test(oe.layers)&&cr(tt,Q,oe,it,dt,gt)}}function cr(D,Q,oe,ce,ie,Ne){D.onBeforeRender(M,Q,oe,ce,ie,Ne),D.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ie.onBeforeRender(M,Q,oe,ce,D,Ne),ie.transparent===!0&&ie.side===Dn&&ie.forceSinglePass===!1?(ie.side=zn,ie.needsUpdate=!0,M.renderBufferDirect(oe,Q,ce,ie,D,Ne),ie.side=Tr,ie.needsUpdate=!0,M.renderBufferDirect(oe,Q,ce,ie,D,Ne),ie.side=Dn):M.renderBufferDirect(oe,Q,ce,ie,D,Ne),D.onAfterRender(M,Q,oe,ce,ie,Ne)}function Li(D,Q,oe){Q.isScene!==!0&&(Q=Ce);let ce=Ie.get(D),ie=g.state.lights,Ne=g.state.shadowsArray,Ze=ie.state.version,tt=De.getParameters(D,ie.state,Ne,Q,oe),it=De.getProgramCacheKey(tt),dt=ce.programs;ce.environment=D.isMeshStandardMaterial?Q.environment:null,ce.fog=Q.fog,ce.envMap=(D.isMeshStandardMaterial?J:A).get(D.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&D.envMap===null?Q.environmentRotation:D.envMapRotation,dt===void 0&&(D.addEventListener("dispose",Be),dt=new Map,ce.programs=dt);let gt=dt.get(it);if(gt!==void 0){if(ce.currentProgram===gt&&ce.lightsStateVersion===Ze)return Zo(D,tt),gt}else tt.uniforms=De.getUniforms(D),D.onBeforeCompile(tt,M),gt=De.acquireProgram(tt,it),dt.set(it,gt),ce.uniforms=tt.uniforms;let at=ce.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(at.clippingPlanes=Se.uniform),Zo(D,tt),ce.needsLights=Ol(D),ce.lightsStateVersion=Ze,ce.needsLights&&(at.ambientLightColor.value=ie.state.ambient,at.lightProbe.value=ie.state.probe,at.directionalLights.value=ie.state.directional,at.directionalLightShadows.value=ie.state.directionalShadow,at.spotLights.value=ie.state.spot,at.spotLightShadows.value=ie.state.spotShadow,at.rectAreaLights.value=ie.state.rectArea,at.ltc_1.value=ie.state.rectAreaLTC1,at.ltc_2.value=ie.state.rectAreaLTC2,at.pointLights.value=ie.state.point,at.pointLightShadows.value=ie.state.pointShadow,at.hemisphereLights.value=ie.state.hemi,at.directionalShadowMap.value=ie.state.directionalShadowMap,at.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,at.spotShadowMap.value=ie.state.spotShadowMap,at.spotLightMatrix.value=ie.state.spotLightMatrix,at.spotLightMap.value=ie.state.spotLightMap,at.pointShadowMap.value=ie.state.pointShadowMap,at.pointShadowMatrix.value=ie.state.pointShadowMatrix),ce.currentProgram=gt,ce.uniformsList=null,gt}function ur(D){if(D.uniformsList===null){let Q=D.currentProgram.getUniforms();D.uniformsList=ks.seqWithValue(Q.seq,D.uniforms)}return D.uniformsList}function Zo(D,Q){let oe=Ie.get(D);oe.outputColorSpace=Q.outputColorSpace,oe.batching=Q.batching,oe.batchingColor=Q.batchingColor,oe.instancing=Q.instancing,oe.instancingColor=Q.instancingColor,oe.instancingMorph=Q.instancingMorph,oe.skinning=Q.skinning,oe.morphTargets=Q.morphTargets,oe.morphNormals=Q.morphNormals,oe.morphColors=Q.morphColors,oe.morphTargetsCount=Q.morphTargetsCount,oe.numClippingPlanes=Q.numClippingPlanes,oe.numIntersection=Q.numClipIntersection,oe.vertexAlphas=Q.vertexAlphas,oe.vertexTangents=Q.vertexTangents,oe.toneMapping=Q.toneMapping}function Nl(D,Q,oe,ce,ie){Q.isScene!==!0&&(Q=Ce),R.resetTextureUnits();let Ne=Q.fog,Ze=ce.isMeshStandardMaterial?Q.environment:null,tt=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Lr,it=(ce.isMeshStandardMaterial?J:A).get(ce.envMap||Ze),dt=ce.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,gt=!!oe.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),at=!!oe.morphAttributes.position,Nt=!!oe.morphAttributes.normal,jt=!!oe.morphAttributes.color,$t=Ar;ce.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&($t=M.toneMapping);let Gn=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Bt=Gn!==void 0?Gn.length:0,Qe=Ie.get(ce),yn=g.state.lights;if(j===!0&&(re===!0||D!==B)){let $n=D===B&&ce.id===U;Se.setState(ce,D,$n)}let Ot=!1;ce.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==yn.state.version||Qe.outputColorSpace!==tt||ie.isBatchedMesh&&Qe.batching===!1||!ie.isBatchedMesh&&Qe.batching===!0||ie.isBatchedMesh&&Qe.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Qe.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Qe.instancing===!1||!ie.isInstancedMesh&&Qe.instancing===!0||ie.isSkinnedMesh&&Qe.skinning===!1||!ie.isSkinnedMesh&&Qe.skinning===!0||ie.isInstancedMesh&&Qe.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Qe.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Qe.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Qe.instancingMorph===!1&&ie.morphTexture!==null||Qe.envMap!==it||ce.fog===!0&&Qe.fog!==Ne||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Se.numPlanes||Qe.numIntersection!==Se.numIntersection)||Qe.vertexAlphas!==dt||Qe.vertexTangents!==gt||Qe.morphTargets!==at||Qe.morphNormals!==Nt||Qe.morphColors!==jt||Qe.toneMapping!==$t||Qe.morphTargetsCount!==Bt)&&(Ot=!0):(Ot=!0,Qe.__version=ce.version);let On=Qe.currentProgram;Ot===!0&&(On=Li(ce,Q,ie));let dr=!1,Pn=!1,co=!1,sn=On.getUniforms(),Di=Qe.uniforms;if(we.useProgram(On.program)&&(dr=!0,Pn=!0,co=!0),ce.id!==U&&(U=ce.id,Pn=!0),dr||B!==D){ht.reverseDepthBuffer?(de.copy(D.projectionMatrix),Z0(de),J0(de),sn.setValue(G,"projectionMatrix",de)):sn.setValue(G,"projectionMatrix",D.projectionMatrix),sn.setValue(G,"viewMatrix",D.matrixWorldInverse);let $n=sn.map.cameraPosition;$n!==void 0&&$n.setValue(G,_e.setFromMatrixPosition(D.matrixWorld)),ht.logarithmicDepthBuffer&&sn.setValue(G,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&sn.setValue(G,"isOrthographic",D.isOrthographicCamera===!0),B!==D&&(B=D,Pn=!0,co=!0)}if(ie.isSkinnedMesh){sn.setOptional(G,ie,"bindMatrix"),sn.setOptional(G,ie,"bindMatrixInverse");let $n=ie.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),sn.setValue(G,"boneTexture",$n.boneTexture,R))}ie.isBatchedMesh&&(sn.setOptional(G,ie,"batchingTexture"),sn.setValue(G,"batchingTexture",ie._matricesTexture,R),sn.setOptional(G,ie,"batchingIdTexture"),sn.setValue(G,"batchingIdTexture",ie._indirectTexture,R),sn.setOptional(G,ie,"batchingColorTexture"),ie._colorsTexture!==null&&sn.setValue(G,"batchingColorTexture",ie._colorsTexture,R));let Br=oe.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&Je.update(ie,oe,On),(Pn||Qe.receiveShadow!==ie.receiveShadow)&&(Qe.receiveShadow=ie.receiveShadow,sn.setValue(G,"receiveShadow",ie.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Di.envMap.value=it,Di.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&Q.environment!==null&&(Di.envMapIntensity.value=Q.environmentIntensity),Pn&&(sn.setValue(G,"toneMappingExposure",M.toneMappingExposure),Qe.needsLights&&Fl(Di,co),Ne&&ce.fog===!0&&Fe.refreshFogUniforms(Di,Ne),Fe.refreshMaterialUniforms(Di,ce,X,F,g.state.transmissionRenderTarget[D.id]),ks.upload(G,ur(Qe),Di,R)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(ks.upload(G,ur(Qe),Di,R),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&sn.setValue(G,"center",ie.center),sn.setValue(G,"modelViewMatrix",ie.modelViewMatrix),sn.setValue(G,"normalMatrix",ie.normalMatrix),sn.setValue(G,"modelMatrix",ie.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let $n=ce.uniformsGroups;for(let vs=0,Bl=$n.length;vs<Bl;vs++){let Jo=$n[vs];q.update(Jo,On),q.bind(Jo,On)}}return On}function Fl(D,Q){D.ambientLightColor.needsUpdate=Q,D.lightProbe.needsUpdate=Q,D.directionalLights.needsUpdate=Q,D.directionalLightShadows.needsUpdate=Q,D.pointLights.needsUpdate=Q,D.pointLightShadows.needsUpdate=Q,D.spotLights.needsUpdate=Q,D.spotLightShadows.needsUpdate=Q,D.rectAreaLights.needsUpdate=Q,D.hemisphereLights.needsUpdate=Q}function Ol(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(D,Q,oe){Ie.get(D.texture).__webglTexture=Q,Ie.get(D.depthTexture).__webglTexture=oe;let ce=Ie.get(D);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=oe===void 0,ce.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,Q){let oe=Ie.get(D);oe.__webglFramebuffer=Q,oe.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(D,Q=0,oe=0){T=D,L=Q,C=oe;let ce=!0,ie=null,Ne=!1,Ze=!1;if(D){let it=Ie.get(D);if(it.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(G.FRAMEBUFFER,null),ce=!1;else if(it.__webglFramebuffer===void 0)R.setupRenderTarget(D);else if(it.__hasExternalTextures)R.rebindTextures(D,Ie.get(D.texture).__webglTexture,Ie.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let at=D.depthTexture;if(it.__boundDepthTexture!==at){if(at!==null&&Ie.has(at)&&(D.width!==at.image.width||D.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(D)}}let dt=D.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(Ze=!0);let gt=Ie.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(gt[Q])?ie=gt[Q][oe]:ie=gt[Q],Ne=!0):D.samples>0&&R.useMultisampledRTT(D)===!1?ie=Ie.get(D).__webglMultisampledFramebuffer:Array.isArray(gt)?ie=gt[oe]:ie=gt,b.copy(D.viewport),w.copy(D.scissor),H=D.scissorTest}else b.copy(ye).multiplyScalar(X).floor(),w.copy(ge).multiplyScalar(X).floor(),H=K;if(we.bindFramebuffer(G.FRAMEBUFFER,ie)&&ce&&we.drawBuffers(D,ie),we.viewport(b),we.scissor(w),we.setScissorTest(H),Ne){let it=Ie.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Q,it.__webglTexture,oe)}else if(Ze){let it=Ie.get(D.texture),dt=Q||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,it.__webglTexture,oe||0,dt)}U=-1},this.readRenderTargetPixels=function(D,Q,oe,ce,ie,Ne,Ze){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=Ie.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ze!==void 0&&(tt=tt[Ze]),tt){we.bindFramebuffer(G.FRAMEBUFFER,tt);try{let it=D.texture,dt=it.format,gt=it.type;if(!ht.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=D.width-ce&&oe>=0&&oe<=D.height-ie&&G.readPixels(Q,oe,ce,ie,qe.convert(dt),qe.convert(gt),Ne)}finally{let it=T!==null?Ie.get(T).__webglFramebuffer:null;we.bindFramebuffer(G.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(D,Q,oe,ce,ie,Ne,Ze){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=Ie.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ze!==void 0&&(tt=tt[Ze]),tt){let it=D.texture,dt=it.format,gt=it.type;if(!ht.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=D.width-ce&&oe>=0&&oe<=D.height-ie){we.bindFramebuffer(G.FRAMEBUFFER,tt);let at=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,at),G.bufferData(G.PIXEL_PACK_BUFFER,Ne.byteLength,G.STREAM_READ),G.readPixels(Q,oe,ce,ie,qe.convert(dt),qe.convert(gt),0);let Nt=T!==null?Ie.get(T).__webglFramebuffer:null;we.bindFramebuffer(G.FRAMEBUFFER,Nt);let jt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await $0(G,jt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,at),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ne),G.deleteBuffer(at),G.deleteSync(jt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,Q=null,oe=0){D.isTexture!==!0&&(qa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,D=arguments[1]);let ce=Math.pow(2,-oe),ie=Math.floor(D.image.width*ce),Ne=Math.floor(D.image.height*ce),Ze=Q!==null?Q.x:0,tt=Q!==null?Q.y:0;R.setTexture2D(D,0),G.copyTexSubImage2D(G.TEXTURE_2D,oe,0,0,Ze,tt,ie,Ne),we.unbindTexture()},this.copyTextureToTexture=function(D,Q,oe=null,ce=null,ie=0){D.isTexture!==!0&&(qa("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,D=arguments[1],Q=arguments[2],ie=arguments[3]||0,oe=null);let Ne,Ze,tt,it,dt,gt;oe!==null?(Ne=oe.max.x-oe.min.x,Ze=oe.max.y-oe.min.y,tt=oe.min.x,it=oe.min.y):(Ne=D.image.width,Ze=D.image.height,tt=0,it=0),ce!==null?(dt=ce.x,gt=ce.y):(dt=0,gt=0);let at=qe.convert(Q.format),Nt=qe.convert(Q.type);R.setTexture2D(Q,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Q.unpackAlignment);let jt=G.getParameter(G.UNPACK_ROW_LENGTH),$t=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Gn=G.getParameter(G.UNPACK_SKIP_PIXELS),Bt=G.getParameter(G.UNPACK_SKIP_ROWS),Qe=G.getParameter(G.UNPACK_SKIP_IMAGES),yn=D.isCompressedTexture?D.mipmaps[ie]:D.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,yn.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,yn.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,tt),G.pixelStorei(G.UNPACK_SKIP_ROWS,it),D.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ie,dt,gt,Ne,Ze,at,Nt,yn.data):D.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ie,dt,gt,yn.width,yn.height,at,yn.data):G.texSubImage2D(G.TEXTURE_2D,ie,dt,gt,Ne,Ze,at,Nt,yn),G.pixelStorei(G.UNPACK_ROW_LENGTH,jt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,$t),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Gn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Bt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Qe),ie===0&&Q.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),we.unbindTexture()},this.copyTextureToTexture3D=function(D,Q,oe=null,ce=null,ie=0){D.isTexture!==!0&&(qa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ce=arguments[1]||null,D=arguments[2],Q=arguments[3],ie=arguments[4]||0);let Ne,Ze,tt,it,dt,gt,at,Nt,jt,$t=D.isCompressedTexture?D.mipmaps[ie]:D.image;oe!==null?(Ne=oe.max.x-oe.min.x,Ze=oe.max.y-oe.min.y,tt=oe.max.z-oe.min.z,it=oe.min.x,dt=oe.min.y,gt=oe.min.z):(Ne=$t.width,Ze=$t.height,tt=$t.depth,it=0,dt=0,gt=0),ce!==null?(at=ce.x,Nt=ce.y,jt=ce.z):(at=0,Nt=0,jt=0);let Gn=qe.convert(Q.format),Bt=qe.convert(Q.type),Qe;if(Q.isData3DTexture)R.setTexture3D(Q,0),Qe=G.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)R.setTexture2DArray(Q,0),Qe=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Q.unpackAlignment);let yn=G.getParameter(G.UNPACK_ROW_LENGTH),Ot=G.getParameter(G.UNPACK_IMAGE_HEIGHT),On=G.getParameter(G.UNPACK_SKIP_PIXELS),dr=G.getParameter(G.UNPACK_SKIP_ROWS),Pn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,$t.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,$t.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,it),G.pixelStorei(G.UNPACK_SKIP_ROWS,dt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,gt),D.isDataTexture||D.isData3DTexture?G.texSubImage3D(Qe,ie,at,Nt,jt,Ne,Ze,tt,Gn,Bt,$t.data):Q.isCompressedArrayTexture?G.compressedTexSubImage3D(Qe,ie,at,Nt,jt,Ne,Ze,tt,Gn,$t.data):G.texSubImage3D(Qe,ie,at,Nt,jt,Ne,Ze,tt,Gn,Bt,$t),G.pixelStorei(G.UNPACK_ROW_LENGTH,yn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ot),G.pixelStorei(G.UNPACK_SKIP_PIXELS,On),G.pixelStorei(G.UNPACK_SKIP_ROWS,dr),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Pn),ie===0&&Q.generateMipmaps&&G.generateMipmap(Qe),we.unbindTexture()},this.initRenderTarget=function(D){Ie.get(D).__webglFramebuffer===void 0&&R.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?R.setTextureCube(D,0):D.isData3DTexture?R.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?R.setTexture2DArray(D,0):R.setTexture2D(D,0),we.unbindTexture()},this.resetState=function(){L=0,C=0,T=null,we.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ud?"display-p3":"srgb",t.unpackColorSpace=qt.workingColorSpace===gl?"display-p3":"srgb"}};var Zs=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Js=class extends Pr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ol=new Z,al=new Z,Cf=new Kt,Ro=new Uo,Fa=new qs,Oc=new Z,Rf=new Z,Oo=class extends Vn{constructor(e=new Un,t=new Js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ol.fromBufferAttribute(t,r-1),al.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ol.distanceTo(al);e.setAttribute("lineDistance",new un(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(r),Fa.radius+=s,e.ray.intersectsSphere(Fa)===!1)return;Cf.copy(r).invert(),Ro.copy(e.ray).applyMatrix4(Cf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let x=p,g=v-1;x<g;x+=l){let f=u.getX(x),S=u.getX(x+1),M=Oa(this,e,Ro,c,f,S);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(v-1),g=u.getX(p),f=Oa(this,e,Ro,c,x,g);f&&t.push(f)}}else{let p=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let x=p,g=v-1;x<g;x+=l){let f=Oa(this,e,Ro,c,x,x+1);f&&t.push(f)}if(this.isLineLoop){let x=Oa(this,e,Ro,c,v-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Oa(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(ol.fromBufferAttribute(o,r),al.fromBufferAttribute(o,s),t.distanceSqToSegment(ol,al,Oc,Rf)>i)return;Oc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Oc);if(!(c<e.near||c>e.far))return{distance:c,point:Rf.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Pf=new Z,If=new Z,Gu=class extends Oo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Pf.fromBufferAttribute(t,r),If.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Pf.distanceTo(If);e.setAttribute("lineDistance",new un(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bo=class extends oi{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ll=class n extends Un{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new Z,h=new Z,p=[],v=[],x=[],g=[];for(let f=0;f<=i;f++){let S=[],M=f/i,E=0;f===0&&o===0?E=.5/t:f===i&&c===Math.PI&&(E=-.5/t);for(let L=0;L<=t;L++){let C=L/t;d.x=-e*Math.cos(r+C*s)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(r+C*s)*Math.sin(o+M*a),v.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),g.push(C+E,1-M),S.push(l++)}u.push(S)}for(let f=0;f<i;f++)for(let S=0;S<t;S++){let M=u[f][S+1],E=u[f][S],L=u[f+1][S],C=u[f+1][S+1];(f!==0||o>0)&&p.push(M,E,C),(f!==i-1||c<Math.PI)&&p.push(E,L,C)}this.setIndex(p),this.setAttribute("position",new un(v,3)),this.setAttribute("normal",new un(x,3)),this.setAttribute("uv",new un(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ir=class extends Pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zf,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cl=class extends Ir{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ba(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function X1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ks=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wu=class extends Ks{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fh:s=e,a=2*t-i;break;case Oh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Fh:o=e,c=2*i-t;break;case Oh:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,v=(i-t)/(r-t),x=v*v,g=x*v,f=-h*g+2*h*x-h*v,S=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*v+1,M=(-1-p)*g+(1.5+p)*x+.5*v,E=p*g-p*x;for(let L=0;L!==a;++L)s[L]=f*o[u+L]+S*o[l+L]+M*o[c+L]+E*o[d+L];return s}},qu=class extends Ks{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*d+o[c+h]*u;return s}},Xu=class extends Ks{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ci=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xa:t=this.InterpolantFactoryMethodDiscrete;break;case Eu:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return Eu;case this.InterpolantFactoryMethodSmooth:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&X1(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ac,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,h=d-i,p=d+i;for(let v=0;v!==i;++v){let x=t[d+v];if(x!==t[h+v]||x!==t[p+v]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let p=0;p!==i;++p)t[h+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=Eu;var ls=class extends Ci{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Xa;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ju=class extends Ci{};ju.prototype.ValueTypeName="color";var Yu=class extends Ci{};Yu.prototype.ValueTypeName="number";var $u=class extends Ks{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Rr.slerpFlat(s,0,o,l-a,o,l,c);return s}},ul=class extends Ci{InterpolantFactoryMethodLinear(e){return new $u(this.times,this.values,this.getValueSize(),e)}};ul.prototype.ValueTypeName="quaternion";ul.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Ci{constructor(e,t,i){super(e,t,i)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Xa;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends Ci{};Zu.prototype.ValueTypeName="vector";var Ju=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let p=l[d],v=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null}}},j1=new Ju,Ku=class{constructor(e){this.manager=e!==void 0?e:j1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ku.DEFAULT_MATERIAL_NAME="__DEFAULT";var ko=class extends Vn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},dl=class extends ko{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bc=new Kt,Lf=new Z,Df=new Z,hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Df),t.updateMatrixWorld(),Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Uf=new Kt,Po=new Z,kc=new Z,Qu=class extends hl{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ut(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),i.position.copy(Po),kc.copy(i.position),kc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(kc),i.updateMatrixWorld(),r.makeTranslation(-Po.x,-Po.y,-Po.z),Uf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uf)}},fl=class extends ko{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ed=class extends hl{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zo=class extends ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new ed}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hd="\\[\\]\\.:\\/",Y1=new RegExp("["+hd+"]","g"),fd="[^"+hd+"]",$1="[^"+hd.replace("\\.","")+"]",Z1=/((?:WC+[\/:])*)/.source.replace("WC",fd),J1=/(WCOD+)?/.source.replace("WCOD",$1),K1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fd),Q1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fd),eb=new RegExp("^"+Z1+J1+K1+Q1+"$"),tb=["material","materials","bones","map"],td=class{constructor(e,t,i){let r=i||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},nn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Y1,"")}static parseTrackName(e){let t=eb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);tb.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=td;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xM=new Float32Array(1);var Nf=new Kt,us=class{constructor(e,t,i=0,r=1/0){this.ray=new Uo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new No,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nf),this}intersectObject(e,t=!0,i=[]){return nd(e,this,i,t),i.sort(Ff),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)nd(e[r],this,i,t);return i.sort(Ff),i}};function Ff(n,e){return n.distance-e.distance}function nd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)nd(s[o],e,t,!0)}}var ka=new pi,pl=class extends Gu{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Un;s.setIndex(new bn(i,1)),s.setAttribute("position",new bn(r,3)),super(s,new Js({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&ka.setFromObject(this.object),ka.isEmpty())return;let t=ka.min,i=ka.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var eo=(n,e,t)=>bo(n,e,Object.entries(t)),or=Math.PI/180,Vi=n=>+n.toFixed(3),nb=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),ds=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function pd(){let n=_t("date"),e=Date.parse(_t("fromDay")),t=Date.parse(_t("toDay"));if(_t("period")==="day")return[n];if(_t("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function md(n,e,t,i){let[r,s,o]=n.local,a=s*s+o*o;if(a<1e-8||n.alt<=0||s<=0)return null;let c=(i*o+Math.sqrt(Math.max(0,i*i*o*o+a*(e*e-i*i))))/a;return[t-r*c,Math.atan2(i-o*c,s*c)/or]}function ib({m:n,times:e,position:t,mode:i}){let r=Math.max(cn("radius"),Math.ceil(n.radius+3)),s=cn("margin"),o=[],a=i==="calendar"?[720]:e;for(let d of pd())for(let h of a){let p=t(h,Qt(d));for(let v of[-1,1])for(let x=-6;x<=6;x++){let g=md(p,r,v*(n.cols*n.axial/2),x/6*n.rows*n.pitch/2);g&&o.push(g)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let c=Math.min(354,Math.ceil(o.reduce((d,h)=>Math.max(d,Math.abs(h[1])*2),15)+2*s/r/or)),l=Array.from({length:41},(d,h)=>{let p=(h/40-.5)*c,v=o.filter(f=>Math.abs(p-f[1])<c/40+8+s/r/or);v.length||(v=[o.reduce((f,S)=>Math.abs(f[1]-p)<Math.abs(S[1]-p)?f:S)]);let x=v.reduce((f,S)=>Math.min(f,S[0]),1/0)-s,g=v.reduce((f,S)=>Math.max(f,S[0]),-1/0)+s;return[Vi((x+g)/2),Vi(Math.max(n.length*.55,g-x))]}),u=Math.max(...l.map(([d,h])=>2*Math.abs(d)+h));if(u>cn("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");He("radius").value=r,He("aperture").value=c;for(let d of["rx","ry","rz","tilt"])He(d).value=0;return["orbit","sella","petal","double"].includes(_t("receiver"))||(He("receiver").value="orbit"),He("envelope").value=JSON.stringify({rows:l,width:u}),o.length+" puntos \xB7 "+pd().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function ap({m:n,marks:e,scale:t,titles:i,color:r="#26363a"}){let s=Math.min(400,Math.ceil(Math.max(n.radius*t,n.length*.14*t))),o=14,a=n.planar?n.height/2:n.radius,c=[];for(let{s:f}of e.filter(S=>S.program))for(let S of[-1,1])for(let M of[-1,1]){let E=md(f,s,S*n.length/2,M*a);E&&Math.abs(E[1])<150&&c.push(E)}if(!c.length)return null;let l=Math.min(300,Math.max(180,Math.ceil(2*Math.max(...c.map(f=>Math.abs(f[1])))+22/s/or))),u=Math.min(...c.map(f=>f[0]))-o,d=Math.max(...c.map(f=>f[0]))+o,h=Vi(d-u),p=s*l*or,v={hours:[],frame:[],signature:[]},x=3.6;v.frame.push([[1,1],[h-1,1],[h-1,p-1],[1,p-1],[1,1]]);let g=[];for(let{s:f,label:S,major:M}of e){let E=md(f,s,0,0);if(!E)continue;let L=Vi((E[1]/l+.5)*p);if(L<9||L>p-9)continue;let C=M?3.4:1.7;v.hours.push([[1,L],[1+C,L]],[[h-1-C,L],[h-1,L]]),M&&S&&g.every(T=>Math.abs(T-L)>x*1.25)&&g.push(L)&&v.signature.push({x:5.4,y:L+x*.35,t:S,f:x},{x:h-5.4,y:L+x*.35,t:S,f:x,a:"end"})}return v.signature.push({x:h/2,y:6,t:i[0],f:x*.86,a:"middle"},{x:h/2,y:p-4,t:i[1],f:x*.86,a:"middle"}),{r:s,arc:l,profile:{rows:[[Vi((u+d)/2),h],[Vi((u+d)/2),h]],width:h},art:{layers:v,w:h,h:p,stroke:.3,font:x,exclusion:0,color:r}}}function gd(n,{position:e}){let t=n.width,i=n.height,r=_t("date").slice(0,4),s=_t("date"),o={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},a=(x,g,f)=>o.signature.push({x,y:g,t:f}),c=(x,g)=>{g.length>1&&o[x].push(g)};function l(x,g){let f=e(x,Qt(g));if(f.alt<=0)return null;let S=n.trace(new Z,new Z(...f.world).negate());return S?.face.materialIndex===0?[Vi(S.uv.x*t),Vi((1-S.uv.y)*i)]:null}function u(x,g){let f=[];for(let S of g)(!S||f.length&&Math.abs(f.at(-1)[1]-S[1])>i*.55)&&(c(x,f),f=[]),S&&f.push(S);c(x,f)}let d=Math.max(1,cn("spacing"));if(_t("grid")==="polar"){for(let x=0;x<360;x+=30)c("grid",[[t/2,i/2],[t/2+Math.min(t,i)*.47*Math.cos(x*or),i/2+Math.min(t,i)*.47*Math.sin(x*or)]]);for(let x=d;x<Math.min(t,i)/2;x+=d)c("grid",Array.from({length:73},(g,f)=>[t/2+x*Math.cos(f*5*or),i/2+x*Math.sin(f*5*or)]))}else if(_t("grid")!=="off"){for(let x=d;x<t;x+=d)c("grid",[[x,0],[x,i]]);for(let x=d;x<i;x+=d)c("grid",[[0,x],[t,x]])}let h=Array.from({length:12},(x,g)=>r+"-"+String(g+1).padStart(2,"0")+"-21"),p=[r+"-12-21",r+"-03-20",r+"-06-21"];if(_t("lines")!=="off"){for(let x of _t("lines")==="monthly"?h:[s,...p])u("tracks",Array.from({length:73},(g,f)=>l(360+f*10,x)));for(let x=360;x<=1080;x+=Math.max(1,cn("hourStep")))u("hours",Array.from({length:13},(g,f)=>l(x,new Date(Date.UTC(+r,5,21+f*15)).toISOString().slice(0,10)))),x%60===0&&_t("lines")==="monthly"&&u("analemmas",[...h,h[0]].map(g=>{let f=vo(g,x,cn("lon"),_t("zone")).match(/(\d\d):(\d\d)/);if(!f)return null;let S=60*+f[1]+ +f[2]-x;return S-=1440*Math.round(S/1440),l(x-S,g)}))}if(_t("border")!=="off")for(let x of _t("border")==="two"?[.6,1.2]:[.6])c("frame",[[x,x],[t-x,x],[t-x,i-x],[x,i-x],[x,x]]);let v=n.o.kind==="screen"&&_t("marks")?JSON.parse(_t("marks")):null;return v&&(o.hours.push(...v.layers.hours),o.signature.push(...v.layers.signature),_t("border")==="off"&&o.frame.push(...v.layers.frame)),_t("importArt")&&(o.external=JSON.parse(_t("importArt")).map(x=>x.map(([g,f])=>[g*t,f*i]))),_t("legendText")&&!v&&a(cn("tx"),cn("ty"),_t("legendText")),_t("coords")==="yes"&&a(2,i-2,_t("lat")+"\xB0  "+_t("lon")+"\xB0  "+_t("elev")+" m"),{layers:o,w:t,h:i,stroke:cn("stroke"),font:cn("letterSize"),exclusion:cn("reserve"),color:v&&_t("inkColor")==="#885627"?v.color:_t("inkColor")}}function Go(n,e,t){let{w:i,h:r,layers:s,color:o,font:a,stroke:c,exclusion:l}=n;if(!/^#[a-f0-9]{6}$/i.test(o)||![i,r,c,a,l].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-l)/2+" 0h"+l+"v"+r+"h-"+l+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-l)/2,0,l,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=c,e.font=a+"px Georgia");for(let[d,h]of Object.entries(s))if(!(!/^[a-z]+$/.test(d)||t&&t!==d)){u+='<g id="'+d+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+c+'" fill="none">';for(let p of h){if(p.t!=null){if(![p.x,p.y].every(Number.isFinite))continue;let x=Number.isFinite(p.f)?p.f:a,g=["middle","end"].includes(p.a)?p.a:"start";e&&(e.font=x+"px Georgia",e.textAlign=g==="middle"?"center":g,e.fillText(p.t,p.x,p.y)),u+='<text x="'+p.x+'" y="'+p.y+'" font-size="'+x+'" text-anchor="'+g+'" font-family="Georgia" stroke="none" fill="'+o+'">'+nb(p.t)+"</text>";continue}let v="M"+p.map(x=>x.map(Vi).join(" ")).join("L");e&&e.stroke(new Path2D(v)),u+='<path d="'+v+'"/>'}u+="</g>"}return e&&e.restore(),ds(i,r,u)}function lp(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))He("receiver").add(new Option(e,n));He("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art"><input type="hidden" id="marks">'+eo("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+di("margin","Margen \xB7 mm",3,0,25)+di("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),He("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+eo("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+eo("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+eo("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+eo("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+eo("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+di("spacing","Paso \xB7 mm",5,1,50)+di("stroke","Trazo \xB7 mm",.12,.02,1)+di("letterSize","Texto \xB7 mm",2,.5,8)+di("reserve","Franja libre \xB7 mm",0,0,100)+di("tx","X \xB7 mm",2,0,600)+di("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function cp(n,e,t,i){He("emptyLines").onclick=()=>{He("importArt").value="",He("applyArt").click()},He("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),c=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!c||c.length!==4||!c.every(Number.isFinite)||c[2]<=0||c[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let l=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let d=u.localName==="line"?["x1","y1","x2","y2"].map(h=>u.getAttribute(h)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!d||/[^0-9ML., +\s-]/.test(d))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let h of d.split("M").filter(Boolean)){let p=h.trim().split(/[ ,L\s]+/).map(Number);if(p.length<4||p.length%2||!p.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");l.push(Array.from({length:p.length/2},(v,x)=>[(p[2*x]-c[0])/c[2],(p[2*x+1]-c[1])/c[3]]))}}if(!l.length)throw Error("No hay trayectorias lineales.");He("importArt").value=JSON.stringify(l),He("applyArt").click()}catch(o){He("artInfo").textContent=o.message}finally{s.target.value=""}},He("adapt").onclick=async()=>{let s=He("adaptInfo");try{let o=ib(n());He("art").value="",e(!1);let{m:a,viewer:c,times:l,position:u,mode:d}=n(),h=c.receiver,p=d==="calendar"?[720]:l,v=pd(),x=He("cover"),g=x.getContext("2d");x.hidden=!1,g.clearRect(0,0,480,180);let f=0,S=0;for(let[M,E]of v.entries()){if(c.receiver!==h)return;for(let[L,C]of p.entries()){let T=i(h,a,u(C,Qt(E)));g.fillStyle=T.open?T.hits===T.open?"#479f83":T.hits?"#d19a41":"#c55043":"#566465",g.fillRect(480*L/p.length,180*M/v.length,480/p.length-1,180/v.length-1),f+=T.open,S+=T.hits}s.textContent=o+" "+S+"/"+f+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=n().viewer.receiver;if(!s){He("artInfo").textContent="Activa primero un receptor.";return}return gd(s,n())}He("applyArt").onclick=()=>{let s=r();s&&(He("art").value=JSON.stringify(s),e(!1),He("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},He("clearArt").onclick=()=>{He("art").value="",e(!1)},He("svgArt").onclick=()=>{let s=r();s&&t("svg",Go(s),"inscripciones")}}function up(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,o=t.H+i.radius+55,a=t.foot+15,c=i.radius+25,l=Vi,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',d=(z,I,F,X)=>u+='<rect x="'+z+'" y="'+I+'" width="'+F+'" height="'+X+'"/>';d(a+t.B,c-i.radius*.58,i.length,i.radius),d(a-5,c+18,10,r),d(a-t.foot,c+t.H,2*t.foot,7),d(a-6,c-6,12,24),d(a+4,c-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+c+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(c+t.H+12)+"M6 "+c+"H"+(s-6)+'"/></g>';let h=(z,I,F)=>'<text x="'+z+'" y="'+I+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+F+"</text>";u+=h(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+h(a+t.B,c-i.radius*.58-3,"L "+l(i.length)+" \xD7 R "+i.radius)+h(a+8,c+18,"Eje \xD84 \xB7 Z")+h(a+8,c+20+r/2,"\xD810 \xD7 "+r)+h(a-t.foot,c+t.H+13,"\xD8"+l(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let p={"planos/alzado.svg":ds(s,o,u)};if(!n)return p;p["receptor/completo.svg"]=Go(e);for(let z of Object.keys(e.layers))p["receptor/"+z+".svg"]=Go(e,null,z);let{o:v,width:x,height:g}=n,f=["screen","orbit","petal","double"].includes(v.kind),S=Array.from({length:121},(z,I)=>f?n.section(I/120):[0,x]),M=Math.min(...S.map(([z,I])=>z-I/2)),E=Math.max(...S.map(([z,I])=>z+I/2));function L([z,I]){let[F,X]=f?n.section(Math.max(0,Math.min(1,I/g))):[0,x];return[l(F-M+(z/x-.5)*X),l(I)]}let C=[...S.map((z,I)=>L([0,g*I/120])),...S.map((z,I)=>L([x,g*I/120])).reverse()],T=["sphere","sella","spiral"].includes(v.kind),U=T?"receptor/mapa-uv":"receptor/desarrollo-interior";C.push(C[0]);let B=[[T?"UV":"CUT",C]];for(let[z,I]of Object.entries(e.layers))for(let F of I)if(Array.isArray(F)){let X=[];for(let $=1;$<F.length;$++){let[ve,ye]=F[$-1],[ge,K]=F[$],ee=Math.min(240,Math.max(1,Math.ceil(Math.hypot(ge-ve,K-ye))));for(let j=0;j<=ee;j++){let re=[ve+(ge-ve)*j/ee,ye+(K-ye)*j/ee];e.exclusion>0&&Math.abs(re[0]-x/2)<e.exclusion/2?(X.length>1&&B.push([z,X]),X=[]):X.push(L(re))}}X.length>1&&B.push([z,X])}let b=B.map(([z,I])=>'<polyline data-layer="'+z+'" stroke="'+(z==="CUT"?"#d02824":"#175791")+'" points="'+I.map(F=>F.join(",")).join(" ")+'"/>'),w=z=>ds(l(E-M),l(g),'<g fill="none" stroke-width="'+e.stroke+'">'+z+"</g>");p[U+".svg"]=w(b.join("")),p[U+"-contorno.svg"]=w(b[0]);let H=["0","SECTION","2","ENTITIES"];for(let[z,I]of B)for(let F=1;F<I.length;F++){let[X,$]=I[F-1],[ve,ye]=I[F];(X!==ve||$!==ye)&&H.push(0,"LINE",8,z,10,l(X),20,l(g-$),30,0,11,l(ve),21,l(g-ye),31,0)}p[U+".dxf"]=H.concat(0,"ENDSEC",0,"EOF","").join(`
`);let O=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let z=0;z<=12;z++){let I=0;for(let X=0;X<80;X++)I+=n.point(X/80,z/12).distanceTo(n.point((X+1)/80,z/12));let F=S[z*10][1];O.push([l(z/12),l(F),l(I),l(I-F)].join(";"))}return p["receptor/deformacion.csv"]=O.join(`
`),p}var dp={magic:"0.16.0",dial:"0.6.0",digital:"0.11.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.9.1",engine:"0.6.0",custom:"0.8.0",planar:"0.12.0",shadow:"0.4.1"};var to=n=>!["off","flat","cylinder"].includes(n),vd=(n,e,t=1)=>n.map((i,r)=>i+e[r]*t),hp=(n,e,t)=>n+(e-n)*t,pp=(n,e,t)=>Math.max(e,Math.min(t,n)),xd=n=>Math.sqrt(pp(n,30,260)/60),mp=(n,e)=>({rim:Math.max(0,e.width/2-n.length/2),clear:3.4*xd(e.o.r)+2.5});function gp(n,e){let{rim:t,clear:i}=mp(n,e),r=xd(e.o.r);return t+i+1.5+2.2*r+3.4*r+13.5}function fp(n,e){let t=r=>n[pp(r,0,n.length-1)],i=[];for(let r=0;r<n.length-1;r++)for(let s=0;s<e;s++){let o=s/e,[a,c,l,u]=[t(r-1),t(r),t(r+1),t(r+2)];i.push(c.map((d,h)=>.5*(2*c[h]+(l[h]-a[h])*o+(2*a[h]-5*c[h]+4*l[h]-u[h])*o*o+(3*c[h]-a[h]-3*l[h]+u[h])*o**3)))}return[...i,n.at(-1)]}function vp({lib:n,m:e,s:t,kit:i,rec:r}){let s=n.Manifold,o=[],a=L=>(o.push(L),L),c={mounts:[],error:"",parts:[]},{r:l,thick:u,arc:d}=r.o,h=r.width,p=r.height,v=xd(l),{rim:x,clear:g}=mp(e,r),f=(L,C,T)=>t.inverse(r.point(L/h,.5+C/p,T).toArray()),S=(L,C)=>{let T=B=>a(new s(new n.Mesh({numProp:3,vertProperties:new Float32Array(L.flat()),triVerts:new Uint32Array(B.flat())}))),U=T(C);if(U.status()!=="NoError"||Math.abs(U.volume())<1)throw Error("Geometr\xEDa del soporte no v\xE1lida");return U.volume()<0?T(C.map(B=>[B[0],B[2],B[1]])):U},M=L=>{let C=a(s.sphere(1,28)),T=L.map(([U,B,b,w])=>a(a(C.scale(w)).translate([U,B,b])));return a(s.union(T.slice(1).map((U,B)=>a(s.hull([T[B],U])))))};function E(L){let C=Math.max(24,Math.ceil(d/3)),T=12,U=(C+1)*(T+1),B=[],b=[];for(let O of[-L,u])for(let z=0;z<=C;z++)for(let I=0;I<=T;I++)B.push(t.inverse(r.point(I/T,z/C,O).toArray()));let w=(O,z,I)=>O*U+z*(T+1)+I,H=(O,z,I,F)=>b.push([O,z,I],[O,I,F]);for(let O=0;O<C;O++){for(let z=0;z<T;z++)H(w(0,O,z),w(0,O+1,z),w(0,O+1,z+1),w(0,O,z+1)),H(w(1,O,z),w(1,O,z+1),w(1,O+1,z+1),w(1,O+1,z));H(w(0,O,0),w(1,O,0),w(1,O+1,0),w(0,O+1,0)),H(w(0,O,T),w(0,O+1,T),w(1,O+1,T),w(1,O,T))}for(let O=0;O<T;O++)H(w(0,0,O),w(0,0,O+1),w(1,0,O+1),w(1,0,O)),H(w(0,C,O),w(1,C,O),w(1,C,O+1),w(0,C,O+1));return S(B,b)}try{let L=S(r.mesh.vertices.map($=>t.inverse($)),r.mesh.faces),C=S(i.parts[0].mesh.vertices.map($=>t.inverse(vd($,i.center,-1))),i.parts[0].mesh.faces),T=f(-g*.55,0,u+2.6*v),U=[-(e.length/2+x+g+1.5),-i.y-3.2],B=T[1]-U[1],b=fp([[U[0]+1,U[1]+1,0,3.7],[U[0],U[1]-4,0,4.2],[U[0]-2.2*v,U[1]+B*.42,hp(0,T[2],.42),3.2*v],[U[0]-1.2*v,U[1]+B*.78,hp(0,T[2],.78),3.5*v],[...T,4.4*v],[...f(h*.16,0,u+2*v),4.5*v]],9),w=Math.min(p*.43,l*1.35),H=$=>fp([[h*.05,0,3.9*v],[h*.3,$*w*.07,3.6*v],[h*.47,$*w*.3,3.2*v],[h*.52,$*w*.65,2.6*v],[h*.5,$*w,1.9*v]],7).map(([ve,ye,ge])=>[...f(ve,ye,u+ge*.35),ge]),z=a(s.difference([a(s.union([M(b),M(H(-1)),M(H(1))])),E(Math.min(12,l*.3)),L,C])).decompose().map(a).sort(($,ve)=>ve.volume()-$.volume())[0];if(!z||z.status()!=="NoError")throw Error("No se pudo cerrar el soporte");let I=z.getMesh(),F=[],X=[];for(let $=0;$<I.vertProperties.length;$+=I.numProp)F.push(vd(t.forward(Array.from(I.vertProperties.slice($,$+3))),i.center));for(let $=0;$<I.triVerts.length;$+=3)X.push(Array.from(I.triVerts.slice($,$+3)));c.mounts=[-1,1].map($=>vd(t.forward(f(h*.5,$*w*.9,u)),i.center)),c.parts.push({name:"16-soporte",material:"Cer\xE1mica",dir:t.forward([0,-1,0]),volume:+z.volume().toFixed(3),mesh:{vertices:F,faces:X},smooth:!0,note:"Una pieza, con asiento a medida en el portacartucho y en la espalda de la pantalla. Se pega con epoxi. Medidas ya cocidas: para porcelana, ampl\xEDa el molde seg\xFAn la contracci\xF3n de tu pasta. Tambi\xE9n vale en resina con esmalte en fr\xEDo"})}catch(L){c.error=L.message}finally{o.reverse().forEach(L=>L.delete())}return c}function xp(n){let e=new TextEncoder,t=[],i=[],r=(...a)=>{let c=new Uint8Array(a.reduce((d,h)=>d+(Array.isArray(h)?4:2),0)),l=new DataView(c.buffer),u=0;for(let d of a)Array.isArray(d)?(l.setUint32(u,d[0],!0),u+=4):(l.setUint16(u,d,!0),u+=2);return c},s=0,o=0;for(let[a,c]of Object.entries(n)){let l=e.encode(a),u=typeof c=="string"?e.encode(c):new Uint8Array(c),d=-1;for(let x of u){d^=x;for(let g=0;g<8;g++)d=d>>>1^(d&1?3988292384:0)}let h=[20,2048,0,0,33,[~d],[u.length],[u.length],l.length,0],p=r([67324752],...h),v=r([33639248],20,...h,0,0,0,[0],[s]);t.push(p,l,u),i.push(v,l),s+=p.length+l.length+u.length,o+=v.length+l.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[o],[s],0)],{type:"application/zip"})}var Ht=n=>+n.toFixed(3),mi=Math.PI/180;function gi(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function yd(n,e,t,i,r,s=0,o=!0,a=0,c=0){let l=n.Manifold,u=[],d=b=>(u.push(b),b),h=(b,w,H,O)=>d(b.translate([w,H,O])),p=(b,w,H,O,z,I)=>h(d(l.cube([O,z,I],!0)),b,w,H),v=(b,w,H=0,O=0,z=0,I=2,F=72)=>{let X=d(l.cylinder(w,b,b,F,!0));return I!==2&&(X=d(X.rotate(I===0?[0,90,0]:[-90,0,0]))),h(X,H,O,z)},x=(...b)=>d(l.difference(b)),g=(...b)=>d(l.union(b)),f=e.radius,S=e.length,M=19+f*.67+(e.reach||0),E=i+18,L=Math.max(32,f*1.54+6)+c,C=Math.min(3.2,f*.185),T=[],U=[];function B(b,w,H,O,z,I=!1){if(H.status()!=="NoError"||H.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+b);let F=I?d(H.rotate([0,0,r])):H,X=F.getMesh(),$={vertices:gi(X.vertProperties),faces:gi(X.triVerts)};return T.push({name:b,material:w,mesh:$,note:O,dir:z,volume:Ht(F.volume())}),H}try{let X=function(R,A,J,ae,xe){let me=Math.max(8,Math.ceil(J/mi)),De=[];for(let[Oe,st]of[[R,1],[A,-1]])for(let Se=0;Se<=me;Se++){let Ge=st*J*(2*Se/me-1);De.push([Oe*Math.sin(Ge),Oe*Math.cos(Ge)-e.bend])}let Fe=d(new n.CrossSection([De]));return h(d(d(Fe.extrude(xe-ae)).rotate([0,90,0])),ae,H,0)},$=function(R,A){let{inner:J,outer:ae,angle:xe}=w,me=Math.min(t,.1);return x(X(J,ae,xe,R,A),X(Math.max(.1,J-9),ae+9,e.edge-I/e.bend,M+I,M+S-I),...[0,e.separation].map(De=>X(e.bend+De-me,e.bend+De+e.thickness+me,e.edge+t/e.bend,M-t,M+S+t)))},ve=function(R,A){if(w)return $(R,A);let J=(R+A)/2,ae=A-R;return x(p(J,H+b/2,0,ae,b+2*z,2*(f+t+O)),p(M+S/2,H+b/2,0,S-2*I,b+20,2*(f-I)),...F())},ye=function(R,A){let J=R+A*(C-2)/2,ae=x(v(f+t+1,C+2,J,H,0,0),p(J,H-f-2,0,C+4,2*f+2,2*f+8)),xe=v(f+t,C+1,R+A*(C+1)/2,H,0,0);return x(ae,xe,p(R+A*(C+1)/2,H-f,0,C+1,2*f,2*f+6))},b=e.planar?e.separation+e.thickness:0,w=e.curved?hh(e,t,ys):null,H=w?-(w.lo+w.hi)/2:e.planar?-b/2:-f*.42,{wall:O,cover:z,lip:I}=ys,F=()=>[0,e.separation].map(R=>p(M+S/2,H+R+e.thickness/2,0,S+2*t,e.thickness+2*Math.min(t,.1),2*(f+t))),ge=d(l.hull([p(14,0,0,1,6,9),w?X(w.inner,w.outer,w.angle*.7,M-2.4,M-1.3):e.planar?p(M-2,0,0,1.3,b+2*z,f*1.35):p(M-1.6,0,0,1.3,Math.max(3,f*.65),f*1.35)])),K=x(g(v(5.8,11.8),p(8,0,0,13,6,9),ge,e.planar?ve(M-2.4,M+S-1.4):ye(M,1)),v(3.025,14)),ee=e.planar?null:h(d(d(l.sphere(f,64)).scale([.68,1,1])),M+S+1,H,0),j=e.planar?null:d(l.intersection([ee,p(M+S+1+f/2,H+f/2,0,f,f,2*f+2)])),re=e.planar?ve(M+S-1.4,M+S+2.4):g(ye(M+S,-1),j);B("01-portacartucho","Aluminio",K,(e.planar?(w?"Marco curvo de radio interior "+Ht(e.bend)+" mm con dos ranuras de ":"Marco con dos ranuras de ")+Ht(e.thickness+2*Math.min(t,.1))+" mm":"Cajera R"+Ht(f+t)+" \xB7 fondo 2")+" \xB7 alojamiento \xD86,05",[-1,0,0],!0),B(e.planar?"02-cierre":"02-nariz","Resina opaca",re,e.planar?"Testero del marco. Se pega cuando las dos l\xE1minas est\xE1n dentro":"Cajera R"+Ht(f+t)+" \xB7 fondo 2 \xB7 labio "+Ht(C),[2,0,0],!0);let de=x(g(p(-9,-15.9,0,9,4.2,12),p(-13,-7,0,5,17,12),v(4,27,-24.5,0,0,0),...[-1,1].map(R=>g(p(0,-7,R*7.8,12,14,3.6),v(6,3.6,0,0,R*7.8))),p(0,-15.9,0,12,4.2,19.2)),v(2.15,24),v(1.05,12,-27,0,0,2),v(1.05,12,-27,0,0,1));B("03-horquilla","Aluminio",de,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let he=x(v(3,11.7),v(2.05,14));B("04-casquillo","Bronce",he,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let _e=(R,A,J,ae)=>h(d(d(l.cylinder(J,R,A,96,!0)).rotate([-90,0,0])),0,ae+J/2,0),Te=L*.88,Ce=i-12,Ve=g(_e(Te,Te,3,-E),_e(Te,Te*.95,Ce*.49,-E+2),_e(Te*.95,10,Ce*.51+1,-E+2+Ce*.49),_e(10,8,7,-27.5),v(6,4,0,-20,0,1)),$e=x(_e(Te-3,6,Ce,-E-.1),v(6,i+1,0,-E+i/2,0,1)),G=x(Ve,$e,v(1.65,14,0,-24,0,1),v(1.65,14,0,-E+6,0,1));B("05-pedestal","Aluminio",G,"Campana \xD8"+Ht(2*Te)+" \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let xt=x(g(v(L,5,0,-E-4.5,0,1),_e(L,L-2,2,-E-2)),v(2.2,10,0,-E-3,0,1),v(4,5,0,-E-5.3,0,1));B("06-base","Lat\xF3n",xt,"\xD8"+Ht(2*L)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),B("07-apoyo","Elast\xF3mero",x(v(L-1,1,0,-E-7.5,0,1),v(5,3,0,-E-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let pt=x(v(13,.8,0,0,-10),v(2.25,2,0,0,-10));B("08-limbo","Lat\xF3n",pt,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),B("09-eje","Acero",g(v(2,25,0,0,2.1),v(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),B("10-tuerca","Acero",x(v(4.04,3.2,0,0,11.2,2,6),v(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let ht=(R,A,J)=>g(v(3.5,J,0,R+A*J/2,0,1),v(1.63,12.1,0,R-A*5.95,0,1));B("11-fijacion-superior","Acero",v(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),B("12-fijacion-inferior","Acero",ht(-E-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let we=d(v(4.075,65,0,0,0,0).rotate([0,0,s])),We=(R,A)=>d(d(v(R,A).rotate([a,0,0])).rotate([0,0,s])),Ie=x(g(d(v(9,18,0,0,0,0).rotate([0,0,s])),v(5,15,0,-10.5,0,1)),we,We(1.1,28),v(1.65,10,0,-14,0,1));B("14-cojinete-polar","Bronce",Ie,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),B("15-pasador","Acero",We(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Ht(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let R of o?[...new Set([...Array.from({length:61},(A,J)=>J-30),r])]:[]){let A=d(K.rotate([0,0,R])),J=d(l.intersection([A,de])).volume();U.push([R,Ht(J)])}return{parts:T,tests:U,B:M,H:E,y:H,angle:r,foot:L,gap:t}}finally{u.reverse().forEach(b=>b.delete())}}function bp(n){let[e,t,i]=n.forward([1,0,0]),r=Math.asin(Math.max(-1,Math.min(1,t)))/mi,s=Math.atan2(-i,e)/mi,o=d=>{let h=Math.cos(s*mi),p=Math.sin(s*mi);return[d[0]*h-d[2]*p,d[1],d[0]*p+d[2]*h]},[a,c,l]=o(n.forward([0,1,0])),u=-a*Math.sin(r*mi)+c*Math.cos(r*mi);return{lat:Ht(r),turn:s,index:Ht(Math.atan2(l,u)/mi)}}function Mp(n,e,t,i,r,s=0){let o=i.forward([-27,0,0]),a=o.map(l=>-l),c=(l,u)=>l.map((d,h)=>d+u[h]);n.center=c(t.forward([n.B+e.length/2,n.y,0]),a);for(let l of n.parts){let u=parseInt(l.name),d=u<=2?t.forward:[3,4,8,9,10].includes(u)?i.forward:null;if((u===14||u===15)&&s){let h=Math.cos(s*mi),p=Math.sin(s*mi);l.mesh.vertices=l.mesh.vertices.map(([v,x,g])=>[v*h+g*p,x,-v*p+g*h])}d&&(l.mesh.vertices=l.mesh.vertices.map(h=>c(d(h),a)),l.dir=d(l.dir))}return n.lat=r,n}function xl(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function wp(n,e,t,i,r,s,o){let a=i&&to(i.o.kind);e.reach=a?Math.max(0,gp(e,i)-19-e.radius*.67):0;let c=0,l=0,u=s(0,0),d=()=>({name:"13-receptor",material:i.o.material,mesh:{vertices:i.mesh.vertices.map(v=>v.map((x,g)=>x+u.center[g])),faces:i.mesh.faces}});if(a){let v=12-(u.center[1]+u.H+8+i.minY);v>0&&(u=s(c=Math.ceil(v),0));let x=()=>Sp(n,[...u.parts.filter(g=>/^(05|06|07|14)-/.test(g.name)),d()]).some(g=>g.includes("13-receptor"));for(let g=0;g<10&&x();g++)u=s(c+=15,l)}let h=()=>{if(i&&o)try{sb(n,e,t,u,i)}catch(v){u.mountError=v.message}};h();let p={name:"00",material:"Resina opaca",mesh:{vertices:gi(r.points).map(v=>t.forward(v).map((x,g)=>x+u.center[g])),faces:gi(r.indices)}};for(let v=0;v<16;v++){let{weight:x,X:g,Z:f}=Ep([p,...u.parts,...a?[d()]:[]]),S=u.foot-1-Math.hypot(g,f)/x;if(S>=10)break;u=s(c,l+=Math.ceil((13-S)/2.4)),h()}return u}function sb(n,e,t,i,r){if(!to(r.o.kind))return ob(n,i,r);let s=vp({lib:n,m:e,s:t,kit:i,rec:r});i.parts.push(...s.parts),i.mounts=[],i.arms=s.mounts,i.mountError=s.error}function ob(n,e,t){let i=n.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(xl(n,t.mesh)),c=s(a.translate(e.center));if(c.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let l=[.22,.78,.5,.38,.62].flatMap(h=>Array.from({length:15},(p,v)=>t.point(h,.15+.05*v,t.o.thick).toArray().map((x,g)=>x+e.center[g]))).sort((h,p)=>h[1]-p[1]),u=[],d=0;for(let[h,p,v]of l){if(p-o<12||Math.hypot(h,v)<e.foot+8||u.some(T=>Math.hypot(T[0]-h,T[1]-v)<18))continue;if(++d>24)break;let x=(T,U,B)=>s(s(i.cylinder(U,T,T,32)).rotate([-90,0,0])).translate([h,B,v]),g=s(x(2.5,p-o+10,o)),f=s(x(7,3,o)),S=s(x(1.25,10,o-1)),L=s(i.difference([s(i.union([g,f])),S,c])).decompose().map(s).find(T=>T.boundingBox().min[1]<o+.01);if(!L||L.boundingBox().max[1]>p+9.99)continue;let C=L.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:L.volume(),mesh:{vertices:gi(C.vertProperties),faces:gi(C.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Ht(h)+" Z "+Ht(v)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([h,v]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function Sp(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=xl(n,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let c=0;c<t.length-1;c++){let l=t[c],u=l.boundingBox();if(o.some((h,p)=>h>=u.max[p]-1e-5||a[p]<=u.min[p]+1e-5))continue;let d=n.Manifold.intersection([s,l]);try{if(d.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let h=d.volume();h>1e-4&&i.push([e[c].name,r.name,h.toFixed(5)].join(";"))}finally{d.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function yp(n,e,t,i){let r=(c,l)=>[Ht(13+l*Math.sin(c*mi)),Ht(13-l*Math.cos(c*mi))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',o="";function a(c,l,u){let[d,h]=r(c,12-l),[p,v]=r(c,12);if(s+='<path d="M'+d+" "+h+"L"+p+" "+v+'"/>',u!=null){let[x,g]=r(c,9.3);o+='<text x="'+x+'" y="'+g+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(n==="calendar")for(let c=1;c<=12;c++){let l=Qt(_t("date").slice(0,4)+"-"+String(c).padStart(2,"0")+"-21"),u=t==="digital"?qr(l,Math.min(330,i)):l,d=r(u,12),h=c<7?1.8:24.2,p=5+(c-1)%6*3;s+='<path d="M'+d.join(" ")+"L"+h+" "+p+'"/>',o+='<text x="'+(h-1)+'" y="'+p+'">'+c+"</text>"}else if(n==="vernier")for(let c=0;c<=10;c++)a(c*.9,c%5?1:2,c%5?null:c);else for(let c=-90;c<=90;c+=e)a(c,c%10===0?2:c%5===0?1.4:.75,c%10?null:c);return ds(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+o+"</g>")}function _p({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let d=0;d<=e.cols-i;d++){let h=e.columns.slice(d,d+i).reduce((p,v)=>p+v.cuts.length,0);h>s&&(s=h,r=d)}let o=(e.columns[r].x+e.columns[r+i-1].x)/2,a=xl(n,{vertices:gi(t.points),faces:gi(t.indices)}),c=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),l=c.translate([o,0,0]),u=n.Manifold.intersection([a,l]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let d=u.getMesh();return{first:r+1,count:i,mesh:{vertices:gi(d.vertProperties).map(([h,p,v])=>[h-o,-v,p]),faces:gi(d.triVerts)}}}finally{for(let d of[u,l,c,a])d.delete()}}var ab={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Resina blanca":1.24,"Negro de proyecci\xF3n":1.24,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2};function Ep(n){let e=0,t=0,i=0,r=[];for(let{name:s,material:o,mesh:{vertices:a,faces:c}}of n){let l=0,u=0,d=0;for(let[g,f,S]of c){let[M,E,L]=a[g],[C,T,U]=a[f],[B,b,w]=a[S],H=M*(T*w-U*b)-E*(C*w-U*B)+L*(C*b-T*B);l+=H,u+=H*(M+C+B),d+=H*(L+U+w)}if(Math.abs(l)<1e-8)throw Error("Volumen nulo \xB7 "+s);let h=ab[o]||1,p=h*Math.abs(l)/6e3,v=u/(4*l),x=d/(4*l);r.push([s,h,Ht(p),Ht(v),Ht(x)].join(";")),e+=p,t+=p*v,i+=p*x}return{weight:e,X:t,Z:i,rows:r}}function Ap(){He("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),He("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function Tp(n,e){let t;function i(){let{m:s,mesh:o,lib:a,valid:c,viewer:l}=n();if(!c)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...l.kit,parts:[...l.kit.parts]};u.tests=yd(a,s,u.gap,u.H-18,-cn("trim"),cn("lat")).tests;let d={vertices:gi(o.points).map(([L,C,T])=>n().sun.forward([L,C,T]).map((U,B)=>U+u.center[B])),faces:gi(o.indices)};u.parts.unshift({name:s.planar?"00-laminas":"00-matriz",mesh:d,volume:o.volume,material:_t("process")==="filament"?"Filamento opaco":_t("process")==="own"?"Material personalizado":"Resina opaca",note:s.planar?"Dos l\xE1minas de "+s.thickness+" mm. Corta los SVG de l\xE1minas y desliza cada una en su ranura"+(s.curved?". Se curvan al entrar":""):"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],l.receiver&&t.push({name:"13-receptor",mesh:{vertices:l.receiver.mesh.vertices.map(L=>L.map((C,T)=>C+u.center[T])),faces:l.receiver.mesh.faces},material:_t("surface"),note:"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=Sp(a,t);let h=u.tests.some(L=>L[1]>1e-4),p=s.axial-s.slot,v=d.vertices.reduce((L,C)=>Math.min(L,C[1]),1/0)+u.H+8;He("measures").textContent="Barrido terminal / horquilla \xB7 "+(h?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Ht(p)+" mm"+(p<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Ht(v)+" mm"+(v<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let{weight:x,X:g,Z:f,rows:S}=Ep(t);u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm",...S];let M=u.foot-1-Math.hypot(g,f)/x;u.balance="Masa estimada "+Ht(x)+" g \xB7 margen est\xE1tico "+Ht(M)+" mm sobre el apoyo. "+(M<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",He("measures").textContent+=" "+u.balance+(l.receiver?(u.arms?u.arms.length?" \xB7 Soporte de la pantalla en una pieza. ":" \xB7 Sin soporte para la pantalla. ":" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. ")+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let E=He("parts");E.replaceChildren();for(let L of t){let C=document.createElement("button");C.textContent=L.name+" \xB7 STL",C.onclick=()=>e("stl",Mi(L.mesh),L.name);let T=document.createElement("p");T.textContent=L.note,E.append(C,T)}return u}function r(s){try{s()}catch(o){He("measures").textContent=o.message,console.error(o)}}return He("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let o=_p(s);e("stl",Mi(o.mesh),"probeta-"+o.first+"-"+(o.first+o.count-1))}),He("inspect").onclick=()=>r(i),He("collection").onchange=()=>{let[s,o,a,c]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][He("collection").selectedIndex];He("finish").value=s,He("surface").value=o,He("sheen").value=a,He("inkColor").value=c},He("scale").onclick=()=>e("svg",yp("angular",cn("tick")),"limbo"),He("exportKit").onclick=()=>{He("files").close(),He("machine").open=!0,He("machine").scrollIntoView(),He("package").click()},He("package").onclick=()=>r(()=>{let s=i(),o=n(),a=o.viewer.receiver,c={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:dp},null,2)},l=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[d,h]of t.entries()){let p=(d===0||h.name.startsWith("02-")||m.planar&&d===1?"aditiva/":d===7?"corte/":d>=9&&d<=12?"comerciales/":h.name.startsWith("13-")?"receptor/":h.name.startsWith("15-")?"comerciales/":"cnc/")+h.name;c[p+".stl"]=Mi(h.mesh),h.mesh.faces.length<=35e3&&(c[p+".step"]=Xr(h.mesh)),l.push([h.name,1,h.material,h.note].join(";")),u.push('color("'+(d===0?"DimGray":d%2?"Goldenrod":"Silver")+'") import("'+p+'.stl");')}if(a&&!s.arms?.length){let d=(s.mounts||[]).map(([h,p])=>'<circle cx="'+Ht(h+300)+'" cy="'+Ht(p+300)+'" r="1.7"/>').join("");c["planos/anclajes.svg"]=ds(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+d+"</g>"),c["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}if(o.m.planar)for(let[d,h]of[["front","salida"],["back","entrada"]])c["laminas/"+h+".svg"]=ra(o.m,d),o.m.curved&&(c["laminas/"+h+"-curva.stl"]=Mi(ia(o.m,d)));else try{let d=_p(o);c["control/probeta.stl"]=Mi(d.mesh),c["control/probeta.txt"]="Columnas "+d.first+" a "+(d.first+d.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(d){c["control/probeta.txt"]=d.message}c["solapes.csv"]=s.clashes.join(`
`),c["ajustes.csv"]=`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,c["masas.csv"]=s.mass.join(`
`),c["equilibrio.txt"]=s.balance,c["limites-de-fabricacion.txt"]=He("buildAdvice").textContent+`
`+He("measures").textContent,c["origen.txt"]="Referencia de proporciones y principio \xF3ptico: Digital Sundial, Mojoptix, https://www.thingiverse.com/thing:1068443 \xB7 Creative Commons Attribution. Geometr\xEDa param\xE9trica nueva, cartucho, articulaci\xF3n y base propios de SunMagic.",c["bom.csv"]=l.join(`
`),c["montaje.scad"]=u.join(`
`),c["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(d=>d.join(";")).join(`
`),c["montaje.txt"]=[o.m.planar?"SUNPLANAR \xB7 MONTAJE":"SUNDIGITAL \xB7 MONTAJE","Medidas en mil\xEDmetros. Prueba cada uni\xF3n en seco antes de pegar.","",o.m.curved?"1. L\xE1minas. Corta los dos SVG en plano. La entrada es m\xE1s larga que la salida. Curva cada una con la mano, sin marcar pliegues, y desl\xEDzala por el extremo en su ranura, con la entrada en la exterior y hacia el Sol. Tambi\xE9n puedes imprimir los STL curvos de la carpeta laminas. Pega el testero 02 por los largueros, sin tocar las aberturas.":o.m.planar?"1. L\xE1minas. Desliza las dos en las ranuras del marco, con los bordes alineados y la entrada hacia el Sol. Pega el testero 02 por los largueros, sin tocar las aberturas.":"1. Cartucho. Mide el di\xE1metro impreso. El juego radial es de "+s.gap+" mm. Pega el portacartucho y la nariz por los labios, sin manchar los canales.","2. Cojinete. Repasa el alojamiento del casquillo a 6,05 mm. Pega el casquillo centrado y comprueba que el eje M4 pasa sin roce. En el cojinete debe quedar un tramo de eje sin rosca.","3. Base. Rosca el pedestal a M4 por los dos extremos. Atornilla la base desde abajo y el cojinete con un esp\xE1rrago desde arriba. Pega el apoyo al final.","4. Cabezal. Pega el limbo, centra el terminal, introduce el eje y aprieta la tuerca. El cabezal debe girar con la mano y quedarse quieto al soltarlo.","5. Giro de 90\xB0. Introduce el mu\xF1\xF3n en el cojinete y suj\xE9talo con el pasador. Para cambiar de posici\xF3n, retira el pasador, gira y vuelve a colocarlo. A\xF1ade un tope para bloquear el \xE1ngulo.",s.arms?.length?"6. Pantalla. Presenta el soporte bajo el portacartucho y apoya la pantalla en sus dos ramas, con el borde inferior junto al codo. Comprueba que las cifras caen dentro. Pega las dos uniones con epoxi y sujeta el conjunto hasta que cure.":"6. Receptor. F\xEDjalo y comprueba que el conjunto no vuelca antes de soltarlo.","","Para cambiar de programa retira la tuerca y el eje M4, y saca el cartucho completo.","","ARCHIVOS","bom.csv contiene la lista de piezas y roscas. Las roscas no tienen h\xE9lice en el s\xF3lido. La torniller\xEDa se representa por su n\xFAcleo.","inspeccion.csv recoge los choques entre terminal y horquilla seg\xFAn la inclinaci\xF3n.","Los desarrollos no compensan el plegado. Los mapas UV no son contornos de corte. Los DXF no llevan texto.","Los STEP son facetados, hasta 35 000 caras.","","Dise\xF1o sin validaci\xF3n f\xEDsica ni certificaci\xF3n de tolerancias o resistencia."].join(`
`);for(let d of["angular","calendar","vernier"])c["escalas/"+d+".svg"]=yp(d,cn("tick"),o.mode,(cn("count")-1)*o.step/2);Object.assign(c,up(a,a?gd(a,o):null,s,o.m,s.H-18)),c["planos/alzado.svg"]=lb(o.lib,t),e("zip",xp(c),"fabricacion")}),()=>{He("parts").replaceChildren(),He("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function lb(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,o=[];for(let l of e){let u=xl(n,l.mesh);try{let d=u.project();try{let h="";for(let p of d.toPolygons()){for(let[v,[x,g]]of p.entries())t=Math.min(t,x),i=Math.max(i,x),r=Math.min(r,g),s=Math.max(s,g),h+=(v?"L":"M")+Ht(x)+" "+Ht(-g);h+="Z"}o.push('<path id="p-'+l.name+'" d="'+h+'"/>')}finally{d.delete()}}finally{u.delete()}}let a=Ht(i-t),c=Ht(s-r);return ds(Math.max(110,a+16),c+26,'<g transform="translate('+Ht(8-t)+" "+Ht(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(c+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+c+" mm \xB7 1:1</text>")}var yl=Math.PI/180,Tn=(...n)=>new Z(...n),hs="Negro de proyecci\xF3n",io="Resina blanca",Dr={shadow:[9,12,13],direct:[36,41,43],table:[27,32,33],signal:[255,221,150]};function Rp(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art")||(n("receiver")==="screen"?n("marks"):""),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),engrave:n("marking")}}function _l(n,e,t){let{kind:i,r,arc:s,thick:o}=n;if(i==="off")return null;let a=i==="flat"||i==="axial",c=i==="sphere",l=i==="spiral",u=["screen","orbit","sella","petal","double"].includes(i),d=u?n.profile:null,h=s*yl,p=d?.width||e.length+6,v=Math.min(2.6,p/r),[x,g,f]=i==="cylinder"||i==="flat"?[Tn(0,1,0),Tn(-1,0,0),Tn(0,0,1)]:[Tn(...t.forward([1,0,0])),Tn(...t.forward([0,1,0])),Tn(...t.forward([0,0,1]))];g.applyAxisAngle(x,n.tilt*yl),f.applyAxisAngle(x,n.tilt*yl);let S=Tn(n.x,n.y,n.z),M=s===360&&!a&&!l,E=c?32:i==="sella"?12:1,L=a?1:Math.max(8,Math.ceil(s/3)),C=c?r*v:p,T=a?p:r*h*(l?1.2:1);function U(de){let he=d?.rows.length-1,_e=Math.floor(de*he),Te=de*he-_e,[Ce,Ve]=d?d.rows[_e].map((G,xt)=>G*(1-Te)+d.rows[Math.min(_e+1,he)][xt]*Te):[0,p],$e=i==="double"?1+.15*Math.sin(2*Math.PI*de)**2:i==="petal"?1+.12*Math.sin(Math.PI*de):1;return[Ce,Ve*$e]}function B(de,he,_e=0){let Te=(he-.5)*h,Ce=(de-.5)*v,Ve=r*(l?1+.4*he:i==="sella"?1+.12*((2*de-1)**2-Math.sin(Math.PI*he)**2):1)+_e,$e=Ve*(c?Math.cos(Ce):1),[G,xt]=U(he);return S.clone().addScaledVector(x,c?Ve*Math.sin(Ce):G+(de-.5)*xt).addScaledVector(g,a?-Ve:-$e*Math.cos(Te)).addScaledVector(f,a?(he-.5)*p:$e*Math.sin(Te))}let b=[],w=[],H=[],O=[],z=[],I=[];for(let de=0;de<2;de++)for(let he=0;he<=L;he++)for(let _e=0;_e<=E;_e++)b.push(B(_e/E,he/L,de*o).toArray()),H.push(_e/E,1-he/L);let F=(E+1)*(L+1);function X(de,he,_e,Te,Ce){de.push([he,_e,Te],[he,Te,Ce])}for(let de=0;de<L;de++)for(let he=0;he<E;he++){let _e=de*(E+1)+he,Te=_e+1,Ce=Te+E+1,Ve=Ce-1;X(O,_e,Ve,Ce,Te),X(z,_e+F,Te+F,Ce+F,Ve+F),he===0&&X(I,_e,_e+F,Ve+F,Ve),he===E-1&&X(I,Te,Ce,Ce+F,Te+F),!M&&de===0&&X(I,_e,Te,Te+F,_e+F),!M&&de===L-1&&X(I,Ve,Ve+F,Ce+F,Ce)}let $=new Map,ve=[],ye=b.map((de,he)=>{let _e=M&&he%F>=F-(E+1)?he-L*(E+1):he;return $.has(_e)||($.set(_e,ve.length),ve.push(b[_e])),$.get(_e)});for(let de of[...O,...z,...I])w.push(de.map(he=>ye[he]));let ge=new Un;ge.setAttribute("position",new un(b.flat(),3)),ge.setAttribute("uv",new un(H,2)),ge.setIndex([...O,...z,...I].flat()),ge.addGroup(0,O.length*3,0),ge.addGroup(O.length*3,z.length*3,1),ge.addGroup(3*(O.length+z.length),I.length*3,2),ge.computeVertexNormals();let K=new ai({side:Dn}),ee=new Xt(ge,[K,K,K]),j=Math.min(...b.map(de=>de[1]));function re(de,he){return new us(de,he,.001).intersectObject(ee,!1)[0]}return{point:B,section:U,width:C,height:T,minY:j,g:ge,trace:re,inner:O,vertices:b,mesh:{vertices:ve,faces:w},o:n,dispose(){ge.dispose(),K.dispose()}}}var cb=.533*yl;function Pp(n,e){let t=n*cb,i=Math.min(e.axial||1/0,e.pitch||1/0);if(!Number.isFinite(i))return{edge:t,clear:1};let r=Math.PI*t/(2*i),s=.5,o=.5;for(let a=1;a<30;a++)s*=-r*r/4/(a*(a+1)),o+=s;return{edge:t,clear:r<3.83?2*o:0}}function Cp(n,e,t,i,r){let s=Tn(...e).normalize(),o=Tn(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/i);let a=s.clone().cross(o),c=r/2-t.dot(o),l=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:d,indices:h}of n){let p=new Float32Array(d.length),v=Tn();for(let x=0;x<d.length;x+=3)v.fromArray(d,x),p[x]=v.dot(o)+c,p[x+1]=v.dot(a)+l,p[x+2]=v.dot(s);for(let x=0;x<h.length;x+=3){let g=3*h[x],f=3*h[x+1],S=3*h[x+2];p[g+1]>p[f+1]&&([g,f]=[f,g]),p[f+1]>p[S+1]&&([f,S]=[S,f]),p[g+1]>p[f+1]&&([g,f]=[f,g]);let M=p[g+1],E=p[f+1],L=p[S+1];for(let C=Math.max(0,Math.ceil(M-.5));C<Math.min(r,L-.5);C++){let T=C+.5,U=T<E?g:f,B=T<E?f:S,b=(T-M)/(L-M),w=(T-p[U+1])/(p[B+1]-p[U+1]),H=p[g]+(p[S]-p[g])*b,O=p[U]+(p[B]-p[U])*w,z=p[g+2]+(p[S+2]-p[g+2])*b,I=p[U+2]+(p[B+2]-p[U+2])*w;H>O&&([H,O]=[O,H],[z,I]=[I,z]);let F=(I-z)/(O-H);for(let X=Math.max(0,Math.ceil(H-.5));X<Math.min(r,O-.5);X++){let $=C*r+X;u[$]=Math.max(u[$],z+(X+.5-H)*F)}}}}return(d,h)=>{let p=Math.floor(d.dot(o)+c),v=Math.floor(d.dot(a)+l);return p>=0&&p<r&&v>=0&&v<r&&u[v*r+p]>d.dot(s)+h}}function _d(n,e,t){let i=n.length/2,r=n.planar?n.height/2:n.radius;if(n.curved){let o=Math.ceil(n.edge*60),a=[],c=[];for(let l=0;l<=o;l++){let u=n.edge*(2*l/o-1);for(let d of[-i,i])a.push(...Tn(...e.forward([d,n.bend*(Math.cos(u)-1),n.bend*Math.sin(u)])).add(t).toArray());l&&c.push(2*l-2,2*l-1,2*l,2*l-1,2*l+1,2*l)}return{points:new Float32Array(a),indices:c,fine:!0}}let s=[[-i,-r],[i,-r],[i,r],[-i,r]].flatMap(([o,a])=>Tn(...e.forward([o,0,a])).add(t).toArray());return{points:new Float32Array(s),indices:[0,1,2,0,2,3],fine:n.planar}}var no;function Ip(n,e,t,i,r,s,o){let a=r,c=a.getContext("2d");no??(no=document.createElement("canvas"));let l=no.width=s?a.width/2:a.width,u=no.height=s?a.height/2:a.height,d=no.getContext("2d"),h=d.createImageData(l,u),p=h.data,v=2.1*Math.max(...n.vertices.map(B=>Tn(...B).length())),x=o?.fine&&!s?2048:1024,g=Wr(t.world,s?1:7),f=new Uint8Array(l*u),S=new Uint8Array(l*u),M=Tn();if(n.coords?.length!==l*u*3){let B=n.coords=new Float32Array(l*u*3);for(let b=0;b<u;b++)for(let w=0;w<l;w++)n.point((w+.5)/l,(b+.5)/u).toArray(B,3*(b*l+w))}if(n.facing?.length!==l*u*3){let B=n.facing=new Float32Array(l*u*3),b=Tn();for(let w=0;w<u;w++)for(let H=0;H<l;H++){let O=(H+.5)/l,z=(w+.5)/u;b.copy(n.point(O,z,0)).sub(n.point(O,z,1)).normalize().toArray(B,3*(w*l+H))}}let E=Tn(...t.world).normalize();if(t.alt>0)for(let B of g){if(B[1]<=0)continue;let b=Cp(e,B,i,v,x),w=o&&Cp([o],B,i,v,x);for(let H=0;H<f.length;H++)b(M.fromArray(n.coords,3*H).add(i),v/x*1.6)||(f[H]++,w?.(M,v/x*1.6)&&S[H]++)}let L={Cer\u00E1mica:[251,247,238],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230],[io]:[250,249,245]}[n.o.material],C=n.o.material===hs,T=g.length,U=B=>Math.max(0,Math.min(1,M.fromArray(n.facing,3*B).dot(E)*1.6));for(let B=0;B<f.length;B++){if(C){let w=U(B),H=w*(f[B]-S[B])/T,O=w*(S[B]/T)**(o?.fine?.5:.8);for(let z=0;z<3;z++)p[4*B+z]=Dr.shadow[z]*Math.max(0,1-H-O)+Dr.direct[z]*H+Dr.signal[z]*O;p[4*B+3]=255;continue}let b=.17+.83*U(B)*((f[B]-S[B])/T+(S[B]/T)**(o?.fine?.5:.8));for(let w=0;w<3;w++)p[4*B+w]=L[w]*b;p[4*B+3]=255}if(d.putImageData(h,0,0),c.imageSmoothingEnabled=!0,c.drawImage(no,0,0,a.width,a.height),n.o.art&&Go(JSON.parse(n.o.art),c),n.o.engrave!=="Ninguno"){let{width:B,height:b}=a;c.fillStyle=C?"#e9d9b4":[io,"Cer\xE1mica"].includes(n.o.material)?"#26363a":"#765235";for(let w=0;w<=20;w++)c.fillRect(0,w*(b-2)/20,w%5?7:15,2);n.o.engrave==="Escala y nombre"&&(c.font="bold 14px Georgia",c.fillText("SunMagic",20,18))}}function ro(n,e,t,i=!1){let r=0,s=0,o=0,a=0,c=Tn(...t.world).normalize(),l=c.clone().negate();if(t.alt>0)for(let u of e.cells){if(!pr(e,u,t.local).open)continue;r++;let d=Tn(...t.forward([u.x,u.y||0,u.z])),h=n.trace(d,l);if(!(!h||h.face.materialIndex!==0)){if(n.trace(d,c)){o++;continue}s++,a+=1-Math.abs(h.face.normal.dot(c))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=v=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[v]+"</svg>",i=["digital","planar","shadow","ring","dial"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=v=>v==="custom"?n[v]:"Sun"+n[v],a=v=>v==="digital"?"SunClock":o(v);function c(v){try{return localStorage.getItem("solar.nav."+v)}catch{}}function l(v,x){try{localStorage.setItem("solar.nav."+v,x)}catch{}}function u(v){let x=c(v);return r.includes(x)?x:"digital"}function d(v,x){return"#"+(v==="ring"?"ring":(v==="planar"?"planar/":"")+x)}function h(){let v=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||c("last")||"digital",[x,g]=v.split("/"),f=x==="planar"||x==="lab"?"planar":x==="ring"?"ring":"digital",S=f==="planar"||g&&x==="digital"?g:x;return{family:f,mode:r.includes(S)?S:u(f)}}function p(v,x=!1,g=!1){let f=I=>document.querySelector(I),S=x?"lab":v,M=document.createElement("style");M.textContent=`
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
`,document.head.append(M);let E=document.createElement("button"),L=matchMedia("(prefers-color-scheme: light)");E.id="tone",f("#help").before(E);let C="auto";try{C=localStorage.getItem("solar.theme")||C}catch{}function T(){document.documentElement.dataset.theme=C==="auto"?L.matches?"light":"dark":C;let I=X=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+X+"</svg>";E.innerHTML=I({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[C]);let F=f("button#reset[aria-label*=Restablecer]");F&&(F.innerHTML=I('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),E.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[C]+" \xB7 Cambiar",E.setAttribute("aria-label",E.title)}E.onclick=()=>{C={auto:"light",light:"dark",dark:"auto"}[C];try{localStorage.setItem("solar.theme",C)}catch{}T()},L.addListener(T),T(),document.addEventListener("DOMContentLoaded",T),addEventListener("storage",I=>{I.key==="solar.theme"&&(C=I.newValue||"auto",T())}),f("header").id="bar",f("#brand").href="/sunmagic/",f("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",f("#help").textContent=g?"Taller":"Manual";let U=f("nav");U.id="tools",U.setAttribute("aria-label","Instrumentos");let B=f("h1");B.className=g?"guideTitle":"instrument",M.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let b=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,w={};for(let I of i){let F=w[I]=document.createElement("a");F.innerHTML=t(I)+"<span>"+o(I)+"</span>",F.onclick=X=>{X.ctrlKey||X.metaKey||X.shiftKey||X.altKey||(I==="shadow"||I==="dial")&&v!==I||(b&&I!=="ring"?(X.preventDefault(),parent.postMessage({sunFamily:I},location.origin)):!g&&F.hasAttribute("aria-current")&&X.preventDefault())},U.append(F)}let H=f("link[rel=icon]")||document.createElement("link");H.rel="icon",document.head.append(H);function O(I,F,X=""){let $=I==="ring";!g&&I!=="shadow"&&I!=="dial"&&(l("last",d(I,F).slice(1)),$||l(I,F));for(let ye of i){let ge=w[ye];ge.removeAttribute("aria-current"),ye===I&&ge.setAttribute("aria-current","page"),ge.href=ye==="dial"||ye==="shadow"?"/sunmagic/"+ye+"/":(g||$||v==="shadow"||v==="dial"?"/sunmagic/":"")+d(ye,u(ye)),b&&(ge.target="_top")}B.innerHTML="";let ve=$?"ring":F;if(g)B.innerHTML=t(ve)+"Manual \xB7 "+(I==="planar"?"SunPlanar \xB7 ":"")+a(ve);else if(I==="dial"){B.innerHTML="";let ye=document.createElement("span");ye.className="caption",ye.textContent=X,B.append(ye)}else{let ye=document.createElement("label"),ge=document.createElement("select");ye.innerHTML=t(ve),ge.id="variant",ge.setAttribute("aria-label","Modo de "+o(I));for(let ee of $?Object.keys(s):r)ge.add(new Option($?s[ee]:a(ee),ee));ge.value=F,ge.onchange=()=>{$?f('#forms [data-mode="'+ge.value+'"]')?.click():location.hash=d(I,ge.value)},ye.append(ge),B.append(ye);let K=document.createElement("span");K.className="caption",K.textContent=X,B.append(K)}H.href="data:image/svg+xml,"+encodeURIComponent(t(I).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=O,O(v==="dial"?"dial":v==="shadow"?"shadow":v==="ring"?"ring":x?"planar":"digital",v==="ring"?"movil1":v),f("#brand").href="/sunmagic/changelog.html#magic",f("#brand").title="Versiones e historial de SunMagic",g&&b&&(f("#help").href="./")}globalThis.SunIdentity={mount:p,icon:t,route:h,last:u,hash:d,label:o,program:a}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
.projectInset{padding:4px 14px 14px}#project small{display:block;margin:10px 0 0;line-height:1.5}.projectActions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.projectActions button{width:100%;min-height:42px;margin:0!important}.projectActions button:last-child{grid-column:1/-1}#projectNote{margin:10px 0 0;font-size:14px}#projectNote:empty{display:none}
html body aside details>small{display:block;margin:4px 0 12px}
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
html body nav#tools{gap:6px;padding-block:8px;background:transparent!important}
html body nav#tools a{border:1px solid var(--line);background:var(--panel);border-radius:10px;height:46px}
@media(max-width:600px){html body nav#tools{gap:4px}html body nav#tools a{height:50px}html body #bar #tone{width:36px;min-width:36px}html body #bar .actions>*:not(#tone){padding-inline:10px!important;font-size:13px!important}html body #bar .actions{gap:5px!important}}
@media(max-width:540px){body .sizer{height:25px;line-height:24px}body #stage #scene{height:clamp(240px,45dvh,460px)}}
@media(prefers-reduced-motion:no-preference){button,select{transition:box-shadow .16s,filter .16s}.menuGrid button:is(:hover,:focus-visible) svg,#helpBox svg .moving{animation:solarPulse 2.4s ease-in-out infinite alternate;transform-origin:center;transform-box:fill-box}@keyframes solarPulse{to{transform:translateX(4px) rotate(9deg)}}}
`,document.head.append(e);let t=o=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[o][1]+'"/></svg>';SunIdentity.glyph=t,SunIdentity.about=o=>n[o]?.[0]||"",SunIdentity.help=function({title:o,art:a,lead:c,rows:l=[],more:u=[],link:d}){let h=document.getElementById("helpBox"),p=(S,M)=>{let E=document.createElement(S);return M&&(E.textContent=M),E};h||(h=p("dialog"),h.id="helpBox",h.onclick=S=>{S.target===h&&h.close()},document.body.append(h));let v=p("div"),x=p("button","\xD7"),g=p("div");if(v.className="helpBar",x.type="button",x.setAttribute("aria-label","Cerrar"),x.onclick=()=>h.close(),v.append(p("h2",o),x),g.className="helpText",a){let S=p("figure");S.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+a+"</svg>",g.append(S)}for(let S of[c].flat().filter(Boolean))g.append(p("p",S));let f=S=>{let M=p("dl");for(let[E,L]of S)M.append(p("dt",E),p("dd",L));g.append(M)};l.length&&f(l);for(let S of u)g.append(p("h3",S.title),p("p",S.lead)),S.rows?.length&&f(S.rows);if(d){let S=p("a",d[0]);S.href=d[1],g.append(S)}h.setAttribute("aria-label",o),h.replaceChildren(v,g),h.showModal(),h.scrollTop=0},SunIdentity.infoButton=function(o,a){let c=document.createElement("button");return c.type="button",c.className="infoBtn",c.setAttribute("aria-label","Informaci\xF3n \xB7 "+o),c.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',c.onclick=l=>{l.preventDefault(),l.stopPropagation(),a()},c};let i="solar.open";SunIdentity.owner=function(o){if(!o||typeof o!="object")return null;if(typeof o.type=="string"&&o.type.startsWith("sundial-")){let a=o.model||"libra";return/^[a-z]+$/.test(a)?{family:"dial",mode:a,url:"/sunmagic/dial/#"+a}:null}if(o.type==="sunshadow-1"||o.state?.parts&&Array.isArray(o.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(o.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof o.mode=="string"&&o.values&&typeof o.values=="object"){let a=o.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(o.mode)?{family:a,mode:o.mode,url:"/sunmagic/"+SunIdentity.hash(a,o.mode)}:null}return null},SunIdentity.project=function({panel:o,here:a,save:c,open:l,restore:u,inset:d=!1}){let h=(U,B,b)=>{let w=document.createElement(U);return B&&!document.getElementById(B)&&(w.id=B),b&&(w.textContent=b),w},p=h("summary","","Proyecto"),v=h("div"),x=h("p","projectNote"),g=h("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),f=h("button","save","Guardar archivo"),S=h("button","open","Abrir archivo"),M=h("button","","Restaurar modelo"),E=h("input","load");for(let U of[f,S,M])U.type="button";v.className="projectActions",x.setAttribute("role","status"),E.type="file",E.accept=".json,application/json",E.hidden=!0,E.setAttribute("aria-label","Archivo de proyecto");let L=h("div");L.className=d?"projectInset":"",v.append(f,S,M),L.append(v,E,x,g),o.append(p,L);let C=U=>x.textContent=U;p.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),f.onclick=()=>{try{let U=a(),B=c(),b=document.createElement("a"),w=new Date,H=O=>String(O).padStart(2,"0");b.href=URL.createObjectURL(new Blob([JSON.stringify(B,null,1)],{type:"application/json"})),b.download="sun"+U.family+(U.mode===U.family?"":"-"+U.mode)+"-"+w.getFullYear()+H(w.getMonth()+1)+H(w.getDate())+".json",b.click(),setTimeout(()=>URL.revokeObjectURL(b.href),3e4),C("Proyecto guardado en "+b.download+".")}catch(U){C("No se pudo guardar el proyecto."),console.error(U)}},S.onclick=()=>E.click(),M.onclick=()=>{u(),C("Modelo restaurado.")};async function T(U){try{await l(U),C("Proyecto abierto.")}catch(B){C("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(B)}}return E.onchange=async()=>{let U=E.files[0];if(U)try{if(U.size>3e7)throw Error("tama\xF1o");let B=JSON.parse(await U.text()),b=SunIdentity.owner(B),w=a();if(!b)throw Error("tipo");if(b.family===w.family&&(b.mode===w.mode||!["digital","planar"].includes(b.family)))return await T(B);try{sessionStorage.setItem(i,JSON.stringify(B))}catch{return C("Este proyecto es de Sun"+b.family[0].toUpperCase()+b.family.slice(1)+". \xC1brelo desde ese taller.")}let H=window.top,O=new URL(b.url,location.origin).pathname===H.location.pathname;H.location.href=b.url,O&&H.location.reload()}catch(B){C("El archivo no es un proyecto de SunMagic."),console.warn(B)}finally{E.value=""}},{say:C,resume(){let U;try{U=JSON.parse(sessionStorage.getItem(i))}catch{}let B=SunIdentity.owner(U),b=a();return!B||B.family!==b.family||["digital","planar"].includes(B.family)&&B.mode!==b.mode?!1:(sessionStorage.removeItem(i),o.open=!0,T(U),!0)}}},SunIdentity.chooser=function(o,a,c){let l=document.createElement("dialog");l.className="modeMenu",l.setAttribute("aria-label",o);let u=document.createElement("div"),d=document.createElement("strong"),h=document.createElement("button"),p=document.createElement("div");return u.className="menuBar",d.textContent=o,h.type="button",h.textContent="\xD7",h.setAttribute("aria-label","Cerrar"),h.onclick=()=>l.close(),u.append(d,h),p.className="menuGrid",l.append(u,p),document.body.append(l),l.onclick=v=>{v.target===l&&l.close()},l.fill=v=>{p.replaceChildren();for(let x of a()){let g=document.createElement("button"),f=document.createElement("span"),S=document.createElement("strong"),M=document.createElement("small"),E=document.createElement("i");g.type="button",g.dataset.model=x.key,E.innerHTML=t(x.key),S.textContent=x.name,M.textContent=x.text||n[x.key][0],f.append(S,M),g.append(E,f),g.setAttribute("aria-pressed",String(x.key===v)),g.onclick=()=>{l.close(),x.key!==v&&c(x.key)},p.append(g)}},l.show_=v=>{l.fill(v),l.showModal(),l.querySelector("[aria-pressed=true]")?.focus()},l},SunIdentity.face=(o,a,c)=>{o.innerHTML=t(a)+'<span></span><em aria-hidden="true">\u25BE</em>',o.children[1].textContent=c};function r(o){let a=document.createElement("button");a.type="button",a.className="modeOpen",a.setAttribute("aria-haspopup","dialog");let c=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",l=SunIdentity.chooser(c+" \xB7 Elige modalidad",()=>[...o.options].map(h=>({key:h.value,name:h.text})),h=>{o.value=h,o.dispatchEvent(new Event("change",{bubbles:!0}))});o.after(a),o.classList.add("enhanced"),o.tabIndex=-1,o.setAttribute("aria-hidden","true");function u(){let h=o.selectedOptions[0];!h||!n[h.value]||(SunIdentity.face(a,h.value,h.text),a.setAttribute("aria-label","Modo \xB7 "+h.text))}o.addEventListener("change",()=>queueMicrotask(u)),o.syncMenu=u,u(),a.onclick=h=>{h.preventDefault(),l.show_(o.value)};let d=new MutationObserver(()=>{o.isConnected||(l.remove(),d.disconnect())});d.observe(o.closest("h1")||o.parentNode,{childList:!0,subtree:!0})}function s(){for(let o of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))o.options.length&&[...o.options].every(a=>n[a.value])&&r(o)}addEventListener("DOMContentLoaded",()=>{s(),new MutationObserver(s).observe(document.body,{childList:!0,subtree:!0})})})();var Zt=n=>document.getElementById(n),bd=()=>Rp(n=>Zt(n).value);function Lp({receptor:n,height:e,check:t},i,r){Zt("scene").hidden=i,Zt("unfold").hidden=!i,Zt("surfaceInfo").hidden=!n,Zt("controls").hidden=Zt("flat").hidden=Zt("wallFormats").hidden=!n,Zt("shadow").hidden=!!n,Zt("aperture").closest("label").hidden=["axial","flat","screen"].includes(n?.o.kind);let s=n?.o.kind==="screen";for(let o of["radius","tilt","rx","ry","rz"])Zt(o).closest("label").hidden=s;if(Zt("screenSize").closest("label").hidden=!s,Zt("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?" La elevaci\xF3n extra se suma a la holgura autom\xE1tica.":" Elige la geometr\xEDa del receptor."),!!n){if(r&&to(n.o.kind)&&n.o.kind!=="axial"){let{edge:o,clear:a}=Pp(n.o.r,r);Zt("wallInfo").textContent+=" Los bordes se difuminan "+o.toFixed(1).replace(".",",")+" mm."+(a<.35?" Las cifras no se leer\xE1n bien. Reduce el di\xE1metro de la pantalla.":a<.6?" Las cifras pierden contraste. Con una pantalla menor se leen mejor.":""),Zt("wallInfo").classList.toggle("warn",a<.6)}else Zt("wallInfo").classList.remove("warn");Zt("mounts").options[0].text=to(n.o.kind)?document.body.dataset.family==="planar"?"Unida a las l\xE1minas":"Unida al gnomon":"Dos pies atornillados",Zt("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",Zt("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 ")}}function Dp({refresh:n,save:e,viewer:t,get:i,stop:r}){Zt("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),c=o.width,l=o.height,u=o.o.engrave==="Ninguno"?"":Array.from({length:21},(h,p)=>'<path d="M0 '+p*l/20+"h"+(p%5?7:15)*c/512+'"/>').join(""),d='<svg xmlns="http://www.w3.org/2000/svg" width="'+c+'mm" height="'+l+'mm" viewBox="0 0 '+c+" "+l+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+c+'" height="'+l+'"/>'+u+"</g>"+(o.o.engrave==="Escala y nombre"?'<text x="'+20*c/512+'" y="'+18*l/512+'" font-size="'+14*l/512+'">SunMagic</text>':"")+"</svg>";e(a,a==="svg"?d:a==="step"?Xr(o.mesh):Mi(o.mesh),"receptor")},Zt("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:c}=i();if(!s)return;r();let l,u=Zt("searchResult");Zt("searchWall").disabled=!0;try{let d=o.filter((h,p)=>p%Math.ceil(o.length/7)===0);for(let h of["coax","cylinder","sphere","spiral","flat"])for(let p of[1.6,2.1,2.7].map(v=>Math.ceil(v*s.radius))){let v={...bd(),kind:h,r:p,arc:h==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(p<10||p>180)continue;let x=_l(v,s,a(o[0])),g=0,f=0,S=0;for(let M of d){let E=ro(x,s,a(M));f+=E.hits,S+=E.open,g+=(E.hits*(1-.35*E.stretch)-E.blocked)/(E.open||1)}if(g=g/d.length-8e-4*(2*p+Math.max(0,-x.minY)),x.dispose(),S&&f&&(!l||l.score<g)&&(l={o:v,score:g,hits:f,total:S}),u.textContent="Comparando "+h+" \xB7 "+p+" mm\u2026",await new Promise(M=>setTimeout(M,0)),c!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!l){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}Zt("receiver").value=l.o.kind,Zt("radius").value=l.o.r,Zt("aperture").value=l.o.arc;for(let h of["rx","ry","rz","tilt"])Zt(h).value=0;n(),u.textContent=l.hits+"/"+l.total+" rayos sobre "+d.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{Zt("searchWall").disabled=!1}}}async function ub(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:y}=await import("node:module");var o=y(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function y(V,Y,fe=(Pe=>Pe)){if(Y)for(let Pe of Y)V.push_back(fe(Pe));return V}function _(V=0){return typeof V!="object"&&(V={segments:V}),{...t._DefaultCircularQuality(),...V}}t.segmentsFor=function(V,Y){return t._SegmentsFor(_(Y),V)},t.forDivisions=function(V,Y){return t._ForDivisions(V,Y)};function P(V,Y=(fe=>fe)){let fe=[],Pe=V.size();for(let ke=0;ke<Pe;ke++)fe.push(Y(V.get(ke)));return fe}function N(V,Y,fe){let Pe={failed:!1,failure:void 0},ke=Hd(V(Pe),Y),rt;try{rt=fe(ke)}finally{Gd(ke)}if(Pe.failed)throw rt.delete(),Pe.failure;return rt}function W(V){return V._IsEmpty()?V.status():"NoError"}function te(V){let Y=W(V);if(Y!=="NoError")throw new t.ManifoldError(Y)}function se(V){for(let Y of V){let fe=W(Y);if(fe!=="NoError"){for(let Pe of V)Pe.delete();throw new t.ManifoldError(fe)}}return V}function ne(V){return se([V])[0]}function pe(V){return typeof V?.[0]=="number"||typeof V?.x=="number"}function Ee(V){let Y=Array.isArray(V)?V:[...V];if(Y.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};pe(Y[0])&&(Y=[Y]);let fe=Y.length,Pe=0,ke=Y!==V;for(let an=0;an<fe;an++){let ti=Y[an];Array.isArray(ti)||(ke||(Y=Y.slice(),ke=!0),ti=[...ti],Y[an]=ti),Pe+=ti.length}let rt=new Float64Array(Pe*2),Vt=new Uint32Array(fe+1),Mt=0,Jt=0;for(let an=0;an<fe;an++){let ti=Y[an],tn=ti.length;for(let ho=0;ho<tn;ho++){let fo=ti[ho];Array.isArray(fo)?(rt[Mt++]=fo[0],rt[Mt++]=fo[1]):(rt[Mt++]=fo.x,rt[Mt++]=fo.y)}Jt+=tn,Vt[an+1]=Jt}return{points:rt,offsets:Vt}}function Re(V){return V[0]instanceof Array?{x:V[0][0],y:V[0][1]}:typeof V[0]=="number"?{x:V[0],y:V[1]??0}:V[0]}function Le(V){return V[0]instanceof Array?{x:V[0][0],y:V[0][1],z:V[0][2]}:typeof V[0]=="number"?{x:V[0],y:V[1]??0,z:V[2]??0}:V[0]}function Ye(V){if(V==="Square")return 0;if(V==="Round")return 1;if(V==="Miter")return 2;if(V==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ke(V,Y){if(V.length!==Y)throw new TypeError(`Expected matrix with ${Y} elements`)}let nt=t.CrossSection;function ct(V,Y){if(V instanceof nt)return Y(V);let fe=new t.CrossSection(V);try{return Y(fe)}finally{fe.delete()}}t.CrossSection.prototype.translate=function(...V){return this._Translate(Re(V))},t.CrossSection.prototype.scale=function(V){return typeof V=="number"?this._Scale({x:V,y:V}):this._Scale(Re([V]))},t.CrossSection.prototype.transform=function(V){return Ke(V,9),this._Transform(V)},t.CrossSection.prototype.mirror=function(V){return this._Mirror(Re([V]))},t.CrossSection.prototype.warp=function(V){return N(Y=>function(fe){if(!Y.failed)try{let Pe=We(fe,"double"),ke=We(fe+8,"double"),rt=[Pe,ke];V(rt),R(fe,rt[0],"double"),R(fe+8,rt[1],"double")}catch(Pe){Y.failed=!0,Y.failure=Pe}},"vi",Y=>this._Warp(Y))},t.CrossSection.prototype.warpBatch=function(V){return N(Y=>function(fe,Pe){if(!Y.failed)try{let ke=t.HEAPF64??I;if(!ke)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let rt=new Float64Array(ke.buffer,fe,Pe*2).slice();V(rt,Pe);let Vt=t.HEAPF64??I;new Float64Array(Vt.buffer,fe,Pe*2).set(rt)}catch(ke){Y.failed=!0,Y.failure=ke}},"vii",Y=>this._WarpBatch(Y))},t.CrossSection.prototype.decompose=function(){let V=this._Decompose(),Y=P(V);return V.delete(),Y},t.CrossSection.prototype.bounds=function(){let V=this._Bounds();return{min:["x","y"].map(Y=>V.min[Y]),max:["x","y"].map(Y=>V.max[Y])}},t.CrossSection.prototype.windingNumber=function(V){let Y=new t.Vector_vec2;for(let ke of V)Y.push_back(Re([ke]));let fe=this._WindingNumber(Y);Y.delete();let Pe=P(fe);return fe.delete(),Pe},t.CrossSection.prototype.offset=function(V,Y="Round",fe=2,Pe=0){return this._Offset(V,Ye(Y),fe,_(Pe))},t.CrossSection.prototype.simplify=function(V=0){return this._Simplify(V)},t.CrossSection.prototype.extrude=function(V,Y=0,fe=0,Pe=[1,1],ke=!1){typeof Pe=="number"&&(Pe=[Pe,Pe]),Pe=Re([Pe]);let rt=this._ToPolygons(),Vt=t._Extrude(rt,V,Y,fe,Pe);rt.delete();let Mt=ne(Vt);if(!ke)return Mt;let Jt=Mt._Translate({x:0,y:0,z:-V/2});return Mt.delete(),Jt},t.CrossSection.prototype.revolve=function(V=0,Y=360){let fe=this._ToPolygons(),Pe=t._Revolve(fe,_(V),Y);return fe.delete(),ne(Pe)},t.CrossSection.prototype.add=function(V){return ct(V,Y=>this._add(Y))},t.CrossSection.prototype.subtract=function(V){return ct(V,Y=>this._subtract(Y))},t.CrossSection.prototype.intersect=function(V){return ct(V,Y=>this._intersect(Y))},t.CrossSection.prototype.toPolygons=function(){let{points:V,offsets:Y}=this._ToPolygonsPacked(),fe=Y.length-1,Pe=new Array(fe);for(let ke=0;ke<fe;ke++){let rt=Y[ke],Vt=Y[ke+1],Mt=new Array(Vt-rt);for(let Jt=rt,an=0;Jt<Vt;Jt++,an++)Mt[an]=[V[Jt*2],V[Jt*2+1]];Pe[ke]=Mt}return Pe},t.Manifold.prototype.warp=function(V){let Y=N(fe=>function(Pe){if(!fe.failed)try{let ke=We(Pe,"double"),rt=We(Pe+8,"double"),Vt=We(Pe+16,"double"),Mt=[ke,rt,Vt];V(Mt),R(Pe,Mt[0],"double"),R(Pe+8,Mt[1],"double"),R(Pe+16,Mt[2],"double")}catch(ke){fe.failed=!0,fe.failure=ke}},"vi",fe=>this._Warp(fe));return ne(Y)},t.Manifold.prototype.warpBatch=function(V){let Y=N(fe=>function(Pe,ke){if(!fe.failed)try{let rt=t.HEAPF64??I;if(!rt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Vt=new Float64Array(rt.buffer,Pe,ke*3).slice();V(Vt,ke);let Mt=t.HEAPF64??I;new Float64Array(Mt.buffer,Pe,ke*3).set(Vt)}catch(rt){fe.failed=!0,fe.failure=rt}},"vii",fe=>this._WarpBatch(fe));return ne(Y)};for(let V of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let Y=t.Manifold.prototype["_"+V[0].toUpperCase()+V.slice(1)];t.Manifold.prototype[V]=function(...fe){return ne(Y.apply(this,fe))}}t.Manifold.prototype.asOriginal=function(V=-1){return ne(this._AsOriginal(V))};for(let V of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let Y=t.Manifold.prototype["_"+V[0].toUpperCase()+V.slice(1)];t.Manifold.prototype[V]=function(...fe){return te(this),Y.apply(this,fe)}}t.Manifold.prototype.getPrecision=function(){let V=this._GetPrecision();return te(this),V},t.Manifold.prototype.minGap=function(V,Y){return te(this),te(V),this._MinGap(V,Y)},t.Manifold.prototype.calculateNormals=function(V=52.5){return ne(this._CalculateNormals(V))},t.Manifold.prototype.smoothByNormals=function(){return ne(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(V,Y){let fe=this._NumProp(),Pe=N(ke=>function(rt,Vt,Mt){if(!ke.failed)try{let Jt=[];for(let tn=0;tn<V;++tn)Jt[tn]=We(rt+8*tn,"double");let an=[];for(let tn=0;tn<3;++tn)an[tn]=We(Vt+8*tn,"double");let ti=[];for(let tn=0;tn<fe;++tn)ti[tn]=We(Mt+8*tn,"double");Y(Jt,an,ti);for(let tn=0;tn<V;++tn)R(rt+8*tn,Jt[tn],"double")}catch(Jt){ke.failed=!0,ke.failure=Jt}},"viii",ke=>this._SetProperties(V,ke));return ne(Pe)},t.Manifold.prototype.translate=function(...V){return this._Translate(Le(V))},t.Manifold.prototype.rotate=function(V,Y,fe){return Array.isArray(V)?this._Rotate(...V):this._Rotate(V,Y??0,fe??0)},t.Manifold.prototype.scale=function(V){return typeof V=="number"?this._Scale({x:V,y:V,z:V}):this._Scale(Le([V]))},t.Manifold.prototype.transform=function(V){return Ke(V,16),this._Transform(V)},t.Manifold.prototype.mirror=function(V){return this._Mirror(Le([V]))},t.Manifold.prototype.trimByPlane=function(V,Y=0){return this._TrimByPlane(Le([V]),Y)},t.Manifold.prototype.slice=function(V=0){te(this);let Y=this._Slice(V),fe=new nt(Y);return Y.delete(),fe},t.Manifold.prototype.project=function(){te(this);let V=this._Project(),Y=new nt(V);return V.delete(),Y},t.Manifold.prototype.windingNumber=function(V){te(this);let Y=new t.Vector_vec3;for(let ke of V)Y.push_back(Le([ke]));let fe=this._WindingNumber(Y);Y.delete();let Pe=P(fe);return fe.delete(),Pe},t.Manifold.prototype.rayCast=function(V,Y){te(this);let fe=this._RayCast(Le([V]),Le([Y])),Pe=P(fe,ke=>({originalID:ke.originalID,faceID:ke.faceID,distance:ke.distance,position:["x","y","z"].map(rt=>ke.position[rt]),normal:["x","y","z"].map(rt=>ke.normal[rt]),crossing:ke.crossing}));return fe.delete(),Pe},t.Manifold.prototype.split=function(V){let Y=this._Split(V),fe=P(Y);return Y.delete(),se(fe)},t.Manifold.prototype.splitByPlane=function(V,Y=0){let fe=this._SplitByPlane(Le([V]),Y),Pe=P(fe);return fe.delete(),se(Pe)},t.Manifold.prototype.decompose=function(){let V=this._Decompose(),Y=P(V);return V.delete(),se(Y)},t.Manifold.prototype.boundingBox=function(){te(this);let V=this._boundingBox();return{min:["x","y","z"].map(Y=>V.min[Y]),max:["x","y","z"].map(Y=>V.max[Y])}},t.Manifold.prototype.simplify=function(V=0){return ne(this._Simplify(V))};class mt{constructor(Y,{numProp:fe=3,triVerts:Pe=new Uint32Array,vertProperties:ke=new Y,mergeFromVert:rt=new Uint32Array,mergeToVert:Vt=new Uint32Array,runIndex:Mt=new Uint32Array,runOriginalID:Jt=new Uint32Array,faceID:an=new Uint32Array,halfedgeTangent:ti=new Y,runTransform:tn=new Y,runFlags:ho=new Uint8Array}={}){this.numProp=fe,this.triVerts=Pe,this.vertProperties=ke,this.mergeFromVert=rt,this.mergeToVert=Vt,this.runIndex=Mt,this.runOriginalID=Jt,this.faceID=an,this.halfedgeTangent=ti,this.runTransform=tn,this.runFlags=ho}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(Y){return this.triVerts.subarray(3*Y,3*(Y+1))}position(Y){return this.vertProperties.subarray(this.numProp*Y,this.numProp*Y+3)}extras(Y){return this.vertProperties.subarray(this.numProp*Y+3,this.numProp*(Y+1))}tangent(Y){return this.halfedgeTangent.subarray(4*Y,4*(Y+1))}transform(Y){let fe=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(Y>=0&&12*(Y+1)<=(this.runTransform?.length??0)))return fe;for(let Pe of[0,1,2,3])for(let ke of[0,1,2])fe[4*Pe+ke]=this.runTransform[12*Y+3*Pe+ke];return fe}backside(Y){return this.runFlags!=null&&Y<this.runFlags.length&&(this.runFlags[Y]&1)!==0}hasNormals(Y){return this.runFlags!=null&&Y<this.runFlags.length&&(this.runFlags[Y]&2)!==0}}class bt extends mt{constructor(Y){super(Float32Array,Y)}merge(Y=0){return new bt(t._Merge(this,Y))}}class Gt extends mt{constructor(Y){super(Float64Array,Y)}merge(Y=0){return new Gt(t._Merge64(this,Y))}}let Wt=Symbol.for("manifold-3d.Mesh64");Gt.prototype[Wt]=!0,t.Mesh=bt,t.Mesh64=Gt,t.Manifold.prototype.getMesh=function(){return te(this),new bt(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return te(this),new Gt(this._GetMesh64JS())},t.ManifoldError=function(Y,...fe){let Pe=t._ErrorMessage(t.status[Y]?.value??-1),ke=Error.apply(this,[Pe,...fe]);ke.name=this.name="ManifoldError",this.message=ke.message,this.stack=ke.stack,this.code=Y},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(V){let{points:Y,offsets:fe}=Ee(V);return t._OfPolygonsPacked(Y,fe)},t.CrossSection.evenOdd=function(V){let{points:Y,offsets:fe}=Ee(V);return t._EvenOdd(Y,fe)},t.CrossSection.nonZero=function(V){let{points:Y,offsets:fe}=Ee(V);return t._NonZero(Y,fe)},t.CrossSection.square=function(...V){let Y;V.length==0?Y={x:1,y:1}:typeof V[0]=="number"?Y={x:V[0],y:V[0]}:Y=Re(V);let fe=V[1]||!1;return t._Square(Y,fe)},t.CrossSection.circle=function(V,Y=0){return t._Circle(V,_(Y))};function En(V){return function(...Y){Y.length==1&&(Y=Y[0]);let fe=new t.Vector_crossSection;for(let ke of Y)ct(ke,rt=>fe.push_back(rt));let Pe=t["_crossSection"+V](fe);return fe.delete(),Pe}}t.CrossSection.union=En("UnionN"),t.CrossSection.difference=En("DifferenceN"),t.CrossSection.intersection=En("IntersectionN");function _n(V,Y){y(V,Y,fe=>fe instanceof Array?{x:fe[0],y:fe[1]}:fe)}t.CrossSection.hull=function(...V){V.length==1&&(V=V[0]);let Y=new t.Vector_vec2;for(let Pe of V)if(Pe instanceof nt)t._crossSectionCollectVertices(Y,Pe);else if(pe(Pe))_n(Y,[Pe]);else{let ke=pe(Pe[0])?[Pe]:Pe;for(let rt of ke)_n(Y,rt)}let fe=t._crossSectionHullPoints(Y);return Y.delete(),fe},t.CrossSection.prototype=Object.create(nt.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>V=>V instanceof nt});let In=t.Manifold;t.Manifold=function(V){return ne(V?.[Wt]?t._FromMesh64(V):t._FromMesh(V))},t.Manifold.tetrahedron=function(){return ne(t._Tetrahedron())},t.Manifold.cube=function(...V){let Y;V.length==0?Y={x:1,y:1,z:1}:typeof V[0]=="number"?Y={x:V[0],y:V[0],z:V[0]}:Y=Le(V);let fe=V[1]||!1;return ne(t._Cube(Y,fe))},t.Manifold.cylinder=function(V,Y,fe=-1,Pe=0,ke=!1){return ne(t._Cylinder(V,Y,fe,_(Pe),ke))},t.Manifold.sphere=function(V,Y=0){return ne(t._Sphere(V,_(Y)))},t.Manifold.extrude=function(V,Y,fe=0,Pe=0,ke=[1,1],rt=!1){return ct(V,Vt=>Vt.extrude(Y,fe,Pe,ke,rt))},t.Manifold.revolve=function(V,Y=0,fe=360){return ct(V,Pe=>Pe.revolve(Y,fe))},t.Manifold.reserveIDs=function(V){return t._ReserveIDs(V)};function Ln(V){return function(...Y){Y.length==1&&(Y=Y[0]);let fe=new t.Vector_manifold;for(let ke of Y)fe.push_back(ke);let Pe=t["_manifold"+V+"N"](fe);return fe.delete(),Pe}}t.Manifold.union=Ln("Union"),t.Manifold.difference=Ln("Difference"),t.Manifold.intersection=Ln("Intersection");function Zn(V,Y,fe){return N(Pe=>function(ke){if(Pe.failed)return Y-1;try{let rt=We(ke,"double"),Vt=We(ke+8,"double"),Mt=We(ke+16,"double");return V([rt,Vt,Mt])}catch(rt){return Pe.failed=!0,Pe.failure=rt,Y-1}},"di",fe)}t.Manifold.levelSet=function(V,Y,fe,Pe=0,ke=-1){let rt={min:{x:Y.min[0],y:Y.min[1],z:Y.min[2]},max:{x:Y.max[0],y:Y.max[1],z:Y.max[2]}};return ne(Zn(V,Pe,Vt=>t._LevelSet(Vt,rt,fe,Pe,ke)))},t.ExecutionContext.prototype.fromMesh=function(V){return ne(V?.[Wt]?this._FromMesh64(V):this._FromMesh(V))},t.ExecutionContext.prototype.levelSet=function(V,Y,fe,Pe=0,ke=-1){let rt={min:{x:Y.min[0],y:Y.min[1],z:Y.min[2]},max:{x:Y.max[0],y:Y.max[1],z:Y.max[2]}};return ne(Zn(V,Pe,Vt=>this._LevelSet(Vt,rt,fe,Pe,ke)))};function ei(V,Y){y(V,Y,fe=>fe instanceof Array?{x:fe[0],y:fe[1],z:fe[2]}:fe)}t.Manifold.hull=function(...V){V.length==1&&(V=V[0]);let Y=[],fe=new t.Vector_vec3;for(let Mt of V)Mt instanceof In?Y.push(Mt):pe(Mt)?ei(fe,[Mt]):ei(fe,Mt);if(fe.size()==0){let Mt=new t.Vector_manifold;y(Mt,Y),fe.delete();let Jt=t._manifoldHull(Mt);return Mt.delete(),ne(Jt)}let Pe=1/0;for(let Mt of Y){let Jt=W(Mt);if(Jt!=="NoError")throw fe.delete(),new t.ManifoldError(Jt);t._manifoldCollectVertices(fe,Mt),Mt._IsEmpty()||(Pe=Math.min(Pe,Mt._GetPrecision()))}let ke=t._manifoldHullPoints(fe);if(fe.delete(),!isFinite(Pe)||Pe==ke._GetPrecision())return ne(ke);let rt=ke._WithPrecision(Pe);ke.delete();let Vt=rt._Hull();return rt.delete(),ne(Vt)},t.Manifold.prototype=Object.create(In.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>V=>V instanceof In}),t.triangulate=function(V,Y=-1,fe=!0){let{points:Pe,offsets:ke}=Ee(V),rt=t._Triangulate(Pe,ke,Y,fe),Vt=rt.length/3,Mt=new Array(Vt);for(let Jt=0,an=0;Jt<Vt;Jt++,an+=3)Mt[Jt]=[rt[an],rt[an+1],rt[an+2]];return Mt},t.version=function(){let V=t._Version();return[V[0],V[1],V[2]]}};var c=[],l="./this.program",u=(y,_)=>{throw _},d=document.currentScript.src,h="";function p(y){return t.locateFile?t.locateFile(y,h):h+y}var v,x;if(s){var g=o("node:fs");d.startsWith("file:")&&(h=o("node:path").dirname(o("node:url").fileURLToPath(d))+"/"),x=y=>{y=L(y)?new URL(y):y;var _=g.readFileSync(y);return _},v=async(y,_=!0)=>{y=L(y)?new URL(y):y;var P=g.readFileSync(y,_?void 0:"utf8");return P},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),u=(y,_)=>{throw process.exitCode=y,_}}else if(i||r){try{h=new URL(".",d).href}catch{}r&&(x=y=>{var _=new XMLHttpRequest;return _.open("GET",y,!1),_.responseType="arraybuffer",_.send(null),new Uint8Array(_.response)}),v=async y=>{if(L(y))return new Promise((P,N)=>{var W=new XMLHttpRequest;W.open("GET",y,!0),W.responseType="arraybuffer",W.onload=()=>{if(W.status==200||W.status==0&&W.response){P(W.response);return}N(W.status)},W.onerror=N,W.send(null)});var _=await fetch(y,{credentials:"same-origin"});if(_.ok)return _.arrayBuffer();throw new Error(_.status+" : "+_.url)}}var f=console.log.bind(console),S=console.error.bind(console),M,E=!1,L=y=>y.startsWith("file://"),C,T,U,B,b,w,H,O,z,I,F,X,$=!1;function ve(){var y=Ko.buffer;U=new Int8Array(y),b=new Int16Array(y),B=new Uint8Array(y),w=new Uint16Array(y),H=new Int32Array(y),O=new Uint32Array(y),z=new Float32Array(y),I=new Float64Array(y),F=new BigInt64Array(y),X=new BigUint64Array(y)}function ye(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)we(t.preRun.shift());G(ht)}function ge(){$=!0,Vr.K()}function K(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)pt(t.postRun.shift());G(xt)}function ee(y){t.onAbort?.(y),y="Aborted("+y+")",S(y),E=!0,y+=". Build with -sASSERTIONS for more info.";var _=new WebAssembly.RuntimeError(y);throw T?.(_),_}var j;function re(){return t.locateFile?p("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function de(y){if(y==j&&M)return new Uint8Array(M);if(x)return x(y);throw"both async and sync fetching of the wasm failed"}async function he(y){if(!M)try{var _=await v(y);return new Uint8Array(_)}catch{}return de(y)}async function _e(y,_){try{var P=await he(y),N=await WebAssembly.instantiate(P,_);return N}catch(W){S(`failed to asynchronously prepare wasm: ${W}`),ee(W)}}async function Te(y,_,P){if(!y&&!L(_)&&!s)try{var N=fetch(_,{credentials:"same-origin"}),W=await WebAssembly.instantiateStreaming(N,P);return W}catch(te){S(`wasm streaming compile failed: ${te}`),S("falling back to ArrayBuffer instantiation")}return _e(_,P)}function Ce(){var y={a:Qm};return y}async function Ve(){function y(te,se){return Vr=te.exports,Vr=eg(Vr),Km(Vr),ve(),Vr}function _(te){return y(te.instance)}var P=Ce();if(t.instantiateWasm)return new Promise((te,se)=>{t.instantiateWasm(P,(ne,pe)=>{te(y(ne,pe))})});j??(j=re());var N=await Te(M,j,P),W=_(N);return W}class $e{constructor(_){Xd(this,"name","ExitStatus");this.message=`Program terminated with exit(${_})`,this.status=_}}var G=y=>{for(;y.length>0;)y.shift()(t)},xt=[],pt=y=>xt.push(y),ht=[],we=y=>ht.push(y);function We(y,_="i8"){switch(_.endsWith("*")&&(_="*"),_){case"i1":return U[y>>>0];case"i8":return U[y>>>0];case"i16":return b[y>>>1>>>0];case"i32":return H[y>>>2>>>0];case"i64":return F[y>>>3>>>0];case"float":return z[y>>>2>>>0];case"double":return I[y>>>3>>>0];case"*":return O[y>>>2>>>0];default:ee(`invalid type for getValue: ${_}`)}}var Ie=!0;function R(y,_,P="i8"){switch(P.endsWith("*")&&(P="*"),P){case"i1":U[y>>>0]=_;break;case"i8":U[y>>>0]=_;break;case"i16":b[y>>>1>>>0]=_;break;case"i32":H[y>>>2>>>0]=_;break;case"i64":F[y>>>3>>>0]=BigInt(_);break;case"float":z[y>>>2>>>0]=_;break;case"double":I[y>>>3>>>0]=_;break;case"*":O[y>>>2>>>0]=_;break;default:ee(`invalid type for setValue: ${P}`)}}class A{constructor(_){this.excPtr=_,this.ptr=_-24}set_type(_){O[this.ptr+4>>>2>>>0]=_}get_type(){return O[this.ptr+4>>>2>>>0]}set_destructor(_){O[this.ptr+8>>>2>>>0]=_}get_destructor(){return O[this.ptr+8>>>2>>>0]}set_caught(_){_=_?1:0,U[this.ptr+12>>>0]=_}get_caught(){return U[this.ptr+12>>>0]!=0}set_rethrown(_){_=_?1:0,U[this.ptr+13>>>0]=_}get_rethrown(){return U[this.ptr+13>>>0]!=0}init(_,P){this.set_adjusted_ptr(0),this.set_type(_),this.set_destructor(P)}set_adjusted_ptr(_){O[this.ptr+16>>>2>>>0]=_}get_adjusted_ptr(){return O[this.ptr+16>>>2>>>0]}}var J=0,ae=0;function xe(y,_,P){y>>>=0,_>>>=0,P>>>=0;var N=new A(y);throw N.init(_,P),J=y,ae++,J}var me=()=>ee(""),De={},Fe=y=>{for(;y.length;){var _=y.pop(),P=y.pop();P(_)}};function Oe(y){return this.fromWireType(O[y>>>2>>>0])}var st={},Se={},Ge={},lt=class extends Error{constructor(_){super(_),this.name="InternalError"}},Je=y=>{throw new lt(y)},Ue=(y,_,P)=>{y.forEach(ne=>Ge[ne]=_);function N(ne){var pe=P(ne);pe.length!==y.length&&Je("Mismatched type converter count");for(var Ee=0;Ee<y.length;++Ee)le(y[Ee],pe[Ee])}var W=new Array(_.length),te=[],se=0;for(let[ne,pe]of _.entries())Se.hasOwnProperty(pe)?W[ne]=Se[pe]:(te.push(pe),st.hasOwnProperty(pe)||(st[pe]=[]),st[pe].push(()=>{W[ne]=Se[pe],++se,se===te.length&&N(W)}));te.length===0&&N(W)},ft=function(y){y>>>=0;var _=De[y];delete De[y];var P=_.rawConstructor,N=_.rawDestructor,W=_.fields,te=W.map(se=>se.getterReturnType).concat(W.map(se=>se.setterArgumentType));Ue([y],te,se=>{var ne={};for(var[pe,Ee]of W.entries()){let Re=se[pe],Le=Ee.getter,Ye=Ee.getterContext,Ke=se[pe+W.length],nt=Ee.setter,ct=Ee.setterContext;ne[Ee.fieldName]={read:mt=>Re.fromWireType(Le(Ye,mt)),write:(mt,bt)=>{var Gt=[];nt(ct,mt,Ke.toWireType(Gt,bt)),Fe(Gt)},optional:Re.optional}}return[{name:_.name,fromWireType:Re=>{var Le={};for(var Ye in ne)Le[Ye]=ne[Ye].read(Re);return N(Re),Le},toWireType:(Re,Le)=>{for(var Ye in ne)if(!(Ye in Le)&&!ne[Ye].optional)throw new TypeError(`Missing field: "${Ye}"`);var Ke=P();for(Ye in ne)ne[Ye].write(Ke,Le[Ye]);return Re!==null&&Re.push(N,Ke),Ke},readValueFromPointer:Oe,destructorFunction:N}]})},qe=y=>{y>>>=0;for(var _="";;){var P=B[y++>>>0];if(!P)return _;_+=String.fromCharCode(P)}},Tt=class extends Error{constructor(_){super(_),this.name="BindingError"}},q=y=>{throw new Tt(y)};function je(y,_,P={}){var N=_.name;if(y||q(`type "${N}" must have a positive integer typeid pointer`),Se.hasOwnProperty(y)){if(P.ignoreDuplicateRegistrations)return;q(`Cannot register type '${N}' twice`)}if(Se[y]=_,delete Ge[y],st.hasOwnProperty(y)){var W=st[y];delete st[y],W.forEach(te=>te())}}function le(y,_,P={}){return je(y,_,P)}var be=(y,_,P)=>{switch(_){case 1:return P?N=>U[N>>>0]:N=>B[N>>>0];case 2:return P?N=>b[N>>>1>>>0]:N=>w[N>>>1>>>0];case 4:return P?N=>H[N>>>2>>>0]:N=>O[N>>>2>>>0];case 8:return P?N=>F[N>>>3>>>0]:N=>X[N>>>3>>>0];default:throw new TypeError(`invalid integer width (${_}): ${y}`)}},ue=function(y,_,P,N,W){y>>>=0,_>>>=0,P>>>=0,_=qe(_);let te=N===0n,se=ne=>ne;if(te){let ne=P*8;se=pe=>BigInt.asUintN(ne,pe),W=se(W)}le(y,{name:_,fromWireType:se,toWireType:(ne,pe)=>(typeof pe=="number"&&(pe=BigInt(pe)),pe),readValueFromPointer:be(_,P,!te),destructorFunction:null})};function Me(y,_,P,N){y>>>=0,_>>>=0,_=qe(_),le(y,{name:_,fromWireType:function(W){return!!W},toWireType:function(W,te){return te?P:N},readValueFromPointer:function(W){return this.fromWireType(B[W>>>0])},destructorFunction:null})}var Be=y=>({count:y.count,deleteScheduled:y.deleteScheduled,preservePointerOnDelete:y.preservePointerOnDelete,ptr:y.ptr,ptrType:y.ptrType,smartPtr:y.smartPtr,smartPtrType:y.smartPtrType}),ot=y=>{function _(P){return P.$$.ptrType.registeredClass.name}q(_(y)+" instance already deleted")},yt=!1,et=y=>{},Dt=y=>{y.smartPtr?y.smartPtrType.rawDestructor(y.smartPtr):y.ptrType.registeredClass.rawDestructor(y.ptr)},zt=y=>{y.count.value-=1;var _=y.count.value===0;_&&Dt(y)},ln=y=>globalThis.FinalizationRegistry?(yt=new FinalizationRegistry(_=>{zt(_.$$)}),ln=_=>{var P=_.$$,N=!!P.smartPtr;if(N){var W={$$:P};yt.register(_,W,_)}return _},et=_=>yt.unregister(_),ln(y)):(ln=_=>_,y),ci=[],Rn=()=>{for(;ci.length;){var y=ci.pop();y.$$.deleteScheduled=!1,y.delete()}},yi,_i=()=>{let y=bi.prototype;Object.assign(y,{isAliasOf(P){if(!(this instanceof bi)||!(P instanceof bi))return!1;var N=this.$$.ptrType.registeredClass,W=this.$$.ptr;P.$$=P.$$;for(var te=P.$$.ptrType.registeredClass,se=P.$$.ptr;N.baseClass;)W=N.upcast(W),N=N.baseClass;for(;te.baseClass;)se=te.upcast(se),te=te.baseClass;return N===te&&W===se},clone(){if(this.$$.ptr||ot(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var P=ln(Object.create(Object.getPrototypeOf(this),{$$:{value:Be(this.$$)}}));return P.$$.count.value+=1,P.$$.deleteScheduled=!1,P},delete(){this.$$.ptr||ot(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&q("Object already scheduled for deletion"),et(this),zt(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ot(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&q("Object already scheduled for deletion"),ci.push(this),ci.length===1&&yi&&yi(Rn),this.$$.deleteScheduled=!0,this}});let _=Symbol.dispose;_&&(y[_]=y.delete)};function bi(){}var xn=(y,_)=>Object.defineProperty(_,"name",{value:y}),cr={},Li=(y,_,P)=>{if(y[_].overloadTable===void 0){var N=y[_];y[_]=function(...W){return y[_].overloadTable.hasOwnProperty(W.length)||q(`Function '${P}' called with an invalid number of arguments (${W.length}) - expects one of (${y[_].overloadTable})!`),y[_].overloadTable[W.length].apply(this,W)},y[_].overloadTable=[],y[_].overloadTable[N.argCount]=N}},ur=(y,_,P)=>{t.hasOwnProperty(y)?((P===void 0||t[y].overloadTable!==void 0&&t[y].overloadTable[P]!==void 0)&&q(`Cannot register public name '${y}' twice`),Li(t,y,y),t[y].overloadTable.hasOwnProperty(P)&&q(`Cannot register multiple overloads of a function with the same number of arguments (${P})!`),t[y].overloadTable[P]=_):(t[y]=_,t[y].argCount=P)},Zo=48,Nl=57,Fl=y=>{y=y.replace(/[^a-zA-Z0-9_]/g,"$");var _=y.charCodeAt(0);return _>=Zo&&_<=Nl?`_${y}`:y};function Ol(y,_,P,N,W,te,se,ne){this.name=y,this.constructor=_,this.instancePrototype=P,this.rawDestructor=N,this.baseClass=W,this.getActualType=te,this.upcast=se,this.downcast=ne,this.pureVirtualFunctions=[]}var D=(y,_,P)=>{for(;_!==P;)_.upcast||q(`Expected null or instance of ${P.name}, got an instance of ${_.name}`),y=_.upcast(y),_=_.baseClass;return y},Q=y=>{if(y===null)return"null";var _=typeof y;return _==="object"||_==="array"||_==="function"?y.toString():""+y};function oe(y,_){if(_===null)return this.isReference&&q(`null is not a valid ${this.name}`),0;_.$$||q(`Cannot pass "${Q(_)}" as a ${this.name}`),_.$$.ptr||q(`Cannot pass deleted object as a pointer of type ${this.name}`);var P=_.$$.ptrType.registeredClass,N=D(_.$$.ptr,P,this.registeredClass);return N}function ce(y,_){var P;if(_===null)return this.isReference&&q(`null is not a valid ${this.name}`),this.isSmartPointer?(P=this.rawConstructor(),y!==null&&y.push(this.rawDestructor,P),P):0;(!_||!_.$$)&&q(`Cannot pass "${Q(_)}" as a ${this.name}`),_.$$.ptr||q(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&_.$$.ptrType.isConst&&q(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);var N=_.$$.ptrType.registeredClass;if(P=D(_.$$.ptr,N,this.registeredClass),this.isSmartPointer)switch(_.$$.smartPtr===void 0&&q("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:_.$$.smartPtrType===this?P=_.$$.smartPtr:q(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:P=_.$$.smartPtr;break;case 2:if(_.$$.smartPtrType===this)P=_.$$.smartPtr;else{var W=_.clone();P=this.rawShare(P,dn.toHandle(()=>W.delete())),y!==null&&y.push(this.rawDestructor,P)}break;default:q("Unsupported sharing policy")}return P}function ie(y,_){if(_===null)return this.isReference&&q(`null is not a valid ${this.name}`),0;_.$$||q(`Cannot pass "${Q(_)}" as a ${this.name}`),_.$$.ptr||q(`Cannot pass deleted object as a pointer of type ${this.name}`),_.$$.ptrType.isConst&&q(`Cannot convert argument of type ${_.$$.ptrType.name} to parameter type ${this.name}`);var P=_.$$.ptrType.registeredClass,N=D(_.$$.ptr,P,this.registeredClass);return N}var Ne=(y,_,P)=>{if(_===P)return y;if(P.baseClass===void 0)return null;var N=Ne(y,_,P.baseClass);return N===null?null:P.downcast(N)},Ze={},tt=(y,_)=>{for(_===void 0&&q("ptr should not be undefined");y.baseClass;)_=y.upcast(_),y=y.baseClass;return _},it=(y,_)=>(_=tt(y,_),Ze[_]),dt=(y,_)=>{(!_.ptrType||!_.ptr)&&Je("makeClassHandle requires ptr and ptrType");var P=!!_.smartPtrType,N=!!_.smartPtr;return P!==N&&Je("Both smartPtrType and smartPtr must be specified"),_.count={value:1},ln(Object.create(y,{$$:{value:_,writable:!0}}))};function gt(y){var _=this.getPointee(y);if(!_)return this.destructor(y),null;var P=it(this.registeredClass,_);if(P!==void 0){if(P.$$.count.value===0)return P.$$.ptr=_,P.$$.smartPtr=y,P.clone();var N=P.clone();return this.destructor(y),N}function W(){return this.isSmartPointer?dt(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:_,smartPtrType:this,smartPtr:y}):dt(this.registeredClass.instancePrototype,{ptrType:this,ptr:y})}var te=this.registeredClass.getActualType(_),se=cr[te];if(!se)return W.call(this);var ne;this.isConst?ne=se.constPointerType:ne=se.pointerType;var pe=Ne(_,this.registeredClass,ne.registeredClass);return pe===null?W.call(this):this.isSmartPointer?dt(ne.registeredClass.instancePrototype,{ptrType:ne,ptr:pe,smartPtrType:this,smartPtr:y}):dt(ne.registeredClass.instancePrototype,{ptrType:ne,ptr:pe})}var at=()=>{Object.assign(Nt.prototype,{getPointee(y){return this.rawGetPointee&&(y=this.rawGetPointee(y)),y},destructor(y){this.rawDestructor?.(y)},readValueFromPointer:Oe,fromWireType:gt})};function Nt(y,_,P,N,W,te,se,ne,pe,Ee,Re){this.name=y,this.registeredClass=_,this.isReference=P,this.isConst=N,this.isSmartPointer=W,this.pointeeType=te,this.sharingPolicy=se,this.rawGetPointee=ne,this.rawConstructor=pe,this.rawShare=Ee,this.rawDestructor=Re,!W&&_.baseClass===void 0?N?(this.toWireType=oe,this.destructorFunction=null):(this.toWireType=ie,this.destructorFunction=null):this.toWireType=ce}var jt=(y,_,P)=>{t.hasOwnProperty(y)||Je("Replacing nonexistent public symbol"),t[y].overloadTable!==void 0&&P!==void 0?t[y].overloadTable[P]=_:(t[y]=_,t[y].argCount=P)},$t=y=>uo.get(y),Gn=(y,_,P=[],N=!1)=>{var W=$t(_),te=W(...P);function se(ne){return y[0]=="p"?ne>>>0:ne}return se(te)},Bt=(y,_,P=!1)=>(...N)=>Gn(y,_,N,P),Qe=(y,_,P=!1)=>{y=qe(y);function N(){if(y.includes("p"))return Bt(y,_,P);var te=$t(_);return te}var W=N();return typeof W!="function"&&q(`unknown function pointer with signature ${y}: ${_}`),W};class yn extends Error{}var Ot=y=>{var _=Wd(y),P=qe(_);return qi(_),P},On=(y,_)=>{var P=[],N={};function W(te){if(!N[te]&&!Se[te]){if(Ge[te]){Ge[te].forEach(W);return}P.push(te),N[te]=!0}}throw _.forEach(W),new yn(`${y}: `+P.map(Ot).join([", "]))};function dr(y,_,P,N,W,te,se,ne,pe,Ee,Re,Le,Ye){y>>>=0,_>>>=0,P>>>=0,N>>>=0,W>>>=0,te>>>=0,se>>>=0,ne>>>=0,pe>>>=0,Ee>>>=0,Re>>>=0,Le>>>=0,Ye>>>=0,Re=qe(Re),te=Qe(W,te),ne&&(ne=Qe(se,ne)),Ee&&(Ee=Qe(pe,Ee)),Ye=Qe(Le,Ye);var Ke=Fl(Re);ur(Ke,function(){On(`Cannot construct ${Re} due to unbound types`,[N])}),Ue([y,_,P],N?[N]:[],nt=>{var Ln;nt=nt[0];var ct,mt;N?(ct=nt.registeredClass,mt=ct.instancePrototype):mt=bi.prototype;var bt=xn(Re,function(...Zn){if(Object.getPrototypeOf(this)!==Gt)throw new Tt(`Use 'new' to construct ${Re}`);if(Wt.constructor_body===void 0)throw new Tt(`${Re} has no accessible constructor`);var ei=Wt.constructor_body[Zn.length];if(ei===void 0)throw new Tt(`Tried to invoke ctor of ${Re} with invalid number of parameters (${Zn.length}) - expected (${Object.keys(Wt.constructor_body).toString()}) parameters instead!`);return ei.apply(this,Zn)}),Gt=Object.create(mt,{constructor:{value:bt}});bt.prototype=Gt;var Wt=new Ol(Re,bt,Gt,Ye,ct,te,ne,Ee);Wt.baseClass&&((Ln=Wt.baseClass).__derivedClasses??(Ln.__derivedClasses=[]),Wt.baseClass.__derivedClasses.push(Wt));var En=new Nt(Re,Wt,!0,!1,!1),_n=new Nt(Re+"*",Wt,!1,!1,!1),In=new Nt(Re+" const*",Wt,!1,!0,!1);return cr[y]={pointerType:_n,constPointerType:In},jt(Ke,bt),[En,_n,In]})}var Pn=(y,_)=>{for(var P=[],N=0;N<y;N++)P.push(O[_+N*4>>>2>>>0]);return P};function co(y){for(var _=1;_<y.length;++_)if(y[_]!==null&&y[_].destructorFunction===void 0)return!0;return!1}var sn={ftfn:function(_,P,N,W,te,se,ne,pe){return function(Ee){var Re=pe(null,Ee),Le=N(W,Re),Ye=se(Le);return Ye}},ftf:function(_,P,N,W,te,se,ne){return function(){var pe=N(W),Ee=se(pe);return Ee}},tffn:function(_,P,N,W,te,se,ne){return function(){var pe=ne(null,this);N(W,pe)}},ttfn:function(_,P,N,W,te,se,ne){return function(){var pe=ne(null,this),Ee=N(W,pe),Re=se(Ee);return Re}},ttfnn:function(_,P,N,W,te,se,ne,pe){return function(Ee){var Re=ne(null,this),Le=pe(null,Ee),Ye=N(W,Re,Le),Ke=se(Ye);return Ke}},ttfnntnnn:function(_,P,N,W,te,se,ne,pe,Ee,Re,Le,Ye,Ke){return function(nt,ct,mt,bt,Gt){var Wt=ne(null,this),En=pe(null,nt),_n=Ee(null,ct),In=Re(null,mt),Ln=Le(null,bt),Zn=Ye(null,Gt),ei=N(W,Wt,En,_n,In,Ln,Zn);Ke(_n);var V=se(ei);return V}},tffnt:function(_,P,N,W,te,se,ne,pe,Ee){return function(Re){var Le=ne(null,this),Ye=pe(null,Re);N(W,Le,Ye),Ee(Ye)}},tffnnt:function(_,P,N,W,te,se,ne,pe,Ee,Re){return function(Le,Ye){var Ke=ne(null,this),nt=pe(null,Le),ct=Ee(null,Ye);N(W,Ke,nt,ct),Re(ct)}},ttfnnt:function(_,P,N,W,te,se,ne,pe,Ee,Re){return function(Le,Ye){var Ke=ne(null,this),nt=pe(null,Le),ct=Ee(null,Ye),mt=N(W,Ke,nt,ct);Re(ct);var bt=se(mt);return bt}},tffnn:function(_,P,N,W,te,se,ne,pe){return function(Ee){var Re=ne(null,this),Le=pe(null,Ee);N(W,Re,Le)}},tffnnn:function(_,P,N,W,te,se,ne,pe,Ee){return function(Re,Le){var Ye=ne(null,this),Ke=pe(null,Re),nt=Ee(null,Le);N(W,Ye,Ke,nt)}},ttfnnn:function(_,P,N,W,te,se,ne,pe,Ee){return function(Re,Le){var Ye=ne(null,this),Ke=pe(null,Re),nt=Ee(null,Le),ct=N(W,Ye,Ke,nt),mt=se(ct);return mt}},ttfnt:function(_,P,N,W,te,se,ne,pe,Ee){return function(Re){var Le=ne(null,this),Ye=pe(null,Re),Ke=N(W,Le,Ye);Ee(Ye);var nt=se(Ke);return nt}},ttfnnnnt:function(_,P,N,W,te,se,ne,pe,Ee,Re,Le,Ye){return function(Ke,nt,ct,mt){var bt=ne(null,this),Gt=pe(null,Ke),Wt=Ee(null,nt),En=Re(null,ct),_n=Le(null,mt),In=N(W,bt,Gt,Wt,En,_n);Ye(_n);var Ln=se(In);return Ln}},ftfnn:function(_,P,N,W,te,se,ne,pe,Ee){return function(Re,Le){var Ye=pe(null,Re),Ke=Ee(null,Le),nt=N(W,Ye,Ke),ct=se(nt);return ct}},ftftn:function(_,P,N,W,te,se,ne,pe,Ee,Re){return function(Le,Ye){var Ke=pe(null,Le),nt=Ee(null,Ye),ct=N(W,Ke,nt);Re(Ke);var mt=se(ct);return mt}},ftfnt:function(_,P,N,W,te,se,ne,pe,Ee,Re){return function(Le,Ye){var Ke=pe(null,Le),nt=Ee(null,Ye),ct=N(W,Ke,nt);Re(nt);var mt=se(ct);return mt}},fffnn:function(_,P,N,W,te,se,ne,pe,Ee){return function(Re,Le){var Ye=pe(null,Re),Ke=Ee(null,Le);N(W,Ye,Ke)}},ttfntn:function(_,P,N,W,te,se,ne,pe,Ee,Re){return function(Le,Ye){var Ke=ne(null,this),nt=pe(null,Le),ct=Ee(null,Ye),mt=N(W,Ke,nt,ct);Re(nt);var bt=se(mt);return bt}},ttfnnnn:function(_,P,N,W,te,se,ne,pe,Ee,Re){return function(Le,Ye,Ke){var nt=ne(null,this),ct=pe(null,Le),mt=Ee(null,Ye),bt=Re(null,Ke),Gt=N(W,nt,ct,mt,bt),Wt=se(Gt);return Wt}},ttfntt:function(_,P,N,W,te,se,ne,pe,Ee,Re,Le){return function(Ye,Ke){var nt=ne(null,this),ct=pe(null,Ye),mt=Ee(null,Ke),bt=N(W,nt,ct,mt);Re(ct),Le(mt);var Gt=se(bt);return Gt}},ftfnnntn:function(_,P,N,W,te,se,ne,pe,Ee,Re,Le,Ye,Ke){return function(nt,ct,mt,bt,Gt){var Wt=pe(null,nt),En=Ee(null,ct),_n=Re(null,mt),In=Le(null,bt),Ln=Ye(null,Gt),Zn=N(W,Wt,En,_n,In,Ln);Ke(In);var ei=se(Zn);return ei}},ftfnnnnt:function(_,P,N,W,te,se,ne,pe,Ee,Re,Le,Ye,Ke){return function(nt,ct,mt,bt,Gt){var Wt=pe(null,nt),En=Ee(null,ct),_n=Re(null,mt),In=Le(null,bt),Ln=Ye(null,Gt),Zn=N(W,Wt,En,_n,In,Ln);Ke(Ln);var ei=se(Zn);return ei}},ftfnnnn:function(_,P,N,W,te,se,ne,pe,Ee,Re,Le){return function(Ye,Ke,nt,ct){var mt=pe(null,Ye),bt=Ee(null,Ke),Gt=Re(null,nt),Wt=Le(null,ct),En=N(W,mt,bt,Gt,Wt),_n=se(En);return _n}},ftfntn:function(_,P,N,W,te,se,ne,pe,Ee,Re,Le){return function(Ye,Ke,nt){var ct=pe(null,Ye),mt=Ee(null,Ke),bt=Re(null,nt),Gt=N(W,ct,mt,bt);Le(mt);var Wt=se(Gt);return Wt}},ftfntnnn:function(_,P,N,W,te,se,ne,pe,Ee,Re,Le,Ye,Ke){return function(nt,ct,mt,bt,Gt){var Wt=pe(null,nt),En=Ee(null,ct),_n=Re(null,mt),In=Le(null,bt),Ln=Ye(null,Gt),Zn=N(W,Wt,En,_n,In,Ln);Ke(En);var ei=se(Zn);return ei}},fff:function(_,P,N,W,te,se,ne){return function(){N(W)}}};function Di(y,_,P,N){let W=[_?"t":"f",P?"t":"f",N?"t":"f"];for(let te=_?1:2;te<y.length;++te){let se=y[te],ne="";se.destructorFunction===void 0?ne="u":se.destructorFunction===null?ne="n":ne="t",W.push(ne)}return W.join("")}function Br(y,_,P,N,W,te){var se=_.length;se<2&&q("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var ne=_[1]!==null&&P!==null,pe=co(_),Ee=!_[0].isVoid,Re=_[0],Le=_[1],Ye=[y,q,N,W,Fe,Re.fromWireType.bind(Re),Le?.toWireType.bind(Le)],Ke=2;Ke<se;++Ke){var nt=_[Ke];Ye.push(nt.toWireType.bind(nt))}if(!pe)for(var Ke=ne?1:2;Ke<_.length;++Ke)_[Ke].destructorFunction!==null&&Ye.push(_[Ke].destructorFunction);var ct=Di(_,ne,Ee,te),mt=sn[ct](...Ye);return xn(y,mt)}var $n=function(y,_,P,N,W,te){y>>>=0,P>>>=0,N>>>=0,W>>>=0,te>>>=0;var se=Pn(_,P);W=Qe(N,W),Ue([],[y],ne=>{ne=ne[0];var pe=`constructor ${ne.name}`;if(ne.registeredClass.constructor_body===void 0&&(ne.registeredClass.constructor_body=[]),ne.registeredClass.constructor_body[_-1]!==void 0)throw new Tt(`Cannot register multiple constructors with identical number of parameters (${_-1}) for class '${ne.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return ne.registeredClass.constructor_body[_-1]=()=>{On(`Cannot construct ${ne.name} due to unbound types`,se)},Ue([],se,Ee=>(Ee.splice(1,0,null),ne.registeredClass.constructor_body[_-1]=Br(pe,Ee,null,W,te),[])),[]})},vs=y=>{y=y.trim();let _=y.indexOf("(");return _===-1?y:y.slice(0,_)},Bl=function(y,_,P,N,W,te,se,ne,pe,Ee){y>>>=0,_>>>=0,N>>>=0,W>>>=0,te>>>=0,se>>>=0;var Re=Pn(P,N);_=qe(_),_=vs(_),te=Qe(W,te,pe),Ue([],[y],Le=>{Le=Le[0];var Ye=`${Le.name}.${_}`;_.startsWith("@@")&&(_=Symbol[_.substring(2)]),ne&&Le.registeredClass.pureVirtualFunctions.push(_);function Ke(){On(`Cannot call ${Ye} due to unbound types`,Re)}var nt=Le.registeredClass.instancePrototype,ct=nt[_];return ct===void 0||ct.overloadTable===void 0&&ct.className!==Le.name&&ct.argCount===P-2?(Ke.argCount=P-2,Ke.className=Le.name,nt[_]=Ke):(Li(nt,_,Ye),nt[_].overloadTable[P-2]=Ke),Ue([],Re,mt=>{var bt=Br(Ye,mt,Le,te,se,pe);return nt[_].overloadTable===void 0?(bt.argCount=P-2,nt[_]=bt):nt[_].overloadTable[P-2]=bt,[]}),[]})},Jo=function(y,_,P){y>>>=0,_>>>=0,y=qe(y),Ue([],[_],N=>(N=N[0],t[y]=N.fromWireType(P),[]))},Dd=[],kr=[0,1,,1,null,1,!0,1,!1,1];function kl(y){y>>>=0,y>9&&--kr[y+1]===0&&(kr[y]=void 0,Dd.push(y))}var dn={toValue:y=>(y||q(`Cannot use deleted val. handle = ${y}`),kr[y]),toHandle:y=>{switch(y){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let _=Dd.pop()||kr.length;return kr[_]=y,kr[_+1]=1,_}}}},Ud={name:"emscripten::val",fromWireType:y=>{var _=dn.toValue(y);return kl(y),_},toWireType:(y,_)=>dn.toHandle(_),readValueFromPointer:Oe,destructorFunction:null};function Kp(y){return y>>>=0,le(y,Ud)}var zl=(y,_,P)=>{switch(_){case 1:return P?function(N){return this.fromWireType(U[N>>>0])}:function(N){return this.fromWireType(B[N>>>0])};case 2:return P?function(N){return this.fromWireType(b[N>>>1>>>0])}:function(N){return this.fromWireType(w[N>>>1>>>0])};case 4:return P?function(N){return this.fromWireType(H[N>>>2>>>0])}:function(N){return this.fromWireType(O[N>>>2>>>0])};default:throw new TypeError(`invalid integer width (${_}): ${y}`)}};function Qp(y){return y===0?"object":y===1?"number":"string"}function em(y,_,P,N,W){y>>>=0,_>>>=0,P>>>=0,_=qe(_);let te=Qp(W);switch(te){case"object":{let Ee=function(){};Ee.values={},le(y,{name:_,constructor:Ee,valueType:te,fromWireType:function(Re){return this.constructor.values[Re]},toWireType:(Re,Le)=>Le.value,readValueFromPointer:zl(_,P,N),destructorFunction:null}),ur(_,Ee);break}case"number":{var se={};le(y,{name:_,keysMap:se,valueType:te,fromWireType:Ee=>Ee,toWireType:(Ee,Re)=>Re,readValueFromPointer:zl(_,P,N),destructorFunction:null}),ur(_,se),delete t[_].argCount;break}case"string":{var ne={},pe={},se={};le(y,{name:_,valuesMap:ne,reverseMap:pe,keysMap:se,valueType:te,fromWireType:function(Re){return this.reverseMap[Re]},toWireType:function(Re,Le){return this.valuesMap[Le]},readValueFromPointer:zl(_,P,N),destructorFunction:null}),ur(_,se),delete t[_].argCount;break}}}var Nd=(y,_)=>{var P=Se[y];return P===void 0&&q(`${_} has unknown type ${Ot(y)}`),P};function tm(y,_,P){y>>>=0,_>>>=0;var N=Nd(y,"enum");switch(_=qe(_),N.valueType){case"object":{var W=N.constructor,te=Object.create(N.constructor.prototype,{value:{value:P},constructor:{value:xn(`${N.name}_${_}`,function(){})}});W.values[P]=te,W[_]=te;break}case"number":{N.keysMap[_]=P;break}case"string":{N.valuesMap[_]=P,N.reverseMap[P]=_,N.keysMap[_]=_;break}}}var nm=(y,_)=>{switch(_){case 4:return function(P){return this.fromWireType(z[P>>>2>>>0])};case 8:return function(P){return this.fromWireType(I[P>>>3>>>0])};default:throw new TypeError(`invalid float width (${_}): ${y}`)}},im=function(y,_,P){y>>>=0,_>>>=0,P>>>=0,_=qe(_),le(y,{name:_,fromWireType:N=>N,toWireType:(N,W)=>W,readValueFromPointer:nm(_,P),destructorFunction:null})};function rm(y,_,P,N,W,te,se,ne){y>>>=0,P>>>=0,N>>>=0,W>>>=0,te>>>=0;var pe=Pn(_,P);y=qe(y),y=vs(y),W=Qe(N,W,se),ur(y,function(){On(`Cannot call ${y} due to unbound types`,pe)},_-1),Ue([],pe,Ee=>{var Re=[Ee[0],null].concat(Ee.slice(1));return jt(y,Br(y,Re,null,W,te,se),_-1),[]})}var sm=function(y,_,P,N,W){y>>>=0,_>>>=0,P>>>=0,_=qe(_);let te=N===0,se=pe=>pe;if(te){var ne=32-8*P;se=pe=>pe<<ne>>>ne,W=se(W)}le(y,{name:_,fromWireType:se,toWireType:(pe,Ee)=>Ee,readValueFromPointer:be(_,P,N!==0),destructorFunction:null})},om=(y,_,P)=>{let N=(W,te)=>{let se=0;return{next(){if(se>=W)return{done:!0};let ne=se;return se++,{value:te(ne),done:!1}},[Symbol.iterator](){return this}}};y[Symbol.iterator]||(y[Symbol.iterator]=function(){let W=this[_]();return N(W,te=>this[P](te))})},am=function(y,_,P,N){y>>>=0,_>>>=0,P>>>=0,N>>>=0,P=qe(P),N=qe(N),Ue([],[y,_],W=>{let te=W[0];return om(te.registeredClass.instancePrototype,P,N),[]})};function lm(y,_,P){y>>>=0,P>>>=0;var N=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],W=N[_];function te(se){var ne=O[se>>>2>>>0],pe=O[se+4>>>2>>>0];return new W(U.buffer,pe,ne)}P=qe(P),le(y,{name:P,fromWireType:te,readValueFromPointer:te},{ignoreDuplicateRegistrations:!0})}var cm=Object.assign({optional:!0},Ud);function um(y,_){y>>>=0,_>>>=0,le(y,cm)}var dm=(y,_,P,N)=>{if(P>>>=0,!(N>0))return 0;for(var W=P,te=P+N-1,se=0;se<y.length;++se){var ne=y.codePointAt(se);if(ne<=127){if(P>=te)break;_[P++>>>0]=ne}else if(ne<=2047){if(P+1>=te)break;_[P++>>>0]=192|ne>>6,_[P++>>>0]=128|ne&63}else if(ne<=65535){if(P+2>=te)break;_[P++>>>0]=224|ne>>12,_[P++>>>0]=128|ne>>6&63,_[P++>>>0]=128|ne&63}else{if(P+3>=te)break;_[P++>>>0]=240|ne>>18,_[P++>>>0]=128|ne>>12&63,_[P++>>>0]=128|ne>>6&63,_[P++>>>0]=128|ne&63,se++}}return _[P>>>0]=0,P-W},hm=(y,_,P)=>dm(y,B,_,P),fm=y=>{for(var _=0,P=0;P<y.length;++P){var N=y.charCodeAt(P);N<=127?_++:N<=2047?_+=2:N>=55296&&N<=57343?(_+=4,++P):_+=3}return _},Fd=globalThis.TextDecoder&&new TextDecoder,Od=(y,_,P,N)=>{var W=_+P;if(N)return W;for(;y[_]&&!(_>=W);)++_;return _},pm=(y,_=0,P,N)=>{_>>>=0;var W=Od(y,_,P,N);if(W-_>16&&y.buffer&&Fd)return Fd.decode(y.subarray(_,W));for(var te="";_<W;){var se=y[_++];if(!(se&128)){te+=String.fromCharCode(se);continue}var ne=y[_++]&63;if((se&224)==192){te+=String.fromCharCode((se&31)<<6|ne);continue}var pe=y[_++]&63;if((se&240)==224?se=(se&15)<<12|ne<<6|pe:se=(se&7)<<18|ne<<12|pe<<6|y[_++]&63,se<65536)te+=String.fromCharCode(se);else{var Ee=se-65536;te+=String.fromCharCode(55296|Ee>>10,56320|Ee&1023)}}return te},mm=(y,_,P)=>(y>>>=0,y?pm(B,y,_,P):"");function gm(y,_){y>>>=0,_>>>=0,_=qe(_);var P=!0;le(y,{name:_,fromWireType(N){var W=O[N>>>2>>>0],te=N+4,se;if(P)se=mm(te,W,!0);else{se="";for(var ne=0;ne<W;++ne)se+=String.fromCharCode(B[te+ne>>>0])}return qi(N),se},toWireType(N,W){W instanceof ArrayBuffer&&(W=new Uint8Array(W));var te,se=typeof W=="string";se||ArrayBuffer.isView(W)&&W.BYTES_PER_ELEMENT==1||q("Cannot pass non-string to std::string"),P&&se?te=fm(W):te=W.length;var ne=Wl(4+te+1),pe=ne+4;if(O[ne>>>2>>>0]=te,se)if(P)hm(W,pe,te+1);else for(var Ee=0;Ee<te;++Ee){var Re=W.charCodeAt(Ee);Re>255&&(qi(ne),q("String has UTF-16 code units that do not fit in 8 bits")),B[pe+Ee>>>0]=Re}else B.set(W,pe>>>0);return N!==null&&N.push(qi,ne),ne},readValueFromPointer:Oe,destructorFunction(N){qi(N)}})}var Bd=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,vm=(y,_,P)=>{var N=y>>>1,W=Od(w,N,_/2,P);if(W-N>16&&Bd)return Bd.decode(w.subarray(N>>>0,W>>>0));for(var te="",se=N;se<W;++se){var ne=w[se>>>0];te+=String.fromCharCode(ne)}return te},xm=(y,_,P)=>{if(P??(P=2147483647),P<2)return 0;P-=2;for(var N=_,W=P<y.length*2?P/2:y.length,te=0;te<W;++te){var se=y.charCodeAt(te);b[_>>>1>>>0]=se,_+=2}return b[_>>>1>>>0]=0,_-N},ym=y=>y.length*2,_m=(y,_,P)=>{for(var N="",W=y>>>2,te=0;!(te>=_/4);te++){var se=O[W+te>>>0];if(!se&&!P)break;N+=String.fromCodePoint(se)}return N},bm=(y,_,P)=>{if(_>>>=0,P??(P=2147483647),P<4)return 0;for(var N=_,W=N+P-4,te=0;te<y.length;++te){var se=y.codePointAt(te);if(se>65535&&te++,H[_>>>2>>>0]=se,_+=4,_+4>W)break}return H[_>>>2>>>0]=0,_-N},Mm=y=>{for(var _=0,P=0;P<y.length;++P){var N=y.codePointAt(P);N>65535&&P++,_+=4}return _};function wm(y,_,P){y>>>=0,_>>>=0,P>>>=0,P=qe(P);var N,W,te;_===2?(N=vm,W=xm,te=ym):(N=_m,W=bm,te=Mm),le(y,{name:P,fromWireType:se=>{var ne=O[se>>>2>>>0],pe=N(se+4,ne*_,!0);return qi(se),pe},toWireType:(se,ne)=>{typeof ne!="string"&&q(`Cannot pass non-string to C++ string type ${P}`);var pe=te(ne),Ee=Wl(4+pe+_);return O[Ee>>>2>>>0]=pe/_,W(ne,Ee+4,pe+_),se!==null&&se.push(qi,Ee),Ee},readValueFromPointer:Oe,destructorFunction(se){qi(se)}})}function Sm(y,_,P,N,W,te){y>>>=0,_>>>=0,P>>>=0,N>>>=0,W>>>=0,te>>>=0,De[y]={name:qe(_),rawConstructor:Qe(P,N),rawDestructor:Qe(W,te),fields:[]}}function Em(y,_,P,N,W,te,se,ne,pe,Ee){y>>>=0,_>>>=0,P>>>=0,N>>>=0,W>>>=0,te>>>=0,se>>>=0,ne>>>=0,pe>>>=0,Ee>>>=0,De[y].fields.push({fieldName:qe(_),getterReturnType:P,getter:Qe(N,W),getterContext:te,setterArgumentType:se,setter:Qe(ne,pe),setterContext:Ee})}var Am=function(y,_){y>>>=0,_>>>=0,_=qe(_),le(y,{isVoid:!0,name:_,fromWireType:()=>{},toWireType:(P,N)=>{}})};function Tm(y,_){y>>>=0,_>>>=0,y=dn.toValue(y),_=dn.toValue(_),y.set(_)}var Vl=[],Cm=y=>{var _=Vl.length;return Vl.push(y),_},Rm=(y,_)=>{for(var P=new Array(y),N=0;N<y;++N)P[N]=Nd(O[_+N*4>>>2>>>0],`parameter ${N}`);return P},Pm=(y,_,P)=>{var N=[],W=y(N,P);return N.length&&(O[_>>>2>>>0]=dn.toHandle(N)),W},Im={},kd=y=>{var _=Im[y];return _===void 0?qe(y):_},Lm=function(y,_,P){_>>>=0;var N=8,[W,...te]=Rm(y,_),se=W.toWireType.bind(W),ne=te.map(Le=>Le.readValueFromPointer.bind(Le));y--;var pe=new Array(y),Ee=(Le,Ye,Ke,nt)=>{for(var ct=0,mt=0;mt<y;++mt)pe[mt]=ne[mt](nt+ct),ct+=N;var bt;switch(P){case 0:bt=dn.toValue(Le).apply(null,pe);break;case 2:bt=Reflect.construct(dn.toValue(Le),pe);break;case 3:bt=pe[0];break;case 1:bt=dn.toValue(Le)[kd(Ye)](...pe);break}return Pm(se,Ke,bt)},Re=`methodCaller<(${te.map(Le=>Le.name)}) => ${W.name}>`;return Cm(xn(Re,Ee))};function Dm(y,_){return y>>>=0,_>>>=0,y=dn.toValue(y),_=dn.toValue(_),y==_}function Um(y,_){return y>>>=0,_>>>=0,y=dn.toValue(y),_=dn.toValue(_),dn.toHandle(y[_])}function Nm(y){y>>>=0,y>9&&(kr[y+1]+=1)}function Fm(y,_,P,N,W){return y>>>=0,_>>>=0,P>>>=0,N>>>=0,W>>>=0,Vl[y](_,P,N,W)}function Om(y){return y>>>=0,dn.toHandle(kd(y))}function Bm(){return dn.toHandle({})}function km(y){y>>>=0;var _=dn.toValue(y);Fe(_),kl(y)}function zm(y,_,P){y>>>=0,_>>>=0,P>>>=0,y=dn.toValue(y),_=dn.toValue(_),P=dn.toValue(P),y[_]=P}var Vm=()=>4294901760,Hm=(y,_)=>Math.ceil(y/_)*_,Gm=y=>{var _=Ko.buffer.byteLength,P=(y-_+65535)/65536|0;try{return Ko.grow(P),ve(),1}catch{}};function Wm(y){y>>>=0;var _=B.length,P=Vm();if(y>P)return!1;for(var N=1;N<=4;N*=2){var W=_*(1+.2/N);W=Math.min(W,y+100663296);var te=Math.min(P,Hm(Math.max(y,W),65536)),se=Gm(te);if(se)return!0}return!1}var qm=(y,_)=>{if(zr)for(var P=y;P<y+_;P++){var N=$t(P);N&&zr.set(N,P)}},zr,Xm=y=>(zr||(zr=new WeakMap,qm(0,uo.length)),zr.get(y)||0),Hl=[],jm=()=>Hl.length?Hl.pop():uo.grow(1),Gl=(y,_)=>uo.set(y,_),zd=y=>{let _=y.length;return[_%128|128,_>>7,...y]},Ym={i:127,p:127,j:126,f:125,d:124,e:111},Vd=y=>zd(Array.from(y,_=>{var P=Ym[_];return P})),$m=(y,_)=>{var P=Uint8Array.of(0,97,115,109,1,0,0,0,1,...zd([1,96,...Vd(_.slice(1)),...Vd(_[0]==="v"?"":_[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),N=new WebAssembly.Module(P),W=new WebAssembly.Instance(N,{e:{f:y}}),te=W.exports.f;return te},Hd=(y,_)=>{var P=Xm(y);if(P)return P;var N=jm();try{Gl(N,y)}catch(te){if(!(te instanceof TypeError))throw te;var W=$m(y,_);Gl(N,W)}return zr.set(y,N),N},Gd=y=>{zr.delete($t(y)),Gl(y,null),Hl.push(y)};if(_i(),at(),t.noExitRuntime&&(Ie=t.noExitRuntime),t.print&&(f=t.print),t.printErr&&(S=t.printErr),t.wasmBinary&&(M=t.wasmBinary),t.arguments&&(c=t.arguments),t.thisProgram&&(l=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=Hd,t.removeFunction=Gd;var Wd,Wl,qi,Zm,Jm,Ko,uo;function Km(y){Wd=y.L,Wl=y.N,qi=y.O,Zm=Ko=y.J,Jm=uo=y.M}var Qm={q:xe,C:me,l:ft,x:ue,F:Me,i:dr,k:$n,a:Bl,I:Jo,D:Kp,A:em,z:tm,w:im,c:rm,j:sm,n:am,d:lm,o:um,E:gm,s:wm,m:Sm,h:Em,G:Am,r:Tm,g:Lm,b:kl,p:Dm,H:Um,y:Nm,f:Fm,t:Om,u:Bm,e:km,v:zm,B:Wm};function eg(y){y=Object.assign({},y);var _=N=>W=>N(W)>>>0,P=N=>()=>N()>>>0;return y.L=_(y.L),y.N=_(y.N),y._emscripten_stack_alloc=_(y._emscripten_stack_alloc),y.emscripten_stack_get_current=P(y.emscripten_stack_get_current),y}function tg(){ye();function y(){t.calledRun=!0,!E&&(ge(),C?.(t),t.onRuntimeInitialized?.(),K())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),y()},1)):y()}var Vr;return Vr=await Ve(),tg(),$?e=t:e=new Promise((y,_)=>{C=y,T=_}),e}var Up=ub;function Np(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,r=[new Z,new Z,new Z],s=new Z,o=new Z,a=new Z,c=new Z;function l(x){let g=~~(x.x*i),f=~~(x.y*i),S=~~(x.z*i);return`${g},${f},${S}`}let u=n.index?n.toNonIndexed():n,d=u.attributes.position,h={};for(let x=0,g=d.count/3;x<g;x++){let f=3*x,S=r[0].fromBufferAttribute(d,f+0),M=r[1].fromBufferAttribute(d,f+1),E=r[2].fromBufferAttribute(d,f+2);s.subVectors(E,M),o.subVectors(S,M);let L=new Z().crossVectors(s,o).normalize();for(let C=0;C<3;C++){let T=r[C],U=l(T);U in h||(h[U]=[]),h[U].push(L)}}let p=new Float32Array(d.count*3),v=new bn(p,3,!1);for(let x=0,g=d.count/3;x<g;x++){let f=3*x,S=r[0].fromBufferAttribute(d,f+0),M=r[1].fromBufferAttribute(d,f+1),E=r[2].fromBufferAttribute(d,f+2);s.subVectors(E,M),o.subVectors(S,M),a.crossVectors(s,o).normalize();for(let L=0;L<3;L++){let C=r[L],T=l(C),U=h[T];c.set(0,0,0);for(let B=0,b=U.length;B<b;B++){let w=U[B];a.dot(w)>t&&c.add(w)}c.normalize(),v.setXYZ(f+L,c.x,c.y,c.z)}}return u.setAttribute("normal",v),u}var bl=class extends Zs{constructor(){super();let e=new as;e.deleteAttribute("uv");let t=new Ir({side:zn}),i=new Ir,r=new fl(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Xt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Xt(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Xt(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new Xt(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Xt(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new Xt(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new Xt(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let h=new Xt(e,so(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let p=new Xt(e,so(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let v=new Xt(e,so(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);let x=new Xt(e,so(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new Xt(e,so(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let f=new Xt(e,so(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function so(n){let e=new ai;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function o(l,u){n.dispatchEvent(new PointerEvent(l,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:l==="pointerdown"?1:0,bubbles:!0}))}function a(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let l of e.values())l.sent||(l.sent=!0,o("pointerdown",l.start))}}function c(l){if(l.pointerType!=="touch"||!l.isTrusted)return;let u=l.pointerId,d=e.get(u);if(l.type==="pointerdown"){l.stopImmediatePropagation(),e.set(u,{start:l}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(a,350)):e.size===2&&a();return}if((!d||!d.sent)&&l.stopImmediatePropagation(),!!d){if(l.type==="pointermove"){if(!i&&Math.hypot(l.clientX-d.start.clientX,l.clientY-d.start.clientY)>7){if(!r&&Math.abs(l.clientX-d.start.clientX)>1.4*Math.abs(l.clientY-d.start.clientY)){a();return}clearTimeout(t),n.classList.remove("touchPending"),r=!0}return}clearTimeout(t),!i&&!r&&l.type==="pointerup"&&(o("pointerdown",d.start),o("pointerup",l)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let l of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(l,c,!0);n.addEventListener("touchmove",l=>{i&&l.cancelable&&l.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",l=>l.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let l of e.values())l.sent&&o("pointercancel",l.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarFrame=function(n,e,t,i,r=1.12){return Math.max(1,i,t*e/Math.max(1,n))*r};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:r=8,low:s=-1.5,high:o=1.5,joint:a,home:c,begin:l,drag:u,finish:d,interrupt:h,pan:p=!0,anchor:v,direction:x=1}={}){let g=(ee,j,re)=>Math.max(j,Math.min(ee,re)),f=e.active,S=!1,M,E,L,C=0,T=0,U,B=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",b=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function w(){C||(C=requestAnimationFrame(()=>{C=0,t()}))}function H(ee,j){if(!p)return;let re=n.clientWidth,de=n.clientHeight;e.panX=g(e.panX+ee,-re*.95,re*.95),e.panY=g(e.panY+j,-de*.95,de*.95)}function O(ee,j,re){let de=n.getBoundingClientRect(),he=g(ee,i,r),_e=he/e.magnify,[Te,Ce]=v?.()||[de.width/2,de.height/2];H((j-de.left-Te-e.panX)*(1-_e),(re-de.top-Ce-e.panY)*(1-_e)),e.magnify=he}function z(){clearTimeout(U),cancelAnimationFrame(T),T=0,e.wheeling=!1}e.cancelCamera=z;function I(){let[ee,j]=f.values();return{x:(ee.x+j.x)/2,y:(ee.y+j.y)/2,d:Math.hypot(ee.x-j.x,ee.y-j.y)}}function F(){L!=null&&d?.(L),L=null}function X(){z(),F(),S=!1,f.clear(),E=M=null,n.style.cursor=B()?"move":"grab",w()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",ee=>{if(!(ee.button===2||f.size>=2)){if(z(),h?.(),ee.pointerType!=="touch"&&n.setPointerCapture(ee.pointerId),f.set(ee.pointerId,{x:ee.clientX,y:ee.clientY}),n.style.cursor="grabbing",f.size===2){S=!0,M=E=null,F(),n.dispatchEvent(new Event("panning"));return}M={x:ee.clientX,y:ee.clientY,t:ee.timeStamp,button:ee.button},!B()&&ee.button===0&&(L=l?.(ee))}}),n.addEventListener("pointermove",ee=>{let j=f.get(ee.pointerId);if(!j)return;let re=f.size===2?I():null,de=ee.clientX,he=ee.clientY,_e=de-j.x,Te=he-j.y;if(f.set(ee.pointerId,{x:de,y:he}),S){if(!re)return;let Ce=I();H(Ce.x-re.x,Ce.y-re.y),re.d>=10&&Ce.d>=10&&O(e.magnify*Ce.d/re.d,Ce.x,Ce.y)}else{if(!M)return;Math.hypot(de-M.x,he-M.y)>5&&(M.moved=!0,E=null);let Ce=B()||M.button===1,Ve=Ce?null:a?.();if(L!=null&&!Ce){u?.(L,_e,Te,ee);return}if(Ve&&Ve!=="camera"){let $e=document.querySelector('[data-joint="'+Ve+'"]');$e&&($e.value=String(+$e.value+(_e-Te)*.5),$e.dispatchEvent(new Event("input",{bubbles:!0})))}else if(p&&(Ce||ee.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),H(_e,Te);else{let $e=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=x*_e*$e,e.pitch=g(e.pitch+Te*$e,s,o)}}w()});function $(ee){f.delete(ee.pointerId)&&(!S&&M&&!M.moved&&M.button===0&&ee.type==="pointerup"&&ee.timeStamp-M.t<260&&Math.hypot(ee.clientX-M.x,ee.clientY-M.y)<7?E&&ee.timeStamp-E.t<320&&Math.hypot(M.x-E.x,M.y-E.y)<24?(c?.(),E=null):E=M:E=null,M=null,F(),f.size||(S=!1,n.style.cursor=B()?"move":"grab"),w())}for(let ee of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(ee,$);window.addEventListener("blur",X);let ve,ye,ge;function K(){let ee=Math.log(ve/e.magnify),j=b()||Math.abs(ee)<.002;O(j?ve:e.magnify*Math.exp(.46*ee),ye,ge),T=j?0:requestAnimationFrame(K),t()}return n.addEventListener("wheel",ee=>{if(ee.preventDefault(),f.size)return;h?.();let j=ee.deltaY*(ee.deltaMode===1?16:ee.deltaMode===2?n.clientHeight:1);ve=g((T?ve:e.magnify)*Math.exp(-g(j,-300,300)*.0015),i,r),ye=ee.clientX,ge=ee.clientY,T||(T=requestAnimationFrame(K)),e.wheeling=!0,clearTimeout(U),U=setTimeout(()=>{e.wheeling=!1,w()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(w),e.observer.observe(n)):window.addEventListener("resize",w),e};function Fp(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{t.cancelCamera?.(),Object.assign(t,{auto:!0,yaw:-1,pitch:1,magnify:1,panX:0,panY:0}),i()},t.home(),n.addEventListener("pointerdown",()=>t.auto=!1),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home,anchor:()=>[(n.clientWidth-Math.min(48,n.clientWidth*.15))/2,n.clientHeight/2]}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}var Xn=n=>new Z(...n),xw=new Z(0,1,0),yw=2*Math.PI,Ml=(n,e,t)=>Math.max(e,Math.min(n,t));function Op(n,e,t,i,r,s,o){let a=Wr(e,o),c=new Uint8Array(t*t),l=new Uint8Array(t*t),u=t/i;for(let[d,h,p]of a){if(h<=0){for(let v=0;v<c.length;v++)c[v]++;continue}l.fill(0);for(let{points:v,indices:x}of n){let g=new Float32Array(v.length);for(let f=0;f<v.length;f+=3)g[f]=(v[f]-v[f+1]*d/h-r)*u+t/2,g[f+1]=(v[f+2]-v[f+1]*p/h-s)*u+t/2;for(let f=0;f<x.length;f+=3){let S=3*x[f],M=3*x[f+1],E=3*x[f+2];g[S+1]>g[M+1]&&([S,M]=[M,S]),g[M+1]>g[E+1]&&([M,E]=[E,M]),g[S+1]>g[M+1]&&([S,M]=[M,S]);let L=g[S+1],C=g[M+1],T=g[E+1];if(!(T<=0||L>=t||L===T))for(let U=Math.max(0,Math.ceil(L-.5));U<Math.min(t,T-.5);U++){let B=U+.5,b=B<C?S:M,w=B<C?M:E,H=g[S]+(B-L)*(g[E]-g[S])/(T-L),O=g[b]+(B-g[b+1])*(g[w]-g[b])/(g[w+1]-g[b+1]),z=Math.max(0,Math.ceil(Math.min(H,O)-.5)),I=Math.min(t,Math.ceil(Math.max(H,O)-.5));z<I&&l.fill(1,U*t+z,U*t+I)}}}for(let v=0;v<c.length;v++)c[v]+=l[v]}return c}function Sl(n,e=.34,t=.76){return new Ir({color:n,roughness:e,metalness:t,side:Dn})}function Md(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function wl(n,e,t,i){let r=new Xt(e,t);return r.position.copy(Xn(i)),n.add(r),r}function db(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}var hb=Sl(13145420,.28,.85),Bp=(n=8369062)=>new cl({color:n,roughness:.34,metalness:0,clearcoat:.85,clearcoatRoughness:.12,side:Dn});function kp(n){let e=new Zs,t=new Ys(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new sl({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let we=new bl,We=new $s(i);e.environment=We.fromScene(we,.04).texture,we.dispose(),We.dispose(),e.environmentIntensity=.75,i.toneMapping=id,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new dl(16775404,9008482,.9),o=new zo(16770747,3),a=new zo(13891327,2.4);a.position.set(-1,1,-2);let c=new Bi,l=new Bi,u=new Bi;e.add(c,l,u,s,o,a);let d=document.createElement("canvas");d.width=d.height=1024;let h=new Bo(d);h.colorSpace=si;let p=new ai({map:h,side:Dn,toneMapped:!1});h.anisotropy=8;let v=Sl(8873025),x=new ai({map:h,side:Dn,toneMapped:!1,color:13816530}),g,f,S,M=0,E=!1,L=document.createElement("canvas"),C=L.getContext("2d"),T=n.clientWidth<500?1152:1536,U=T;L.width=L.height=U;let B=new Bo(L);B.colorSpace=si,B.anisotropy=4;let b=wl(e,new js(1,1),new ai({map:B,toneMapped:!1,side:Dn}),[0,0,0]);b.rotation.x=-Math.PI/2,e.background=new wt(1449504);let w=Fp(n,ht),H=new pl(c,14920258);H.visible=!1,e.add(H);let O=-1,z=-1;function I(we){if(we===z)return;z=we;let We=[c,f,l][we];H.visible=!!We,We&&H.setFromObject(We),ht()}n.addEventListener("part",we=>I(we.detail<0?O:we.detail)),n.addEventListener("pick",we=>{O=we.detail,I(O)}),n.addEventListener("pointerleave",()=>I(O)),n.addEventListener("pointermove",we=>{if(we.buttons||we.pointerType!=="mouse")return;let We=n.getBoundingClientRect(),Ie=new us;Ie.setFromCamera(new Ut(2*(we.clientX-We.left)/We.width-1,1-2*(we.clientY-We.top)/We.height),t);let R=Ie.intersectObjects([c,f,l].filter(A=>A?.visible),!0)[0]?.object;for(;R&&![c,f,l].includes(R);)R=R.parent;I(R?[c,f,l].indexOf(R):O)});let F;n.addEventListener("pointerdown",we=>F=w.active.size>1?null:[we.clientX,we.clientY]),n.addEventListener("pointerup",we=>{if(!F||Math.hypot(we.clientX-F[0],we.clientY-F[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let We=n.getBoundingClientRect(),Ie=new us;Ie.setFromCamera(new Ut(2*(we.clientX-We.left)/We.width-1,1-2*(we.clientY-We.top)/We.height),t);let R=Ie.intersectObjects([c,f,l].filter(A=>A?.visible),!0)[0];R&&n.dispatchEvent(new CustomEvent("pick",{detail:R.object===f?1:R.object.parent===c?0:2}))});let X,$,ve,ye,ge,K="scene",ee=[],j=new Z,re=150,de,he,_e,Te,Ce=!1,Ve,$e=12683846,G=1516327;function xt(we,We,Ie){ve=we,ye=We,Ve=Ie,Md(c);let R=new Un;R.setAttribute("position",new bn(We.points,3)),R.setIndex(new bn(We.indices,1));let A=R.toNonIndexed();A.computeVertexNormals(),R.dispose();let J=new wt(Ie),ae=[],xe=A.attributes.position;for(let De=0;De<xe.count;De+=3){let Fe=we.planar||[De,De+1,De+2].every(st=>Math.hypot(xe.getY(st),xe.getZ(st))>we.radius*.998)||[De,De+1,De+2].every(st=>Math.abs(xe.getX(st))>we.length/2-.001)||[De,De+1,De+2].every(st=>xe.getY(st)<.001),Oe=J.clone().multiplyScalar(Fe?1.38:.055);for(let st=0;st<3;st++)ae.push(Oe.r,Oe.g,Oe.b)}A.setAttribute("color",new un(ae,3));let me=Sl(16777215,.34,.54);me.vertexColors=!0,me.envMapIntensity=.48,wl(c,A,me,[0,0,0]),we.planar&&(A.userData.assembled=xe.array.slice())}function pt(we,We,Ie,R){(We!==ye||Ve!==R.finish)&&xt(we,We,R.finish),ge=Ie,ge.references=R.references,K=R.view,w.fixed=K==="shadow"||K==="sun",Ce=R.explode,Md(u);let A=we.radius,J=we.length,ae=[[1,0,0],[0,1,0],[0,0,1]].map(ue=>Xn(Ie.forward(ue)));c.quaternion.setFromRotationMatrix(new Kt().makeBasis(...ae));let xe=ae[0].y>=0?-1:1,me=Math.min(...[0,1].map(ue=>ue*ae[1].y))-Math.abs(ae[2].y),De=JSON.stringify([R.receiver,ae,J]);if(E=R.follow,S!==De&&(f&&e.remove(f),g?.dispose(),f=null,g=_l(R.receiver,we,Ie),S=De,g)){let ue=Be=>Ie.inverse(Be);(g.vertices.some(Be=>{let[ot,yt,et]=ue(Be);return Math.abs(ot)<J/2&&yt>=0&&Math.hypot(yt,et)<A})||R.receiver.r<=A&&["coax","spiral"].includes(R.receiver.kind))&&(g.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),f=new Xt(g.g,R.receiver.material===hs?[p,x,x]:R.receiver.material==="Cer\xE1mica"?[p,Bp(16183524),hb]:[p,v,v]),e.add(f),v.color.set({Cer\u00E1mica:16183524,[io]:16184558,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388,[hs]:1317146}[R.receiver.material]),v.transparent=p.transparent=R.receiver.finish==="Transl\xFAcido",v.opacity=p.opacity=v.transparent?.65:1,v.roughness=R.receiver.finish==="Mate"?.84:.32,v.metalness=["Cer\xE1mica",io].includes(R.receiver.material)?.05:.52}let Fe=JSON.stringify([we.planar,we.separation,we.curved,we.arc,we.bend,we.edge,ae,J,A,R.post,R.gap,R.lift,R.lat,R.polar.forward([1,0,0]),R.polar.forward([0,1,0]),R.receiver,R.mounts,R.indexAngle,Ce]);if(Fe!==$){Md(l);let ue=bp(R.polar),Me=(Be,ot)=>Mp(yd(R.lib,we,R.gap,R.post+R.lift+Be,0,ue.lat,!1,ue.index,ot),we,Ie,R.polar,ue.lat,ue.turn);X=wp(R.lib,we,Ie,g,ye,Me,R.mounts),g&&R.mounts&&(X.arms?X.mountError:X.mounts?.length!==2)&&(g.warning="Sujeci\xF3n incompleta. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.");for(let Be of X.parts){let ot=new Un;ot.setAttribute("position",new un(Be.mesh.vertices.flat(),3)),ot.setIndex(Be.mesh.faces.flat());let yt=Be.smooth?Np(ot,.7):ot.toNonIndexed();Be.smooth||yt.computeVertexNormals(),yt!==ot&&ot.dispose();let et={Lat\u00F3n:$e,Aluminio:2372408,"Resina opaca":2372408,[io]:16184558,Cer\u00E1mica:16051424,Bronce:11959875,Acero:11188412}[Be.material]||G;wl(l,yt,Be.material==="Cer\xE1mica"?Bp():Sl(et),Be.dir.map(Dt=>Ce?Dt*(Be.name==="16-soporte"?A*1.5+30:9):0))}$=Fe}let Oe=Xn([0,X.H+8,0]);l.position.copy(Oe),he=Oe.clone().add(Xn(X.center));let st=he.y;if(c.position.copy(he),f){f.position.copy(he);let ue=X.parts.find(Me=>Me.name==="16-soporte")?.dir;Ce&&ue?f.position.addScaledVector(Xn(ue),A*1.5):Ce&&(f.position.z+=A*2)}if(we.planar){let ue=c.children[0].geometry,Me=ue.attributes.position;if(ue.userData.expanded!==Ce){let Be=ue.userData.assembled;for(let ot=1;ot<Be.length;ot+=3)Me.array[ot]=Be[ot]+(Ce&&ot>=3*ye.split?A*.7:0);Me.needsUpdate=!0,ue.computeBoundingSphere(),ue.userData.expanded=Ce}}else Ce&&c.position.addScaledVector(ae[0],10);if(o.position.copy(Xn(Ie.world)).multiplyScalar(200),o.intensity=Ie.alt>0?3.5:0,e.updateMatrixWorld(!0),ee=[...c.children,...l.children].map(db),f){let ue=f.geometry.attributes.position.clone().applyMatrix4(f.matrixWorld).array;ee.push({points:ue,indices:f.geometry.index.array,color:v.color,wall:!0}),Ip(g,ee,Ie,he,d,R.fast,_d(we,Ie,he)),h.needsUpdate=!0}if(f&&E&&w.auto&&K==="scene"&&Ie.alt>0&&!we.seasonal){let ue=Xn(Ie.world).addScaledVector(ae[0],-Xn(Ie.world).dot(ae[0])).normalize(),Me=Ie.world[2]>0?-1:1;M=R.fast&&M?Ml(Me,M-.12,M+.12):Me;let Be=ue.applyAxisAngle(ae[0],48*M*Math.PI/180);Be.y+=.35,Be.normalize(),w.yaw=Math.atan2(Be.x,Be.z),w.pitch=Ml(Math.asin(Be.y),.3,1.3)}let Se=Xn(Ie.world),Ge=ue=>ue.clone().addScaledVector(Se,-ue.y/Se.y);de=Ie.alt>.5?Ge(he):new Z;let lt=new pi;for(let ue of[he,de,new Z,Oe])lt.expandByPoint(ue);let Je=new pi;for(let ue of[-J/2,J/2])for(let Me of[-A,A]){let Be=he.clone().addScaledVector(ae[0],ue).addScaledVector(ae[2],Me);lt.expandByPoint(Be),lt.expandByPoint(Be.clone().addScaledVector(ae[1],A)),Ie.alt>2&&Je.expandByPoint(Ge(Be))}Ie.alt>2&&lt.union(Je),j=lt.getCenter(new Z);let Ue=lt.getSize(new Z);if(re=Math.max(Ue.x,Ue.z,Ue.y,J)*1.09,K==="detail"&&(j=he.clone().addScaledVector(ae[1],A*.4),re=J*1.1),K==="shadow"&&Ie.alt>2){j=de.clone();let ue=Je.getSize(new Z);re=Math.max(ue.x,ue.z,A*2)*1.12}if(Te=j.clone(),Te.y=0,_e=re*2.45,K==="scene"&&(j=he.clone().multiplyScalar(.5),re=Math.max(J*2,st*2),Te=j.clone(),Te.y=0,_e=Math.max(re*3.2,...Ie.references.filter(ue=>ue.alt>=12).map(ue=>2.35*(st+J/2+A)/ue.world[1]))),K==="scene"&&E&&!f&&Ie.alt>0&&(Te.copy(de).multiplyScalar(.5),Te.y=0,_e=Math.max(_e,2.4*de.length()+J*2),re=Math.max(re,de.length())),K==="scene"&&f&&(_e=Math.max(_e,Math.max(...g.vertices.map(ue=>Xn(ue).length()))*3)),R.rays&&Ie.alt>0&&!Ce){let ue=0,Me=0;for(let Be of we.cells){let ot=pr(we,Be,Ie.local);if(ot.open?ue>=16:Me>=5)continue;ot.open?ue++:Me++;let yt=he.clone().add(Xn(Ie.forward([Be.x,Be.y||0,Be.z]))),et=ot.open&&g?.trace(yt.clone().sub(he),Se.clone().negate()),Dt=et?et.point.clone().add(he):ot.open?Ge(yt):yt,zt=yt.clone().addScaledVector(Se,ot.open?A*2.35:ot.end/Math.max(.001,Ie.local[1])),ln=new Oo(new Un().setFromPoints([zt,Dt]),new Js({color:ot.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));ln.renderOrder=5,u.add(ln),ot.open&&wl(u,new ll(.31,8,6),new ai({color:16757557}),Dt)}}let ft=R.fast;U=ft?Math.round(T*2/3):T,L.width!==U&&(B.dispose(),L.width=L.height=U);let qe=ft?1:7,Tt=Ie.alt>0?Op(ee,Ie.world,U,_e,Te.x,Te.z,qe):null,q=Ie.alt>0&&!f?Op([_d(we,Ie,he)],Ie.world,U,_e,Te.x,Te.z,1):null,je=C.createImageData(U,U),le=je.data,be=327;for(let ue=0;ue<U*U;ue++){let Me=ue%U/U-.5,Be=Math.floor(ue/U)/U-.5;be=be*16807%2147483647;let ot=(be/2147483647*7-3.5)*Ml((.5-Math.max(Math.abs(Me),Math.abs(Be)))*22,0,1),yt=Tt?1-Tt[ue]/qe:0,et=(Tt?1:0)+Ml((.5-Math.max(Math.abs(Me),Math.abs(Be)))*22,0,1)*(yt-(Tt?1:0)+.012*Math.sin(75*Me+12*Be)),Dt=q?.[ue]?Dr.signal:Dr.table;for(let zt=0;zt<3;zt++)le[4*ue+zt]=Dr.shadow[zt]+(Dt[zt]-Dr.shadow[zt])*et+ot*.35;le[4*ue+3]=255}return C.putImageData(je,0,0),B.wrapS=B.wrapT=tr,b.position.copy(Te),b.scale.set(_e,_e,1),e.background.set(Ie.alt>0?1777697:790545),B.needsUpdate=!0,ht(),{receptor:g,height:st,check:g&&!R.fast?ro(g,we,Ie):null}}function ht(){if(H.visible&&[c,f,l][z]&&H.setFromObject([c,f,l][z]),!ve||!n.clientWidth||!n.clientHeight)return;if(K==="flat"&&g){let Je=document.getElementById("unfold");Je.width=d.width,Je.height=d.height,Je.getContext("2d").drawImage(d,0,0),Je.style.aspectRatio=g.width+"/"+g.height;return}let we=n.clientWidth,We=n.clientHeight,Ie=we/We,{yaw:R,pitch:A}=w,J=new Z(Math.sin(R)*Math.cos(A),Math.sin(A),Math.cos(R)*Math.cos(A));K==="shadow"&&J.set(0,1,1e-5),K==="sun"&&(J=Xn(ge.world)),b.visible=K!=="sun",t.up.set(0,1,0),K==="shadow"&&t.up.set(...ve.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(j).addScaledVector(J,re*3),t.lookAt(j),t.updateMatrixWorld();let ae=new pi,xe=new Z,me=Xn(ge.world),De=Je=>ae.expandByPoint(Je.clone().applyMatrix4(t.matrixWorldInverse));for(let Je of ee.slice(0,K==="detail"||K==="shadow"?1:ee.length)){let Ue=Je.points;for(let ft=0;ft<Ue.length;ft+=3)xe.fromArray(Ue,ft),K!=="shadow"&&De(xe),K==="scene"&&E&&!f&&ge.alt>2&&De(xe.clone().addScaledVector(me,-xe.y/me.y)),K==="shadow"&&ge.alt>2&&De(xe.addScaledVector(me,-xe.y/me.y))}if(K==="scene"&&!f)for(let Je of E?[ge]:ge.references.slice(0,1)){if(Je.alt<=(E?0:12))continue;let Ue=Xn(Je.world),ft=ee[0].points;for(let qe=0;qe<ft.length;qe+=3)xe.fromArray(ft,qe),De(xe.addScaledVector(Ue,-xe.y/Math.max(Ue.y,.045)))}ae.isEmpty()&&De(j);let Fe=ae.getSize(new Z),Oe=ae.getCenter(new Z),st=Math.min(48,we*.15),Se=globalThis.solarFrame(we-st,We,Fe.x,Math.max(ve.radius*1.6,Fe.y),1.12)/w.magnify,Ge=Oe.x-(w.panX-st/2)*Se/We,lt=Oe.y+w.panY*Se/We;if(Object.assign(t,{left:Ge-Se*Ie/2,right:Ge+Se*Ie/2,top:lt+Se/2,bottom:lt-Se/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),f&&(f.visible=K!=="shadow"),c.visible=l.visible=K!=="shadow",u.visible=K==="scene",i)i.setPixelRatio(w.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(we,We,!1),i.render(e,t);else{n.width=we,n.height=We;let Je=ue=>{let Me=ue.project(t);return[(1+Me.x)*we/2,(1-Me.y)*We/2,Me.z]},Ue=(ue,Me)=>Je(Te.clone().add(new Z(ue,0,Me))),[ft,qe]=Ue(-_e/2,-_e/2),[Tt,q]=Ue(_e/2,-_e/2),[je,le]=Ue(-_e/2,_e/2);if(r.fillStyle=ge.alt>0?"#1b2021":"#0c1011",r.fillRect(0,0,we,We),r.save(),r.setTransform(Tt-ft,q-qe,je-ft,le-qe,ft,qe),b.visible&&r.drawImage(L,0,0,1,1),r.restore(),K==="shadow")return;let be=[];for(let{points:ue,indices:Me,color:Be,wall:ot}of ee){let yt=[];for(let et=0;et<ue.length;et+=3)yt.push(Je(new Z().fromArray(ue,et)));for(let et=0;et<Me.length;et+=3){let[Dt,zt,ln]=[yt[Me[et]],yt[Me[et+1]],yt[Me[et+2]]];if((zt[0]-Dt[0])*(ln[1]-Dt[1])>(ln[0]-Dt[0])*(zt[1]-Dt[1]))continue;let ci=new er(...[0,1,2].map(Rn=>new Z().fromArray(ue,Me[et+Rn]*3))).getNormal(new Z);if(ot&&et<g.inner.length*3){let Rn=g.g.attributes.uv,yi=[Me[et],Me[et+1],Me[et+2]].map(_i=>[Rn.getX(_i)*d.width,(1-Rn.getY(_i))*d.height]);be.push([Dt,zt,ln,Dt[2]+zt[2]+ln[2],yi]);continue}be.push([Dt,zt,ln,Dt[2]+zt[2]+ln[2],(ue===ee[0].points?new wt(Ve):Be.clone()).multiplyScalar(.45+Math.max(0,ci.dot(Xn(ge.world)))).getStyle()])}}for(let[ue,Me,Be,,ot]of be.sort((yt,et)=>et[3]-yt[3])){if(Array.isArray(ot)){let yi=function(xn){let cr=((Me[xn]-ue[xn])*(ci-et)-(Be[xn]-ue[xn])*(zt-et))/Rn,Li=((Be[xn]-ue[xn])*(Dt-yt)-(Me[xn]-ue[xn])*(ln-yt))/Rn;return[cr,Li,ue[xn]-cr*yt-Li*et]},[[yt,et],[Dt,zt],[ln,ci]]=ot,Rn=(Dt-yt)*(ci-et)-(ln-yt)*(zt-et),_i=yi(0),bi=yi(1);r.save(),r.beginPath(),r.moveTo(ue[0],ue[1]),r.lineTo(Me[0],Me[1]),r.lineTo(Be[0],Be[1]),r.closePath(),r.clip(),r.setTransform(_i[0],bi[0],_i[1],bi[1],_i[2],bi[2]),r.drawImage(d,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=ot,r.lineWidth=.55,r.beginPath(),r.moveTo(...ue.slice(0,2)),r.lineTo(...Me.slice(0,2)),r.lineTo(...Be.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let ue of u.children.filter(Me=>Me.isLine)){let Me=ue.geometry.attributes.position;r.strokeStyle=ue.material.color.getStyle(),r.beginPath();for(let Be=0;Be<2;Be++)r.lineTo(...Je(new Z().fromBufferAttribute(Me,Be)).slice(0,2));r.stroke()}}}return{update:pt,state:w,draw:ht,webgl:!!i,get kit(){return X},get receiver(){return g},surface:d}}var El,zp,k=n=>document.getElementById(n),Gp=n=>document.querySelector(n),Nn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Vp=n=>Math.round(n*100)+" %",fb=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function pb(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=fb[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function mb(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function Al(n,e,t,i){if(i?.startsWith("Micro"))return Xl(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,c)=>Array.from({length:e},(l,u)=>+(o[4*(c*e+u)+3]>85)))}var Td=n=>n.map(e=>k("font").value==="Digital"?pb(Nn(e)):k("font").value==="Typewriter"?mb(Nn(e)):Al(Nn(e),31,13,k("font").value)),Ii=SunIdentity,Tl=Ii.route(),It=Tl.family==="ring"?Ii.last("digital"):Tl.mode,Lt=Tl.family==="planar",oo=!1,ut=n=>Number(k(n).value),Ul=new URL(".",document.currentScript.src);Ii.mount(It,Lt);k("date").value=new Date().toISOString().slice(0,10);mh();lp();Ap();Ph(k);Yd(k);k("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Forma de las l\xE1minas<select id="shape"><option value="flat">Planas</option><option value="curved">Curvas</option></select></label><label id="arcLabel">Arco<select id="arc"><option value="auto">Autom\xE1tico</option>'+[...na].reverse().map(n=>'<option value="'+n+'">'+n+"\xB0</option>").join("")+'</select></label><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="40" value="4" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="3" value=".1" required></label><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');k("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var Cl=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),gs=()=>Object.fromEntries(Cl.map(n=>[n.id,n.value])),Hp=gs(),Rl,Cd;function Gi(n){for(let e of Cl)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var gb=["lat","lon","city","zone","date","locality","elev"],wd=()=>Lt&&k("shape").value==="curved",Wp=()=>(Lt?"planar.":"")+It;function qp(n){if(n?.surface==="Blanco mate"&&(n={...n,surface:"Cer\xE1mica"}),!(n&&("screenSize"in n?["3.4","2.6","2"].includes(n.screenSize):n.receiver==="off")))return n;let t=["screenSize","mounts",..."screenSize"in n?n.surface===hs?["surface"]:[]:["receiver","surface","sheen"]];return Object.fromEntries(Object.entries(n).filter(([i])=>!t.includes(i)))}function Xp(){Rl=(Lt?"sunmagic.planar.3.":"sunmagic.3.")+It;let n=It==="digital";Gi(Hp),k("font").value=It==="poem"?"MicroPlus":Lt||It==="custom"?"Micro":"Digital",k("count").value=n?19:It==="video"?7:3,k("center").value=n?"13:00":"12:00",k("width").value=Lt?.24:n?.66:It==="calendar"?.64:.52,k("webMin").value=n&&!Lt?Hp.webMin:.4,k("program").value="custom",Cd=gs();try{let i=JSON.parse(localStorage.getItem(Rl));Gi(qp(i)),Gi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}document.body.dataset.family=Lt?"planar":"digital";let e={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},t=k("defaults");Ii.refresh(document.body.dataset.family,It,e[It]),t.textContent="Restaurar modelo",k("variant").parentElement.after(t),document.title=(Lt?"SunPlanar \xB7 ":"")+Ii.program(It)+" \xB7 Taller solar"}Xp();function jp(){try{let n=JSON.parse(localStorage.getItem(Rl))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var gn=kp(k("scene"));k("render").textContent=gn.webgl?"WebGL 2":"Canvas 3D";var kt,qo=0,Rd=[],Xo,Ae,xi,ar,Pi,Ft,Hi,Fn,Pl,Il,vn=!1,rn=jp(),Ri="scene",on=0,Sd="",Sn,jo,ps=n=>k(n).getAttribute("aria-pressed")==="true",jn=(n,e)=>k(n).setAttribute("aria-pressed",String(e));function Hn(){clearTimeout(Pl),Pl=null,k("play").textContent="\u25B6 Simular"}function lo(){cancelAnimationFrame(Il),Il=null,jn("spin",!1)}function Yo(n){vn=!1,qo++,Hn(),k("status").hidden=!1,k("status").textContent=n,k("scene").hidden=!xi,xi&&(k("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),k("fit").disabled=!0,k("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])k(e).disabled=!0}var Wi=()=>k("program")?.value==="dual",Fr=()=>({m:Ae,mesh:xi,frames:ar,times:Wi()&&Ft?[...Ft.slice(0,-1),...Ft.map(n=>n+360)]:Ft,position:Yn,target:ao,lib:Xo,sun:Sn,viewer:gn,valid:vn,minute:Fn,mode:It,center:Pi,step:Hi});cp(Fr,Cn,Ur,ro);var vb=Tp(Fr,Ur),xb=gh(Fr,Cn),Pt,lr,ms;function fs(){if(k("sequenceData").value)return JSON.parse(k("sequenceData").value);let n=k("date").value,e=n.slice(0,4),t=ut("count"),i=parseInt(k("interval").value),r=Array.from({length:t},(o,a)=>k("center").valueAsNumber/6e4+(a-(t-1)/2)*i),s=It==="digital"?Td(r):It==="poem"?sa[0].split(`
`).map(o=>Al(o,48,14,"MicroPlus")):It==="calendar"?["-23","0","+23"].map(o=>Al(o,17,5,"Micro")):It==="custom"?[Xl("SOL",!1)]:r.map((o,a)=>oa(It,0,a/Math.max(1,t-1)));return{date:n,n:t,step:i,center:k("center").value,kind:It==="calendar"?"point":"series",type:It==="digital"?"clock":"custom",preset:k("program").value,font:k("font").value,base:s,art:{},points:It==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:n,hour:k("center").value,duration:0}]}}function Ed(n,e=0){let t=Xi(n),i=k("font").value;k("font").value=n.font;let r=n.type==="clock"?Td(t.map(u=>u.t+e)):n.base;k("font").value=i;let s=t.map((u,d)=>!e&&n.art[d]||r[d%r.length]),o=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,a=k("resolution").value==="native",c=a?Math.max(...s.map(u=>u[0].length)):ut("mx"),l=a?Math.max(...s.map(u=>u.length)):ut("my");if(!(c>=2&&c<=256&&l>=2&&l<=64))throw Error("Revisa la resoluci\xF3n");if(o&&s.some((u,d)=>n.texts[d]!=null&&(u.length>l||u[0].length>c)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,d)=>a||o&&n.texts[d]!=null?jd(u,c,l):Sh(u,c,l))}function Pd(n){let e=pa(n,ut("lat"));k("sequenceData").value=JSON.stringify(n),k("program").value=e.point?"custom":n.preset,k("font").value=n.font,k("center").value=Nn(e.center),k("count").value=e.slots.length,k("interval").value=n.step+" min",k("designDelta").value=e.slots[0].delta.toFixed(3)}function Yp(n){vn&&(Hn(),n.date!==k("date").value?(k("date").value=n.date,Fn=n.t,Cn(!1)):Qn(n.t))}var Nr=Th(Wp(),Ed,async n=>{let e=gs(),t=rn;Pd(n),k("date").value=Xi(n)[0].date,rn=-1;let i=on+1;if(await Cn(),on!==i)return!1;if(!vn){let r=k("status").textContent;throw Gi(e),rn=t,await Cn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},Yp,fs,(n,e)=>Al(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function $o(n=!1){let e=fs();Pd(e),Nr.recover(e,n)}$o(!0);function Id(){lr?.terminate(),lr=null,ms?.(Error("C\xE1lculo cancelado")),ms=null}var li=Yl(It,Ul,()=>{++on,Id(),Cn(!1,!0)},()=>{vn&&Qn(Fn)});function yb(n){return new Promise((e,t)=>{lr??(lr=new Worker(new URL("worker.js?v=070",Ul))),ms=t,lr.onmessage=({data:i})=>{ms=null,i.error?t(Error(i.error)):e(i.mesh)},lr.onerror=i=>{ms=null,lr.terminate(),lr=null,t(Error(i.message||"Motor no disponible"))},lr.postMessage(n)})}async function Cn(n=!0,e=!1){if(!Xo)return;k("fit").disabled=!1;let t=++on;if(ms&&Id(),li.idle(),e){if(!El){Yo("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),k("generate").disabled=!1;return}Gi(El),rn=zp}Hn(),clearTimeout(jo),k("report").textContent="";try{for(let u of Cl)u.removeAttribute("aria-invalid");let i=Cl.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=fs();Pt=pa(r,ut("lat")),Pi=Pt.center,oo=Pt.calendar,Hi=+r.step,Ft=Pt.slots.map(u=>u.t);let s=Ft.length;if(!Pt.point&&(s-1)*Hi>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(Pt.point&&Pt.slots.some((u,d)=>Pt.slots.slice(0,d).some(h=>Math.hypot(u.delta-h.delta,(u.t-h.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(k("tracking").value==="auto"&&(k("trim").value=(Pt.point?Pt.tilt:qr(Qt(k("date").value),(s-1)*Hi/2)).toFixed(2)),vo(k("date").value,Pi,ut("lon"),k("zone").value),ar=Ed(r),Wi()){let u=Ed(r,360);ar=ar.map((d,h)=>d.map((p,v)=>[...p,0,0,...u[h][v]]))}li.dimensions(ar[0]);let o=ut("webMin"),a=k("lockD").value==="yes",c=Lt?{d:ut("diam"),w:ut("width")}:Ch(ar[0].length,ut("diam"),ut("width"),ut("ratio"),o,a,k("lockW").value==="yes");if(a&&c.d>ut("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(c.d*100)/100+" mm o reduce filas.");a||(k("diam").value=Math.ceil(c.d*1e4)/1e4),k("width").value=Math.max(.05,c.w),li.dimensions(ar[0]);let l=JSON.stringify([o,ar,Pt.slots,Pt.point,Lt,k("shape").value,k("arc").value,ut("separation"),ut("foil"),ut("diam"),ut("width"),Hi,rn,ut("ratio"),ut("designDelta")]);if(l!==Sd){let u=Zl(ar,ut("diam")/2,ut("width"),Hi,oo,rn);if(Lt)fh(u,Pt,ut("separation"),ut("foil"),o,k("shape").value,k("arc").value);else{Pt.point?Ah(u,Pt):Kl(u,Pt.slots[0].delta,Hi),u.seasonal=oo;let h=ut("ratio")/100;u.axial*=h,u.slot=Math.min(u.slot*h,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let p of u.columns)p.x*=h;for(let p of u.cells)p.x*=h;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((h,p)=>h+p.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");vn=!1;for(let h of["play","save","export","generate","fit","auto","audit","minute"])k(h).disabled=!0;li.busy(Lt?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((h,p)=>h+p.cuts.length,0)+" conductos");let d=await yb(u);if(t!==on)return;xi=d,Ae=u,Sd=l}_b();for(let[u,d]of[["col",Ae.cols],["row",Ae.rows]])k(u).max=d,k(u).value=Math.max(1,Math.min(d,Math.round(ut(u))||1));kt=nh(ut("lat"),Qt(k("date").value)),k("minute").min=kt.start,k("minute").max=kt.end,k("rise").textContent=kt.kind==="normal"?"\u2191 "+Nn(kt.start):kt.kind==="day"?"D\xEDa polar":"Noche polar",k("set").textContent=(kt.kind==="normal"?"\u2193 ":"")+Nn(kt.end),k("minute").disabled=k("play").disabled=!1,k("strip").replaceChildren();for(let[u,d]of Fr().times.entries()){let h=document.createElement("button");h.textContent=(Pt.point?Pt.slots[u].date.slice(5)+" \xB7 ":"")+Nn(d),h.disabled=!Pt.point&&(d<kt.start||d>kt.end||kt.kind==="night"),h.onclick=()=>{Hn(),Pt.point?Yp(Pt.slots[u]):Qn(d)},k("strip").append(h)}k("span").textContent=Ae.cols+" \xD7 "+Ae.rows+" celdas \xB7 "+Nn(Ft[0])+" \u2013 "+Nn(Ft[s-1]+(Wi()?360:0)),k("size").textContent=k("dimensions").textContent=Ae.length.toFixed(1)+" \xD7 "+(2*Ae.radius).toFixed(1)+" \xD7 "+(Ae.curved?Ae.separation+Ae.thickness+Ae.bend*(1-Math.cos(Ae.edge)):Lt?Ae.separation+Ae.thickness:Ae.radius).toFixed(2)+" mm \xB7 Tabique "+(Lt?Ae.web:Ae.axial-Ae.slot).toFixed(2)+(Ae.curved?" mm \xB7 Arco "+Ae.arc+"\xB0 \xB7 Radio interior "+Ae.bend.toFixed(1):"")+" mm \xB7 "+(xi.volume/1e3).toFixed(1)+" cm\xB3",k("status").textContent="",k("status").hidden=!0,k("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])k(u).disabled=!1;if(vn=!0,xb(),Nr.refresh(),li.sync(Ae),Ld(),Lt){let u=Ae.curved?50*Ae.thickness/Ae.bend:0,d=[Ae.missed?.length?Ae.missed.length===1?"1 hora incompleta":Ae.missed.length+" horas incompletas":"",u>1?"l\xE1mina r\xEDgida para curvar":"",Ae.web<ut("wallLimit")?"tabique fino":"",Ae.width<ut("detailLimit")?"abertura peque\xF1a":"",Ae.merged?Ae.merged+" ventanas unidas":""].filter(Boolean);k("risk").textContent=d.length?"\u26A0 Revisar \xB7 "+d.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",k("buildAdvice").textContent=k("exportAdvice").textContent="Dos l\xE1minas de "+Ae.thickness+" mm. Hueco libre "+(Ae.separation-Ae.thickness).toFixed(3)+" mm. Abertura "+Ae.width+" mm. Tabique m\xEDnimo de dise\xF1o "+Ae.web.toFixed(3)+" mm. "+(Ae.curved?"Radio interior "+Ae.bend.toFixed(1)+" mm. Se cortan en plano, con "+Ae.spans.back.toFixed(1)+" mm de desarrollo la entrada y "+Ae.spans.front.toFixed(1)+" mm la salida, y se curvan al meterlas en el marco. "+(u>1?"Con este grosor se estiran un "+u.toFixed(1)+" % al curvarlas. Usa una l\xE1mina m\xE1s fina o imprime el modelo 3D. ":"El modelo STL ya sale curvado. "):"")+"Comprueba el ancho de corte y las fugas antes de fabricar."}else $d(k,Ae);vb(),Rd=[],Eb(++qo),Qn(n?Ft[Pt.point?0:Math.floor(s/2)]:Fn??Pi),El=gs(),zp=rn;try{localStorage.setItem(Rl,JSON.stringify({...gs(),blocked:rn})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(gb.map(u=>[u,k(u).value]))))}catch{}}catch(i){if(t!==on)return;Yo(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===on&&(li.idle(),k("generate").disabled=!1,k("fit").disabled=!vn)}}var Yn=(n,e)=>Gr(ut("lat"),e,n,Pi+(Wi()&&n>=720?360:0),ut("trim"),oo,ut("offset"));function _b(){if(k("receiver").value!=="screen")return;let n=Qt(k("date").value),e=[];if(Pt.point)for(let i of Pt.slots)e.push({s:Yn(i.t,i.delta),label:i.date.slice(8)+"/"+i.date.slice(5,7),major:!0,program:!0});else{for(let i of Ft)e.push({s:Yn(i,n),label:Nn(i),major:i%60===0||Ft.length<8,program:!0});for(let i=Math.ceil(Ft[0]/60)*60;i<=Ft.at(-1);i+=60)Ft.includes(i)||e.push({s:Yn(i,n),label:Nn(i),major:!0})}let t=ap({m:Ae,marks:e,scale:ut("screenSize"),color:k("surface").value===hs?"#e9d9b4":void 0,titles:[Pt.point?"D\xCDA / MES":"HORA SOLAR","LATITUD "+ut("lat").toFixed(1).replace(".",",")+"\xB0"]});if(t){k("radius").value=t.r,k("aperture").value=t.arc,k("envelope").value=JSON.stringify(t.profile),k("marks").value=JSON.stringify(t.art);for(let i of["rx","ry","rz","tilt"])k(i).value=0}}var ao=(n,e)=>Pt.point?Eh(Pt,n,e):oo?e<-11.72?0:e>11.72?2:1:Math.round((n-(Wi()&&n>=720?360:0)-Ft[0])/Hi);function bb(n=!1){if(vn){Ri==="shadow"&&k("receiver").value!=="off"&&(Ri="flat",jn("shadow",!1),jn("flat",!0)),Ri==="flat"&&k("receiver").value==="off"&&(Ri="scene",jn("flat",!1),jn("sceneView",!0)),k("scene").hidden=!1;let e=gn.update(Ae,xi,Sn,{receiver:bd(),indexAngle:-(Pi-720)/4+ut("offset"),mounts:k("mounts").value==="yes",lib:Xo,lat:ut("lat"),post:ut("post"),gap:ut("clearance"),polar:oo?Sn:Gr(ut("lat"),0,720,Pi+(Wi()&&Fn>=720?360:0),0,!1,ut("offset")),follow:ps("follow"),view:Ri,references:[720,Pi].map(t=>Yn(t,Qt(k("date").value))),fast:n,rays:ps("rays"),explode:ps("explode"),lift:ut("lift"),finish:k("finish").value});Lp(e,Ri==="flat",Ae)}}function Qn(n,e=!1){if(!vn)return;Fn=n=Math.min(kt.end,Math.max(kt.start,Math.round(n))),k("minute").value=n;let t=k("date").value,i=Qt(t);Sn=Yn(n,i);let r=$p(n,i),s=ni(Ae,Sn,r,!e);Rh(Ae,r,s,Ad),k("state").textContent=Sb[fr(Sn,s,r>=0)],Dl(),Gp("output").textContent=Nn(n),Wi()&&(k("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),k("civil").textContent=vo(t,n,ut("lon"),k("zone").value),k("metrics").innerHTML=["Altura "+Sn.alt.toFixed(1)+"\xB0","Se\xF1al "+Vp(s.signal),"Fuga "+Vp(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),k("notice").textContent=[Ae.missed?.length?"Con este arco faltan puntos a las "+Ae.missed.map(({k:a})=>(Pt.point?Pt.slots[a].date.slice(5)+" ":"")+Nn(Pt.slots[a].t)).join(", ")+". Reduce el arco o el espesor, o ampl\xEDa la abertura y la separaci\xF3n":"",gn.kit&&gn.receiver&&gn.kit.center[1]+gn.kit.H+8+gn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",Sn.alt<=0?"Sol bajo el horizonte":Sn.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Ae.axial-Ae.slot<.35?"Tabiques menores de 0,35 mm":"",ps("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",rn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(k("strip").children).forEach((a,c)=>a.setAttribute("aria-pressed",String(Fr().times[c]===n&&(!Pt.point||c===r))));let o=k("strip").querySelector('[aria-pressed="true"]');if(o){let a=k("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}bb(e),Ad()}var Ll=()=>Ae.cells[(ut("row")-1)*Ae.cols+ut("col")-1];function Mb(n,e,t){let[i,r,s]=Sn.local,o=Math.floor(e.id/Ae.cols),a=230/(Ae.separation+2*Ae.thickness),c=Ae.bend+Ae.separation,l=g=>300+a*(g-e.z),u=g=>285-a*(g-e.y),d=(g,f,S)=>{let M=(E,L)=>{n.beginPath();for(let C of[g,g+Ae.thickness]){let T=Array.from({length:121},(U,B)=>E+(L-E)*(C===g?B:120-B)/120);for(let U of T)n.lineTo(l(C*Math.sin(U)),u(C*Math.cos(U)-Ae.bend))}n.closePath(),n.fill()};n.fillStyle=S,M(-Ae.edge,Ae.edge),n.fillStyle="#efe5cd";for(let[E,L]of f)M(E,L)},h=Ae.rowsAt.flatMap((g,f)=>Ae.cells[f*Ae.cols+e.col].windows.length?[[g.lo,g.hi]]:[]);d(Ae.bend,h,"#223535"),d(c,Ae.rowsAt.flatMap((g,f)=>Ae.cells[f*Ae.cols+e.col].windows.map(S=>[S.lo,S.hi])),"#223535");let p=t.open?Ae.separation*1.35:t.end,v=s/Math.max(1e-4,r),x=t.open?-Ae.separation*.12:0;n.beginPath(),n.moveTo(l(e.z+v*x),u(e.y+x)),n.lineTo(l(e.z+v*p),u(e.y+p)),n.lineWidth=4,n.strokeStyle=t.open?"#168459":"#b65229",n.stroke(),k("probe").textContent=(Sn.alt<=0?"Noche":t.open?"Paso libre":"Bloqueado")+" \xB7 Fila "+(o+1)+" a "+(e.phi*180/Math.PI).toFixed(1)+"\xB0 del centro del arco \xB7 "+Ae.separation+" mm entre l\xE1minas",k("block").textContent=rn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}function Ad(){if(!vn||!Ll())return;let n=k("cut").getContext("2d"),e=Ll(),t=Ae.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),Lt){let s=pr(Ae,e,Sn.local);if(Ae.curved)return Mb(n,e,s);n.fillStyle="#223535";let o=560/Ae.pitch;for(let[a,c]of[[265,Ae.front],[60,Ae.back]]){n.fillRect(20,a,560,12),n.save(),n.fillStyle="#efe5cd";for(let l of c)e.x+Ae.length/2>=l.x&&e.x+Ae.length/2<=l.x+l.w&&Math.abs(l.y+l.h/2-Ae.height/2-e.z)<Ae.pitch/2&&n.fillRect(300+o*(l.y-Ae.height/2-e.z),a,l.h*o,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+o*s.end*Sn.local[2]/Math.max(1e-4,Sn.local[1]),277-217*s.end/Ae.separation),n.lineWidth=4,n.strokeStyle=s.open?"#168459":"#b65229",n.stroke(),k("probe").textContent=(Sn.alt<=0?"Noche":s.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+Ae.separation+" mm",k("block").textContent=rn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";for(let{z:s,slope:o}of Ae.columns[e.col].cuts)n.beginPath(),n.moveTo(s-Ae.width/2,0),n.lineTo(s+Ae.width/2,0),n.lineTo(s+Ae.width/2+o*t,t),n.lineTo(s-Ae.width/2+o*t,t),n.fill();n.restore();let r=pr(Ae,e,Sn.local);n.lineWidth=3/i,n.strokeStyle=r.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+r.end*Sn.local[2]/Math.max(Sn.local[1],1e-8),r.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),k("probe").textContent=Sn.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",k("block").textContent=rn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}k("block").onclick=()=>{Ll()&&(rn=rn>=0?-1:Ll().id,Cn(!1))};k("date").onchange=()=>Cn(!1);Gp("aside").onchange=n=>{if(n.target.id==="shape"){Ld();let[e,t]=wd()?[["4","0.24"],["5","0.3"]]:[["5","0.3"],["4","0.24"]];It==="digital"&&+k("separation").value==+e[0]&&+k("width").value==+e[1]&&([k("separation").value,k("width").value]=t)}if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&It==="digital"){let e=(ut("count")-1)*Hi/2;k("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(k("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(k("city").value="Personalizada"),["row","col"].includes(n.target.id))return Ad();["count","center","interval","font"].includes(n.target.id)&&(rn=-1),Cn(["count","center","interval","program"].includes(n.target.id))}};k("align").onclick=()=>{k("tracking").value="auto",Cn(!1)};k("auto").onclick=async()=>{if(Hn(),k("lockW").value==="yes"){k("notice").textContent="Libera la ranura para optimizar.";return}let n=++on,e=Qt(k("date").value),t=Math.min(6,Ae.pitch*.89,Ae.pitch-ut("webMin"),Ae.radius*Math.tan(Hi*Math.PI/720)*1.32),i=-1/0,r=Ae.width;k("auto").disabled=!0,k("audit").disabled=!0,k("fit").disabled=!0;let s=Math.max(1,Math.ceil((Ft[Ft.length-1]-Ft[0])*Ae.cells.length*Ft.length/18e4));for(let o=4;o<=13;o++){if(k("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(d=>setTimeout(d,0)),n!==on)return;let a={...Ae,width:Math.max(.05,o*t/13)},c=0,l=new Set(Fr().times);for(let d=Ft[0];d<=Ft[Ft.length-1];d+=s)l.add(d);let u=Pt.point?Pt.slots:[...l].map(d=>({t:d,delta:e}));for(let{t:d,delta:h}of u){let p=ni(a,Yn(d,h),ao(d,h),!0);c+=(Ft.includes(d)?3:1)*((_s(p)?1:0)+p.signal*.1-p.leak*.25)}c>i&&(i=c,r=a.width)}k("width").value=r.toFixed(3),await Cn(!1),!(!vn||on!==n+1)&&(k("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};k("minute").oninput=n=>{Hn(),Qn(+n.target.value,!0),clearTimeout(jo),jo=setTimeout(()=>Qn(Fn),160)};k("play").onclick=()=>{if(jn("explode",!1),clearTimeout(jo),Pl){Hn(),Qn(Fn);return}Fn>=kt.end&&Qn(kt.start,!0),k("play").textContent="\u2161 Pausa";let n=performance.now(),e=Fn>=kt.end?kt.start:Fn;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*ut("speed"),n=i,e>=kt.end){Hn(),Qn(kt.end);return}Math.floor(e)!==Fn&&Qn(Math.floor(e),!0),Pl=setTimeout(t,32)}t()};k("scene").addEventListener("pointerdown",lo);document.addEventListener("visibilitychange",()=>{document.hidden&&(Hn(),lo())});function Or(n){Ri=n;for(let e of["sceneView","shadow","sun","detail","flat"])jn(e,(e==="sceneView"?"scene":e)===Ri);n!=="scene"&&(lo(),jn("explode",!1),jn("rays",!1)),gn.state.home(),Qn(Fn)}k("flat").onclick=()=>Or("flat");k("follow").onclick=()=>{jn("follow",!ps("follow")),gn.state.auto=!0,Qn(Fn)};k("sceneView").onclick=()=>Or("scene");k("detail").onclick=()=>Or("detail");k("shadow").onclick=()=>Or("shadow");k("sun").onclick=()=>Or("sun");for(let n of["rays","explode"])k(n).onclick=()=>{Hn();let e=ps(n);Ri!=="scene"&&Or("scene"),jn(n,!e),jn(n==="rays"?"explode":"rays",!1),Qn(Fn)};k("spin").onclick=()=>{if(Il)return lo();Ri!=="scene"&&Or("scene"),jn("spin",!0);function n(){gn.state.auto=!1,gn.state.yaw+=.009,gn.draw(),Il=requestAnimationFrame(n)}n()};k("reset").onclick=()=>{lo(),jn("explode",!1),jn("rays",!1),Or("scene")};for(let n of["minus","plus"])k(n).onclick=()=>{gn.state.cancelCamera(),gn.state.magnify=Math.max(.32,Math.min(8,gn.state.magnify*(n==="plus"?1.25:.8))),gn.draw()};k("audit").onclick=async()=>{if(Pt.point){let d=0,h=++on;for(let[p,v]of Pt.slots.entries()){if(await new Promise(g=>setTimeout(g,0)),on!==h)return;let x=Yn(v.t,v.delta);x.alt>0&&_s(ni(Ae,x,p,!0))&&d++}k("report").textContent=d+" de "+Pt.slots.length+" fechas con lectura clara";return}let n=++on,e=+k("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=_s,r=Fr().times,s=[],o=0,a=0,c=0;k("audit").disabled=!0,k("auto").disabled=!0,k("fit").disabled=!0;let l=()=>new Promise(d=>setTimeout(d,0));for(let d=0;d<t;d++){if(d%8===0&&(k("report").textContent="D\xEDa "+(d+1)+" de "+t,await l(),n!==on))return;let h=Qt(new Date(Date.UTC(e,0,d+1)).toISOString().slice(0,10));i(ni(Ae,Yn(Pi,h),ao(Pi,h),!1))&&o++}let u=Qt(k("date").value);for(let d=r[0];d<=r[r.length-1];d++){if(d%5===0&&(k("report").textContent="Comprobando "+Nn(d),await l(),n!==on))return;let h=i(ni(Ae,Yn(d,u),ao(d,u),!0));h||a++,r.includes(d)&&(h?c++:s.push(Nn(d)))}k("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+c+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",k("audit").disabled=!1,k("auto").disabled=!1,k("fit").disabled=!1};function Ur(n,e,t="gnomon"){if(!vn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:It,planar:Lt,releases:Ui})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(Lt?"sunplanar-":"sun")+It+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}k("help").onclick=()=>{Hn(),location.href=new URL("guia.html?instrument="+It+(Lt?"&family=planar":""),Ul)};k("export").onclick=()=>k("files").showModal();k("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!vn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return k("save").click();if(e==="png")return gn.draw(),(Ri==="flat"?gn.surface:k("scene")).toBlob(r=>Ur(e,r));if(Lt&&["stl","step","svg"].includes(e)){let r=k("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return Ur(e,ra(Ae,r),s);let o=ia(Ae,r);return e==="step"&&o.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):Ur(e,(e==="step"?Xr:Mi)(o),s)}if(e==="step"&&xi.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<xi.points.length;r+=3)t.push(Array.from(xi.points.subarray(r,r+3)));for(let r=0;r<xi.indices.length;r+=3)i.push(Array.from(xi.indices.subarray(r,r+3)));if(e==="openscad")return Ur("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");Ur(e,(e==="step"?Xr:Mi)({vertices:t,faces:i}))};var wb=Ii.project({panel:k("project"),here:()=>({family:Lt?"planar":"digital",mode:It}),save:()=>({mode:It,planar:Lt,version:3,releases:Ui,values:gs(),blocked:rn}),restore:()=>k("defaults").click(),async open(n){let e=gs(),t=rn;try{if(n.mode!==It||n.version!==2&&!!n.planar!==Lt||![2,3].includes(n.version))throw Error("Proyecto incompatible");if(Gi(Cd),n.version===2&&(Lt?(n.values.gap&&(n.values.separation=n.values.gap),n.values.slit&&(n.values.width=n.values.slit),n.values.thickness&&(n.values.foil=n.values.thickness)):delete n.values.width),n.values.designDelta||(k("designDelta").value=0),Gi(qp(n.values)),rn=Number.isInteger(n.blocked)?n.blocked:-1,$o(),await Cn(),!vn)throw Error("Geometr\xEDa no v\xE1lida")}catch(i){throw Gi(e),rn=t,$o(),await Cn(),i}}});k("defaults").onclick=()=>{Hn(),Nr.pause(),li.profile(It,Lt);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(e=>k(e)).map(e=>[e,k(e).value]));Gi(Cd),Gi(n),ps("pan")&&k("pan").click(),rn=-1,$o(),Cn(),k("reset").click()};k("tone").addEventListener("click",()=>{vn&&Dl()});var Sb={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},$p=(n,e)=>Pt.point?ao(n,e):n<Ft[0]||n>Ft[Ft.length-1]+(Wi()?360:0)?-1:ao(n,e);function Dl(){let n=k("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=c=>i*(c-kt.start)/Math.max(1,kt.end-kt.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(Ft[0]),0,s(Ft[Ft.length-1]+(Wi()?360:0))-s(Ft[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[c,l,u,d,h]of Rd)t.fillStyle=a[d],t.fillRect(s(c),109,Math.ceil(s(c+h)-s(c)),10),t.fillStyle="#81d6bc",t.fillRect(s(c),104-l*96,Math.ceil(s(c+h)-s(c)),l*96),t.fillStyle="#ff857c",u&&t.fillRect(s(c),104-u*96,Math.ceil(s(c+h)-s(c)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let c=0;c<1440;c+=120)s(c)>29&&s(c)<i-29&&t.fillText(Nn(c),s(c),145);Number.isFinite(Fn)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(Fn)),0,3,118))}async function Eb(n){let e=Qt(k("date").value),t=Math.max(1,Math.ceil((kt.end-kt.start)/350));k("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...Fr().times.filter(a=>a>=kt.start&&a<=kt.end),kt.end])];for(let a=kt.start;a<kt.end;a+=t)i.push(a);let r=[...new Set(i)].sort((a,c)=>a-c),s=0,o=performance.now();for(let[a,c]of r.entries()){if(n!==qo)return;let l=Yn(c,e),u=$p(c,e),d=ni(Ae,l,u,!1),h=fr(l,d,u>=0);Rd.push([c,d.signal,d.leak,h,(r[a+1]??c+1)-c]),h==="clear"&&s++,performance.now()-o>14&&(Dl(),await new Promise(p=>setTimeout(p,10)),o=performance.now())}n===qo&&(Dl(),k("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}k("curve").onclick=n=>{if(!vn)return;Hn();let e=n.target.getBoundingClientRect();Qn(kt.start+(kt.end-kt.start)*(n.clientX-e.left)/e.width)};k("six").hidden=It!=="digital";k("six").onclick=()=>{k("program").value="custom",k("center").value="13:00",k("count").value=1+360/parseInt(k("interval").value),rn=-1,k("lockW").value!=="yes"&&(k("width").value=(.66*ut("diam")/30).toFixed(3)),k("designDelta").value=Qt(k("date").value).toFixed(2),k("align").click()};k("fit").onclick=async()=>{if(!vn)return;if(Pt.point||fs().type!=="clock"||Object.keys(fs().art).length||k("lockW").value==="yes"){k("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Wi()||k("resolution").value!=="native"||ut("webMin")){k("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Hn();let n=++on,e=Qt(k("date").value),t=(Ft[Ft.length-1]-Ft[0])/2,i=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];k("fit").disabled=!0,k("auto").disabled=k("audit").disabled=!0;try{for(let o of i){let a=Array.from({length:1+2*t/o},(l,u)=>Pi-t+u*o),c=Td(a);if(!(c.flat(2).reduce((l,u)=>l+u,0)>8500))for(let l of[...new Set(k("lockD").value==="yes"?[ut("diam")]:[18,24,30,40,ut("diam")])]){let u=Zl(c,l/2,.5,o,!1,rn);Kl(u,ut("designDelta"),o);let d=ut("ratio")/100;if(u.slot*=d,u.axial*=d,!(u.axial-u.slot<.35)){for(let h of k("lockW").value==="yes"?[ut("width")]:[.32,.48,.66,.72,1.05]){if(h>=u.pitch*.9)continue;u.width=h;let p=0,v=0,x=Math.ceil(a.length/13),g=0;for(let f=0;f<a.length;f+=x){let S=ni(u,Yn(a[f],e),f,!1),M=_s(S);if(M&&v++,p+=Number(M)+S.signal*.3-S.leak*.45,g++,f+1<a.length){let E=ni(u,Yn(a[f]+o*.35,e),f,!1);p+=.2*E.signal-.15*E.leak}}p=p/g-.003*l-.003*o,s.push({score:p,diameter:l,width:h,interval:o,count:a.length,clear:v,n:g,base:{...u},seq:a})}if(k("notice").textContent="Comparando \xD8 "+l+" mm \xB7 "+o+" min\u2026",await new Promise(h=>setTimeout(h,0)),n!==on)return}}}for(let o of s.sort((a,c)=>c.score-a.score).slice(0,4)){let a=0;for(let[l,u]of o.seq.entries()){let d=ni(o.base,Yn(u,e),l,!0);if(_s(d)&&a++,l%3===0&&(k("notice").textContent="Validando finalistas \xB7 "+Nn(u),await new Promise(h=>setTimeout(h,0)),n!==on))return}let c=o.score+2*a/o.count;(!r||c>r.score)&&(r={...o,score:c,clear:a,n:o.count})}if(!r){k("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}k("diam").value=r.diameter,k("width").value=r.width,k("count").value=r.count,k("interval").value=r.interval+" min",Pd({...fs(),n:r.count,step:r.interval,preset:"custom"}),Nr.recover(fs()),await Cn(!1),k("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{vn&&(k("fit").disabled=k("audit").disabled=k("auto").disabled=!1)}};Dp({refresh:()=>Cn(!1),save:Ur,viewer:gn,get:()=>({m:Ae,times:Ft,position:n=>Yn(n,Qt(k("date").value)),token:on}),stop:Hn});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=k(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=on;li.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===on&&await t(i)}finally{r===on&&li.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=k(n).onclick;e&&(k(n).onclick=async t=>{li.busy(k(n).title||k(n).textContent);try{await e(t)}finally{ms||li.idle()}})}k("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');k("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');k("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');function Ld(){k("arcLabel").hidden=!wd(),k("sheetLabel").previousElementSibling.textContent=Lt?wd()?"L\xE1minas curvas. El SVG es el corte en plano. STL y STEP salen curvados":"L\xE1minas independientes":"Gnomon"}function Zp(){li.profile(It,Lt),k("sheetLabel").hidden=k("laser").hidden=!Lt,k("files").querySelector("h2").textContent=Lt?"Exportar SunPlanar":"Exportar gnomon",Ld(),k("formats").nextElementSibling.hidden=Lt,k("transfer").textContent="Copiar a "+(Lt?"SunDigital":"SunPlanar"),k("generate").textContent=Lt?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",k("width").closest("label").firstChild.textContent=Lt?"Abertura \xB7 mm":"Ranura \xB7 mm",k("six").hidden=Lt||It!=="digital"}var Wo,vi;k("transfer").onclick=()=>{try{let n=Lt?"digital":"planar",e=(Lt?"":"planar.")+It,t=Nr.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;Wo={dest:n,mode:It,draft:t},location.hash=Ii.hash(n,It)}catch(n){k("pending").textContent=n.message}};function Jp(){let n=Ii.route();++on,++qo,Hn(),lo(),Nr.pause(),clearTimeout(jo),Id(),li.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(vi)return;vi=document.createElement("iframe"),vi.title="SunRing",vi.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",vi.src="/sunring-design/?v="+encodeURIComponent(Ui.ring),document.body.append(vi);return}if(vi){vi.remove(),vi=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(It=n.mode,Lt=n.family==="planar",rn=-1,El=null,Sd="",xi=null,Ae=null,vn=!1,Xp(),rn=jp(),Zp(),Nr.profile(Wp()),$o(!0),Wo?.dest===n.family&&Wo.mode===It)try{Nr.loadDraft(Wo.draft),k("sequence").open=!0,k("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){k("pending").textContent=e.message}Wo=null,k("reset").click(),Yo("Preparando "+Ii.label(n.family)+"\u2026"),Cn()}addEventListener("message",n=>{if(n.origin!==location.origin||!vi||n.source!==vi.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=Ii.hash(e,Ii.last(e)))});addEventListener("hashchange",Jp);Zp();Tl.family==="ring"&&(history.replaceState(null,"","#ring"),Jp());Yo("Preparando geometr\xEDa\u2026");Up({locateFile:()=>new URL("geometry.wasm",Ul).href}).then(n=>{Xo=n,Xo.setup(),vi||Promise.resolve(Cn()).then(()=>wb.resume())}).catch(n=>{Yo("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
