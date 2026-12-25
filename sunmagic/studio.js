(()=>{var ig=Object.create;var Xl=Object.defineProperty;var rg=Object.getOwnPropertyDescriptor;var sg=Object.getOwnPropertyNames;var og=Object.getPrototypeOf,ag=Object.prototype.hasOwnProperty;var lg=(n,e,t)=>e in n?Xl(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var cg=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var bs=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var ug=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of sg(e))!ag.call(n,r)&&r!==t&&Xl(n,r,{get:()=>e[r],enumerable:!(i=rg(e,r))||i.enumerable});return n};var Xd=(n,e,t)=>(t=n!=null?ig(og(n)):{},ug(e||!n||!n.__esModule?Xl(t,"default",{value:n,enumerable:!0}):t,n));var jd=(n,e,t)=>lg(n,typeof e!="symbol"?e+"":e,t);var sc=bs(mr=>{"use strict";Object.defineProperty(mr,"__esModule",{value:!0});mr.loop=mr.conditional=mr.parse=void 0;var Fg=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(o){return n(e,o,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};mr.parse=Fg;var Og=function(e,t){return function(i,r,s,o){t(i,r,s)&&o(i,e,r,s)}};mr.conditional=Og;var kg=function(e,t){return function(i,r,s,o){for(var a=[],c=i.pos;t(i,r,s);){var l={};if(o(i,e,r,l),i.pos===c)break;c=i.pos,a.push(l)}return a}};mr.loop=kg});var oc=bs(mn=>{"use strict";Object.defineProperty(mn,"__esModule",{value:!0});mn.readBits=mn.readArray=mn.readUnsigned=mn.readString=mn.peekBytes=mn.readBytes=mn.peekByte=mn.readByte=mn.buildStream=void 0;var Bg=function(e){return{data:e,pos:0}};mn.buildStream=Bg;var xh=function(){return function(e){return e.data[e.pos++]}};mn.readByte=xh;var zg=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};mn.peekByte=zg;var ca=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};mn.readBytes=ca;var Vg=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};mn.peekBytes=Vg;var Hg=function(e){return function(t){return Array.from(ca(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};mn.readString=Hg;var Gg=function(e){return function(t){var i=ca(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};mn.readUnsigned=Gg;var Wg=function(e,t){return function(i,r,s){for(var o=typeof t=="function"?t(i,r,s):t,a=ca(e),c=new Array(o),l=0;l<o;l++)c[l]=a(i);return c}};mn.readArray=Wg;var qg=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},Xg=function(e){return function(t){for(var i=xh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(o,a){var c=e[a];return c.length?o[a]=qg(r,c.index,c.length):o[a]=r[c.index],o},{})}};mn.readBits=Xg});var yh=bs(da=>{"use strict";Object.defineProperty(da,"__esModule",{value:!0});da.default=void 0;var gr=sc(),Rt=oc(),ua={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,o=(0,Rt.readByte)()(e);o!==t&&o;o=(0,Rt.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;i.push((0,Rt.readBytes)(a)(e)),s+=a;break}i.push((0,Rt.readBytes)(o)(e)),s+=o}for(var c=new Uint8Array(s),l=0,u=0;u<i.length;u++)c.set(i[u],l),l+=i[u].length;return c}},jg=(0,gr.conditional)({gce:[{codes:(0,Rt.readBytes)(2)},{byteSize:(0,Rt.readByte)()},{extras:(0,Rt.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,Rt.readUnsigned)(!0)},{transparentColorIndex:(0,Rt.readByte)()},{terminator:(0,Rt.readByte)()}]},function(n){var e=(0,Rt.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),Yg=(0,gr.conditional)({image:[{code:(0,Rt.readByte)()},{descriptor:[{left:(0,Rt.readUnsigned)(!0)},{top:(0,Rt.readUnsigned)(!0)},{width:(0,Rt.readUnsigned)(!0)},{height:(0,Rt.readUnsigned)(!0)},{lct:(0,Rt.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,gr.conditional)({lct:(0,Rt.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,Rt.readByte)()},ua]}]},function(n){return(0,Rt.peekByte)()(n)===44}),$g=(0,gr.conditional)({text:[{codes:(0,Rt.readBytes)(2)},{blockSize:(0,Rt.readByte)()},{preData:function(e,t,i){return(0,Rt.readBytes)(i.text.blockSize)(e)}},ua]},function(n){var e=(0,Rt.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),Zg=(0,gr.conditional)({application:[{codes:(0,Rt.readBytes)(2)},{blockSize:(0,Rt.readByte)()},{id:function(e,t,i){return(0,Rt.readString)(i.blockSize)(e)}},ua]},function(n){var e=(0,Rt.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),Jg=(0,gr.conditional)({comment:[{codes:(0,Rt.readBytes)(2)},ua]},function(n){var e=(0,Rt.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),Kg=[{header:[{signature:(0,Rt.readString)(3)},{version:(0,Rt.readString)(3)}]},{lsd:[{width:(0,Rt.readUnsigned)(!0)},{height:(0,Rt.readUnsigned)(!0)},{gct:(0,Rt.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,Rt.readByte)()},{pixelAspectRatio:(0,Rt.readByte)()}]},(0,gr.conditional)({gct:(0,Rt.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,gr.loop)([jg,Zg,Jg,Yg,$g],function(n){var e=(0,Rt.peekByte)()(n);return e===33||e===44})}],Qg=Kg;da.default=Qg});var _h=bs(ha=>{"use strict";Object.defineProperty(ha,"__esModule",{value:!0});ha.deinterlace=void 0;var e0=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(p,h){var v=e.slice(h*t,(h+1)*t);i.splice.apply(i,[p*t,t].concat(v))},o=[0,4,2,1],a=[8,8,4,2],c=0,l=0;l<4;l++)for(var u=o[l];u<r;u+=a[l])s(u,c),c++;return i};ha.deinterlace=e0});var bh=bs(fa=>{"use strict";Object.defineProperty(fa,"__esModule",{value:!0});fa.lzw=void 0;var t0=function(e,t,i){var r=4096,s=-1,o=i,a,c,l,u,d,p,h,C,v,x,P,g,N,k,w,b,f=new Array(i),S=new Array(r),M=new Array(r),E=new Array(r+1);for(g=e,c=1<<g,d=c+1,a=c+2,h=s,u=g+1,l=(1<<u)-1,v=0;v<c;v++)S[v]=0,M[v]=v;var P,C,T,N,k,b,w;for(P=C=T=N=k=b=w=0,x=0;x<o;){if(k===0){if(C<u){P+=t[w]<<C,C+=8,w++;continue}if(v=P&l,P>>=u,C-=u,v>a||v==d)break;if(v==c){u=g+1,l=(1<<u)-1,a=c+2,h=s;continue}if(h==s){E[k++]=M[v],h=v,N=v;continue}for(p=v,v==a&&(E[k++]=N,v=h);v>c;)E[k++]=M[v],v=S[v];N=M[v]&255,E[k++]=N,a<r&&(S[a]=h,M[a]=N,a++,(a&l)===0&&a<r&&(u++,l+=a)),h=p}k--,f[b++]=E[k],x++}for(x=b;x<o;x++)f[x]=0;return f};fa.lzw=t0});var wh=bs(vr=>{"use strict";Object.defineProperty(vr,"__esModule",{value:!0});vr.decompressFrames=vr.decompressFrame=vr.parseGIF=void 0;var n0=a0(yh()),i0=sc(),r0=oc(),s0=_h(),o0=bh();function a0(n){return n&&n.__esModule?n:{default:n}}var l0=function(e){var t=new Uint8Array(e);return(0,i0.parse)((0,r0.buildStream)(t),n0.default)};vr.parseGIF=l0;var c0=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];i[s]=a[0],i[s+1]=a[1],i[s+2]=a[2],i[s+3]=o!==e.transparentIndex?255:0}return i},Mh=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,o0.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,s0.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),i&&(a.patch=c0(a)),a};vr.decompressFrame=Mh;var u0=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return Mh(i,e.gct,t)})};vr.decompressFrames=u0});var dg={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},hg={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function jl(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&hg[r],o=s?5:3,a=s||dg[r];if(!a)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(a,c=>Array.from({length:o},(l,u)=>+c>>o-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(o=>[...o[s],0]).slice(0,-1))}function Yd(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,o)=>Array.from({length:e},(a,c)=>n[o-r]?.[c-i]||0))}function fg(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),o=[],a=u=>u.toFixed(3)+" mm";i<e-1e-8&&o.push("Tabique axial "+a(i)),r<e-1e-8&&o.push("Tabique transversal "+a(r)),s<t-1e-8&&o.push("Abertura peque\xF1a "+a(s));let c=0,l=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let d=1;d<=16;d++){let p=n.radius*d/17,h=Math.sqrt(n.radius**2-p**2),v=u.cuts.filter(x=>Math.abs((x.axialSlope||0)*p)<=n.slot/2).map(x=>x.z+p*x.slope).filter(x=>Math.abs(x)<h+n.width/2).sort((x,g)=>x-g);for(let x=1;x<v.length;x++){let g=v[x]-v[x-1]-n.width;g>1e-6&&(l++,g<e-1e-8&&c++)}}return c&&o.push("Secciones interiores bajo el l\xEDmite en "+c+" de "+l+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&o.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||o.push("Matriz sin perforaciones"),{messages:o,thin:c,axial:i,transverse:r,detail:s}}function $d(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";n("machine").insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function Zd(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:o}=fg(e,t,i),a=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=a,n("buildReport").classList.toggle("warning",!!r.length);let c=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+o.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=c,n("exportAdvice").textContent=a+". "+c}var Fi={magic:"0.20.0",dial:"0.10.0",digital:"0.12.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.10.1",engine:"0.7.0",custom:"0.8.0",planar:"0.13.0",shadow:"0.5.1"};var Ct=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',St=n=>'<path d="'+n+'"/>',vo=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',fn={place:St("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+vo(146,34,5)+Ct("M214 14L156 31"),hours:St("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+Ct("M74 50V33",!1)+Ct("M194 50L208 38"),file:St("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+Ct("M148 50H196M184 38L196 50 184 62"),library:St("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+Ct("M136 50H186M174 38L186 50 174 62")+St("M200 26V74"),matrix:St("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+Ct("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:St("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+Ct("M66 10L122 50 178 90"),sequence:St("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+Ct("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:St("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+Ct("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:St("M38 80H230M38 80V16")+Ct("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:St("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+Ct("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:St("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+Ct("M84 66Q134 20 184 66")+St("M116 74H152"),mechanics:St("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+Ct("M142 50H70M80 42L70 50 80 58"),channel:St("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+Ct("M40 34L82 45 186 55 228 66"),warning:St("M88 14H122V86H88ZM132 14H166V86H132Z")+Ct("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:St("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+Ct("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:St("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+Ct("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:St("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+Ct("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+vo(134,50,8),axis:St("M50 84H218M134 84L190 18M134 84V22")+Ct("M134 40A44 44 0 0 1 162 51"),balance:St("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+Ct("M134 18V82"),grating:St("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+Ct("M40 30L77 40 177 66 232 80"),hanging:St("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+Ct("M104 62Q134 78 164 54"),spindle:St("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+Ct("M60 26L128 50"),prism:St("M102 16H166L196 84H72Z")+Ct("M96 2L134 16 126 84"),ticks:St("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+Ct("M112 14L120 48"),band:St("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+Ct("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:St("M60 10L208 90")+vo(134,50,12)+Ct("M92 34L112 44M156 56L176 66",!1),style:St("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+Ct("M126 28L150 56"),dome:St("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+Ct("M190 24L134 82 86 44"),height:St("M92 20H176V80H92Z")+Ct("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:St("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+Ct("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:St("M56 12V88H216")+Ct("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:St("M104 18H164V82H104Z")+Ct("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:St("M54 30H214V70H54ZM64 50h.1M204 50h.1")+Ct("M88 50H180"),silhouette:St("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+Ct("M100 50H124M116 43L124 50 116 57"),lamp:St("M236 10V90M124 28Q88 56 132 72L146 36Z")+vo(20,50,8)+Ct("M32 48L232 14M32 52L232 86"),pieces:St("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+Ct("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:St("M40 8H236M88 8V42M186 8V42")+St("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+Ct("M128 66H148"),about:St("M42 84H226M134 84V36")+vo(70,22,9)+Ct("M134 36L200 84")},mg=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),Jd=(n,e)=>{let t=mg(e);return n.filter(([i,,r])=>r||t.some(s=>s.startsWith(i))).map(i=>i.slice(0,2))},Kd={title:"Sol y ubicaci\xF3n",art:fn.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},gg=[[/^Secuenciador/,{art:fn.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:fn.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:fn.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:fn.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Di\xE1metro de la pantalla","Cu\xE1ntas veces mide lo que el gnomon, de 3 a 10. M\xE1s grande luce m\xE1s, pero difumina los bordes, porque el Sol no es un punto. El panel avisa si las cifras dejan de leerse."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","La cer\xE1mica es porcelana blanca con el borde dorado. Refleja mucha luz y se lee bien de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas se apoyan en dos ramas de cer\xE1mica que salen de debajo del gnomon y las abrazan por detr\xE1s, sin dar sombra en las cifras. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:fn.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:fn.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:fn.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:fn.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,Kd],[/^Inspección/,{art:fn.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:fn.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],vg={art:fn.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},xg={art:fn.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando un agujero de la primera queda alineado con otro de la segunda.",rows:[["Forma de las l\xE1minas","Planas, o curvas como dos trozos de tubo, uno dentro del otro. En las curvas la parte abombada mira al Sol."],["Arco","Cu\xE1nto se curvan. Autom\xE1tico usa el arco m\xE1s cerrado que conserva todas las horas."],["Abertura","Tama\xF1o de cada ventana. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},yg={art:fn.axis,lead:"Mueve el reloj como lo har\xEDas con las manos. El eje apunta al polo y el resto se ajusta a la fecha.",rows:[["Inclinaci\xF3n estacional","Inclina el gnomon para seguir la altura del Sol en cada \xE9poca."],["Giro polar","Gira el gnomon sobre su eje. Un grado son cuatro minutos."],["Elevaci\xF3n","Sube el conjunto sobre la mesa."],["Autom\xE1tico","Busca la posici\xF3n correcta para la fecha elegida.",!0]]},_g=[[/^Sol y aro/,{art:fn.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:fn.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:fn.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,Kd]];function Yl(n,e,t){return e==="ring"?_g.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?yg:/^Instrumento/.test(n)?t?xg:vg:gg.find(([i])=>i.test(n))?.[1]}var Nb={title:"Simulaci\xF3n solar",art:fn.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},Ub={title:"Equilibrio",art:fn.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},Fb={title:"\xD3ptica y fabricaci\xF3n",art:fn.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var bg={planar:"Dos l\xE1minas, planas o curvas, con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},ze=n=>document.getElementById(n),Mg={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},Qd=n=>Mg[n]||"Sun"+n[0].toUpperCase()+n.slice(1),wg=`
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
#matrix .pair:not([hidden]),#sequence .pair{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px}#seriesFields .pair label:first-child{grid-column:span 2}#sequence :is(input,textarea,select,label){min-width:0;max-width:100%;width:100%}#matrix .pair:empty{display:none}#matrix .lock[aria-pressed=true]{background:#e8bc78!important;color:#163037!important}#pending{color:var(--gold)}#frameLabel,#rangeInfo{display:block;margin:10px 0}#matrix .actions button{font-size:21px;min-width:50px}#sequence #generate{width:100%;margin-bottom:6px}#sequence summary{cursor:pointer}#sequence :is(#prev,#next,#grow,#shrink){min-width:40px}
#matrix label{min-width:0}#matrix button.lock{padding:2px;min-width:31px;min-height:28px;float:right;color:var(--gold)}
#history{display:flex;flex-wrap:wrap;align-items:center}#history button{font-size:12px;min-height:34px;padding:5px;border:0;background:transparent}
`;function Sg(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector("aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let c=()=>r?n.querySelector("aside").offsetWidth:t.offsetHeight;s.setAttribute("aria-valuemin",r?310:240),s.setAttribute("aria-valuenow",Math.round(c()));function l(d,p=!0){let h=Math.round(Math.max(r?310:240,Math.min(d,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",h+"px"):t.style.setProperty("height",h+"px","important"),s.setAttribute("aria-valuenow",h),p&&localStorage.setItem(a,h)}let u=()=>{+localStorage.getItem(a)&&l(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=d=>{if(d.target!==s)return;d.preventDefault(),s.setPointerCapture(d.pointerId);let p=c(),h=r?d.clientX:d.clientY;s.onpointermove=v=>l(p+(r?h-v.clientX:v.clientY-h)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=d=>{d.key.startsWith("Arrow")&&(d.preventDefault(),l(c()+(/Left|Down/.test(d.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function $l(n,e,t,i){let r=n==="ring",s=ze(r?"stage":"viewport"),o=ze(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:wg})),Sg(document.querySelector(r?".workspace":"main"),s,r?s:o),ze("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function a(){ze("follow")?.getAttribute("aria-pressed")==="true"&&ze("follow").click()}ze("pan").onclick=()=>{let I=ze("pan").getAttribute("aria-pressed")!=="true";ze("pan").setAttribute("aria-pressed",I),o.style.cursor=I?"move":"grab",ze("pan").title=I?"Volver a girar":"Desplazar vista",I&&(a(),r&&ze("turn")?.getAttribute("aria-pressed")==="true"&&ze("turn").click())},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let c=ze("infobox"),l=ze("working");l.querySelector("button").onclick=t;function u(I,F){c.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+F,c.querySelector("h2").textContent=I,c.querySelector("button").onclick=()=>c.close(),c.showModal()}let d=r?"guia.html":new URL("guia.html?instrument="+n,e).href,p=I=>I.textContent.trim().replace(/^⚠\s*/,""),h=I=>I.parentNode.parentNode.closest("details");function v(){for(let I of document.querySelectorAll("aside summary,#orn summary,#axes summary")){if(I.querySelector(".infoBtn")||h(I))continue;let F=I.textContent.trim();I.append(SunIdentity.infoButton(F,()=>{let j=I.textContent.trim(),Z=document.body.dataset.family==="planar",ve=Yl(j,n,Z),xe=[...I.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(re=>re!==I&&!re.parentNode.parentNode.closest("[hidden]")).map(re=>({title:p(re),...Yl(re.textContent.trim(),n,Z)})).filter(re=>re.lead);ve&&SunIdentity.help({title:p(I),...ve,rows:Jd(ve.rows,I.parentNode),more:xe,link:["Manual de "+(Z?"SunPlanar":Qd(n)),d]})}))}}v(),new MutationObserver(v).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",I=>I.target.classList.add("modified"));let x=document.createElement("div");x.id="history",(r?document.querySelector(".left"):ze("render").parentElement).append(x);function g(I){x.replaceChildren();for(let F of["magic",...I?["planar"]:[],n,...r?[]:["engine"]]){let j=document.createElement("button"),Z="read."+F,ve=Qd(F)+" "+Fi[F];j.textContent=ve+(localStorage.getItem(Z)===Fi[F]?"":" \u2022"),j.onclick=()=>{localStorage.setItem(Z,Fi[F]),j.textContent=ve,u(ve,"<p>"+(Fi[F]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+bg[F]+"</p><a href='"+new URL("changelog.html#"+F,e)+"'>Historial completo</a>")},x.append(j)}}g(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(I=>I.json()).then(I=>{if(I[n]!==Fi[n]){let F=document.createElement("button");F.textContent="Actualizar a "+I[n],F.onclick=()=>location.reload(),x.append(F)}}).catch(()=>{});let f=document.createElement("a");if(f.textContent="Cuaderno de uso \xB7 PDF",f.href=d+"#pdf",r?ze("outputs").before(f):ze("files").append(f),r)return;let S=I=>ze(I).closest("label");for(let I of["finish","lockD","lockW","tracking","trim","offset","lift"])S(I).hidden=!0;ze("dial").hidden=!0;let M=document.createElement("div");M.className="pair",ze("matrix").querySelector("summary").after(M),M.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(S)),M.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let E=!1,P=!1,C=1;function T(I,F){let j=document.createElement("button");j.className="lock",j.type="button";function Z(){let ve=F?ze(F).value==="yes":I==="lengthMm"?E:P;j.title=(ve?"Desbloquear ":"Bloquear ")+(I==="mx"?"proporciones":S(I).firstChild.textContent),j.setAttribute("aria-label",j.title),j.setAttribute("aria-pressed",ve);let xe=I==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(ve?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):ve?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";j.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+xe+'"/></svg>'}return j.onclick=ve=>{ve.preventDefault(),F?ze(F).value=ze(F).value==="yes"?"no":"yes":I==="lengthMm"?E=!E:(P=!P,C=+ze("mx").value/+ze("my").value),Z(),F&&ze(F).dispatchEvent(new Event("change",{bubbles:!0}))},ze(I).before(j),Z(),Z}let N=[T("diam","lockD"),T("width","lockW"),T("lengthMm"),T("mx")];for(let I of["mx","my"])ze(I).addEventListener("change",()=>{P&&(I==="mx"?ze("my").value=Math.round(ze("mx").value/C):ze("mx").value=Math.round(ze("my").value*C))},!0);ze("lengthMm").onchange=()=>{E=!0,N[2]()},ze("ratio").step="any",ze("trim").disabled=!1;let k=ze("align").parentElement;ze("matrix").append(k);for(let[I,F]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let j=ze(I);j.hidden=!1,j.title=j.textContent,j.setAttribute("aria-label",j.title),j.textContent=F}s.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Posici\xF3n del instrumento</summary><button id="axisReset">Restaurar posici\xF3n</button><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');let b=document.createElement("div");b.className="axisActions",ze("axes").querySelector("summary").after(b),b.append(ze("axisReset"),ze("tiltAuto"));function w(){ze("needle").setAttribute("transform","rotate("+ze("trim").value+" 85 42)"),ze("tiltAuto").setAttribute("aria-pressed",ze("tracking").value==="auto");for(let I of["trim","offset","lift"]){let F=ze(I).value;ze(I+"Range").value=F,ze(I+"Num").textContent=F+(I==="lift"?" mm":"\xB0")+(I==="offset"?" \xB7 "+(+F*4).toFixed(1)+" min":"")}}for(let[I,F]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let j=ze(I);ze("axes").insertAdjacentHTML("beforeend","<label>"+F+' <b id="'+I+'Num"></b><input type="range" min="'+j.min+'" max="'+j.max+'" step="'+(I==="lift"?1:.1)+'" id="'+I+'Range"></label>');let Z=ze(I+"Range");Z.oninput=()=>{j.value=Z.value,I==="trim"&&(ze("tracking").value="manual"),w(),i()},Z.onchange=()=>j.dispatchEvent(new Event("change",{bubbles:!0}))}ze("axes").querySelector("svg").setAttribute("viewBox","0 -24 170 78");let H=document.createElement("div");H.className="axisGrid",H.append(...ze("axes").querySelectorAll("label")),ze("axes").append(H),s.after(ze("axes")),ze("axisReset").onclick=()=>{for(let I of["trim","offset","lift"])ze(I).value=ze(I).defaultValue;ze("tracking").value="auto",w(),ze("reset").click(),ze("align").click()},ze("tiltAuto").title="Ajustar la inclinaci\xF3n a la fecha",ze("tiltAuto").onclick=()=>ze("align").click(),document.querySelector("aside").prepend(ze("matrix"),ze("sequence"));let O=[ze("matrix"),ze("panel"),document.querySelector("#matrix")];O[2]=[...document.querySelectorAll("aside details")].find(I=>/Mecánica/.test(I.querySelector("summary")?.textContent))||O[0],O.forEach((I,F)=>{for(let j of["pointerenter","pointerleave"])I.addEventListener(j,()=>o.dispatchEvent(new CustomEvent("part",{detail:j==="pointerenter"?F:-1})))}),o.addEventListener("pick",I=>{let F=O[I.detail];F.open=!0,F.scrollIntoView({block:"nearest"}),F.classList.add("lit"),setTimeout(()=>F.classList.remove("lit"),1300)});let B;return{profile(I,F){n=I,d=new URL("guia.html?instrument="+n+(F?"&family=planar":""),e).href,f.href=d+"#pdf",g(F),P=E=!1;for(let j of["diam","ratio","lengthMm"])S(j).hidden=F;S("width").querySelector("button").hidden=F;for(let j of["coupon","fit","auto","reviewLimits"])ze(j).hidden=F;ze("plates").hidden=!F},dimensions(I){if(E){let F=+ze("diam").value,j=(ze("lengthMm").value-.22*F)*100*I.length/(I[0].length*F*.68*.96);if(j<45||j>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");ze("ratio").value=j}},sync(I){N.forEach(F=>F()),w(),ze("resolution").value==="native"&&(ze("mx").value=I.cols,ze("my").value=I.rows),ze("lengthMm").value=I.length.toFixed(5),ze("dims").textContent=(I.planar?I.height.toFixed(1):" \xD8 "+I.radius*2)+" \xD7 "+I.length.toFixed(1)+" mm",ze("dimensions").textContent+=" \xB7 Paso "+I.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(I.pitch-I.width).toFixed(3)+" mm"},busy(I,F=!0){l.querySelector("button").hidden=!F,clearInterval(B);let j=performance.now();l.hidden=!1;function Z(){l.firstChild.textContent=I+" \xB7 "+((performance.now()-j)/1e3).toFixed(1)+" s"}Z(),B=setInterval(Z,200)},idle(){clearInterval(B),l.hidden=!0}}}if(ze("stage")&&ze("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0200",document.head.append(n);let e=ze("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}$l("ring",new URL("/sunmagic/",location.href))}var xo=Math.PI/180,{sin:Gr,cos:ea,tan:Vb,atan2:Eg,asin:Ag,max:Hb,min:Gb,abs:Wb}=Math;function Tg(n){let e=n/864e5-10957.5,t=280.46+.9856474*e,i=(357.528+.9856003*e)*xo,r=(t+1.915*Gr(i)+.02*Gr(2*i))*xo,s=(23.439-4e-7*e)*xo,o=Eg(ea(s)*Gr(r),ea(r))/xo;return{dec:Ag(Gr(s)*Gr(r))/xo,equation:4*(((t-o+180)%360+360)%360-180)}}var Cg=n=>Tg(Date.parse(n+"T12:00Z")),Qt=n=>Cg(n).dec;function yo(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(n+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),c=229.18*(75e-6+.001868*ea(a)-.032077*Gr(a)-.014615*ea(2*a)-.040849*Gr(2*a)),l=new Date(o+Math.round(e-4*t-c)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(l)}var hr=Math.PI/180,{sin:_o,cos:bo,tan:Rg,sqrt:eh,abs:Zl,min:Mo,max:Wr}=Math;function ta(n,e,t){let i=t*hr,r=bo(i),s=_o(i),o=(e+1)%3,a=(e+2)%3,c=[...n];return c[o]=r*n[o]-s*n[a],c[a]=s*n[o]+r*n[a],c}function qr(n,e,t,i,r,s=!1,o=0){let a=(t-720)/4,c=e*hr,l=ta(ta([_o(c),bo(c),0],0,-a),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+o],[2,n]],d=h=>u.reduce((v,[x,g])=>ta(v,x,g),h),p=h=>u.reduceRight((v,[x,g])=>ta(v,x,-g),h);return{world:l,forward:d,inverse:p,local:p(l),alt:Math.asin(Mo(1,Wr(-1,l[1])))/hr}}function Jl(n,e,t,i,r=!1,s=-1){let o=n[0].length,a=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(v=>v.length!==o||v.some(x=>x.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let c=e*1.36/o,l=c*.96,u=l*.85,d=a*l+e*.44,p=Array.from({length:a},(v,x)=>({x:(x-(a-1)/2)*l,cuts:[]})),h=[];for(let v=0;v<o;v++)for(let x=0;x<a;x++){let g=p[x],f=(v-(o-1)/2)*c,S=v*a+x;h.push({id:S,x:g.x,z:f,col:x}),S!==s&&n.forEach((M,E)=>{M[v][x]&&g.cuts.push({z:f,slope:Rg((E-(n.length-1)/2)*(r?23.44:-i/4)*hr),id:S,k:E})})}return{rows:o,cols:a,columns:p,cells:h,radius:e,width:t,slot:u,length:d,pitch:c,axial:l,frames:n,block:s}}function Kl(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,c=(eh((1+o*o)*n.radius*n.radius-a*a)-o*a)/(1+o*o);if(n.directions)return Pg(n,e.x+i,a,s,o,c);let l=Zl(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/Zl(s),u=0,d=[];for(let h of n.columns[e.col].cuts){let v=o-h.slope,x=h.z-a-n.width/2,g=x+n.width;if(Zl(v)<1e-10){x<=0&&g>=0&&d.push([0,c]);continue}let f=Mo(x/v,g/v),S=Wr(x/v,g/v);S>=0&&f<=c&&d.push([f,S])}d.sort((h,v)=>h[0]-v[0]);for(let[h,v]of d)if(h>u+1e-8||(u=Wr(u,v),u>=c))break;let p=Mo(c,l,u);return{open:p>=c-1e-8,end:p}}function Pg(n,e,t,i,r,s){let o=[];for(let c of n.columns)for(let l of c.cuts){let u=0,d=s,p=i-l.axialSlope,h=r-l.slope,v=c.x-e,x=l.z-t;if(Math.abs(p)<1e-10){if(Math.abs(v)>n.slot/2)continue}else{let g=v/p,f=n.slot/2/Math.abs(p);if(u=Wr(u,g-f),d=Mo(d,g+f),u>d)continue}if(Math.abs(h)<1e-10){if(Math.abs(x)>n.width/2)continue}else{let g=x/h,f=n.width/2/Math.abs(h);if(u=Wr(u,g-f),d=Mo(d,g+f),u>d)continue}if(u===0&&d>=s)return{open:!0,end:s};o.push([u,d])}o.sort((c,l)=>c[0]-l[0]);let a=0;for(let[c,l]of o){if(c>a+1e-8)break;a=Wr(a,l)}return{open:a>=s-1e-8,end:a}}function th(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,o]=e[i.k];i.slope=o/s,i.axialSlope=r/s}return n.directions=e,n}function Xr(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,o=[0,r/s,-i/s],a=[-s,t*i/s,t*r/s];return Array.from({length:e},(c,l)=>{let u=2.39996323*l,d=Math.tan(.266*hr)*eh(l/e);return n.map((p,h)=>p+d*(o[h]*bo(u)+a[h]*_o(u)))})}function nh(n,e,t,i=!0){let r=Xr(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,c=0,l=0,u=0,d=n.frames[t]?.flat()??[];return{flux:n.cells.map(h=>{let v=0;if(e.alt>0)for(let g of r)for(let[f,S]of s)Kl(n,h,g,f*n.slot,S*n.width).open&&v++;let x=v/(r.length*s.length);return d[h.id]?(o++,a+=x,x<.25&&l++):(c=Wr(c,x),x>=.25&&u++),x}),signal:a/(o||1),leak:c,ghosts:u,lost:l}}function ih(n,e){let t=n*hr,i=e*hr,r=_o(t)*_o(i),s=bo(t)*bo(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/hr*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function fr(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}function jr(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function Ql(n,e,t){let i=(n.frames.length-1)/2,r=jr(e,i*t),s=n.frames.map((o,a)=>{let[c,l,u]=qr(0,e,720+(a-i)*t,720,r).local;return u/l});for(let o of n.columns)for(let a of o.cuts)a.slope=s[a.k];return n}var Ig={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function Lg(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||Ig[e]||""}var rh=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],sh=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function oh({root:n,lat:e,lon:t,name:i,elev:r,zone:s,select:o,commit:a}){n.classList.add("sunPlace");let c=n.querySelector("#atlas"),l=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),c.after(u);let d,p=()=>d?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let x of[e,t])x.addEventListener("input",p),x.addEventListener("change",()=>{x.value&&x.checkValidity()&&(i.value="",o.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function h([x,g,f,S]){if(f<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",o.value="Personalizada";return}i.value=x,e.value=(+f).toFixed(4),t.value=(+S).toFixed(4),o.value="Personalizada",r.value=0,l.replaceChildren();let M=Lg(x,g,+S);M&&(s.value=M),u.textContent=M?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",p(),a()}if(!o.options.length)for(let x of[...rh.map(g=>g[0]),"Personalizada"])o.add(new Option(x,x));o.value="Personalizada",o.onchange=x=>{x.stopPropagation();let g=rh[o.selectedIndex];g&&h(g)};function v(){c.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let x=c.firstChild;d=x.lastChild,p(),x.onclick=g=>{let f=new DOMPoint(g.clientX,g.clientY).matrixTransform(x.getScreenCTM().inverse());h(["","",Math.max(-90,Math.min(90,90-f.y)),Math.max(-180,Math.min(180,f.x-180))])},i.oninput=()=>{let g=sh(i.value.trim());if(l.replaceChildren(),g.length<2)return;let f={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let S of cities.filter(M=>sh(M[0]).startsWith(g)||f[M[0]]?.startsWith(g)).slice(0,6)){let M=document.createElement("button");M.type="button",M.textContent=S[0]+" \xB7 "+S[1],M.onclick=()=>h(S),l.append(M)}}}if(typeof coast<"u"&&typeof cities<"u")v();else{let x=document.createElement("script");x.src="/sunring-design/atlas.js",x.onload=()=>{v(),document.dispatchEvent(new Event("solar-atlas"))},x.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(x)}return p}function ec(n,e,t,i=[]){let r=[],s=[],o=new Map,a=new Map;function c(h,v){let x=h+","+v;return o.has(x)||(o.set(x,r.length),r.push([h,v,0],[h,v,t])),o.get(x)}let l=n[e],u=(h,v)=>h-v,d=[...new Set([0,n.height,...l.flatMap(h=>[h.y,h.y+h.h]),...i])].sort(u),p=d.map(h=>[0,...l.filter(v=>v.y<=h&&v.y+v.h>=h).flatMap(v=>[v.x,v.x+v.w]),n.length].sort(u));for(let h=1;h<d.length;h++){let v=d[h-1],x=d[h],g=[0,...l.filter(f=>f.y<=v&&f.y+f.h>=x).flatMap(f=>[f.x,f.x+f.w]),n.length].sort(u);for(let f=0;f<g.length;f+=2){let S=g[f],M=g[f+1],E=T=>p[T].filter(N=>N>=S&&N<=M).map(N=>c(N,d[T])),P=[...E(h-1),...E(h).reverse()],C=c((S+M)/2,(v+x)/2);P.forEach((T,N)=>{let k=P[(N+1)%P.length];s.push([k,T,C],[T+1,k+1,C+1]),a.delete(k+","+T)||a.set(T+","+k,[T,k])})}}for(let[h,v]of a.values())s.push([h,v,v+1],[h,v+1,h+1]);return{vertices:r,faces:s}}function Ei({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,c]=s.map(h=>n[h]),l=a.map((h,v)=>h-o[v]),u=c.map((h,v)=>h-o[v]),d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],p=Math.hypot(...d);if(!p)throw Error("Tri\xE1ngulo degenerado");for(let h of[...d.map(v=>v/p),...o,...a,...c])i.setFloat32(r,h,!0),r+=4;r+=2}return t}function Yr({vertices:n,faces:e}){let t=[];function i(E){let P="#"+(t.length+1);return t.push(P+"="+E+";"),P}let r=n.map(E=>i("CARTESIAN_POINT('',("+E.map(P=>P.toFixed(8)).join(",")+"))")),s=e.map(E=>{let P=i("POLY_LOOP('',("+E.map(F=>r[F]).join(",")+"))"),C=i("FACE_OUTER_BOUND('',"+P+",.T.)"),[T,N,k]=E.map(F=>n[F]),b=N.map((F,j)=>F-T[j]),w=k.map((F,j)=>F-T[j]),H=[b[1]*w[2]-b[2]*w[1],b[2]*w[0]-b[0]*w[2],b[0]*w[1]-b[1]*w[0]],O=F=>i("DIRECTION('',("+F.map(j=>(j/Math.hypot(...F)).toFixed(10)).join(",")+"))"),B=i("AXIS2_PLACEMENT_3D('',"+r[E[0]]+","+O(H)+","+O(b)+")"),I=i("PLANE('',"+B+")");return i("FACE_SURFACE('',("+C+"),"+I+",.T.)")}),o=i("CLOSED_SHELL('',("+s.join(",")+"))"),a=i("FACETED_BREP('SunMagic',"+o+")"),c=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),l=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),d=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[c,l,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),p=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+d+")"),h=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+h+")");let v=i("PRODUCT_CONTEXT('',"+h+",'mechanical')"),x=i("PRODUCT('Mask','Mask','',("+v+"))"),g=i("PRODUCT_DEFINITION_FORMATION('','',"+x+")"),f=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+h+",'design')"),S=i("PRODUCT_DEFINITION('','',"+g+","+f+")"),M=i("PRODUCT_DEFINITION_SHAPE('','',"+S+")");return i("SHAPE_DEFINITION_REPRESENTATION("+M+","+p+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}var{sin:Zr,cos:Jr,asin:na,atan2:Dg,hypot:tc,sqrt:$r,abs:Oi,min:hi,max:pn,PI:nc}=Math,ic=nc/180,lh=80*ic,Ms={wall:2.4,cover:1.4,lip:1},ch=([,n,e])=>Dg(e,n),ia=n=>na(pn(-1,hi(1,n)));function ah(n,e,t,i,r){let s=ch(e),o=e[0]/tc(e[1],e[2]),a=[t,t+r].map(v=>[v*Zr(n.lo-s),v*Zr(n.hi-s)]),c=pn(...a.map(v=>v[0])),l=hi(...a.map(v=>v[1])),u=l-c;if(Jr(n.phi-s)<Jr(lh)||pn(Oi(c),Oi(l))>=t)return{clear:0};let d=(v,x)=>.0047*($r(x*x-v*v)-$r(t*t-v*v))/$r(x*x-v*v),p=[],h=[];for(let v of[c,l])for(let x of[t+i,t+i+r]){p.push(s+ia(v/x)-d(v,x),s+ia(v/x)+d(v,x));for(let g of[t,t+r])h.push(o*($r(x*x-v*v)-$r(g*g-v*v)))}for(let v of[c,l])for(let x of[t-Ms.cover,t+i+r+Ms.cover])p.push(s+ia(v/x));return{rail:pn(...p.map(Oi)),clear:pn(0,u)/hi(...a.map(v=>v[1]-v[0])),lo:hi(...p.slice(0,8)),hi:pn(...p.slice(0,8)),l:hi(...h),r:pn(...h)}}function Ng(n,e,t,i,r,s,o){let a=n.width/2,c=n.rows*o/2,l=c/Zr(s/2*ic),u=Array.from({length:n.rows},(v,x)=>{let g=(x-(n.rows-1)/2)*o,f={z:g,phi:na(g/l)},S=a;for(let M=0;M<4;M++){f.lo=na((g-S)/l),f.hi=na((g+S)/l);let E=e.vectors.map(C=>ah(f,C.local,l,t,i)).filter(C=>C.clear>0).sort((C,T)=>C.lo-T.lo),P=0;for(let C=1;C<E.length;C++){let[T,N]=[E[C-1],E[C]];(N.lo-T.lo)*(l+t)>n.width/2&&(P=pn(P,n.width/3-(N.lo-T.hi)*(l+t)))}if(P<1e-4||S<=a*.6)break;S=pn(a*.6,S-P/2*Jr(f.phi))}return f}),d=1/0,p=0,h=0;for(let[v,x]of u.entries()){x.beams=e.vectors.map((f,S)=>{let M=ah(x,f.local,l,t,i);return M.lost=M.clear<.5,M.lit=n.frames[S][v].some(Boolean),M});let g=x.beams.filter(f=>f.clear>0);if(x.from=hi(x.phi,...g.map(f=>f.lo)),x.to=pn(x.phi,...g.map(f=>f.hi)),h=pn(h,...g.map(f=>pn(Oi(f.l),Oi(f.r)))),p=pn(p,Oi(x.lo),Oi(x.hi),...g.map(f=>f.rail)),v){let f=u[v-1];d=hi(d,(x.from-f.to)*(l+t),(x.lo-f.hi)*l)}}return{R:l,rows:u,room:d,side:h,edge:p+(Ms.lip+r)/l}}var ra=[90,80,70,60,50,40,30,20];function Ug(n,e,t,i,r){let s;for(let o of ra)try{let a=rc({...n,columns:n.columns.map(c=>({...c})),cells:n.cells.map(c=>({...c}))},e,t,i,r,o);if(o===ra.at(-1)||!a.missed.length)return Object.assign(n,a)}catch(a){s=a}throw s}function rc(n,e,t,i,r,s){if(s==="auto")return Ug(n,e,t,i,r);let o=+s,a=pn(.4,r),c=n.width/2;if(!(o>=10&&o<=120))throw Error("El arco admite de 10\xB0 a 120\xB0.");for(let{local:[,b]}of e.vectors)if(b<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");for(let b of e.slots)if(Math.tan((b.duration||0)*nc/1440)*t>c)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");let l=b=>Ng(n,e,t,i,a,o,b),u=n.width+a,d=u;for(;l(d).room<a;)if(u=d,d*=1.3,d*n.rows>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");if(d>u)for(let b=0;b<24;b++){let w=(u+d)/2;l(w).room<a?u=w:d=w}let p=d,{R:h,rows:v,side:x,edge:g}=l(p);if(g>lh)throw Error("Las l\xE1minas se cierran demasiado. Reduce el arco o la separaci\xF3n.");let f=2*(c+x)+a,S=n.cols*f+4,M={front:h+i/2,back:h+t+i/2},E={front:2*g*M.front,back:2*g*M.back},P=2*(h+t+i)*Zr(g);if(pn(S,...Object.values(E))>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");let C=[],T=[],N=new Map;Object.assign(n,{planar:!0,curved:!0,arc:o,bend:h,edge:g,rowsAt:v,fold:M,spans:E,axial:f,pitch:p,length:S,height:P,radius:P/2,slot:n.width,separation:t,thickness:i,front:C,back:T,merged:0,web:a});let k=(b,w,H,O,B)=>({x:w+S/2,y:(H+g)*M[b],w:O,h:(B-H)*M[b]});for(let b of n.cells){let w=Math.floor(b.id/n.cols),H=v[w],O=b.x=(b.col-(n.cols-1)/2)*f;if(b.z=H.z,b.phi=H.phi,b.y=h*(Jr(H.phi)-1),n.columns[b.col].x=O,b.windows=[],n.block!==b.id){for(let[B,I]of H.beams.entries()){if(!n.frames[B][w][b.col])continue;if(I.lost){N.set(B,(N.get(B)||0)+1);continue}let F=O+I.l-c,j=O+I.r+c,{lo:Z,hi:ve}=I;for(let xe=0;xe<b.windows.length;){let re=b.windows[xe];if(re.l>j+1e-6||F>re.r+1e-6||re.lo>ve+1e-8||Z>re.hi+1e-8){xe++;continue}F=hi(F,re.l),j=pn(j,re.r),Z=hi(Z,re.lo),ve=pn(ve,re.hi),b.windows.splice(xe,1),n.merged++,xe=0}b.windows.push({l:F,r:j,lo:Z,hi:ve})}if(b.windows.length){C.push(k("front",O-c,H.lo,n.width,H.hi));for(let B of b.windows){T.push(k("back",B.l,B.lo,B.r-B.l,B.hi));for(let I of b.windows)B!==I&&(n.web=hi(n.web,tc(pn(0,B.l-I.r,I.l-B.r),pn(0,B.lo-I.hi,I.lo-B.hi)*(h+t))))}}}}if(n.reach=hi(...v.flatMap(b=>b.beams.filter(w=>w.lit).map(w=>w.clear))),n.missed=[...N].map(([b,w])=>({k:b,cells:w})).sort((b,w)=>b.k-w.k),!C.length)throw Error(N.size?"Ninguna hora llega a las l\xE1minas. Reduce el arco.":"No hay puntos encendidos. Edita un fotograma.");if(T.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function uh(n,e,t,i=0,r=0){if(t[1]<=0||!e.windows.length)return{open:!1,end:0};let s=n.bend,o=n.separation,a=n.thickness,c=n.width/2,l=n.rowsAt[Math.floor(e.id/n.cols)];if(pn(Oi(i),Oi(r))>c)return{open:!1,end:0};let u=ch(t),d=tc(t[1],t[2]),p=(l.lo+l.hi)/2,h=p+(l.hi-l.lo)/2*r/c;if(Jr(h-u)<=0)return{open:!1,end:0};let v=s*Zr(h-u),x=$r(s*s-v*v),g=P=>{let C=$r(P*P-v*v)-x;return{phi:u+ia(v/P),x:e.x+i+C*t[0]/d,end:C*t[1]/d}},f=g(s+a);if(f.phi<l.lo-1e-12||f.phi>l.hi+1e-12||Oi(f.x-e.x)>c)return{open:!1,end:0};let S=g(s+o),M=g(s+o+a),E=Math.round(S.x/n.axial+(n.cols-1)/2);if(E>=0&&E<n.cols){for(let P=0;P<n.rows;P++)if(!(S.phi<n.rowsAt[P].from-.2||S.phi>n.rowsAt[P].to+.2)){for(let C of n.cells[P*n.cols+E].windows)if([S,M].every(T=>T.x>=C.l-1e-9&&T.x<=C.r+1e-9&&T.phi>=C.lo-1e-12&&T.phi<=C.hi+1e-12))return{open:!0,end:M.end}}}return{open:!1,end:S.end}}var dh=(n,e)=>{let t=Math.ceil(2*n.edge/(1.5*ic));return Array.from({length:t-1},(i,r)=>n.spans[e]*(r+1)/t)};function hh(n,e,[t,i,r]){let s=i/n.fold[e]-n.edge,o=n.bend+(e==="back"?n.separation:0)+r;return[t-n.length/2,o*Jr(s)-n.bend,o*Zr(s)]}function fh(n,e,{wall:t,cover:i}){let r=n.bend-i,s=n.bend+n.separation+n.thickness+i,o=hi(nc/2,n.edge+(e+t)/n.bend);return{inner:r,outer:s,angle:o,lo:r*Jr(o)-n.bend,hi:s-n.bend,half:s*Zr(o)}}function ph(n,e,t,i,r,s="flat",o="auto"){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");if(s==="curved")return rc(n,e,t,i,r,o);let a=e.vectors.map(({local:[S,M,E]},P)=>{if(M<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[P].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[S/M,E/M]}),c=n.width/2,l=Math.max(.4,r),u=S=>2*(c+Math.max(...a.map(M=>Math.abs(M[S])))*(t+i))+l,d=u(0),p=u(1),h=n.rows*p+4,v=n.cols*d+4;if(Math.max(v,h)>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz o intervalo.");let x=[],g=[];Object.assign(n,{planar:!0,axial:d,pitch:p,length:v,height:h,radius:h/2,slot:n.width,separation:t,thickness:i,front:x,back:g,merged:0,web:l});let f=(S,M,E,P)=>({x:S+v/2,y:M+h/2,w:E,h:P});for(let S of n.cells){let M=S.x=(S.col-(n.cols-1)/2)*d,E=S.z=(Math.floor(S.id/n.cols)-(n.rows-1)/2)*p;if(n.columns[S.col].x=M,S.windows=[],n.block===S.id)continue;let P=Math.floor(S.id/n.cols);for(let[C,[T,N]]of a.entries()){if(!n.frames[C][P][S.col])continue;let k=t+i/2,b=M+k*T-c-Math.abs(T)*i/2,w=M+k*T+c+Math.abs(T)*i/2,H=E+k*N-c-Math.abs(N)*i/2,O=E+k*N+c+Math.abs(N)*i/2;for(let B=0;B<S.windows.length;){let I=S.windows[B];if(I.l>w+1e-6||b>I.r+1e-6||I.lo>O+1e-6||H>I.hi+1e-6){B++;continue}b=Math.min(b,I.l),w=Math.max(w,I.r),H=Math.min(H,I.lo),O=Math.max(O,I.hi),S.windows.splice(B,1),n.merged++,B=0}S.windows.push({l:b,r:w,lo:H,hi:O})}if(S.windows.length){x.push(f(M-c,E-c,n.width,n.width));for(let C of S.windows){g.push(f(C.l,C.lo,C.r-C.l,C.hi-C.lo));for(let T of S.windows)C!==T&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,C.l-T.r,T.l-C.r),Math.max(0,C.lo-T.hi,T.lo-C.hi))))}}}if(!x.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(g.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function pr(n,e,t,i=0,r=0){if(!n.planar)return Kl(n,e,t,i,r);if(n.curved)return uh(n,e,t,i,r);let[s,o,a]=t,c=n.thickness,l=n.separation;if(o<=0||!e.windows.length)return{open:!1,end:0};let u=s/o,d=a/o;if(Math.max(Math.abs(i),Math.abs(r),Math.abs(i+u*c),Math.abs(r+d*c))>n.width/2)return{open:!1,end:0};let p=e.x+i+u*l,h=e.z+r+d*l,v=Math.round(p/n.axial+(n.cols-1)/2),x=Math.round(h/n.pitch+(n.rows-1)/2),g=v<0||v>=n.cols?[]:n.cells[x*n.cols+v]?.windows||[];for(let f of g)if(p>=f.l&&p<=f.r&&h>=f.lo&&h<=f.hi&&p+c*u>=f.l&&p+c*u<=f.r&&h+c*d>=f.lo&&h+c*d<=f.hi)return{open:!0,end:l+c};return{open:!1,end:l}}function ri(n,e,t,i=!0){if(!n.planar)return nh(n,e,t,i);let r=Xr(e.local,i?7:1),s=n.width*.32,o=i?[[0,0],[s,s],[-s,s],[s,-s],[-s,-s]]:[[0,0]],a=n.frames[t]?.flat()||[],c=0,l=0,u=0,d=0,p=0;return{flux:n.cells.map(v=>{let x=0;if(e.alt>0)for(let f of r)for(let[S,M]of o)pr(n,v,f,S,M).open&&x++;let g=x/(r.length*o.length);return a[v.id]?(c++,l+=g,g<.25&&p++):(u=Math.max(u,g),g>=.25&&d++),g}),signal:l/(c||1),leak:u,ghosts:d,lost:p}}var mh=(n,e)=>({length:n.length,height:n.curved?n.spans[e]:n.height,[e]:n[e]});function sa(n,e){if(!n.curved)return ec(n,e,n.thickness);let t=ec(mh(n,e),e,n.thickness,dh(n,e));return{faces:t.faces,vertices:t.vertices.map(i=>{let[r,s,o]=hh(n,e,i);return[o,s,r+n.length/2]})}}function oa(n,e){let t=mh(n,e);return'<svg xmlns="http://www.w3.org/2000/svg" width="'+t.length+'mm" height="'+t.height+'mm" viewBox="0 0 '+t.length+" "+t.height+'"><g fill="none" stroke="black" stroke-width=".01"><rect width="'+t.length+'" height="'+t.height+'"/>'+t[e].map(i=>'<rect x="'+i.x+'" y="'+(t.height-i.y-i.h)+'" width="'+i.w+'" height="'+i.h+'"/>').join("")+"</g></svg>"}var He=n=>document.getElementById(n),_t=n=>He(n).value,un=n=>+_t(n),wo=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",fi=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',aa=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function la(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let c=(a-11.5)/8,l=(7.5-s)/8,u=Math.hypot(c,l),d=c+.85-1.7*t;return n==="video"?+[Math.abs(l-Math.abs(d)*Math.cos(i))<.13&&Math.abs(d)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(l,c))),(c*c+l*l-.26-.09*Math.sin(i))**3<c*c*l*l*l,u<.75&&Math.hypot(d,l)>.62,u<.23||Math.hypot(c-Math.cos(i),l-.7*Math.sin(i))<.19][e]:+[Math.abs(l-(.67-Math.min(Math.abs(c-.42),Math.abs(c+.6))*1.6-.2*t))<.14||Math.hypot(d,l-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([p,h])=>Math.hypot(c-p,l-h)<.1+.05*t),(u<.61||Math.abs(c)>.28&&Math.abs(c)<.57&&l<.85&&l>0&&l<Math.abs(c)*1.6)&&Math.hypot(Math.abs(c)-.27,l-.12)>.12,u<.74&&Math.hypot(c-1.8*t,l)>.65,Math.abs(c)<(.9-l)*(.35+.1*t)&&l>-.5||Math.abs(c)<.1&&l<0][e]}))}function gh(){let n=(e,t)=>He(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+fi("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+wo("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+fi("mx","Columnas",24,2,128,1)+fi("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",wo("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),He("trim").closest("label").insertAdjacentHTML("afterend",wo("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function vh(n,e){He("resolution").onchange=()=>{_t("resolution").includes("\xD7")&&([He("mx").value,He("my").value]=_t("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||_t("lockW")==="yes"||_t("resolution")!=="native"&&(He("width").value=Math.max(.05,Math.min(un("width"),un("diam")*.42/un("my"))).toFixed(3))}for(let i of["mx","my"])He(i).onchange=()=>{He("resolution").value="Personalizada",t()};return He("trim").onchange=()=>He("tracking").value="manual",He("scan").onclick=async()=>{let{m:i,times:r,position:s,target:o}=n(),a=He("yearMap").getContext("2d"),c=_t("date").slice(0,4);if(!i)return;let l=i.seasonal?[720]:r;a.fillStyle="#132422",a.fillRect(0,0,540,300),a.font="15px system-ui";for(let u=0;u<12;u++){if(n().m!==i)return;let d=Qt(c+"-"+String(u+1).padStart(2,"0")+"-15");a.fillStyle="#ecd5ae",a.fillText(u+1,3,18+u*25),l.forEach((p,h)=>{let v=s(p,d),x=o(p,d),g=fr(v,ri(i,v,x,!1),!0);a.fillStyle=v.alt<=0?"#445255":g==="clear"?"#56be94":g==="weak"?"#e8b769":"#d66954",a.fillRect(32+505*h/l.length,u*25,505/l.length-1,23)}),await new Promise(requestAnimationFrame)}},He("compare").onclick=()=>{let{m:i,mesh:r,position:s,times:o,target:a}=n();if(!i)return;let c=0,l=0,u=Qt(_t("date")),d=i.seasonal?[720]:o;for(let h of d){let v=s(h,u),x=ri(i,v,a(h,u),!1);l+=x.signal-x.leak,c+=fr(v,x,!0)==="clear"}let p=document.createElement("p");p.textContent=_t("date")+(i.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*i.radius+" \xD7 "+i.length.toFixed(1)+" mm \xB7 "+(r.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+c+"/"+d.length+" claras \xB7 contraste medio "+Math.round(l*100/d.length)+" %",He("compareRows").prepend(p),He("compareRows").children.length>2&&He("compareRows").lastChild.remove()},oh({root:He("city").closest("details"),lat:He("lat"),lon:He("lon"),name:He("locality"),elev:He("elev"),zone:He("zone"),select:He("city"),commit:()=>e(!1)}),()=>{He("lat").dispatchEvent(new Event("input")),He("programHint").textContent=_t("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var ma=Xd(wh(),1),vt=n=>document.getElementById(n),ki=n=>JSON.parse(JSON.stringify(n)),So=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),pa=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},Eh=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,o)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((o+.5)*n[0].length/e)]));function Yi(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:pa(r.hour),delta:Qt(r.date)}})}let e=+n.n,t=pa(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:Qt(n.date)}))}function ga(n,e){let t=Yi(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(c=>c.t))+Math.max(...t.map(c=>c.t)))/2):pa(n.center),s=i&&t.length>1&&t.every(c=>c.t===r),o=s?0:i?t.reduce((c,l)=>c+l.delta,0)/t.length:jr(t[0].delta,(n.n-1)*n.step/2),a=t.map(({t:c,delta:l})=>qr(e,l,c,r,o,s));return{slots:t,point:i,calendar:s,center:r,tilt:o,vectors:a}}function Ah(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,i=a)}),r}function Th(n,e){th(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var Sh=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function Ch(n,e,t,i,r,s){let o=vt("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${Sh([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${Sh([5,10,15,20,30,60].map(X=>[X,X+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label>Tipograf\xEDa<select id="seqFont">${vt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map((X,J)=>'<button data-pen="'+J+'">'+X+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map((X,J)=>'<option value="'+J+'">'+X+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json" aria-label="Abrir secuencia JSON"><div id="stored"></div></details>`;let c={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},l,u=0,d,p=[],h=new Set,v=60,x,g=[],f=[],S=1,M=!1,E="sunmagic.sequences",P=0,C="sunmagic.draft."+n;function T(X){vt("pending").textContent=X}function N(){M=!0;try{sessionStorage.setItem(C,JSON.stringify(l))}catch{}T("Cambios pendientes de aplicar")}function k(){for(let[J,G]of Object.entries(c))vt(J).value=l[G];let X=l.kind==="point";vt("seriesFields").hidden=X,vt("points").hidden=vt("addPoint").hidden=!X,vt("contentKind").closest("label").hidden=X,vt("preset").closest("label").hidden=l.type!=="clock",vt("points").replaceChildren(),X&&l.points.forEach((J,G)=>{let ee=document.createElement("div");ee.className="eventRow",ee.innerHTML='<button title="Seleccionar">'+(G+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[ae,ue,ye]=ee.querySelectorAll("button");ae.onclick=()=>H(G),ee.querySelectorAll("input").forEach((Ce,Ve)=>{let $e=["date","hour","duration"][Ve];Ce.value=J[$e],Ce.onchange=()=>{J[$e]=Ve===2?+Ce.value:Ce.value,u=G,N(),O()}});function Te(Ce){if(!Ce&&l.points.length===1||Ce===2&&l.points.length>=97)return;let Ve=l.points.map((W,xt)=>l.texts?.[xt]);Ve.splice(G,1,...Array(Ce).fill(Ve[G])),l.texts=Object.fromEntries(Ve.map((W,xt)=>[xt,W]).filter(W=>W[1]));let $e=l.points.map((W,xt)=>l.art[xt]||p[xt]);$e.splice(G,1,...Array(Ce).fill($e[G])),l.points.splice(G,1,...Array.from({length:Ce},()=>ki(J))),l.art=Object.fromEntries($e.map((W,xt)=>[xt,W]).filter(W=>W[1])),N(),k(),O()}ue.onclick=()=>Te(2),ye.onclick=()=>Te(0),vt("points").append(ee)}),X&&vt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function b(X,J){let G=X.getContext("2d");G.fillStyle="#101b20",G.fillRect(0,0,X.width,X.height),G.fillStyle="#f1c783";let ee=X.width/J[0].length,ae=X.height/J.length;J.forEach((ue,ye)=>ue.forEach((Te,Ce)=>{G.fillStyle=Te?"#f1c783":"#213537",G.fillRect(ee*Ce,ae*ye,ee*.92,ae*.92)}))}function w(){if(!p.length)return;let X=p[u],J=Yi(l)[u];b(vt("frame"),X),vt("frameLabel").textContent=u+1+" / "+p.length+" \xB7 "+J.date+" \xB7 "+So(J.t)+" \xB7 "+X[0].length+" \xD7 "+X.length+" \xB7 Declinaci\xF3n de dise\xF1o "+J.delta.toFixed(2)+"\xB0",[...vt("timeline").children].forEach((G,ee)=>{if(G.setAttribute("aria-pressed",ee===u||h.has(ee)),ee===u){b(G.firstChild,X);let ae=vt("timeline");ae.scrollLeft+=G.getBoundingClientRect().left-ae.getBoundingClientRect().left-(ae.clientWidth-G.offsetWidth)/2}})}function H(X,J=!0){p.length&&(u=(X+p.length)%p.length,w(),J&&i(Yi(l)[u]))}function O(){try{let{slots:X,vectors:J}=ga(l,+vt("lat").value);p=e(l),u=Math.min(u,p.length-1),vt("rangeInfo").textContent=So(X[0].t)+" \u2013 "+So(X[X.length-1].t)+" \xB7 "+X.length+" estados"+(l.kind==="series"?" \xB7 "+l.step/4+"\xB0 entre lecturas":""),J.some(G=>G.alt<=0)&&(vt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),l.kind==="point"&&X.some((G,ee)=>X.slice(0,ee).some(ae=>Math.hypot(G.delta-ae.delta,(G.t-ae.t)/4)<.53))&&(vt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),vt("timeline").replaceChildren(),p.forEach((G,ee)=>{let ae=document.createElement("button"),ue=document.createElement("canvas");ue.width=100,ue.height=64,b(ue,G),ae.append(ue,So(X[ee].t)),ae.onclick=ye=>{ye.ctrlKey||ye.shiftKey||ye.metaKey?h.has(ee)?h.delete(ee):h.add(ee):h.clear(),H(ee)},vt("timeline").append(ae)}),w()}catch(X){p=[],T(X.message)}}function B(X,J=!1){if(I(),l=ki(X),M=!1,g=[],f=[],h.clear(),u=0,J||sessionStorage.removeItem(C),J)try{let G=sessionStorage.getItem(C);G&&(l=JSON.parse(G),M=!0)}catch{}k(),T(M?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),O()}a.addEventListener("change",X=>X.stopPropagation());for(let[X,J]of Object.entries(c))vt(X).onchange=()=>{if(l[J]=["step","n"].includes(J)?+vt(X).value:vt(X).value,J==="font")try{let G={...l.art};for(let[ee,ae]of Object.entries(l.texts||{}))G[ee]=s(ae,l.font);l.art=G}catch(G){T(G.message);return}["step","center","n","kind","type"].includes(J)&&(l.preset="custom"),J==="preset"&&l.preset!=="custom"&&(l.center=["am","dual"].includes(l.preset)?"09:00":l.preset==="pm"?"15:00":"12:00",l.step=20,l.n=l.preset==="full"?35:19),J==="kind"&&l.kind==="point"&&(l.type==="clock"&&(l.base=ki(p)),l.type="custom"),N(),k(),O()};vt("addPoint").onclick=()=>{if(l.points.length>=97)return;let X=l.points[l.points.length-1];l.points.push({...X,hour:So((pa(X.hour)+20)%1440)}),u=l.points.length-1,N(),k(),O()},vt("prev").onclick=()=>H(u-1),vt("next").onclick=()=>H(u+1);function I(){clearInterval(d),d=null,vt("previewPlay").textContent="\u25B6 Vista previa"}vt("previewPlay").onclick=()=>{if(d)return I();d=setInterval(()=>H(u+1,!1),420),vt("previewPlay").textContent="\u2161 Pausa"};for(let X of["grow","shrink"])vt(X).onclick=()=>{vt("timeline").style.setProperty("--thumb",(v=Math.min(150,Math.max(46,v+(X==="grow"?14:-14))))+"px")};function F(){g.push(ki([l.art,l.texts||{}])),g.length>24&&g.shift(),f=[]}let j=vt("frame"),Z=vt("paintTools");j.onkeydown=X=>{X.key==="Enter"&&(Z.hidden=!1)},j.onpointerdown=X=>{if(!p.length)return;if(I(),Z.hidden){Z.hidden=!1;return}j.setPointerCapture(X.pointerId),F(),l.texts&&delete l.texts[u];let J=l.art[u]=ki(p[u]);p[u]=J;let G=ee=>{let ae=j.getBoundingClientRect(),ue=Math.floor(J[0].length*(ee.clientX-ae.left)/ae.width),ye=Math.floor(J.length*(ee.clientY-ae.top)/ae.height);J[ye]?.[ue]!=null&&(J[ye][ue]=S,w(),N())};j.onpointermove=G,j.onlostpointercapture=()=>j.onpointermove=null,G(X)},Z.onclick=X=>{if(!X.target.dataset.pen||!p.length)return;let J=+X.target.dataset.pen;if(J<2){S=1-J;for(let G of Z.children)G.setAttribute("aria-pressed",G===X.target);return}if(J===8){Z.hidden=!0;return}if(J===4){x=ki(p[u]);return}if(J===6||J===7){let G=J===6?g:f,ee=J===6?f:g;if(!G.length)return;ee.push(ki([l.art,l.texts||{}])),[l.art,l.texts]=G.pop()}else{F();for(let G of new Set([u,...h]))p[G]&&(l.texts&&delete l.texts[G],l.art[G]=J===5&&x?ki(x):p[G].map(ee=>ee.map(ae=>J===2?1-ae:J===3?0:ae)))}N(),O()};function ve(X,J){!p.length||!X.length||(F(),X.slice(0,p.length-u).forEach((G,ee)=>{l.art[u+ee]=G,l.texts??(l.texts={}),J?l.texts[u+ee]=J[ee]:delete l.texts[u+ee]}),N(),O(),X.length>p.length-u&&T("Se insertaron "+(p.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}vt("putText").onclick=()=>{try{let X=vt("caption").value.split(`
`);ve(X.map(J=>s(J,l.font)),X)}catch(X){T(X.message)}},vt("examples").onchange=X=>{if(!X.target.value)return;let J=+X.target.value;J>=10?(vt("caption").value=aa[J-10],vt("putText").click()):ve(Array.from({length:J<5?p.length-u:1},(G,ee)=>la(J<5?"video":"picture",J%5,ee/Math.max(1,p.length-u-1)))),X.target.value=""},vt("importMedia").onchange=async X=>{let J=P,G=[...X.target.files];X.target.value="";let ee=document.createElement("canvas"),ae=ee.getContext("2d",{willReadFrequently:!0}),ue=[];if(!p.length)return;ee.width=p[0][0].length,ee.height=p[0].length;function ye(Ce){if(J!==P)throw Error();ae.fillStyle="#000",ae.fillRect(0,0,ee.width,ee.height),ae.drawImage(Ce,0,0,ee.width,ee.height);let Ve=ae.getImageData(0,0,ee.width,ee.height).data;ue.push(p[0].map(($e,W)=>$e.map((xt,pt)=>{let ht=4*(pt+W*ee.width);return+(Ve[ht]*.3+Ve[ht+1]*.59+Ve[ht+2]*.11>127)})))}let Te=p.length-u;try{T("Leyendo archivos\u2026");for(let Ce of G){if(ue.length>=Te)break;if(Ce.type==="image/gif"){let Ve=(0,ma.parseGIF)(await Ce.arrayBuffer()),$e=document.createElement("canvas"),W=$e.getContext("2d");if($e.width=Ve.lsd.width,$e.height=Ve.lsd.height,$e.width*$e.height*Ve.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let xt of(0,ma.decompressFrames)(Ve,!0)){let{left:pt,top:ht,width:we,height:We}=xt.dims,Ie=document.createElement("canvas");Ie.width=we,Ie.height=We,Ie.getContext("2d").putImageData(new ImageData(xt.patch,we,We),0,0);let R=xt.disposalType===3?W.getImageData(0,0,$e.width,$e.height):null;if(W.drawImage(Ie,pt,ht),ye($e),ue.length>=Te)break;xt.disposalType===2&&W.clearRect(pt,ht,we,We),R&&W.putImageData(R,0,0)}}else if(Ce.type.startsWith("video")){let Ve=document.createElement("video"),$e=URL.createObjectURL(Ce);try{await new Promise((xt,pt)=>{Ve.onloadeddata=xt,Ve.onerror=pt,Ve.src=$e});let W=Te-ue.length;for(let xt=0;xt<W;xt++)await new Promise((pt,ht)=>{Ve.onseeked=pt,Ve.onerror=ht,Ve.currentTime=Ve.duration*(xt+.5)/W}),ye(Ve)}finally{URL.revokeObjectURL($e)}}else{let Ve=await createImageBitmap(Ce);ye(Ve),Ve.close()}}J===P&&ve(ue)}catch(Ce){J===P&&T(Ce.message||"No se pudo leer el archivo.")}};function xe(X){if(Yi(X),!["series","point"].includes(X.kind)||!["clock","custom"].includes(X.type)||!Array.isArray(X.points)||!X.points.length||X.points.length>97)throw Error();if(e(X),!Array.isArray(X.points)||!X.art||!Array.isArray(X.base)||!X.base.length)throw Error("Formato incompatible");B(X),N()}function re(){let X=JSON.parse(localStorage.getItem(E)||"[]");return vt("stored").replaceChildren(),X.forEach((J,G)=>{let ee=document.createElement("button");ee.textContent=J.name,ee.onclick=()=>xe(J.data),vt("stored").append(ee)}),X}vt("storeSeq").onclick=()=>{let X=prompt("Nombre de la secuencia");if(X)try{localStorage.setItem(E,JSON.stringify([{name:X,data:l},...re().filter(J=>J.name!==X)])),re()}catch{T("Sin espacio. Exporta el JSON.")}},vt("downloadSeq").onclick=()=>{let X=document.createElement("a");X.href=URL.createObjectURL(new Blob([JSON.stringify(l)],{type:"application/json"})),X.download="secuencia-solar.json",X.click(),setTimeout(()=>URL.revokeObjectURL(X.href),3e3)},vt("loadSeq").onchange=async X=>{try{xe(JSON.parse(await X.target.files[0].text()))}catch{T("Secuencia incompatible.")}X.target.value=""};try{re()}catch{}return vt("discard").onclick=()=>{I(),sessionStorage.removeItem(C),B(r())},vt("generate").onclick=async()=>{I();let X=P;try{Yi(l);let J=JSON.stringify(l);T("Calculando geometr\xEDa\u2026");let G=await t(ki(l));if(X!==P)return;G&&JSON.stringify(l)===J?(M=!1,sessionStorage.removeItem(C),T("Modelo actualizado.")):T("Revisa los cambios pendientes.")}catch(J){T(J.message)}},{recover:B,refresh:O,pause:I,loadDraft:xe,snapshot(){return Yi(l),e(l),ki(l)},profile(X){P++,I(),C="sunmagic.draft."+X,x=null,Z.hidden=!0}}}var ws=n=>fr({alt:1},n,!0)==="clear";function Rh(n,e,t,i,r,s,o){let a=.68/n,c=a*.96*i/100;if(r>0){let l=Math.max((r+.05)/a,(r+.05)/c);if(e=Math.max(e,o?(t+r)/a:0,l),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function Ph(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let o=294/n.cols,a=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let c=n.frames[e]?.flat()||[];t.flux.forEach((l,u)=>{let d=10+u%n.cols*o,p=40+Math.floor(u/n.cols)*a;s.fillStyle=c[u]?"#f5da99":"#283537",s.fillRect(d,p,o*.92,a*.92),s.fillStyle=c[u]?l<.25?"#eb995e":"#72d9c3":l>=.25?"#ff6576":"#283537",s.fillRect(d+309,p,o*.92,a*.92)}),r.onclick=l=>{let u=r.getBoundingClientRect(),d=Math.floor(((l.clientX-u.left)*620/u.width%309-10)/o),p=Math.floor(((l.clientY-u.top)*r.height/u.height-40)/a);if(d<0||p<0||d>=n.cols||p>=n.rows)return;let h=document.getElementById("col");h.value=d+1,document.getElementById("row").value=p+1,h.closest("details").open=!0,i(),h.scrollIntoView({block:"center"})}}function Ih(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div><div id="motion"></div></div>'),n("viewport").prepend(n("scene"));for(let o of["plus","minus","reset"])n("lens").append(n(o));for(let o of["spin","rays","explode"])n("motion").append(n(o));n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=["flat","axial","screen"].includes(n("receiver").value)};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var d0=0,Lh=1,h0=2;var kf=1,f0=2,er=3,Tr=0,Vn=1,Nn=2,Er=0,Bs=1,Dh=2,Nh=3,Uh=4,p0=5,ss=100,m0=101,g0=102,v0=103,x0=104,y0=200,_0=201,b0=202,M0=203,Vc=204,Hc=205,w0=206,S0=207,E0=208,A0=209,T0=210,C0=211,R0=212,P0=213,I0=214,Gc=0,Wc=1,qc=2,Gs=3,Xc=4,jc=5,Yc=6,$c=7,Bf=0,L0=1,D0=2,Ar=0,N0=1,U0=2,F0=3,rd=4,O0=5,k0=6,B0=7;var zf=300,Ws=301,qs=302,Zc=303,Jc=304,vl=306,Kc=1e3,ir=1001,Qc=1002,mi=1003,z0=1004;var va=1005;var Ri=1006,ac=1007;var as=1008;var or=1009,Vf=1010,Hf=1011,Uo=1012,sd=1013,ls=1014,rr=1015,Go=1016,od=1017,ad=1018,Xs=1020,Gf=35902,Wf=1021,qf=1022,Pi=1023,Xf=1024,jf=1025,zs=1026,js=1027,Yf=1028,ld=1029,$f=1030,cd=1031;var ud=1033,Ha=33776,Ga=33777,Wa=33778,qa=33779,eu=35840,tu=35841,nu=35842,iu=35843,ru=36196,su=37492,ou=37496,au=37808,lu=37809,cu=37810,uu=37811,du=37812,hu=37813,fu=37814,pu=37815,mu=37816,gu=37817,vu=37818,xu=37819,yu=37820,_u=37821,Xa=36492,bu=36494,Mu=36495,Zf=36283,wu=36284,Su=36285,Eu=36286;var Ya=2300,Au=2301,lc=2302,Fh=2400,Oh=2401,kh=2402;var V0=3200,H0=3201;var Jf=0,G0=1,Sr="",ai="srgb",Lr="srgb-linear",dd="display-p3",xl="display-p3-linear",$a="linear",en="srgb",Za="rec709",Ja="p3";var Ss=7680;var Bh=519,W0=512,q0=513,X0=514,Kf=515,j0=516,Y0=517,$0=518,Z0=519,zh=35044;var Vh="300 es",sr=2e3,Ka=2001,Cr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cc=Math.PI/180,Tu=180/Math.PI;function Wo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function Xn(n,e,t){return Math.max(e,Math.min(t,n))}function J0(n,e){return(n%e+e)%e}function uc(n,e,t){return(1-t)*n+t*e}function Eo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Nt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],p=i[2],h=i[5],v=i[8],x=r[0],g=r[3],f=r[6],S=r[1],M=r[4],E=r[7],P=r[2],C=r[5],T=r[8];return s[0]=o*x+a*S+c*P,s[3]=o*g+a*M+c*C,s[6]=o*f+a*E+c*T,s[1]=l*x+u*S+d*P,s[4]=l*g+u*M+d*C,s[7]=l*f+u*E+d*T,s[2]=p*x+h*S+v*P,s[5]=p*g+h*M+v*C,s[8]=p*f+h*E+v*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,p=a*c-u*s,h=l*s-o*c,v=t*d+i*p+r*h;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=d*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=p*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=h*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(dc.makeScale(e,t)),this}rotate(e){return this.premultiply(dc.makeRotation(-e)),this}translate(e,t){return this.premultiply(dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dc=new At;function Qf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function K0(){let n=Qa("canvas");return n.style.display="block",n}var Hh={};function ja(n){n in Hh||(Hh[n]=!0,console.warn(n))}function Q0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function ev(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function tv(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Gh=new At().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Wh=new At().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ao={[Lr]:{transfer:$a,primaries:Za,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[ai]:{transfer:en,primaries:Za,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[xl]:{transfer:$a,primaries:Ja,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Wh),fromReference:n=>n.applyMatrix3(Gh)},[dd]:{transfer:en,primaries:Ja,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Wh),fromReference:n=>n.applyMatrix3(Gh).convertLinearToSRGB()}},nv=new Set([Lr,xl]),qt={enabled:!0,_workingColorSpace:Lr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!nv.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Ao[e].toReference,r=Ao[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Ao[n].primaries},getTransfer:function(n){return n===Sr?$a:Ao[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Ao[e].luminanceCoefficients)}};function Vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Es,Cu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Es===void 0&&(Es=Qa("canvas")),Es.width=e.width,Es.height=e.height;let i=Es.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Es}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Vs(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vs(t[i]/255)*255):t[i]=Vs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},iv=0,el=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=Wo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(fc(r[o].image)):s.push(fc(r[o]))}else s=fc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rv=0,li=class n extends Cr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ir,r=ir,s=Ri,o=as,a=Pi,c=or,l=n.DEFAULT_ANISOTROPY,u=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Wo(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kc:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case Qc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kc:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case Qc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=zf;li.DEFAULT_ANISOTROPY=1;var Yt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],p=c[1],h=c[5],v=c[9],x=c[2],g=c[6],f=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+x)<.1&&Math.abs(v+g)<.1&&Math.abs(l+h+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,E=(h+1)/2,P=(f+1)/2,C=(u+p)/4,T=(d+x)/4,N=(v+g)/4;return M>E&&M>P?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=C/i,s=T/i):E>P?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=C/r,s=N/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=T/s,r=N/s),this.set(i,r,s,t),this}let S=Math.sqrt((g-v)*(g-v)+(d-x)*(d-x)+(p-u)*(p-u));return Math.abs(S)<.001&&(S=1),this.x=(g-v)/S,this.y=(d-x)/S,this.z=(p-u)/S,this.w=Math.acos((l+h+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ru=class extends Cr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new li(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new el(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ar=class extends Ru{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},tl=class extends li{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mi,this.minFilter=mi,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pu=class extends li{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mi,this.minFilter=mi,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],p=s[o+0],h=s[o+1],v=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=h,e[t+2]=v,e[t+3]=x;return}if(d!==x||c!==p||l!==h||u!==v){let g=1-a,f=c*p+l*h+u*v+d*x,S=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let P=Math.sqrt(M),C=Math.atan2(P,f*S);g=Math.sin(g*C)/P,a=Math.sin(a*C)/P}let E=a*S;if(c=c*g+p*E,l=l*g+h*E,u=u*g+v*E,d=d*g+x*E,g===1-a){let P=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=P,l*=P,u*=P,d*=P}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[o],p=s[o+1],h=s[o+2],v=s[o+3];return e[t]=a*v+u*d+c*h-l*p,e[t+1]=c*v+u*p+l*d-a*h,e[t+2]=l*v+u*h+a*p-c*d,e[t+3]=u*v-a*d-c*p-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),p=c(i/2),h=c(r/2),v=c(s/2);switch(o){case"XYZ":this._x=p*u*d+l*h*v,this._y=l*h*d-p*u*v,this._z=l*u*v+p*h*d,this._w=l*u*d-p*h*v;break;case"YXZ":this._x=p*u*d+l*h*v,this._y=l*h*d-p*u*v,this._z=l*u*v-p*h*d,this._w=l*u*d+p*h*v;break;case"ZXY":this._x=p*u*d-l*h*v,this._y=l*h*d+p*u*v,this._z=l*u*v+p*h*d,this._w=l*u*d-p*h*v;break;case"ZYX":this._x=p*u*d-l*h*v,this._y=l*h*d+p*u*v,this._z=l*u*v-p*h*d,this._w=l*u*d+p*h*v;break;case"YZX":this._x=p*u*d+l*h*v,this._y=l*h*d+p*u*v,this._z=l*u*v-p*h*d,this._w=l*u*d-p*h*v;break;case"XZY":this._x=p*u*d-l*h*v,this._y=l*h*d-p*u*v,this._z=l*u*v+p*h*d,this._w=l*u*d+p*h*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],p=i+a+d;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(o-r)*h}else if(i>a&&i>d){let h=2*Math.sqrt(1+i-a-d);this._w=(u-c)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+l)/h}else if(a>d){let h=2*Math.sqrt(1+a-i-d);this._w=(s-l)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-i-a);this._w=(o-r)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=o*d+this._w*p,this._x=i*d+this._x*p,this._y=r*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pc.copy(this).projectOnVector(e),this.sub(pc)}reflect(e){return this.sub(pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pc=new K,qh=new Rr,gi=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(s,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),ya.subVectors(this.max,To),As.subVectors(e.a,To),Ts.subVectors(e.b,To),Cs.subVectors(e.c,To),xr.subVectors(Ts,As),yr.subVectors(Cs,Ts),Kr.subVectors(As,Cs);let t=[0,-xr.z,xr.y,0,-yr.z,yr.y,0,-Kr.z,Kr.y,xr.z,0,-xr.x,yr.z,0,-yr.x,Kr.z,0,-Kr.x,-xr.y,xr.x,0,-yr.y,yr.x,0,-Kr.y,Kr.x,0];return!mc(t,As,Ts,Cs,ya)||(t=[1,0,0,0,1,0,0,0,1],!mc(t,As,Ts,Cs,ya))?!1:(_a.crossVectors(xr,yr),t=[_a.x,_a.y,_a.z],mc(t,As,Ts,Cs,ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$i=[new K,new K,new K,new K,new K,new K,new K,new K],Ai=new K,xa=new gi,As=new K,Ts=new K,Cs=new K,xr=new K,yr=new K,Kr=new K,To=new K,ya=new K,_a=new K,Qr=new K;function mc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Qr.fromArray(n,s);let a=r.x*Math.abs(Qr.x)+r.y*Math.abs(Qr.y)+r.z*Math.abs(Qr.z),c=e.dot(Qr),l=t.dot(Qr),u=i.dot(Qr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var sv=new gi,Co=new K,gc=new K,Ys=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):sv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Co.subVectors(e,this.center);let t=Co.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Co,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Co.copy(e.center).add(gc)),this.expandByPoint(Co.copy(e.center).sub(gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zi=new K,vc=new K,ba=new K,_r=new K,xc=new K,Ma=new K,yc=new K,Fo=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){vc.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(vc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ba),a=_r.dot(this.direction),c=-_r.dot(ba),l=_r.lengthSq(),u=Math.abs(1-o*o),d,p,h,v;if(u>0)if(d=o*c-a,p=o*a-c,v=s*u,d>=0)if(p>=-v)if(p<=v){let x=1/u;d*=x,p*=x,h=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=s,d=Math.max(0,-(o*p+a)),h=-d*d+p*(p+2*c)+l;else p=-s,d=Math.max(0,-(o*p+a)),h=-d*d+p*(p+2*c)+l;else p<=-v?(d=Math.max(0,-(-o*s+a)),p=d>0?-s:Math.min(Math.max(-s,-c),s),h=-d*d+p*(p+2*c)+l):p<=v?(d=0,p=Math.min(Math.max(-s,-c),s),h=p*(p+2*c)+l):(d=Math.max(0,-(o*s+a)),p=d>0?s:Math.min(Math.max(-s,-c),s),h=-d*d+p*(p+2*c)+l);else p=o>0?-s:s,d=Math.max(0,-(o*p+a)),h=-d*d+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(vc).addScaledVector(ba,p),h}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),u>=0?(s=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,r,s){xc.subVectors(t,e),Ma.subVectors(i,e),yc.crossVectors(xc,Ma);let o=this.direction.dot(yc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_r.subVectors(this.origin,e);let c=a*this.direction.dot(Ma.crossVectors(_r,Ma));if(c<0)return null;let l=a*this.direction.dot(xc.cross(_r));if(l<0||c+l>o)return null;let u=-a*_r.dot(yc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class n{constructor(e,t,i,r,s,o,a,c,l,u,d,p,h,v,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,d,p,h,v,x,g)}set(e,t,i,r,s,o,a,c,l,u,d,p,h,v,x,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=p,f[3]=h,f[7]=v,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Rs.setFromMatrixColumn(e,0).length(),s=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let p=o*u,h=o*d,v=a*u,x=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=h+v*l,t[5]=p-x*l,t[9]=-a*c,t[2]=x-p*l,t[6]=v+h*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,h=c*d,v=l*u,x=l*d;t[0]=p+x*a,t[4]=v*a-h,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-v,t[6]=x+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,h=c*d,v=l*u,x=l*d;t[0]=p-x*a,t[4]=-o*d,t[8]=v+h*a,t[1]=h+v*a,t[5]=o*u,t[9]=x-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,h=o*d,v=a*u,x=a*d;t[0]=c*u,t[4]=v*l-h,t[8]=p*l+x,t[1]=c*d,t[5]=x*l+p,t[9]=h*l-v,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,h=o*l,v=a*c,x=a*l;t[0]=c*u,t[4]=x-p*d,t[8]=v*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*d+v,t[10]=p-x*d}else if(e.order==="XZY"){let p=o*c,h=o*l,v=a*c,x=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=p*d+x,t[5]=o*u,t[9]=h*d-v,t[2]=v*d-h,t[6]=a*u,t[10]=x*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ov,e,av)}lookAt(e,t,i){let r=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),br.crossVectors(i,si),br.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),br.crossVectors(i,si)),br.normalize(),wa.crossVectors(si,br),r[0]=br.x,r[4]=wa.x,r[8]=si.x,r[1]=br.y,r[5]=wa.y,r[9]=si.y,r[2]=br.z,r[6]=wa.z,r[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],p=i[9],h=i[13],v=i[2],x=i[6],g=i[10],f=i[14],S=i[3],M=i[7],E=i[11],P=i[15],C=r[0],T=r[4],N=r[8],k=r[12],b=r[1],w=r[5],H=r[9],O=r[13],B=r[2],I=r[6],F=r[10],j=r[14],Z=r[3],ve=r[7],xe=r[11],re=r[15];return s[0]=o*C+a*b+c*B+l*Z,s[4]=o*T+a*w+c*I+l*ve,s[8]=o*N+a*H+c*F+l*xe,s[12]=o*k+a*O+c*j+l*re,s[1]=u*C+d*b+p*B+h*Z,s[5]=u*T+d*w+p*I+h*ve,s[9]=u*N+d*H+p*F+h*xe,s[13]=u*k+d*O+p*j+h*re,s[2]=v*C+x*b+g*B+f*Z,s[6]=v*T+x*w+g*I+f*ve,s[10]=v*N+x*H+g*F+f*xe,s[14]=v*k+x*O+g*j+f*re,s[3]=S*C+M*b+E*B+P*Z,s[7]=S*T+M*w+E*I+P*ve,s[11]=S*N+M*H+E*F+P*xe,s[15]=S*k+M*O+E*j+P*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],p=e[10],h=e[14],v=e[3],x=e[7],g=e[11],f=e[15];return v*(+s*c*d-r*l*d-s*a*p+i*l*p+r*a*h-i*c*h)+x*(+t*c*h-t*l*p+s*o*p-r*o*h+r*l*u-s*c*u)+g*(+t*l*d-t*a*h-s*o*d+i*o*h+s*a*u-i*l*u)+f*(-r*a*u-t*c*d+t*a*p+r*o*d-i*o*p+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],p=e[10],h=e[11],v=e[12],x=e[13],g=e[14],f=e[15],S=d*g*l-x*p*l+x*c*h-a*g*h-d*c*f+a*p*f,M=v*p*l-u*g*l-v*c*h+o*g*h+u*c*f-o*p*f,E=u*x*l-v*d*l+v*a*h-o*x*h-u*a*f+o*d*f,P=v*d*c-u*x*c-v*a*p+o*x*p+u*a*g-o*d*g,C=t*S+i*M+r*E+s*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return e[0]=S*T,e[1]=(x*p*s-d*g*s-x*r*h+i*g*h+d*r*f-i*p*f)*T,e[2]=(a*g*s-x*c*s+x*r*l-i*g*l-a*r*f+i*c*f)*T,e[3]=(d*c*s-a*p*s-d*r*l+i*p*l+a*r*h-i*c*h)*T,e[4]=M*T,e[5]=(u*g*s-v*p*s+v*r*h-t*g*h-u*r*f+t*p*f)*T,e[6]=(v*c*s-o*g*s-v*r*l+t*g*l+o*r*f-t*c*f)*T,e[7]=(o*p*s-u*c*s+u*r*l-t*p*l-o*r*h+t*c*h)*T,e[8]=E*T,e[9]=(v*d*s-u*x*s-v*i*h+t*x*h+u*i*f-t*d*f)*T,e[10]=(o*x*s-v*a*s+v*i*l-t*x*l-o*i*f+t*a*f)*T,e[11]=(u*a*s-o*d*s-u*i*l+t*d*l+o*i*h-t*a*h)*T,e[12]=P*T,e[13]=(u*x*r-v*d*r+v*i*p-t*x*p-u*i*g+t*d*g)*T,e[14]=(v*a*r-o*x*r-v*i*c+t*x*c+o*i*g-t*a*g)*T,e[15]=(o*d*r-u*a*r+u*i*c-t*d*c-o*i*p+t*a*p)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,p=s*l,h=s*u,v=s*d,x=o*u,g=o*d,f=a*d,S=c*l,M=c*u,E=c*d,P=i.x,C=i.y,T=i.z;return r[0]=(1-(x+f))*P,r[1]=(h+E)*P,r[2]=(v-M)*P,r[3]=0,r[4]=(h-E)*C,r[5]=(1-(p+f))*C,r[6]=(g+S)*C,r[7]=0,r[8]=(v+M)*T,r[9]=(g-S)*T,r[10]=(1-(p+x))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Rs.set(r[0],r[1],r[2]).length(),o=Rs.set(r[4],r[5],r[6]).length(),a=Rs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ti.copy(this);let l=1/s,u=1/o,d=1/a;return Ti.elements[0]*=l,Ti.elements[1]*=l,Ti.elements[2]*=l,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=d,Ti.elements[9]*=d,Ti.elements[10]*=d,t.setFromRotationMatrix(Ti),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=sr){let c=this.elements,l=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),h,v;if(a===sr)h=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Ka)h=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=sr){let c=this.elements,l=1/(t-e),u=1/(i-r),d=1/(o-s),p=(t+e)*l,h=(i+r)*u,v,x;if(a===sr)v=(o+s)*d,x=-2*d;else if(a===Ka)v=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=x,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rs=new K,Ti=new Kt,ov=new K(0,0,0),av=new K(1,1,1),br=new K,wa=new K,si=new K,Xh=new Kt,jh=new Rr,Vi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],p=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(Xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Xn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lv=0,Yh=new K,Ps=new Rr,Ji=new Kt,Sa=new K,Ro=new K,cv=new K,uv=new Rr,$h=new K(1,0,0),Zh=new K(0,1,0),Jh=new K(0,0,1),Kh={type:"added"},dv={type:"removed"},Is={type:"childadded",child:null},_c={type:"childremoved",child:null},Hn=class n extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new K,t=new Vi,i=new Rr,r=new K(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Kt},normalMatrix:{value:new At}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Sa.copy(e):Sa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Ro,Sa,this.up):Ji.lookAt(Sa,Ro,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Ps.setFromRotationMatrix(Ji),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kh),Is.child=e,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dv),_c.child=e,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kh),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,cv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,uv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),p=o(e.skeletons),h=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Hn.DEFAULT_UP=new K(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new K,Ki=new K,bc=new K,Qi=new K,Ls=new K,Ds=new K,Qh=new K,Mc=new K,wc=new K,Sc=new K,Ec=new Yt,Ac=new Yt,Tc=new Yt,nr=class n{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ci.subVectors(e,t),r.cross(Ci);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ci.subVectors(r,t),Ki.subVectors(i,t),bc.subVectors(e,t);let o=Ci.dot(Ci),a=Ci.dot(Ki),c=Ci.dot(bc),l=Ki.dot(Ki),u=Ki.dot(bc),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let p=1/d,h=(l*c-a*u)*p,v=(o*u-a*c)*p;return s.set(1-h-v,v,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ec.setScalar(0),Ac.setScalar(0),Tc.setScalar(0),Ec.fromBufferAttribute(e,t),Ac.fromBufferAttribute(e,i),Tc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ec,s.x),o.addScaledVector(Ac,s.y),o.addScaledVector(Tc,s.z),o}static isFrontFacing(e,t,i,r){return Ci.subVectors(i,t),Ki.subVectors(e,t),Ci.cross(Ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Ci.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ls.subVectors(r,i),Ds.subVectors(s,i),Mc.subVectors(e,i);let c=Ls.dot(Mc),l=Ds.dot(Mc);if(c<=0&&l<=0)return t.copy(i);wc.subVectors(e,r);let u=Ls.dot(wc),d=Ds.dot(wc);if(u>=0&&d<=u)return t.copy(r);let p=c*d-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Ls,o);Sc.subVectors(e,s);let h=Ls.dot(Sc),v=Ds.dot(Sc);if(v>=0&&h<=v)return t.copy(s);let x=h*l-c*v;if(x<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(i).addScaledVector(Ds,a);let g=u*v-h*d;if(g<=0&&d-u>=0&&h-v>=0)return Qh.subVectors(s,r),a=(d-u)/(d-u+(h-v)),t.copy(r).addScaledVector(Qh,a);let f=1/(g+x+p);return o=x*f,a=p*f,t.copy(i).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Cc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var wt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=qt.workingColorSpace){return this.r=e,this.g=t,this.b=i,qt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=qt.workingColorSpace){if(e=J0(e,1),t=Xn(t,0,1),i=Xn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Cc(o,s,e+1/3),this.g=Cc(o,s,e),this.b=Cc(o,s,e-1/3)}return qt.toWorkingColorSpace(this,r),this}setStyle(e,t=ai){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){let i=ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=hc(e.r),this.g=hc(e.g),this.b=hc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return qt.fromWorkingColorSpace(zn.copy(this),e),Math.round(Xn(zn.r*255,0,255))*65536+Math.round(Xn(zn.g*255,0,255))*256+Math.round(Xn(zn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qt.workingColorSpace){qt.fromWorkingColorSpace(zn.copy(this),t);let i=zn.r,r=zn.g,s=zn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=qt.workingColorSpace){return qt.fromWorkingColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=ai){qt.fromWorkingColorSpace(zn.copy(this),e);let t=zn.r,i=zn.g,r=zn.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(Ea);let i=uc(Mr.h,Ea.h,t),r=uc(Mr.s,Ea.s,t),s=uc(Mr.l,Ea.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new wt;wt.NAMES=ep;var hv=0,Pr=class extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=Wo(),this.name="",this.type="Material",this.blending=Bs,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Hc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(i.blending=this.blending),this.side!==Tr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vc&&(i.blendSrc=this.blendSrc),this.blendDst!==Hc&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ci=class extends Pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var gn=new K,Aa=new Nt,bn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zh,this.updateRanges=[],this.gpuType=rr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Eo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Eo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Eo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Eo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Eo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),i=Qn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),i=Qn(i,this.array),r=Qn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),i=Qn(i,this.array),r=Qn(r,this.array),s=Qn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zh&&(e.usage=this.usage),e}};var nl=class extends bn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var il=class extends bn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var dn=class extends bn{constructor(e,t,i){super(new Float32Array(e),t,i)}},fv=0,pi=new Kt,Rc=new Hn,Ns=new K,oi=new gi,Po=new gi,An=new K,Un=class n extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=Wo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?il:nl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new At().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new dn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(oi.min,Po.min),oi.expandByPoint(An),An.addVectors(oi.max,Po.max),oi.expandByPoint(An)):(oi.expandByPoint(Po.min),oi.expandByPoint(Po.max))}oi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)An.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(An));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)An.fromBufferAttribute(a,l),c&&(Ns.fromBufferAttribute(e,l),An.add(Ns)),r=Math.max(r,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<i.count;N++)a[N]=new K,c[N]=new K;let l=new K,u=new K,d=new K,p=new Nt,h=new Nt,v=new Nt,x=new K,g=new K;function f(N,k,b){l.fromBufferAttribute(i,N),u.fromBufferAttribute(i,k),d.fromBufferAttribute(i,b),p.fromBufferAttribute(s,N),h.fromBufferAttribute(s,k),v.fromBufferAttribute(s,b),u.sub(l),d.sub(l),h.sub(p),v.sub(p);let w=1/(h.x*v.y-v.x*h.y);isFinite(w)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(d,-h.y).multiplyScalar(w),g.copy(d).multiplyScalar(h.x).addScaledVector(u,-v.x).multiplyScalar(w),a[N].add(x),a[k].add(x),a[b].add(x),c[N].add(g),c[k].add(g),c[b].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,k=S.length;N<k;++N){let b=S[N],w=b.start,H=b.count;for(let O=w,B=w+H;O<B;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new K,E=new K,P=new K,C=new K;function T(N){P.fromBufferAttribute(r,N),C.copy(P);let k=a[N];M.copy(k),M.sub(P.multiplyScalar(P.dot(k))).normalize(),E.crossVectors(C,k);let w=E.dot(c[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,w)}for(let N=0,k=S.length;N<k;++N){let b=S[N],w=b.start,H=b.count;for(let O=w,B=w+H;O<B;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);let r=new K,s=new K,o=new K,a=new K,c=new K,l=new K,u=new K,d=new K;if(e)for(let p=0,h=e.count;p<h;p+=3){let v=e.getX(p+0),x=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,h=t.count;p<h;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,p=new l.constructor(c.length*u),h=0,v=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?h=c[x]*a.data.stride+a.offset:h=c[x]*u;for(let f=0;f<u;f++)p[v++]=l[h++]}return new bn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let p=l[u],h=e(p,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,p=l.length;d<p;d++){let h=l[d];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let p=0,h=d.length;p<h;p++)u.push(d[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ef=new Kt,es=new Fo,Ta=new Ys,tf=new K,Ca=new K,Ra=new K,Pa=new K,Pc=new K,Ia=new K,nf=new K,La=new K,Xt=class extends Hn{constructor(e=new Un,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ia.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(Pc.fromBufferAttribute(d,e),o?Ia.addScaledVector(Pc,u):Ia.addScaledVector(Pc.sub(t),u))}t.add(Ia)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),es.copy(e.ray).recast(e.near),!(Ta.containsPoint(es.origin)===!1&&(es.intersectSphere(Ta,tf)===null||es.origin.distanceToSquared(tf)>(e.far-e.near)**2))&&(ef.copy(s).invert(),es.copy(e.ray).applyMatrix4(ef),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,p=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=p.length;v<x;v++){let g=p[v],f=o[g.materialIndex],S=Math.max(g.start,h.start),M=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let E=S,P=M;E<P;E+=3){let C=a.getX(E),T=a.getX(E+1),N=a.getX(E+2);r=Da(this,f,e,i,l,u,d,C,T,N),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let g=v,f=x;g<f;g+=3){let S=a.getX(g),M=a.getX(g+1),E=a.getX(g+2);r=Da(this,o,e,i,l,u,d,S,M,E),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,x=p.length;v<x;v++){let g=p[v],f=o[g.materialIndex],S=Math.max(g.start,h.start),M=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let E=S,P=M;E<P;E+=3){let C=E,T=E+1,N=E+2;r=Da(this,f,e,i,l,u,d,C,T,N),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let g=v,f=x;g<f;g+=3){let S=g,M=g+1,E=g+2;r=Da(this,o,e,i,l,u,d,S,M,E),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function pv(n,e,t,i,r,s,o,a){let c;if(e.side===Vn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Tr,a),c===null)return null;La.copy(a),La.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(La);return l<t.near||l>t.far?null:{distance:l,point:La.clone(),object:n}}function Da(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Ca),n.getVertexPosition(c,Ra),n.getVertexPosition(l,Pa);let u=pv(n,e,t,i,Ca,Ra,Pa,nf);if(u){let d=new K;nr.getBarycoord(nf,Ca,Ra,Pa,d),r&&(u.uv=nr.getInterpolatedAttribute(r,a,c,l,d,new Nt)),s&&(u.uv1=nr.getInterpolatedAttribute(s,a,c,l,d,new Nt)),o&&(u.normal=nr.getInterpolatedAttribute(o,a,c,l,d,new K),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new K,materialIndex:0};nr.getNormal(Ca,Ra,Pa,p.normal),u.face=p,u.barycoord=d}return u}var cs=class n extends Un{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],p=0,h=0;v("z","y","x",-1,-1,i,t,e,o,s,0),v("z","y","x",1,-1,i,t,-e,o,s,1),v("x","z","y",1,1,e,i,t,r,o,2),v("x","z","y",1,-1,e,i,-t,r,o,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new dn(l,3)),this.setAttribute("normal",new dn(u,3)),this.setAttribute("uv",new dn(d,2));function v(x,g,f,S,M,E,P,C,T,N,k){let b=E/T,w=P/N,H=E/2,O=P/2,B=C/2,I=T+1,F=N+1,j=0,Z=0,ve=new K;for(let xe=0;xe<F;xe++){let re=xe*w-O;for(let X=0;X<I;X++){let J=X*b-H;ve[x]=J*S,ve[g]=re*M,ve[f]=B,l.push(ve.x,ve.y,ve.z),ve[x]=0,ve[g]=0,ve[f]=C>0?1:-1,u.push(ve.x,ve.y,ve.z),d.push(X/T),d.push(1-xe/N),j+=1}}for(let xe=0;xe<N;xe++)for(let re=0;re<T;re++){let X=p+re+I*xe,J=p+re+I*(xe+1),G=p+(re+1)+I*(xe+1),ee=p+(re+1)+I*xe;c.push(X,J,ee),c.push(J,G,ee),Z+=6}a.addGroup(h,Z,k),h+=Z,p+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function qn(n){let e={};for(let t=0;t<n.length;t++){let i=$s(n[t]);for(let r in i)e[r]=i[r]}return e}function mv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qt.workingColorSpace}var gv={clone:$s,merge:qn},vv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hi=class extends Pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vv,this.fragmentShader=xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=mv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},rl=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=sr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wr=new K,rf=new Nt,sf=new Nt,ei=class extends rl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tu*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wr.x,wr.y).multiplyScalar(-e/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wr.x,wr.y).multiplyScalar(-e/wr.z)}getViewSize(e,t){return this.getViewBounds(e,rf,sf),t.subVectors(sf,rf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Us=-90,Fs=1,Iu=class extends Hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ei(Us,Fs,e,t);r.layers=this.layers,this.add(r);let s=new ei(Us,Fs,e,t);s.layers=this.layers,this.add(s);let o=new ei(Us,Fs,e,t);o.layers=this.layers,this.add(o);let a=new ei(Us,Fs,e,t);a.layers=this.layers,this.add(a);let c=new ei(Us,Fs,e,t);c.layers=this.layers,this.add(c);let l=new ei(Us,Fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===sr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,p,h),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},sl=class extends li{constructor(e,t,i,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Ws,super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lu=class extends ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new sl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ri}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new cs(5,5,5),s=new Hi({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vn,blending:Er});s.uniforms.tEquirect.value=t;let o=new Xt(r,s),a=t.minFilter;return t.minFilter===as&&(t.minFilter=Ri),new Iu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ic=new K,yv=new K,_v=new At,tr=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ic.subVectors(i,t).cross(yv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ic),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_v.getNormalMatrix(e),r=this.coplanarPoint(Ic).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new Ys,Na=new K,ko=class{constructor(e=new tr,t=new tr,i=new tr,r=new tr,s=new tr,o=new tr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=sr){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],d=r[6],p=r[7],h=r[8],v=r[9],x=r[10],g=r[11],f=r[12],S=r[13],M=r[14],E=r[15];if(i[0].setComponents(c-s,p-l,g-h,E-f).normalize(),i[1].setComponents(c+s,p+l,g+h,E+f).normalize(),i[2].setComponents(c+o,p+u,g+v,E+S).normalize(),i[3].setComponents(c-o,p-u,g-v,E-S).normalize(),i[4].setComponents(c-a,p-d,g-x,E-M).normalize(),t===sr)i[5].setComponents(c+a,p+d,g+x,E+M).normalize();else if(t===Ka)i[5].setComponents(a,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Na.x=r.normal.x>0?e.max.x:e.min.x,Na.y=r.normal.y>0?e.max.y:e.min.y,Na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function np(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function bv(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((h,v)=>h.start-v.start);let p=0;for(let h=1;h<d.length;h++){let v=d[p],x=d[h];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++p,d[p]=x)}d.length=p+1;for(let h=0,v=d.length;h<v;h++){let x=d[h];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Zs=class n extends Un{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,p=t/c,h=[],v=[],x=[],g=[];for(let f=0;f<u;f++){let S=f*p-o;for(let M=0;M<l;M++){let E=M*d-s;v.push(E,-S,0),x.push(0,0,1),g.push(M/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<a;S++){let M=S+l*f,E=S+l*(f+1),P=S+1+l*(f+1),C=S+1+l*f;h.push(M,E,C),h.push(E,P,C)}this.setIndex(h),this.setAttribute("position",new dn(v,3)),this.setAttribute("normal",new dn(x,3)),this.setAttribute("uv",new dn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Mv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wv=`#ifdef USE_ALPHAHASH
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
#endif`,Sv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cv=`#ifdef USE_AOMAP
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
#endif`,Rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pv=`#ifdef USE_BATCHING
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
#endif`,Iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uv=`#ifdef USE_IRIDESCENCE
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
#endif`,Fv=`#ifdef USE_BUMPMAP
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qv=`#define PI 3.141592653589793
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
} // validated`,Xv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jv=`vec3 transformedNormal = objectNormal;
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
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$v=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qv=`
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
}`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cx=`#ifdef USE_GRADIENTMAP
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
}`,ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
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
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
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
#endif`,_x=`struct PhysicalMaterial {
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
}`,bx=`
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ex=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ix=`#if defined( USE_POINTS_UV )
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
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ux=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wx=`#ifdef USE_NORMALMAP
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
#endif`,qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oy=`float getShadowMask() {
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
}`,ay=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,cy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,my=`#ifdef USE_TRANSMISSION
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
#endif`,gy=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,by=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,My=`uniform sampler2D t2D;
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`#include <common>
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
}`,Cy=`#if DEPTH_PACKING == 3200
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
}`,Ry=`#define DISTANCE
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
}`,Py=`#define DISTANCE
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`uniform float scale;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Oy=`#define LAMBERT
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
}`,ky=`#define LAMBERT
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
}`,By=`#define MATCAP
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
}`,zy=`#define MATCAP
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
}`,Vy=`#define NORMAL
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
}`,Hy=`#define NORMAL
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
}`,Gy=`#define PHONG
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
}`,Wy=`#define PHONG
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
}`,qy=`#define STANDARD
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
}`,Xy=`#define STANDARD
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
}`,jy=`#define TOON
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
}`,Yy=`#define TOON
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
}`,$y=`uniform float size;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,Ky=`uniform vec3 color;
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
}`,Qy=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Mv,alphahash_pars_fragment:wv,alphamap_fragment:Sv,alphamap_pars_fragment:Ev,alphatest_fragment:Av,alphatest_pars_fragment:Tv,aomap_fragment:Cv,aomap_pars_fragment:Rv,batching_pars_vertex:Pv,batching_vertex:Iv,begin_vertex:Lv,beginnormal_vertex:Dv,bsdfs:Nv,iridescence_fragment:Uv,bumpmap_pars_fragment:Fv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:kv,clipping_planes_pars_vertex:Bv,clipping_planes_vertex:zv,color_fragment:Vv,color_pars_fragment:Hv,color_pars_vertex:Gv,color_vertex:Wv,common:qv,cube_uv_reflection_fragment:Xv,defaultnormal_vertex:jv,displacementmap_pars_vertex:Yv,displacementmap_vertex:$v,emissivemap_fragment:Zv,emissivemap_pars_fragment:Jv,colorspace_fragment:Kv,colorspace_pars_fragment:Qv,envmap_fragment:ex,envmap_common_pars_fragment:tx,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:rx,fog_vertex:sx,fog_pars_vertex:ox,fog_fragment:ax,fog_pars_fragment:lx,gradientmap_pars_fragment:cx,lightmap_pars_fragment:ux,lights_lambert_fragment:dx,lights_lambert_pars_fragment:hx,lights_pars_begin:fx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:vx,lights_phong_pars_fragment:xx,lights_physical_fragment:yx,lights_physical_pars_fragment:_x,lights_fragment_begin:bx,lights_fragment_maps:Mx,lights_fragment_end:wx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:Ex,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Tx,map_fragment:Cx,map_pars_fragment:Rx,map_particle_fragment:Px,map_particle_pars_fragment:Ix,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Dx,morphinstance_vertex:Nx,morphcolor_vertex:Ux,morphnormal_vertex:Fx,morphtarget_pars_vertex:Ox,morphtarget_vertex:kx,normal_fragment_begin:Bx,normal_fragment_maps:zx,normal_pars_fragment:Vx,normal_pars_vertex:Hx,normal_vertex:Gx,normalmap_pars_fragment:Wx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Xx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Yx,opaque_fragment:$x,packing:Zx,premultiplied_alpha_fragment:Jx,project_vertex:Kx,dithering_fragment:Qx,dithering_pars_fragment:ey,roughnessmap_fragment:ty,roughnessmap_pars_fragment:ny,shadowmap_pars_fragment:iy,shadowmap_pars_vertex:ry,shadowmap_vertex:sy,shadowmask_pars_fragment:oy,skinbase_vertex:ay,skinning_pars_vertex:ly,skinning_vertex:cy,skinnormal_vertex:uy,specularmap_fragment:dy,specularmap_pars_fragment:hy,tonemapping_fragment:fy,tonemapping_pars_fragment:py,transmission_fragment:my,transmission_pars_fragment:gy,uv_pars_fragment:vy,uv_pars_vertex:xy,uv_vertex:yy,worldpos_vertex:_y,background_vert:by,background_frag:My,backgroundCube_vert:wy,backgroundCube_frag:Sy,cube_vert:Ey,cube_frag:Ay,depth_vert:Ty,depth_frag:Cy,distanceRGBA_vert:Ry,distanceRGBA_frag:Py,equirect_vert:Iy,equirect_frag:Ly,linedashed_vert:Dy,linedashed_frag:Ny,meshbasic_vert:Uy,meshbasic_frag:Fy,meshlambert_vert:Oy,meshlambert_frag:ky,meshmatcap_vert:By,meshmatcap_frag:zy,meshnormal_vert:Vy,meshnormal_frag:Hy,meshphong_vert:Gy,meshphong_frag:Wy,meshphysical_vert:qy,meshphysical_frag:Xy,meshtoon_vert:jy,meshtoon_frag:Yy,points_vert:$y,points_frag:Zy,shadow_vert:Jy,shadow_frag:Ky,sprite_vert:Qy,sprite_frag:e_},Xe={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},Bi={basic:{uniforms:qn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:qn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new wt(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:qn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:qn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:qn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new wt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:qn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:qn([Xe.points,Xe.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:qn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:qn([Xe.common,Xe.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:qn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:qn([Xe.sprite,Xe.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:qn([Xe.common,Xe.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:qn([Xe.lights,Xe.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Bi.physical={uniforms:qn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var Ua={r:0,b:0,g:0},ns=new Vi,t_=new Kt;function n_(n,e,t,i,r,s,o){let a=new wt(0),c=s===!0?0:1,l,u,d=null,p=0,h=null;function v(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function x(S){let M=!1,E=v(S);E===null?f(a,c):E&&E.isColor&&(f(E,1),M=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,M){let E=v(M);E&&(E.isCubeTexture||E.mapping===vl)?(u===void 0&&(u=new Xt(new cs(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:$s(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ns.copy(M.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(ns)),u.material.toneMapped=qt.getTransfer(E.colorSpace)!==en,(d!==E||p!==E.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=E,p=E.version,h=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Xt(new Zs(2,2),new Hi({name:"BackgroundMaterial",uniforms:$s(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=qt.getTransfer(E.colorSpace)!==en,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||p!==E.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=E,p=E.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,M){S.getRGB(Ua,tp(n)),i.buffers.color.setClear(Ua.r,Ua.g,Ua.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,f(a,c)},render:x,addToRenderList:g}}function i_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,o=!1;function a(b,w,H,O,B){let I=!1,F=d(O,H,w);s!==F&&(s=F,l(s.object)),I=h(b,O,H,B),I&&v(b,O,H,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,E(b,w,H,O),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,w,H){let O=H.wireframe===!0,B=i[b.id];B===void 0&&(B={},i[b.id]=B);let I=B[w.id];I===void 0&&(I={},B[w.id]=I);let F=I[O];return F===void 0&&(F=p(c()),I[O]=F),F}function p(b){let w=[],H=[],O=[];for(let B=0;B<t;B++)w[B]=0,H[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:H,attributeDivisors:O,object:b,attributes:{},index:null}}function h(b,w,H,O){let B=s.attributes,I=w.attributes,F=0,j=H.getAttributes();for(let Z in j)if(j[Z].location>=0){let xe=B[Z],re=I[Z];if(re===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),xe===void 0||xe.attribute!==re||re&&xe.data!==re.data)return!0;F++}return s.attributesNum!==F||s.index!==O}function v(b,w,H,O){let B={},I=w.attributes,F=0,j=H.getAttributes();for(let Z in j)if(j[Z].location>=0){let xe=I[Z];xe===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(xe=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(xe=b.instanceColor));let re={};re.attribute=xe,xe&&xe.data&&(re.data=xe.data),B[Z]=re,F++}s.attributes=B,s.attributesNum=F,s.index=O}function x(){let b=s.newAttributes;for(let w=0,H=b.length;w<H;w++)b[w]=0}function g(b){f(b,0)}function f(b,w){let H=s.newAttributes,O=s.enabledAttributes,B=s.attributeDivisors;H[b]=1,O[b]===0&&(n.enableVertexAttribArray(b),O[b]=1),B[b]!==w&&(n.vertexAttribDivisor(b,w),B[b]=w)}function S(){let b=s.newAttributes,w=s.enabledAttributes;for(let H=0,O=w.length;H<O;H++)w[H]!==b[H]&&(n.disableVertexAttribArray(H),w[H]=0)}function M(b,w,H,O,B,I,F){F===!0?n.vertexAttribIPointer(b,w,H,B,I):n.vertexAttribPointer(b,w,H,O,B,I)}function E(b,w,H,O){x();let B=O.attributes,I=H.getAttributes(),F=w.defaultAttributeValues;for(let j in I){let Z=I[j];if(Z.location>=0){let ve=B[j];if(ve===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor)),ve!==void 0){let xe=ve.normalized,re=ve.itemSize,X=e.get(ve);if(X===void 0)continue;let J=X.buffer,G=X.type,ee=X.bytesPerElement,ae=G===n.INT||G===n.UNSIGNED_INT||ve.gpuType===sd;if(ve.isInterleavedBufferAttribute){let ue=ve.data,ye=ue.stride,Te=ve.offset;if(ue.isInstancedInterleavedBuffer){for(let Ce=0;Ce<Z.locationSize;Ce++)f(Z.location+Ce,ue.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ce=0;Ce<Z.locationSize;Ce++)g(Z.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Ce=0;Ce<Z.locationSize;Ce++)M(Z.location+Ce,re/Z.locationSize,G,xe,ye*ee,(Te+re/Z.locationSize*Ce)*ee,ae)}else{if(ve.isInstancedBufferAttribute){for(let ue=0;ue<Z.locationSize;ue++)f(Z.location+ue,ve.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ue=0;ue<Z.locationSize;ue++)g(Z.location+ue);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ue=0;ue<Z.locationSize;ue++)M(Z.location+ue,re/Z.locationSize,G,xe,re*ee,re/Z.locationSize*ue*ee,ae)}}else if(F!==void 0){let xe=F[j];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(Z.location,xe);break;case 3:n.vertexAttrib3fv(Z.location,xe);break;case 4:n.vertexAttrib4fv(Z.location,xe);break;default:n.vertexAttrib1fv(Z.location,xe)}}}}S()}function P(){N();for(let b in i){let w=i[b];for(let H in w){let O=w[H];for(let B in O)u(O[B].object),delete O[B];delete w[H]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;let w=i[b.id];for(let H in w){let O=w[H];for(let B in O)u(O[B].object),delete O[B];delete w[H]}delete i[b.id]}function T(b){for(let w in i){let H=i[w];if(H[b.id]===void 0)continue;let O=H[b.id];for(let B in O)u(O[B].object),delete O[B];delete H[b.id]}}function N(){k(),o=!0,s!==r&&(s=r,l(s.object))}function k(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:k,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function r_(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let h=0;for(let v=0;v<d;v++)h+=u[v];t.update(h,i,1)}function c(l,u,d,p){if(d===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let v=0;v<l.length;v++)o(l[v],u[v],p[v]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,p,0,d);let v=0;for(let x=0;x<d;x++)v+=u[x];for(let x=0;x<p.length;x++)t.update(v,i,p[x])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function s_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Pi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let N=T===Go&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==or&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==rr&&!N)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(p===!0){let T=e.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:h,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:E,vertexTextures:P,maxSamples:C}}function o_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new tr,a=new At,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let h=d.length!==0||p||i!==0||r;return r=p,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,h){let v=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,f=n.get(d);if(!r||v===null||v.length===0||s&&!g)s?u(null):l();else{let S=s?0:i,M=S*4,E=f.clippingState||null;c.value=E,E=u(v,p,M,h);for(let P=0;P!==M;++P)E[P]=t[P];f.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,p,h,v){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,v!==!0||g===null){let f=h+x*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,E=h;M!==x;++M,E+=4)o.copy(d[M]).applyMatrix4(S,a),o.normal.toArray(g,E),g[E+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function a_(n){let e=new WeakMap;function t(o,a){return a===Zc?o.mapping=Ws:a===Jc&&(o.mapping=qs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zc||a===Jc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Lu(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Js=class extends rl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ks=4,of=[.125,.215,.35,.446,.526,.582],os=20,Lc=new Js,af=new wt,Dc=null,Nc=0,Uc=0,Fc=!1,rs=(1+Math.sqrt(5))/2,Os=1/rs,lf=[new K(-rs,Os,0),new K(rs,Os,0),new K(-Os,0,rs),new K(Os,0,rs),new K(0,rs,-Os),new K(0,rs,Os),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],Ks=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Dc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Nc,Uc),this._renderer.xr.enabled=Fc,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:Go,format:Pi,colorSpace:Lr,depthBuffer:!1},r=cf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l_(s)),this._blurMaterial=c_(s,e,t)}return r}_compileMaterial(e){let t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,Lc)}_sceneToCubeUV(e,t,i,r){let a=new ei(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(af),u.toneMapping=Ar,u.autoClear=!1;let h=new ci({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),v=new Xt(new cs,h),x=!1,g=e.background;g?g.isColor&&(h.color.copy(g),e.background=null,x=!0):(h.color.copy(af),x=!0);for(let f=0;f<6;f++){let S=f%3;S===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):S===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let M=this._cubeSize;Fa(r,S*M,f>2?M:0,M,M),u.setRenderTarget(r),x&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ws||e.mapping===qs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Fa(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Lc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=lf[(r-s-1)%lf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Xt(this._lodPlanes[r],l),p=l.uniforms,h=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*os-1),x=s/v,g=isFinite(s)?1+Math.floor(u*x):os;g>os&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${os}`);let f=[],S=0;for(let T=0;T<os;++T){let N=T/x,k=Math.exp(-N*N/2);f.push(k),T===0?S+=k:T<g&&(S+=2*k)}for(let T=0;T<f.length;T++)f[T]=f[T]/S;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=v,p.mipInt.value=M-i;let E=this._sizeLods[r],P=3*E*(r>M-ks?r-M+ks:0),C=4*(this._cubeSize-E);Fa(t,P,C,3*E,2*E),c.setRenderTarget(t),c.render(d,Lc)}};function l_(n){let e=[],t=[],i=[],r=n,s=n-ks+1+of.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-ks?c=of[o-n+ks-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,p=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,v=6,x=3,g=2,f=1,S=new Float32Array(x*v*h),M=new Float32Array(g*v*h),E=new Float32Array(f*v*h);for(let C=0;C<h;C++){let T=C%3*2/3-1,N=C>2?0:-1,k=[T,N,0,T+2/3,N,0,T+2/3,N+1,0,T,N,0,T+2/3,N+1,0,T,N+1,0];S.set(k,x*v*C),M.set(p,g*v*C);let b=[C,C,C,C,C,C];E.set(b,f*v*C)}let P=new Un;P.setAttribute("position",new bn(S,x)),P.setAttribute("uv",new bn(M,g)),P.setAttribute("faceIndex",new bn(E,f)),e.push(P),r>ks&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function cf(n,e,t){let i=new ar(n,e,t);return i.texture.mapping=vl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function c_(n,e,t){let i=new Float32Array(os),r=new K(0,1,0);return new Hi({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:hd(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function uf(){return new Hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hd(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function df(){return new Hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function hd(){return`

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
	`}function u_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Zc||c===Jc,u=c===Ws||c===qs;if(l||u){let d=e.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Ks(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new Ks(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function d_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ja("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function h_(n,e,t,i){let r={},s=new WeakMap;function o(d){let p=d.target;p.index!==null&&e.remove(p.index);for(let v in p.attributes)e.remove(p.attributes[v]);for(let v in p.morphAttributes){let x=p.morphAttributes[v];for(let g=0,f=x.length;g<f;g++)e.remove(x[g])}p.removeEventListener("dispose",o),delete r[p.id];let h=s.get(p);h&&(e.remove(h),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(d,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function c(d){let p=d.attributes;for(let v in p)e.update(p[v],n.ARRAY_BUFFER);let h=d.morphAttributes;for(let v in h){let x=h[v];for(let g=0,f=x.length;g<f;g++)e.update(x[g],n.ARRAY_BUFFER)}}function l(d){let p=[],h=d.index,v=d.attributes.position,x=0;if(h!==null){let S=h.array;x=h.version;for(let M=0,E=S.length;M<E;M+=3){let P=S[M+0],C=S[M+1],T=S[M+2];p.push(P,C,C,T,T,P)}}else if(v!==void 0){let S=v.array;x=v.version;for(let M=0,E=S.length/3-1;M<E;M+=3){let P=M+0,C=M+1,T=M+2;p.push(P,C,C,T,T,P)}}else return;let g=new(Qf(p)?il:nl)(p,1);g.version=x;let f=s.get(d);f&&e.remove(f),s.set(d,g)}function u(d){let p=s.get(d);if(p){let h=d.index;h!==null&&p.version<h.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function f_(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,h){n.drawElements(i,h,s,p*o),t.update(h,i,1)}function l(p,h,v){v!==0&&(n.drawElementsInstanced(i,h,s,p*o,v),t.update(h,i,v))}function u(p,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,v);let g=0;for(let f=0;f<v;f++)g+=h[f];t.update(g,i,1)}function d(p,h,v,x){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)l(p[f]/o,h[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,s,p,0,x,0,v);let f=0;for(let S=0;S<v;S++)f+=h[S];for(let S=0;S<x.length;S++)t.update(f,i,x[S])}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function p_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function m_(n,e,t){let i=new WeakMap,r=new Yt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==d){let k=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",k)};p!==void 0&&p.texture.dispose();let h=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;h===!0&&(M=1),v===!0&&(M=2),x===!0&&(M=3);let E=a.attributes.position.count*M,P=1;E>e.maxTextureSize&&(P=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let C=new Float32Array(E*P*4*d),T=new tl(C,E,P,d);T.type=rr,T.needsUpdate=!0;let N=M*4;for(let b=0;b<d;b++){let w=g[b],H=f[b],O=S[b],B=E*P*4*b;for(let I=0;I<w.count;I++){let F=I*N;h===!0&&(r.fromBufferAttribute(w,I),C[B+F+0]=r.x,C[B+F+1]=r.y,C[B+F+2]=r.z,C[B+F+3]=0),v===!0&&(r.fromBufferAttribute(H,I),C[B+F+4]=r.x,C[B+F+5]=r.y,C[B+F+6]=r.z,C[B+F+7]=0),x===!0&&(r.fromBufferAttribute(O,I),C[B+F+8]=r.x,C[B+F+9]=r.y,C[B+F+10]=r.z,C[B+F+11]=O.itemSize===4?r.w:1)}}p={count:d,texture:T,size:new Nt(E,P)},i.set(a,p),a.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let v=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function g_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return d}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var ol=class extends li{constructor(e,t,i,r,s,o,a,c,l,u=zs){if(u!==zs&&u!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===zs&&(i=ls),i===void 0&&u===js&&(i=Xs),super(null,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:mi,this.minFilter=c!==void 0?c:mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ip=new li,hf=new ol(1,1),rp=new tl,sp=new Pu,op=new sl,ff=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),vf=new Float32Array(4);function no(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=ff[r];if(s===void 0&&(s=new Float32Array(r),ff[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yl(n,e){let t=pf[e];t===void 0&&(t=new Int32Array(e),pf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function v_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function b_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Mn(t,i))return;vf.set(i),n.uniformMatrix2fv(this.addr,!1,vf),wn(t,i)}}function M_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Mn(t,i))return;gf.set(i),n.uniformMatrix3fv(this.addr,!1,gf),wn(t,i)}}function w_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Mn(t,i))return;mf.set(i),n.uniformMatrix4fv(this.addr,!1,mf),wn(t,i)}}function S_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function C_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function L_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(hf.compareFunction=Kf,s=hf):s=ip,t.setTexture2D(e||s,r)}function D_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||sp,r)}function N_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||op,r)}function U_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||rp,r)}function F_(n){switch(n){case 5126:return v_;case 35664:return x_;case 35665:return y_;case 35666:return __;case 35674:return b_;case 35675:return M_;case 35676:return w_;case 5124:case 35670:return S_;case 35667:case 35671:return E_;case 35668:case 35672:return A_;case 35669:case 35673:return T_;case 5125:return C_;case 36294:return R_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return U_}}function O_(n,e){n.uniform1fv(this.addr,e)}function k_(n,e){let t=no(e,this.size,2);n.uniform2fv(this.addr,t)}function B_(n,e){let t=no(e,this.size,3);n.uniform3fv(this.addr,t)}function z_(n,e){let t=no(e,this.size,4);n.uniform4fv(this.addr,t)}function V_(n,e){let t=no(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function H_(n,e){let t=no(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function G_(n,e){let t=no(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function W_(n,e){n.uniform1iv(this.addr,e)}function q_(n,e){n.uniform2iv(this.addr,e)}function X_(n,e){n.uniform3iv(this.addr,e)}function j_(n,e){n.uniform4iv(this.addr,e)}function Y_(n,e){n.uniform1uiv(this.addr,e)}function $_(n,e){n.uniform2uiv(this.addr,e)}function Z_(n,e){n.uniform3uiv(this.addr,e)}function J_(n,e){n.uniform4uiv(this.addr,e)}function K_(n,e,t){let i=this.cache,r=e.length,s=yl(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||ip,s[o])}function Q_(n,e,t){let i=this.cache,r=e.length,s=yl(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||sp,s[o])}function e1(n,e,t){let i=this.cache,r=e.length,s=yl(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||op,s[o])}function t1(n,e,t){let i=this.cache,r=e.length,s=yl(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||rp,s[o])}function n1(n){switch(n){case 5126:return O_;case 35664:return k_;case 35665:return B_;case 35666:return z_;case 35674:return V_;case 35675:return H_;case 35676:return G_;case 5124:case 35670:return W_;case 35667:case 35671:return q_;case 35668:case 35672:return X_;case 35669:case 35673:return j_;case 5125:return Y_;case 36294:return $_;case 36295:return Z_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}var Du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=F_(t.type)}},Nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n1(t.type)}},Uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function xf(n,e){n.seq.push(e),n.map[e.id]=e}function i1(n,e,t){let i=n.name,r=i.length;for(Oc.lastIndex=0;;){let s=Oc.exec(i),o=Oc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){xf(t,l===void 0?new Du(a,n,e):new Nu(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Uu(a),xf(t,d)),t=d}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);i1(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function yf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var r1=37297,s1=0;function o1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function a1(n){let e=qt.getPrimaries(qt.workingColorSpace),t=qt.getPrimaries(n),i;switch(e===t?i="":e===Ja&&t===Za?i="LinearDisplayP3ToLinearSRGB":e===Za&&t===Ja&&(i="LinearSRGBToLinearDisplayP3"),n){case Lr:case xl:return[i,"LinearTransferOETF"];case ai:case dd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function _f(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+o1(n.getShaderSource(e),o)}else return r}function l1(n,e){let t=a1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function c1(n,e){let t;switch(e){case N0:t="Linear";break;case U0:t="Reinhard";break;case F0:t="Cineon";break;case rd:t="ACESFilmic";break;case k0:t="AgX";break;case B0:t="Neutral";break;case O0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oa=new K;function u1(){qt.getLuminanceCoefficients(Oa);let n=Oa.x.toFixed(4),e=Oa.y.toFixed(4),t=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function h1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function f1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Do(n){return n!==""}function bf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(n){return n.replace(p1,g1)}var m1=new Map;function g1(n,e){let t=Et[e];if(t===void 0){let i=m1.get(e);if(i!==void 0)t=Et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fu(t)}var v1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(n){return n.replace(v1,x1)}function x1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function y1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===f0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function _1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ws:case qs:e="ENVMAP_TYPE_CUBE";break;case vl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function b1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===qs&&(e="ENVMAP_MODE_REFRACTION"),e}function M1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bf:e="ENVMAP_BLENDING_MULTIPLY";break;case L0:e="ENVMAP_BLENDING_MIX";break;case D0:e="ENVMAP_BLENDING_ADD";break}return e}function w1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function S1(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=y1(t),l=_1(t),u=b1(t),d=M1(t),p=w1(t),h=d1(t),v=h1(s),x=r.createProgram(),g,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Do).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Do).join(`
`),f.length>0&&(f+=`
`)):(g=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),f=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ar?"#define TONE_MAPPING":"",t.toneMapping!==Ar?Et.tonemapping_pars_fragment:"",t.toneMapping!==Ar?c1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,l1("linearToOutputTexel",t.outputColorSpace),u1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Do).join(`
`)),o=Fu(o),o=bf(o,t),o=Mf(o,t),a=Fu(a),a=bf(a,t),a=Mf(a,t),o=wf(o),a=wf(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=S+g+o,E=S+f+a,P=yf(r,r.VERTEX_SHADER,M),C=yf(r,r.FRAGMENT_SHADER,E);r.attachShader(x,P),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(w){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(x).trim(),O=r.getShaderInfoLog(P).trim(),B=r.getShaderInfoLog(C).trim(),I=!0,F=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,P,C);else{let j=_f(r,P,"vertex"),Z=_f(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+H+`
`+j+`
`+Z)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||B==="")&&(F=!1);F&&(w.diagnostics={runnable:I,programLog:H,vertexShader:{log:O,prefix:g},fragmentShader:{log:B,prefix:f}})}r.deleteShader(P),r.deleteShader(C),N=new Hs(r,x),k=f1(r,x)}let N;this.getUniforms=function(){return N===void 0&&T(this),N};let k;this.getAttributes=function(){return k===void 0&&T(this),k};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,r1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=C,this}var E1=0,Ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ku(e),t.set(e,i)),i}},ku=class{constructor(e){this.id=E1++,this.code=e,this.usedTimes=0}};function A1(n,e,t,i,r,s,o){let a=new Oo,c=new Ou,l=new Set,u=[],d=r.logarithmicDepthBuffer,p=r.reverseDepthBuffer,h=r.vertexTextures,v=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function f(b,w,H,O,B){let I=O.fog,F=B.geometry,j=b.isMeshStandardMaterial?O.environment:null,Z=(b.isMeshStandardMaterial?t:e).get(b.envMap||j),ve=Z&&Z.mapping===vl?Z.image.height:null,xe=x[b.type];b.precision!==null&&(v=r.getMaxPrecision(b.precision),v!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",v,"instead."));let re=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,X=re!==void 0?re.length:0,J=0;F.morphAttributes.position!==void 0&&(J=1),F.morphAttributes.normal!==void 0&&(J=2),F.morphAttributes.color!==void 0&&(J=3);let G,ee,ae,ue;if(xe){let Dt=Bi[xe];G=Dt.vertexShader,ee=Dt.fragmentShader}else G=b.vertexShader,ee=b.fragmentShader,c.update(b),ae=c.getVertexShaderID(b),ue=c.getFragmentShaderID(b);let ye=n.getRenderTarget(),Te=B.isInstancedMesh===!0,Ce=B.isBatchedMesh===!0,Ve=!!b.map,$e=!!b.matcap,W=!!Z,xt=!!b.aoMap,pt=!!b.lightMap,ht=!!b.bumpMap,we=!!b.normalMap,We=!!b.displacementMap,Ie=!!b.emissiveMap,R=!!b.metalnessMap,A=!!b.roughnessMap,Q=b.anisotropy>0,de=b.clearcoat>0,_e=b.dispersion>0,ge=b.iridescence>0,De=b.sheen>0,Fe=b.transmission>0,ke=Q&&!!b.anisotropyMap,st=de&&!!b.clearcoatMap,Se=de&&!!b.clearcoatNormalMap,Ge=de&&!!b.clearcoatRoughnessMap,lt=ge&&!!b.iridescenceMap,Je=ge&&!!b.iridescenceThicknessMap,Ne=De&&!!b.sheenColorMap,ft=De&&!!b.sheenRoughnessMap,qe=!!b.specularMap,Tt=!!b.specularColorMap,Y=!!b.specularIntensityMap,je=Fe&&!!b.transmissionMap,he=Fe&&!!b.thicknessMap,Me=!!b.gradientMap,le=!!b.alphaMap,be=b.alphaTest>0,Oe=!!b.alphaHash,ot=!!b.extensions,yt=Ar;b.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(yt=n.toneMapping);let et={shaderID:xe,shaderType:b.type,shaderName:b.name,vertexShader:G,fragmentShader:ee,defines:b.defines,customVertexShaderID:ae,customFragmentShaderID:ue,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:v,batching:Ce,batchingColor:Ce&&B._colorsTexture!==null,instancing:Te,instancingColor:Te&&B.instanceColor!==null,instancingMorph:Te&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Lr,alphaToCoverage:!!b.alphaToCoverage,map:Ve,matcap:$e,envMap:W,envMapMode:W&&Z.mapping,envMapCubeUVHeight:ve,aoMap:xt,lightMap:pt,bumpMap:ht,normalMap:we,displacementMap:h&&We,emissiveMap:Ie,normalMapObjectSpace:we&&b.normalMapType===G0,normalMapTangentSpace:we&&b.normalMapType===Jf,metalnessMap:R,roughnessMap:A,anisotropy:Q,anisotropyMap:ke,clearcoat:de,clearcoatMap:st,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ge,dispersion:_e,iridescence:ge,iridescenceMap:lt,iridescenceThicknessMap:Je,sheen:De,sheenColorMap:Ne,sheenRoughnessMap:ft,specularMap:qe,specularColorMap:Tt,specularIntensityMap:Y,transmission:Fe,transmissionMap:je,thicknessMap:he,gradientMap:Me,opaque:b.transparent===!1&&b.blending===Bs&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:be,alphaHash:Oe,combine:b.combine,mapUv:Ve&&g(b.map.channel),aoMapUv:xt&&g(b.aoMap.channel),lightMapUv:pt&&g(b.lightMap.channel),bumpMapUv:ht&&g(b.bumpMap.channel),normalMapUv:we&&g(b.normalMap.channel),displacementMapUv:We&&g(b.displacementMap.channel),emissiveMapUv:Ie&&g(b.emissiveMap.channel),metalnessMapUv:R&&g(b.metalnessMap.channel),roughnessMapUv:A&&g(b.roughnessMap.channel),anisotropyMapUv:ke&&g(b.anisotropyMap.channel),clearcoatMapUv:st&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Se&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(b.sheenRoughnessMap.channel),specularMapUv:qe&&g(b.specularMap.channel),specularColorMapUv:Tt&&g(b.specularColorMap.channel),specularIntensityMapUv:Y&&g(b.specularIntensityMap.channel),transmissionMapUv:je&&g(b.transmissionMap.channel),thicknessMapUv:he&&g(b.thicknessMap.channel),alphaMapUv:le&&g(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(we||Q),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(Ve||le),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:p,skinning:B.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:J,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:Ve&&b.map.isVideoTexture===!0&&qt.getTransfer(b.map.colorSpace)===en,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Nn,flipSided:b.side===Vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ot&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&b.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function S(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let H in b.defines)w.push(H),w.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(M(w,b),E(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function M(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function E(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),b.push(a.mask)}function P(b){let w=x[b.type],H;if(w){let O=Bi[w];H=gv.clone(O.uniforms)}else H=b.uniforms;return H}function C(b,w){let H;for(let O=0,B=u.length;O<B;O++){let I=u[O];if(I.cacheKey===w){H=I,++H.usedTimes;break}}return H===void 0&&(H=new S1(n,w,b,s),u.push(H)),H}function T(b){if(--b.usedTimes===0){let w=u.indexOf(b);u[w]=u[u.length-1],u.pop(),b.destroy()}}function N(b){c.remove(b)}function k(){c.dispose()}return{getParameters:f,getProgramCacheKey:S,getUniforms:P,acquireProgram:C,releaseProgram:T,releaseShaderCache:N,programs:u,dispose:k}}function T1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function C1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ef(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Af(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,p,h,v,x,g){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:p,material:h,groupOrder:v,renderOrder:d.renderOrder,z:x,group:g},n[e]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=h,f.groupOrder=v,f.renderOrder=d.renderOrder,f.z=x,f.group=g),e++,f}function a(d,p,h,v,x,g){let f=o(d,p,h,v,x,g);h.transmission>0?i.push(f):h.transparent===!0?r.push(f):t.push(f)}function c(d,p,h,v,x,g){let f=o(d,p,h,v,x,g);h.transmission>0?i.unshift(f):h.transparent===!0?r.unshift(f):t.unshift(f)}function l(d,p){t.length>1&&t.sort(d||C1),i.length>1&&i.sort(p||Ef),r.length>1&&r.sort(p||Ef)}function u(){for(let d=e,p=n.length;d<p;d++){let h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function R1(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Af,n.set(i,[o])):r>=s.length?(o=new Af,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function P1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new wt};break;case"SpotLight":t={position:new K,direction:new K,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":t={color:new wt,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function I1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var L1=0;function D1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function N1(n){let e=new P1,t=I1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new K);let r=new K,s=new Kt,o=new Kt;function a(l){let u=0,d=0,p=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let h=0,v=0,x=0,g=0,f=0,S=0,M=0,E=0,P=0,C=0,T=0;l.sort(D1);for(let k=0,b=l.length;k<b;k++){let w=l[k],H=w.color,O=w.intensity,B=w.distance,I=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=H.r*O,d+=H.g*O,p+=H.b*O;else if(w.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(w.sh.coefficients[F],O);T++}else if(w.isDirectionalLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let j=w.shadow,Z=t.get(w);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,i.directionalShadow[h]=Z,i.directionalShadowMap[h]=I,i.directionalShadowMatrix[h]=w.shadow.matrix,S++}i.directional[h]=F,h++}else if(w.isSpotLight){let F=e.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(H).multiplyScalar(O),F.distance=B,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,i.spot[x]=F;let j=w.shadow;if(w.map&&(i.spotLightMap[P]=w.map,P++,j.updateMatrices(w),w.castShadow&&C++),i.spotLightMatrix[x]=j.matrix,w.castShadow){let Z=t.get(w);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=I,E++}x++}else if(w.isRectAreaLight){let F=e.get(w);F.color.copy(H).multiplyScalar(O),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=F,g++}else if(w.isPointLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){let j=w.shadow,Z=t.get(w);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,Z.shadowCameraNear=j.camera.near,Z.shadowCameraFar=j.camera.far,i.pointShadow[v]=Z,i.pointShadowMap[v]=I,i.pointShadowMatrix[v]=w.shadow.matrix,M++}i.point[v]=F,v++}else if(w.isHemisphereLight){let F=e.get(w);F.skyColor.copy(w.color).multiplyScalar(O),F.groundColor.copy(w.groundColor).multiplyScalar(O),i.hemi[f]=F,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xe.LTC_FLOAT_1,i.rectAreaLTC2=Xe.LTC_FLOAT_2):(i.rectAreaLTC1=Xe.LTC_HALF_1,i.rectAreaLTC2=Xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;let N=i.hash;(N.directionalLength!==h||N.pointLength!==v||N.spotLength!==x||N.rectAreaLength!==g||N.hemiLength!==f||N.numDirectionalShadows!==S||N.numPointShadows!==M||N.numSpotShadows!==E||N.numSpotMaps!==P||N.numLightProbes!==T)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=g,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=E+P-C,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,N.directionalLength=h,N.pointLength=v,N.spotLength=x,N.rectAreaLength=g,N.hemiLength=f,N.numDirectionalShadows=S,N.numPointShadows=M,N.numSpotShadows=E,N.numSpotMaps=P,N.numLightProbes=T,i.version=L1++)}function c(l,u){let d=0,p=0,h=0,v=0,x=0,g=u.matrixWorldInverse;for(let f=0,S=l.length;f<S;f++){let M=l[f];if(M.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),d++}else if(M.isSpotLight){let E=i.spot[h];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),h++}else if(M.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let E=i.hemi[x];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function Tf(n){let e=new N1(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function U1(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Tf(n),e.set(r,[a])):s>=o.length?(a=new Tf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Bu=class extends Pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zu=class extends Pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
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
}`;function k1(n,e,t){let i=new ko,r=new Nt,s=new Nt,o=new Yt,a=new Bu({depthPacking:H0}),c=new zu,l={},u=t.maxTextureSize,d={[Tr]:Vn,[Vn]:Tr,[Nn]:Nn},p=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:F1,fragmentShader:O1}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let v=new Un;v.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(v,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kf;let f=this.type;this.render=function(C,T,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let k=n.getRenderTarget(),b=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Er),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=f!==er&&this.type===er,B=f===er&&this.type!==er;for(let I=0,F=C.length;I<F;I++){let j=C[I],Z=j.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let ve=Z.getFrameExtents();if(r.multiply(ve),s.copy(Z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ve.x),r.x=s.x*ve.x,Z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ve.y),r.y=s.y*ve.y,Z.mapSize.y=s.y)),Z.map===null||O===!0||B===!0){let re=this.type!==er?{minFilter:mi,magFilter:mi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new ar(r.x,r.y,re),Z.map.texture.name=j.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let xe=Z.getViewportCount();for(let re=0;re<xe;re++){let X=Z.getViewport(re);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),H.viewport(o),Z.updateMatrices(j,re),i=Z.getFrustum(),E(T,N,Z.camera,j,this.type)}Z.isPointLightShadow!==!0&&this.type===er&&S(Z,N),Z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(k,b,w)};function S(C,T){let N=e.update(x);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ar(r.x,r.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(T,null,N,p,x,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(T,null,N,h,x,null)}function M(C,T,N,k){let b=null,w=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)b=w;else if(b=N.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let H=b.uuid,O=T.uuid,B=l[H];B===void 0&&(B={},l[H]=B);let I=B[O];I===void 0&&(I=b.clone(),B[O]=I,T.addEventListener("dispose",P)),b=I}if(b.visible=T.visible,b.wireframe=T.wireframe,k===er?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:d[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let H=n.properties.get(b);H.light=N}return b}function E(C,T,N,k,b){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===er)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);let O=e.update(C),B=C.material;if(Array.isArray(B)){let I=O.groups;for(let F=0,j=I.length;F<j;F++){let Z=I[F],ve=B[Z.materialIndex];if(ve&&ve.visible){let xe=M(C,ve,k,b);C.onBeforeShadow(n,C,T,N,O,xe,Z),n.renderBufferDirect(N,null,O,xe,C,Z),C.onAfterShadow(n,C,T,N,O,xe,Z)}}}else if(B.visible){let I=M(C,B,k,b);C.onBeforeShadow(n,C,T,N,O,I,null),n.renderBufferDirect(N,null,O,I,C,null),C.onAfterShadow(n,C,T,N,O,I,null)}}let H=C.children;for(let O=0,B=H.length;O<B;O++)E(H[O],T,N,k,b)}function P(C){C.target.removeEventListener("dispose",P);for(let N in l){let k=l[N],b=C.target.uuid;b in k&&(k[b].dispose(),delete k[b])}}}var B1={[Gc]:Wc,[qc]:Yc,[Xc]:$c,[Gs]:jc,[Wc]:Gc,[Yc]:qc,[$c]:Xc,[jc]:Gs};function z1(n){function e(){let Y=!1,je=new Yt,he=null,Me=new Yt(0,0,0,0);return{setMask:function(le){he!==le&&!Y&&(n.colorMask(le,le,le,le),he=le)},setLocked:function(le){Y=le},setClear:function(le,be,Oe,ot,yt){yt===!0&&(le*=ot,be*=ot,Oe*=ot),je.set(le,be,Oe,ot),Me.equals(je)===!1&&(n.clearColor(le,be,Oe,ot),Me.copy(je))},reset:function(){Y=!1,he=null,Me.set(-1,0,0,0)}}}function t(){let Y=!1,je=!1,he=null,Me=null,le=null;return{setReversed:function(be){je=be},setTest:function(be){be?ae(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(be){he!==be&&!Y&&(n.depthMask(be),he=be)},setFunc:function(be){if(je&&(be=B1[be]),Me!==be){switch(be){case Gc:n.depthFunc(n.NEVER);break;case Wc:n.depthFunc(n.ALWAYS);break;case qc:n.depthFunc(n.LESS);break;case Gs:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case jc:n.depthFunc(n.GEQUAL);break;case Yc:n.depthFunc(n.GREATER);break;case $c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=be}},setLocked:function(be){Y=be},setClear:function(be){le!==be&&(n.clearDepth(be),le=be)},reset:function(){Y=!1,he=null,Me=null,le=null}}}function i(){let Y=!1,je=null,he=null,Me=null,le=null,be=null,Oe=null,ot=null,yt=null;return{setTest:function(et){Y||(et?ae(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(et){je!==et&&!Y&&(n.stencilMask(et),je=et)},setFunc:function(et,Dt,zt){(he!==et||Me!==Dt||le!==zt)&&(n.stencilFunc(et,Dt,zt),he=et,Me=Dt,le=zt)},setOp:function(et,Dt,zt){(be!==et||Oe!==Dt||ot!==zt)&&(n.stencilOp(et,Dt,zt),be=et,Oe=Dt,ot=zt)},setLocked:function(et){Y=et},setClear:function(et){yt!==et&&(n.clearStencil(et),yt=et)},reset:function(){Y=!1,je=null,he=null,Me=null,le=null,be=null,Oe=null,ot=null,yt=null}}}let r=new e,s=new t,o=new i,a=new WeakMap,c=new WeakMap,l={},u={},d=new WeakMap,p=[],h=null,v=!1,x=null,g=null,f=null,S=null,M=null,E=null,P=null,C=new wt(0,0,0),T=0,N=!1,k=null,b=null,w=null,H=null,O=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,F=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(j)[1]),I=F>=1):j.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),I=F>=2);let Z=null,ve={},xe=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),X=new Yt().fromArray(xe),J=new Yt().fromArray(re);function G(Y,je,he,Me){let le=new Uint8Array(4),be=n.createTexture();n.bindTexture(Y,be),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<he;Oe++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(je,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(je+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return be}let ee={};ee[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),s.setFunc(Gs),pt(!1),ht(Lh),ae(n.CULL_FACE),W(Er);function ae(Y){l[Y]!==!0&&(n.enable(Y),l[Y]=!0)}function ue(Y){l[Y]!==!1&&(n.disable(Y),l[Y]=!1)}function ye(Y,je){return u[Y]!==je?(n.bindFramebuffer(Y,je),u[Y]=je,Y===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=je),Y===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=je),!0):!1}function Te(Y,je){let he=p,Me=!1;if(Y){he=d.get(je),he===void 0&&(he=[],d.set(je,he));let le=Y.textures;if(he.length!==le.length||he[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Oe=le.length;be<Oe;be++)he[be]=n.COLOR_ATTACHMENT0+be;he.length=le.length,Me=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,Me=!0);Me&&n.drawBuffers(he)}function Ce(Y){return h!==Y?(n.useProgram(Y),h=Y,!0):!1}let Ve={[ss]:n.FUNC_ADD,[m0]:n.FUNC_SUBTRACT,[g0]:n.FUNC_REVERSE_SUBTRACT};Ve[v0]=n.MIN,Ve[x0]=n.MAX;let $e={[y0]:n.ZERO,[_0]:n.ONE,[b0]:n.SRC_COLOR,[Vc]:n.SRC_ALPHA,[T0]:n.SRC_ALPHA_SATURATE,[E0]:n.DST_COLOR,[w0]:n.DST_ALPHA,[M0]:n.ONE_MINUS_SRC_COLOR,[Hc]:n.ONE_MINUS_SRC_ALPHA,[A0]:n.ONE_MINUS_DST_COLOR,[S0]:n.ONE_MINUS_DST_ALPHA,[C0]:n.CONSTANT_COLOR,[R0]:n.ONE_MINUS_CONSTANT_COLOR,[P0]:n.CONSTANT_ALPHA,[I0]:n.ONE_MINUS_CONSTANT_ALPHA};function W(Y,je,he,Me,le,be,Oe,ot,yt,et){if(Y===Er){v===!0&&(ue(n.BLEND),v=!1);return}if(v===!1&&(ae(n.BLEND),v=!0),Y!==p0){if(Y!==x||et!==N){if((g!==ss||M!==ss)&&(n.blendEquation(n.FUNC_ADD),g=ss,M=ss),et)switch(Y){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dh:n.blendFunc(n.ONE,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}f=null,S=null,E=null,P=null,C.set(0,0,0),T=0,x=Y,N=et}return}le=le||je,be=be||he,Oe=Oe||Me,(je!==g||le!==M)&&(n.blendEquationSeparate(Ve[je],Ve[le]),g=je,M=le),(he!==f||Me!==S||be!==E||Oe!==P)&&(n.blendFuncSeparate($e[he],$e[Me],$e[be],$e[Oe]),f=he,S=Me,E=be,P=Oe),(ot.equals(C)===!1||yt!==T)&&(n.blendColor(ot.r,ot.g,ot.b,yt),C.copy(ot),T=yt),x=Y,N=!1}function xt(Y,je){Y.side===Nn?ue(n.CULL_FACE):ae(n.CULL_FACE);let he=Y.side===Vn;je&&(he=!he),pt(he),Y.blending===Bs&&Y.transparent===!1?W(Er):W(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),s.setFunc(Y.depthFunc),s.setTest(Y.depthTest),s.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Me=Y.stencilWrite;o.setTest(Me),Me&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),We(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(Y){k!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),k=Y)}function ht(Y){Y!==d0?(ae(n.CULL_FACE),Y!==b&&(Y===Lh?n.cullFace(n.BACK):Y===h0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),b=Y}function we(Y){Y!==w&&(I&&n.lineWidth(Y),w=Y)}function We(Y,je,he){Y?(ae(n.POLYGON_OFFSET_FILL),(H!==je||O!==he)&&(n.polygonOffset(je,he),H=je,O=he)):ue(n.POLYGON_OFFSET_FILL)}function Ie(Y){Y?ae(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function R(Y){Y===void 0&&(Y=n.TEXTURE0+B-1),Z!==Y&&(n.activeTexture(Y),Z=Y)}function A(Y,je,he){he===void 0&&(Z===null?he=n.TEXTURE0+B-1:he=Z);let Me=ve[he];Me===void 0&&(Me={type:void 0,texture:void 0},ve[he]=Me),(Me.type!==Y||Me.texture!==je)&&(Z!==he&&(n.activeTexture(he),Z=he),n.bindTexture(Y,je||ee[Y]),Me.type=Y,Me.texture=je)}function Q(){let Y=ve[Z];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function de(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _e(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ge(){try{n.texSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Fe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ke(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function st(){try{n.texStorage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Se(){try{n.texStorage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ge(){try{n.texImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function lt(){try{n.texImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Je(Y){X.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),X.copy(Y))}function Ne(Y){J.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),J.copy(Y))}function ft(Y,je){let he=c.get(je);he===void 0&&(he=new WeakMap,c.set(je,he));let Me=he.get(Y);Me===void 0&&(Me=n.getUniformBlockIndex(je,Y.name),he.set(Y,Me))}function qe(Y,je){let Me=c.get(je).get(Y);a.get(je)!==Me&&(n.uniformBlockBinding(je,Me,Y.__bindingPointIndex),a.set(je,Me))}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},Z=null,ve={},u={},d=new WeakMap,p=[],h=null,v=!1,x=null,g=null,f=null,S=null,M=null,E=null,P=null,C=new wt(0,0,0),T=0,N=!1,k=null,b=null,w=null,H=null,O=null,X.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ae,disable:ue,bindFramebuffer:ye,drawBuffers:Te,useProgram:Ce,setBlending:W,setMaterial:xt,setFlipSided:pt,setCullFace:ht,setLineWidth:we,setPolygonOffset:We,setScissorTest:Ie,activeTexture:R,bindTexture:A,unbindTexture:Q,compressedTexImage2D:de,compressedTexImage3D:_e,texImage2D:Ge,texImage3D:lt,updateUBOMapping:ft,uniformBlockBinding:qe,texStorage2D:st,texStorage3D:Se,texSubImage2D:ge,texSubImage3D:De,compressedTexSubImage2D:Fe,compressedTexSubImage3D:ke,scissor:Je,viewport:Ne,reset:Tt}}function Cf(n,e,t,i){let r=V1(i);switch(t){case Wf:return n*e;case Xf:return n*e;case jf:return n*e*2;case Yf:return n*e/r.components*r.byteLength;case ld:return n*e/r.components*r.byteLength;case $f:return n*e*2/r.components*r.byteLength;case cd:return n*e*2/r.components*r.byteLength;case qf:return n*e*3/r.components*r.byteLength;case Pi:return n*e*4/r.components*r.byteLength;case ud:return n*e*4/r.components*r.byteLength;case Ha:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wa:case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tu:case iu:return Math.max(n,16)*Math.max(e,8)/4;case eu:case nu:return Math.max(n,8)*Math.max(e,8)/2;case ru:case su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case uu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case du:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _u:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xa:case bu:case Mu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zf:case wu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Su:case Eu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function V1(n){switch(n){case or:case Vf:return{byteLength:1,components:1};case Uo:case Hf:case Go:return{byteLength:2,components:1};case od:case ad:return{byteLength:2,components:4};case ls:case sd:case rr:return{byteLength:4,components:1};case Gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function H1(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,u=new WeakMap,d,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,A){return h?new OffscreenCanvas(R,A):Qa("canvas")}function x(R,A,Q){let de=1,_e=Ie(R);if((_e.width>Q||_e.height>Q)&&(de=Q/Math.max(_e.width,_e.height)),de<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(de*_e.width),De=Math.floor(de*_e.height);d===void 0&&(d=v(ge,De));let Fe=A?v(ge,De):d;return Fe.width=ge,Fe.height=De,Fe.getContext("2d").drawImage(R,0,0,ge,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+ge+"x"+De+")."),Fe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),R;return R}function g(R){return R.generateMipmaps&&R.minFilter!==mi&&R.minFilter!==Ri}function f(R){n.generateMipmap(R)}function S(R,A,Q,de,_e=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge=A;if(A===n.RED&&(Q===n.FLOAT&&(ge=n.R32F),Q===n.HALF_FLOAT&&(ge=n.R16F),Q===n.UNSIGNED_BYTE&&(ge=n.R8)),A===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ge=n.R8UI),Q===n.UNSIGNED_SHORT&&(ge=n.R16UI),Q===n.UNSIGNED_INT&&(ge=n.R32UI),Q===n.BYTE&&(ge=n.R8I),Q===n.SHORT&&(ge=n.R16I),Q===n.INT&&(ge=n.R32I)),A===n.RG&&(Q===n.FLOAT&&(ge=n.RG32F),Q===n.HALF_FLOAT&&(ge=n.RG16F),Q===n.UNSIGNED_BYTE&&(ge=n.RG8)),A===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ge=n.RG8UI),Q===n.UNSIGNED_SHORT&&(ge=n.RG16UI),Q===n.UNSIGNED_INT&&(ge=n.RG32UI),Q===n.BYTE&&(ge=n.RG8I),Q===n.SHORT&&(ge=n.RG16I),Q===n.INT&&(ge=n.RG32I)),A===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ge=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(ge=n.RGB16UI),Q===n.UNSIGNED_INT&&(ge=n.RGB32UI),Q===n.BYTE&&(ge=n.RGB8I),Q===n.SHORT&&(ge=n.RGB16I),Q===n.INT&&(ge=n.RGB32I)),A===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ge=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(ge=n.RGBA16UI),Q===n.UNSIGNED_INT&&(ge=n.RGBA32UI),Q===n.BYTE&&(ge=n.RGBA8I),Q===n.SHORT&&(ge=n.RGBA16I),Q===n.INT&&(ge=n.RGBA32I)),A===n.RGB&&Q===n.UNSIGNED_INT_5_9_9_9_REV&&(ge=n.RGB9_E5),A===n.RGBA){let De=_e?$a:qt.getTransfer(de);Q===n.FLOAT&&(ge=n.RGBA32F),Q===n.HALF_FLOAT&&(ge=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(ge=De===en?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return(ge===n.R16F||ge===n.R32F||ge===n.RG16F||ge===n.RG32F||ge===n.RGBA16F||ge===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function M(R,A){let Q;return R?A===null||A===ls||A===Xs?Q=n.DEPTH24_STENCIL8:A===rr?Q=n.DEPTH32F_STENCIL8:A===Uo&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ls||A===Xs?Q=n.DEPTH_COMPONENT24:A===rr?Q=n.DEPTH_COMPONENT32F:A===Uo&&(Q=n.DEPTH_COMPONENT16),Q}function E(R,A){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==mi&&R.minFilter!==Ri?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function P(R){let A=R.target;A.removeEventListener("dispose",P),T(A),A.isVideoTexture&&u.delete(A)}function C(R){let A=R.target;A.removeEventListener("dispose",C),k(A)}function T(R){let A=i.get(R);if(A.__webglInit===void 0)return;let Q=R.source,de=p.get(Q);if(de){let _e=de[A.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&N(R),Object.keys(de).length===0&&p.delete(Q)}i.remove(R)}function N(R){let A=i.get(R);n.deleteTexture(A.__webglTexture);let Q=R.source,de=p.get(Q);delete de[A.__cacheKey],o.memory.textures--}function k(R){let A=i.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(A.__webglFramebuffer[de]))for(let _e=0;_e<A.__webglFramebuffer[de].length;_e++)n.deleteFramebuffer(A.__webglFramebuffer[de][_e]);else n.deleteFramebuffer(A.__webglFramebuffer[de]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[de])}else{if(Array.isArray(A.__webglFramebuffer))for(let de=0;de<A.__webglFramebuffer.length;de++)n.deleteFramebuffer(A.__webglFramebuffer[de]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let de=0;de<A.__webglColorRenderbuffer.length;de++)A.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[de]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Q=R.textures;for(let de=0,_e=Q.length;de<_e;de++){let ge=i.get(Q[de]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(Q[de])}i.remove(R)}let b=0;function w(){b=0}function H(){let R=b;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),b+=1,R}function O(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function B(R,A){let Q=i.get(R);if(R.isVideoTexture&&we(R),R.isRenderTargetTexture===!1&&R.version>0&&Q.__version!==R.version){let de=R.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Q,R,A);return}}t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+A)}function I(R,A){let Q=i.get(R);if(R.version>0&&Q.__version!==R.version){J(Q,R,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+A)}function F(R,A){let Q=i.get(R);if(R.version>0&&Q.__version!==R.version){J(Q,R,A);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+A)}function j(R,A){let Q=i.get(R);if(R.version>0&&Q.__version!==R.version){G(Q,R,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+A)}let Z={[Kc]:n.REPEAT,[ir]:n.CLAMP_TO_EDGE,[Qc]:n.MIRRORED_REPEAT},ve={[mi]:n.NEAREST,[z0]:n.NEAREST_MIPMAP_NEAREST,[va]:n.NEAREST_MIPMAP_LINEAR,[Ri]:n.LINEAR,[ac]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},xe={[W0]:n.NEVER,[Z0]:n.ALWAYS,[q0]:n.LESS,[Kf]:n.LEQUAL,[X0]:n.EQUAL,[$0]:n.GEQUAL,[j0]:n.GREATER,[Y0]:n.NOTEQUAL};function re(R,A){if(A.type===rr&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ri||A.magFilter===ac||A.magFilter===va||A.magFilter===as||A.minFilter===Ri||A.minFilter===ac||A.minFilter===va||A.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Z[A.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Z[A.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Z[A.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ve[A.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ve[A.minFilter]),A.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,xe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===mi||A.minFilter!==va&&A.minFilter!==as||A.type===rr&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function X(R,A){let Q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",P));let de=A.source,_e=p.get(de);_e===void 0&&(_e={},p.set(de,_e));let ge=O(A);if(ge!==R.__cacheKey){_e[ge]===void 0&&(_e[ge]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),_e[ge].usedTimes++;let De=_e[R.__cacheKey];De!==void 0&&(_e[R.__cacheKey].usedTimes--,De.usedTimes===0&&N(A)),R.__cacheKey=ge,R.__webglTexture=_e[ge].texture}return Q}function J(R,A,Q){let de=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(de=n.TEXTURE_3D);let _e=X(R,A),ge=A.source;t.bindTexture(de,R.__webglTexture,n.TEXTURE0+Q);let De=i.get(ge);if(ge.version!==De.__version||_e===!0){t.activeTexture(n.TEXTURE0+Q);let Fe=qt.getPrimaries(qt.workingColorSpace),ke=A.colorSpace===Sr?null:qt.getPrimaries(A.colorSpace),st=A.colorSpace===Sr||Fe===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Se=x(A.image,!1,r.maxTextureSize);Se=We(A,Se);let Ge=s.convert(A.format,A.colorSpace),lt=s.convert(A.type),Je=S(A.internalFormat,Ge,lt,A.colorSpace,A.isVideoTexture);re(de,A);let Ne,ft=A.mipmaps,qe=A.isVideoTexture!==!0,Tt=De.__version===void 0||_e===!0,Y=ge.dataReady,je=E(A,Se);if(A.isDepthTexture)Je=M(A.format===js,A.type),Tt&&(qe?t.texStorage2D(n.TEXTURE_2D,1,Je,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,Je,Se.width,Se.height,0,Ge,lt,null));else if(A.isDataTexture)if(ft.length>0){qe&&Tt&&t.texStorage2D(n.TEXTURE_2D,je,Je,ft[0].width,ft[0].height);for(let he=0,Me=ft.length;he<Me;he++)Ne=ft[he],qe?Y&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ne.width,Ne.height,Ge,lt,Ne.data):t.texImage2D(n.TEXTURE_2D,he,Je,Ne.width,Ne.height,0,Ge,lt,Ne.data);A.generateMipmaps=!1}else qe?(Tt&&t.texStorage2D(n.TEXTURE_2D,je,Je,Se.width,Se.height),Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se.width,Se.height,Ge,lt,Se.data)):t.texImage2D(n.TEXTURE_2D,0,Je,Se.width,Se.height,0,Ge,lt,Se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){qe&&Tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,Je,ft[0].width,ft[0].height,Se.depth);for(let he=0,Me=ft.length;he<Me;he++)if(Ne=ft[he],A.format!==Pi)if(Ge!==null)if(qe){if(Y)if(A.layerUpdates.size>0){let le=Cf(Ne.width,Ne.height,A.format,A.type);for(let be of A.layerUpdates){let Oe=Ne.data.subarray(be*le/Ne.data.BYTES_PER_ELEMENT,(be+1)*le/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,be,Ne.width,Ne.height,1,Ge,Oe,0,0)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Ne.width,Ne.height,Se.depth,Ge,Ne.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,Je,Ne.width,Ne.height,Se.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?Y&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Ne.width,Ne.height,Se.depth,Ge,lt,Ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,Je,Ne.width,Ne.height,Se.depth,0,Ge,lt,Ne.data)}else{qe&&Tt&&t.texStorage2D(n.TEXTURE_2D,je,Je,ft[0].width,ft[0].height);for(let he=0,Me=ft.length;he<Me;he++)Ne=ft[he],A.format!==Pi?Ge!==null?qe?Y&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,Ne.width,Ne.height,Ge,Ne.data):t.compressedTexImage2D(n.TEXTURE_2D,he,Je,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?Y&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ne.width,Ne.height,Ge,lt,Ne.data):t.texImage2D(n.TEXTURE_2D,he,Je,Ne.width,Ne.height,0,Ge,lt,Ne.data)}else if(A.isDataArrayTexture)if(qe){if(Tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,Je,Se.width,Se.height,Se.depth),Y)if(A.layerUpdates.size>0){let he=Cf(Se.width,Se.height,A.format,A.type);for(let Me of A.layerUpdates){let le=Se.data.subarray(Me*he/Se.data.BYTES_PER_ELEMENT,(Me+1)*he/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,Se.width,Se.height,1,Ge,lt,le)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ge,lt,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Je,Se.width,Se.height,Se.depth,0,Ge,lt,Se.data);else if(A.isData3DTexture)qe?(Tt&&t.texStorage3D(n.TEXTURE_3D,je,Je,Se.width,Se.height,Se.depth),Y&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ge,lt,Se.data)):t.texImage3D(n.TEXTURE_3D,0,Je,Se.width,Se.height,Se.depth,0,Ge,lt,Se.data);else if(A.isFramebufferTexture){if(Tt)if(qe)t.texStorage2D(n.TEXTURE_2D,je,Je,Se.width,Se.height);else{let he=Se.width,Me=Se.height;for(let le=0;le<je;le++)t.texImage2D(n.TEXTURE_2D,le,Je,he,Me,0,Ge,lt,null),he>>=1,Me>>=1}}else if(ft.length>0){if(qe&&Tt){let he=Ie(ft[0]);t.texStorage2D(n.TEXTURE_2D,je,Je,he.width,he.height)}for(let he=0,Me=ft.length;he<Me;he++)Ne=ft[he],qe?Y&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ge,lt,Ne):t.texImage2D(n.TEXTURE_2D,he,Je,Ge,lt,Ne);A.generateMipmaps=!1}else if(qe){if(Tt){let he=Ie(Se);t.texStorage2D(n.TEXTURE_2D,je,Je,he.width,he.height)}Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ge,lt,Se)}else t.texImage2D(n.TEXTURE_2D,0,Je,Ge,lt,Se);g(A)&&f(de),De.__version=ge.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function G(R,A,Q){if(A.image.length!==6)return;let de=X(R,A),_e=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Q);let ge=i.get(_e);if(_e.version!==ge.__version||de===!0){t.activeTexture(n.TEXTURE0+Q);let De=qt.getPrimaries(qt.workingColorSpace),Fe=A.colorSpace===Sr?null:qt.getPrimaries(A.colorSpace),ke=A.colorSpace===Sr||De===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let st=A.isCompressedTexture||A.image[0].isCompressedTexture,Se=A.image[0]&&A.image[0].isDataTexture,Ge=[];for(let Me=0;Me<6;Me++)!st&&!Se?Ge[Me]=x(A.image[Me],!0,r.maxCubemapSize):Ge[Me]=Se?A.image[Me].image:A.image[Me],Ge[Me]=We(A,Ge[Me]);let lt=Ge[0],Je=s.convert(A.format,A.colorSpace),Ne=s.convert(A.type),ft=S(A.internalFormat,Je,Ne,A.colorSpace),qe=A.isVideoTexture!==!0,Tt=ge.__version===void 0||de===!0,Y=_e.dataReady,je=E(A,lt);re(n.TEXTURE_CUBE_MAP,A);let he;if(st){qe&&Tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,je,ft,lt.width,lt.height);for(let Me=0;Me<6;Me++){he=Ge[Me].mipmaps;for(let le=0;le<he.length;le++){let be=he[le];A.format!==Pi?Je!==null?qe?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,le,0,0,be.width,be.height,Je,be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,le,ft,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,le,0,0,be.width,be.height,Je,Ne,be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,le,ft,be.width,be.height,0,Je,Ne,be.data)}}}else{if(he=A.mipmaps,qe&&Tt){he.length>0&&je++;let Me=Ie(Ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,je,ft,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Se){qe?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Ge[Me].width,Ge[Me].height,Je,Ne,Ge[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ft,Ge[Me].width,Ge[Me].height,0,Je,Ne,Ge[Me].data);for(let le=0;le<he.length;le++){let Oe=he[le].image[Me].image;qe?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,le+1,0,0,Oe.width,Oe.height,Je,Ne,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,le+1,ft,Oe.width,Oe.height,0,Je,Ne,Oe.data)}}else{qe?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Je,Ne,Ge[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ft,Je,Ne,Ge[Me]);for(let le=0;le<he.length;le++){let be=he[le];qe?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,le+1,0,0,Je,Ne,be.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,le+1,ft,Je,Ne,be.image[Me])}}}g(A)&&f(n.TEXTURE_CUBE_MAP),ge.__version=_e.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function ee(R,A,Q,de,_e,ge){let De=s.convert(Q.format,Q.colorSpace),Fe=s.convert(Q.type),ke=S(Q.internalFormat,De,Fe,Q.colorSpace);if(!i.get(A).__hasExternalTextures){let Se=Math.max(1,A.width>>ge),Ge=Math.max(1,A.height>>ge);_e===n.TEXTURE_3D||_e===n.TEXTURE_2D_ARRAY?t.texImage3D(_e,ge,ke,Se,Ge,A.depth,0,De,Fe,null):t.texImage2D(_e,ge,ke,Se,Ge,0,De,Fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ht(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,_e,i.get(Q).__webglTexture,0,pt(A)):(_e===n.TEXTURE_2D||_e>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,_e,i.get(Q).__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(R,A,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),A.depthBuffer){let de=A.depthTexture,_e=de&&de.isDepthTexture?de.type:null,ge=M(A.stencilBuffer,_e),De=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=pt(A);ht(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,ge,A.width,A.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,ge,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ge,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,R)}else{let de=A.textures;for(let _e=0;_e<de.length;_e++){let ge=de[_e],De=s.convert(ge.format,ge.colorSpace),Fe=s.convert(ge.type),ke=S(ge.internalFormat,De,Fe,ge.colorSpace),st=pt(A);Q&&ht(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,ke,A.width,A.height):ht(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,ke,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ke,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),B(A.depthTexture,0);let de=i.get(A.depthTexture).__webglTexture,_e=pt(A);if(A.depthTexture.format===zs)ht(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,_e):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(A.depthTexture.format===js)ht(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,_e):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function ye(R){let A=i.get(R),Q=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let de=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),de){let _e=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,de.removeEventListener("dispose",_e)};de.addEventListener("dispose",_e),A.__depthDisposeCallback=_e}A.__boundDepthTexture=de}if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");ue(A.__webglFramebuffer,R)}else if(Q){A.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[de]),A.__webglDepthbuffer[de]===void 0)A.__webglDepthbuffer[de]=n.createRenderbuffer(),ae(A.__webglDepthbuffer[de],R,!1);else{let _e=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=A.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ae(A.__webglDepthbuffer,R,!1);else{let de=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(R,A,Q){let de=i.get(R);A!==void 0&&ee(de.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&ye(R)}function Ce(R){let A=R.texture,Q=i.get(R),de=i.get(A);R.addEventListener("dispose",C);let _e=R.textures,ge=R.isWebGLCubeRenderTarget===!0,De=_e.length>1;if(De||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=A.version,o.memory.textures++),ge){Q.__webglFramebuffer=[];for(let Fe=0;Fe<6;Fe++)if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer[Fe]=[];for(let ke=0;ke<A.mipmaps.length;ke++)Q.__webglFramebuffer[Fe][ke]=n.createFramebuffer()}else Q.__webglFramebuffer[Fe]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Fe=0;Fe<A.mipmaps.length;Fe++)Q.__webglFramebuffer[Fe]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(De)for(let Fe=0,ke=_e.length;Fe<ke;Fe++){let st=i.get(_e[Fe]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ht(R)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Fe=0;Fe<_e.length;Fe++){let ke=_e[Fe];Q.__webglColorRenderbuffer[Fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[Fe]);let st=s.convert(ke.format,ke.colorSpace),Se=s.convert(ke.type),Ge=S(ke.internalFormat,st,Se,ke.colorSpace,R.isXRRenderTarget===!0),lt=pt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,Ge,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,Q.__webglColorRenderbuffer[Fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(Q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),re(n.TEXTURE_CUBE_MAP,A);for(let Fe=0;Fe<6;Fe++)if(A.mipmaps&&A.mipmaps.length>0)for(let ke=0;ke<A.mipmaps.length;ke++)ee(Q.__webglFramebuffer[Fe][ke],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ke);else ee(Q.__webglFramebuffer[Fe],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0);g(A)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Fe=0,ke=_e.length;Fe<ke;Fe++){let st=_e[Fe],Se=i.get(st);t.bindTexture(n.TEXTURE_2D,Se.__webglTexture),re(n.TEXTURE_2D,st),ee(Q.__webglFramebuffer,R,st,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,0),g(st)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Fe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Fe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Fe,de.__webglTexture),re(Fe,A),A.mipmaps&&A.mipmaps.length>0)for(let ke=0;ke<A.mipmaps.length;ke++)ee(Q.__webglFramebuffer[ke],R,A,n.COLOR_ATTACHMENT0,Fe,ke);else ee(Q.__webglFramebuffer,R,A,n.COLOR_ATTACHMENT0,Fe,0);g(A)&&f(Fe),t.unbindTexture()}R.depthBuffer&&ye(R)}function Ve(R){let A=R.textures;for(let Q=0,de=A.length;Q<de;Q++){let _e=A[Q];if(g(_e)){let ge=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,De=i.get(_e).__webglTexture;t.bindTexture(ge,De),f(ge),t.unbindTexture()}}}let $e=[],W=[];function xt(R){if(R.samples>0){if(ht(R)===!1){let A=R.textures,Q=R.width,de=R.height,_e=n.COLOR_BUFFER_BIT,ge=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(R),Fe=A.length>1;if(Fe)for(let ke=0;ke<A.length;ke++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let ke=0;ke<A.length;ke++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(_e|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(_e|=n.STENCIL_BUFFER_BIT)),Fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[ke]);let st=i.get(A[ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,Q,de,0,0,Q,de,_e,n.NEAREST),c===!0&&($e.length=0,W.length=0,$e.push(n.COLOR_ATTACHMENT0+ke),R.depthBuffer&&R.resolveDepthBuffer===!1&&($e.push(ge),W.push(ge),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Fe)for(let ke=0;ke<A.length;ke++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,De.__webglColorRenderbuffer[ke]);let st=i.get(A[ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let A=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function pt(R){return Math.min(r.maxSamples,R.samples)}function ht(R){let A=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function we(R){let A=o.render.frame;u.get(R)!==A&&(u.set(R,A),R.update())}function We(R,A){let Q=R.colorSpace,de=R.format,_e=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Q!==Lr&&Q!==Sr&&(qt.getTransfer(Q)===en?(de!==Pi||_e!==or)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),A}function Ie(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=w,this.setTexture2D=B,this.setTexture2DArray=I,this.setTexture3D=F,this.setTextureCube=j,this.rebindTextures=Te,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=ht}function G1(n,e){function t(i,r=Sr){let s,o=qt.getTransfer(r);if(i===or)return n.UNSIGNED_BYTE;if(i===od)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ad)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vf)return n.BYTE;if(i===Hf)return n.SHORT;if(i===Uo)return n.UNSIGNED_SHORT;if(i===sd)return n.INT;if(i===ls)return n.UNSIGNED_INT;if(i===rr)return n.FLOAT;if(i===Go)return n.HALF_FLOAT;if(i===Wf)return n.ALPHA;if(i===qf)return n.RGB;if(i===Pi)return n.RGBA;if(i===Xf)return n.LUMINANCE;if(i===jf)return n.LUMINANCE_ALPHA;if(i===zs)return n.DEPTH_COMPONENT;if(i===js)return n.DEPTH_STENCIL;if(i===Yf)return n.RED;if(i===ld)return n.RED_INTEGER;if(i===$f)return n.RG;if(i===cd)return n.RG_INTEGER;if(i===ud)return n.RGBA_INTEGER;if(i===Ha||i===Ga||i===Wa||i===qa)if(o===en)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eu||i===tu||i===nu||i===iu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===eu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===iu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ru||i===su||i===ou)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ru||i===su)return o===en?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ou)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===au||i===lu||i===cu||i===uu||i===du||i===hu||i===fu||i===pu||i===mu||i===gu||i===vu||i===xu||i===yu||i===_u)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===au)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===du)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yu)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_u)return o===en?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xa||i===bu||i===Mu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Xa)return o===en?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zf||i===wu||i===Su||i===Eu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===wu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Su)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Vu=class extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},zi=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},W1={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),f=this._getHandJoint(l,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=u.position.distanceTo(d.position),h=.02,v=.005;l.inputState.pinching&&p>h+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=h-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(W1)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new zi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X1=`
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

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new li,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Hi({vertexShader:q1,fragmentShader:X1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Zs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends Cr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,p=null,h=null,v=null,x=new Hu,g=t.getContextAttributes(),f=null,S=null,M=[],E=[],P=new Nt,C=null,T=new ei;T.layers.enable(1),T.viewport=new Yt;let N=new ei;N.layers.enable(2),N.viewport=new Yt;let k=[T,N],b=new Vu;b.layers.enable(1),b.layers.enable(2);let w=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ee=M[G];return ee===void 0&&(ee=new No,M[G]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(G){let ee=M[G];return ee===void 0&&(ee=new No,M[G]=ee),ee.getGripSpace()},this.getHand=function(G){let ee=M[G];return ee===void 0&&(ee=new No,M[G]=ee),ee.getHandSpace()};function O(G){let ee=E.indexOf(G.inputSource);if(ee===-1)return;let ae=M[ee];ae!==void 0&&(ae.update(G.inputSource,G.frame,l||o),ae.dispatchEvent({type:G.type,data:G.inputSource}))}function B(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",I);for(let G=0;G<M.length;G++){let ee=E[G];ee!==null&&(E[G]=null,M[G].disconnect(ee))}w=null,H=null,x.reset(),e.setRenderTarget(f),h=null,p=null,d=null,r=null,S=null,J.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",B),r.addEventListener("inputsourceschange",I),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0){let ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new ar(h.framebufferWidth,h.framebufferHeight,{format:Pi,type:or,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ee=null,ae=null,ue=null;g.depth&&(ue=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?js:zs,ae=g.stencil?Xs:ls);let ye={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};d=new XRWebGLBinding(r,t),p=d.createProjectionLayer(ye),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new ar(p.textureWidth,p.textureHeight,{format:Pi,type:or,depthTexture:new ol(p.textureWidth,p.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),J.setContext(r),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function I(G){for(let ee=0;ee<G.removed.length;ee++){let ae=G.removed[ee],ue=E.indexOf(ae);ue>=0&&(E[ue]=null,M[ue].disconnect(ae))}for(let ee=0;ee<G.added.length;ee++){let ae=G.added[ee],ue=E.indexOf(ae);if(ue===-1){for(let Te=0;Te<M.length;Te++)if(Te>=E.length){E.push(ae),ue=Te;break}else if(E[Te]===null){E[Te]=ae,ue=Te;break}if(ue===-1)break}let ye=M[ue];ye&&ye.connect(ae)}}let F=new K,j=new K;function Z(G,ee,ae){F.setFromMatrixPosition(ee.matrixWorld),j.setFromMatrixPosition(ae.matrixWorld);let ue=F.distanceTo(j),ye=ee.projectionMatrix.elements,Te=ae.projectionMatrix.elements,Ce=ye[14]/(ye[10]-1),Ve=ye[14]/(ye[10]+1),$e=(ye[9]+1)/ye[5],W=(ye[9]-1)/ye[5],xt=(ye[8]-1)/ye[0],pt=(Te[8]+1)/Te[0],ht=Ce*xt,we=Ce*pt,We=ue/(-xt+pt),Ie=We*-xt;if(ee.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ie),G.translateZ(We),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ye[10]===-1)G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let R=Ce+We,A=Ve+We,Q=ht-Ie,de=we+(ue-Ie),_e=$e*Ve/A*R,ge=W*Ve/A*R;G.projectionMatrix.makePerspective(Q,de,_e,ge,R,A),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ve(G,ee){ee===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ee.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let ee=G.near,ae=G.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),b.near=N.near=T.near=ee,b.far=N.far=T.far=ae,(w!==b.near||H!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),w=b.near,H=b.far);let ue=G.parent,ye=b.cameras;ve(b,ue);for(let Te=0;Te<ye.length;Te++)ve(ye[Te],ue);ye.length===2?Z(b,T,N):b.projectionMatrix.copy(T.projectionMatrix),xe(G,b,ue)};function xe(G,ee,ae){ae===null?G.matrix.copy(ee.matrixWorld):(G.matrix.copy(ae.matrixWorld),G.matrix.invert(),G.matrix.multiply(ee.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Tu*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&h===null))return c},this.setFoveation=function(G){c=G,p!==null&&(p.fixedFoveation=G),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let re=null;function X(G,ee){if(u=ee.getViewerPose(l||o),v=ee,u!==null){let ae=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let ue=!1;ae.length!==b.cameras.length&&(b.cameras.length=0,ue=!0);for(let Te=0;Te<ae.length;Te++){let Ce=ae[Te],Ve=null;if(h!==null)Ve=h.getViewport(Ce);else{let W=d.getViewSubImage(p,Ce);Ve=W.viewport,Te===0&&(e.setRenderTargetTextures(S,W.colorTexture,p.ignoreDepthValues?void 0:W.depthStencilTexture),e.setRenderTarget(S))}let $e=k[Te];$e===void 0&&($e=new ei,$e.layers.enable(Te),$e.viewport=new Yt,k[Te]=$e),$e.matrix.fromArray(Ce.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(Ce.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Te===0&&(b.matrix.copy($e.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ue===!0&&b.cameras.push($e)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")){let Te=d.getDepthInformation(ae[0]);Te&&Te.isValid&&Te.texture&&x.init(e,Te,r.renderState)}}for(let ae=0;ae<M.length;ae++){let ue=E[ae],ye=M[ae];ue!==null&&ye!==void 0&&ye.update(ue,ee,l||o)}re&&re(G,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),v=null}let J=new np;J.setAnimationLoop(X),this.setAnimationLoop=function(G){re=G},this.dispose=function(){}}},is=new Vi,j1=new Kt;function Y1(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,tp(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,S,M,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),d(g,f)):f.isMeshPhongMaterial?(s(g,f),u(g,f)):f.isMeshStandardMaterial?(s(g,f),p(g,f),f.isMeshPhysicalMaterial&&h(g,f,E)):f.isMeshMatcapMaterial?(s(g,f),v(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),x(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,S,M):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Vn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Vn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let S=e.get(f),M=S.envMap,E=S.envMapRotation;M&&(g.envMap.value=M,is.copy(E),is.x*=-1,is.y*=-1,is.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),g.envMapRotation.value.setFromMatrix4(j1.makeRotationFromEuler(is)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,S,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*S,g.scale.value=M*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function h(g,f,S){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Vn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let S=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $1(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let E=M.program;i.uniformBlockBinding(S,E)}function l(S,M){let E=r[S.id];E===void 0&&(v(S),E=u(S),r[S.id]=E,S.addEventListener("dispose",g));let P=M.program;i.updateUBOMapping(S,P);let C=e.render.frame;s[S.id]!==C&&(p(S),s[S.id]=C)}function u(S){let M=d();S.__bindingPointIndex=M;let E=n.createBuffer(),P=S.__size,C=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,P,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,E),E}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let M=r[S.id],E=S.uniforms,P=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let C=0,T=E.length;C<T;C++){let N=Array.isArray(E[C])?E[C]:[E[C]];for(let k=0,b=N.length;k<b;k++){let w=N[k];if(h(w,C,k,P)===!0){let H=w.__offset,O=Array.isArray(w.value)?w.value:[w.value],B=0;for(let I=0;I<O.length;I++){let F=O[I],j=x(F);typeof F=="number"||typeof F=="boolean"?(w.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,H+B,w.__data)):F.isMatrix3?(w.__data[0]=F.elements[0],w.__data[1]=F.elements[1],w.__data[2]=F.elements[2],w.__data[3]=0,w.__data[4]=F.elements[3],w.__data[5]=F.elements[4],w.__data[6]=F.elements[5],w.__data[7]=0,w.__data[8]=F.elements[6],w.__data[9]=F.elements[7],w.__data[10]=F.elements[8],w.__data[11]=0):(F.toArray(w.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,M,E,P){let C=S.value,T=M+"_"+E;if(P[T]===void 0)return typeof C=="number"||typeof C=="boolean"?P[T]=C:P[T]=C.clone(),!0;{let N=P[T];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return P[T]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function v(S){let M=S.uniforms,E=0,P=16;for(let T=0,N=M.length;T<N;T++){let k=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,w=k.length;b<w;b++){let H=k[b],O=Array.isArray(H.value)?H.value:[H.value];for(let B=0,I=O.length;B<I;B++){let F=O[B],j=x(F),Z=E%P,ve=Z%j.boundary,xe=Z+ve;E+=ve,xe!==0&&P-xe<j.storage&&(E+=P-xe),H.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=E,E+=j.storage}}}let C=E%P;return C>0&&(E+=P-C),S.__size=E,S.__cache={},this}function x(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){let M=S.target;M.removeEventListener("dispose",g);let E=o.indexOf(M.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(let S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}var al=class{constructor(e={}){let{canvas:t=K0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let h=new Uint32Array(4),v=new Int32Array(4),x=null,g=null,f=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ai,this.toneMapping=Ar,this.toneMappingExposure=1;let M=this,E=!1,P=0,C=0,T=null,N=-1,k=null,b=new Yt,w=new Yt,H=null,O=new wt(0),B=0,I=t.width,F=t.height,j=1,Z=null,ve=null,xe=new Yt(0,0,I,F),re=new Yt(0,0,I,F),X=!1,J=new ko,G=!1,ee=!1,ae=new Kt,ue=new Kt,ye=new K,Te=new Yt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function $e(){return T===null?j:1}let W=i;function xt(D,te){return t.getContext(D,te)}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",be,!1),W===null){let te="webgl2";if(W=xt(te,D),W===null)throw xt(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let pt,ht,we,We,Ie,R,A,Q,de,_e,ge,De,Fe,ke,st,Se,Ge,lt,Je,Ne,ft,qe,Tt,Y;function je(){pt=new d_(W),pt.init(),qe=new G1(W,pt),ht=new s_(W,pt,e,qe),we=new z1(W),ht.reverseDepthBuffer&&we.buffers.depth.setReversed(!0),We=new p_(W),Ie=new T1,R=new H1(W,pt,we,Ie,ht,qe,We),A=new a_(M),Q=new u_(M),de=new bv(W),Tt=new i_(W,de),_e=new h_(W,de,We,Tt),ge=new g_(W,_e,de,We),Je=new m_(W,ht,R),Se=new o_(Ie),De=new A1(M,A,Q,pt,ht,Tt,Se),Fe=new Y1(M,Ie),ke=new R1,st=new U1(pt),lt=new n_(M,A,Q,we,ge,p,c),Ge=new k1(M,ge,ht),Y=new $1(W,We,ht,we),Ne=new r_(W,pt,We),ft=new f_(W,pt,We),We.programs=De.programs,M.capabilities=ht,M.extensions=pt,M.properties=Ie,M.renderLists=ke,M.shadowMap=Ge,M.state=we,M.info=We}je();let he=new Gu(M,W);this.xr=he,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let D=pt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=pt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(D){D!==void 0&&(j=D,this.setSize(I,F,!1))},this.getSize=function(D){return D.set(I,F)},this.setSize=function(D,te,ce=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=D,F=te,t.width=Math.floor(D*j),t.height=Math.floor(te*j),ce===!0&&(t.style.width=D+"px",t.style.height=te+"px"),this.setViewport(0,0,D,te)},this.getDrawingBufferSize=function(D){return D.set(I*j,F*j).floor()},this.setDrawingBufferSize=function(D,te,ce){I=D,F=te,j=ce,t.width=Math.floor(D*ce),t.height=Math.floor(te*ce),this.setViewport(0,0,D,te)},this.getCurrentViewport=function(D){return D.copy(b)},this.getViewport=function(D){return D.copy(xe)},this.setViewport=function(D,te,ce,fe){D.isVector4?xe.set(D.x,D.y,D.z,D.w):xe.set(D,te,ce,fe),we.viewport(b.copy(xe).multiplyScalar(j).round())},this.getScissor=function(D){return D.copy(re)},this.setScissor=function(D,te,ce,fe){D.isVector4?re.set(D.x,D.y,D.z,D.w):re.set(D,te,ce,fe),we.scissor(w.copy(re).multiplyScalar(j).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(D){we.setScissorTest(X=D)},this.setOpaqueSort=function(D){Z=D},this.setTransparentSort=function(D){ve=D},this.getClearColor=function(D){return D.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(D=!0,te=!0,ce=!0){let fe=0;if(D){let se=!1;if(T!==null){let Ue=T.texture.format;se=Ue===ud||Ue===cd||Ue===ld}if(se){let Ue=T.texture.type,Ze=Ue===or||Ue===ls||Ue===Uo||Ue===Xs||Ue===od||Ue===ad,tt=lt.getClearColor(),it=lt.getClearAlpha(),dt=tt.r,gt=tt.g,at=tt.b;Ze?(h[0]=dt,h[1]=gt,h[2]=at,h[3]=it,W.clearBufferuiv(W.COLOR,0,h)):(v[0]=dt,v[1]=gt,v[2]=at,v[3]=it,W.clearBufferiv(W.COLOR,0,v))}else fe|=W.COLOR_BUFFER_BIT}te&&(fe|=W.DEPTH_BUFFER_BIT,W.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ce&&(fe|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ke.dispose(),st.dispose(),Ie.dispose(),A.dispose(),Q.dispose(),ge.dispose(),Tt.dispose(),Y.dispose(),De.dispose(),he.dispose(),he.removeEventListener("sessionstart",cn),he.removeEventListener("sessionend",di),Rn.stop()};function Me(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let D=We.autoReset,te=Ge.enabled,ce=Ge.autoUpdate,fe=Ge.needsUpdate,se=Ge.type;je(),We.autoReset=D,Ge.enabled=te,Ge.autoUpdate=ce,Ge.needsUpdate=fe,Ge.type=se}function be(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Oe(D){let te=D.target;te.removeEventListener("dispose",Oe),ot(te)}function ot(D){yt(D),Ie.remove(D)}function yt(D){let te=Ie.get(D).programs;te!==void 0&&(te.forEach(function(ce){De.releaseProgram(ce)}),D.isShaderMaterial&&De.releaseShaderCache(D))}this.renderBufferDirect=function(D,te,ce,fe,se,Ue){te===null&&(te=Ce);let Ze=se.isMesh&&se.matrixWorld.determinant()<0,tt=ys(D,te,ce,fe,se);we.setMaterial(fe,Ze);let it=ce.index,dt=1;if(fe.wireframe===!0){if(it=_e.getWireframeAttribute(ce),it===void 0)return;dt=2}let gt=ce.drawRange,at=ce.attributes.position,Ut=gt.start*dt,jt=(gt.start+gt.count)*dt;Ue!==null&&(Ut=Math.max(Ut,Ue.start*dt),jt=Math.min(jt,(Ue.start+Ue.count)*dt)),it!==null?(Ut=Math.max(Ut,0),jt=Math.min(jt,it.count)):at!=null&&(Ut=Math.max(Ut,0),jt=Math.min(jt,at.count));let $t=jt-Ut;if($t<0||$t===1/0)return;Tt.setup(se,fe,tt,ce,it);let Wn,kt=Ne;if(it!==null&&(Wn=de.get(it),kt=ft,kt.setIndex(Wn)),se.isMesh)fe.wireframe===!0?(we.setLineWidth(fe.wireframeLinewidth*$e()),kt.setMode(W.LINES)):kt.setMode(W.TRIANGLES);else if(se.isLine){let Qe=fe.linewidth;Qe===void 0&&(Qe=1),we.setLineWidth(Qe*$e()),se.isLineSegments?kt.setMode(W.LINES):se.isLineLoop?kt.setMode(W.LINE_LOOP):kt.setMode(W.LINE_STRIP)}else se.isPoints?kt.setMode(W.POINTS):se.isSprite&&kt.setMode(W.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)kt.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))kt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Qe=se._multiDrawStarts,yn=se._multiDrawCounts,Ot=se._multiDrawCount,kn=it?de.get(it).bytesPerElement:1,dr=Ie.get(fe).currentProgram.getUniforms();for(let In=0;In<Ot;In++)dr.setValue(W,"_gl_DrawID",In),kt.render(Qe[In]/kn,yn[In])}else if(se.isInstancedMesh)kt.renderInstances(Ut,$t,se.count);else if(ce.isInstancedBufferGeometry){let Qe=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,yn=Math.min(ce.instanceCount,Qe);kt.renderInstances(Ut,$t,yn)}else kt.render(Ut,$t)};function et(D,te,ce){D.transparent===!0&&D.side===Nn&&D.forceSinglePass===!1?(D.side=Vn,D.needsUpdate=!0,Pn(D,te,ce),D.side=Tr,D.needsUpdate=!0,Pn(D,te,ce),D.side=Nn):Pn(D,te,ce)}this.compile=function(D,te,ce=null){ce===null&&(ce=D),g=st.get(ce),g.init(te),S.push(g),ce.traverseVisible(function(se){se.isLight&&se.layers.test(te.layers)&&(g.pushLight(se),se.castShadow&&g.pushShadow(se))}),D!==ce&&D.traverseVisible(function(se){se.isLight&&se.layers.test(te.layers)&&(g.pushLight(se),se.castShadow&&g.pushShadow(se))}),g.setupLights();let fe=new Set;return D.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ue=se.material;if(Ue)if(Array.isArray(Ue))for(let Ze=0;Ze<Ue.length;Ze++){let tt=Ue[Ze];et(tt,ce,se),fe.add(tt)}else et(Ue,ce,se),fe.add(Ue)}),S.pop(),g=null,fe},this.compileAsync=function(D,te,ce=null){let fe=this.compile(D,te,ce);return new Promise(se=>{function Ue(){if(fe.forEach(function(Ze){Ie.get(Ze).currentProgram.isReady()&&fe.delete(Ze)}),fe.size===0){se(D);return}setTimeout(Ue,10)}pt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Dt=null;function zt(D){Dt&&Dt(D)}function cn(){Rn.stop()}function di(){Rn.start()}let Rn=new np;Rn.setAnimationLoop(zt),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(D){Dt=D,he.setAnimationLoop(D),D===null?Rn.stop():Rn.start()},he.addEventListener("sessionstart",cn),he.addEventListener("sessionend",di),this.render=function(D,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(te),te=he.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,te,T),g=st.get(D,S.length),g.init(te),S.push(g),ue.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),J.setFromProjectionMatrix(ue),ee=this.localClippingEnabled,G=Se.init(this.clippingPlanes,ee),x=ke.get(D,f.length),x.init(),f.push(x),he.enabled===!0&&he.isPresenting===!0){let Ue=M.xr.getDepthSensingMesh();Ue!==null&&bi(Ue,te,-1/0,M.sortObjects)}bi(D,te,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(Z,ve),Ve=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ve&&lt.addToRenderList(x,D),this.info.render.frame++,G===!0&&Se.beginShadows();let ce=g.state.shadowsArray;Ge.render(ce,D,te),G===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=x.opaque,se=x.transmissive;if(g.setupLights(),te.isArrayCamera){let Ue=te.cameras;if(se.length>0)for(let Ze=0,tt=Ue.length;Ze<tt;Ze++){let it=Ue[Ze];wi(fe,se,D,it)}Ve&&lt.render(D);for(let Ze=0,tt=Ue.length;Ze<tt;Ze++){let it=Ue[Ze];Mi(x,D,it,it.viewport)}}else se.length>0&&wi(fe,se,D,te),Ve&&lt.render(D),Mi(x,D,te);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),D.isScene===!0&&D.onAfterRender(M,D,te),Tt.resetDefaultState(),N=-1,k=null,S.pop(),S.length>0?(g=S[S.length-1],G===!0&&Se.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function bi(D,te,ce,fe){if(D.visible===!1)return;if(D.layers.test(te.layers)){if(D.isGroup)ce=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(te);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||J.intersectsSprite(D)){fe&&Te.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ue);let Ze=ge.update(D),tt=D.material;tt.visible&&x.push(D,Ze,tt,ce,Te.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||J.intersectsObject(D))){let Ze=ge.update(D),tt=D.material;if(fe&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Te.copy(D.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),Te.copy(Ze.boundingSphere.center)),Te.applyMatrix4(D.matrixWorld).applyMatrix4(ue)),Array.isArray(tt)){let it=Ze.groups;for(let dt=0,gt=it.length;dt<gt;dt++){let at=it[dt],Ut=tt[at.materialIndex];Ut&&Ut.visible&&x.push(D,Ze,Ut,ce,Te.z,at)}}else tt.visible&&x.push(D,Ze,tt,ce,Te.z,null)}}let Ue=D.children;for(let Ze=0,tt=Ue.length;Ze<tt;Ze++)bi(Ue[Ze],te,ce,fe)}function Mi(D,te,ce,fe){let se=D.opaque,Ue=D.transmissive,Ze=D.transparent;g.setupLightsView(ce),G===!0&&Se.setGlobalState(M.clippingPlanes,ce),fe&&we.viewport(b.copy(fe)),se.length>0&&Si(se,te,ce),Ue.length>0&&Si(Ue,te,ce),Ze.length>0&&Si(Ze,te,ce),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function wi(D,te,ce,fe){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[fe.id]===void 0&&(g.state.transmissionRenderTarget[fe.id]=new ar(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Go:or,minFilter:as,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let Ue=g.state.transmissionRenderTarget[fe.id],Ze=fe.viewport||b;Ue.setSize(Ze.z,Ze.w);let tt=M.getRenderTarget();M.setRenderTarget(Ue),M.getClearColor(O),B=M.getClearAlpha(),B<1&&M.setClearColor(16777215,.5),M.clear(),Ve&&lt.render(ce);let it=M.toneMapping;M.toneMapping=Ar;let dt=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),g.setupLightsView(fe),G===!0&&Se.setGlobalState(M.clippingPlanes,fe),Si(D,ce,fe),R.updateMultisampleRenderTarget(Ue),R.updateRenderTargetMipmap(Ue),pt.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let at=0,Ut=te.length;at<Ut;at++){let jt=te[at],$t=jt.object,Wn=jt.geometry,kt=jt.material,Qe=jt.group;if(kt.side===Nn&&$t.layers.test(fe.layers)){let yn=kt.side;kt.side=Vn,kt.needsUpdate=!0,an($t,ce,fe,Wn,kt,Qe),kt.side=yn,kt.needsUpdate=!0,gt=!0}}gt===!0&&(R.updateMultisampleRenderTarget(Ue),R.updateRenderTargetMipmap(Ue))}M.setRenderTarget(tt),M.setClearColor(O,B),dt!==void 0&&(fe.viewport=dt),M.toneMapping=it}function Si(D,te,ce){let fe=te.isScene===!0?te.overrideMaterial:null;for(let se=0,Ue=D.length;se<Ue;se++){let Ze=D[se],tt=Ze.object,it=Ze.geometry,dt=fe===null?Ze.material:fe,gt=Ze.group;tt.layers.test(ce.layers)&&an(tt,te,ce,it,dt,gt)}}function an(D,te,ce,fe,se,Ue){D.onBeforeRender(M,te,ce,fe,se,Ue),D.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),se.onBeforeRender(M,te,ce,fe,D,Ue),se.transparent===!0&&se.side===Nn&&se.forceSinglePass===!1?(se.side=Vn,se.needsUpdate=!0,M.renderBufferDirect(ce,te,fe,se,D,Ue),se.side=Tr,se.needsUpdate=!0,M.renderBufferDirect(ce,te,fe,se,D,Ue),se.side=Nn):M.renderBufferDirect(ce,te,fe,se,D,Ue),D.onAfterRender(M,te,ce,fe,se,Ue)}function Pn(D,te,ce){te.isScene!==!0&&(te=Ce);let fe=Ie.get(D),se=g.state.lights,Ue=g.state.shadowsArray,Ze=se.state.version,tt=De.getParameters(D,se.state,Ue,te,ce),it=De.getProgramCacheKey(tt),dt=fe.programs;fe.environment=D.isMeshStandardMaterial?te.environment:null,fe.fog=te.fog,fe.envMap=(D.isMeshStandardMaterial?Q:A).get(D.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&D.envMap===null?te.environmentRotation:D.envMapRotation,dt===void 0&&(D.addEventListener("dispose",Oe),dt=new Map,fe.programs=dt);let gt=dt.get(it);if(gt!==void 0){if(fe.currentProgram===gt&&fe.lightsStateVersion===Ze)return kr(D,tt),gt}else tt.uniforms=De.getUniforms(D),D.onBeforeCompile(tt,M),gt=De.acquireProgram(tt,it),dt.set(it,gt),fe.uniforms=tt.uniforms;let at=fe.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(at.clippingPlanes=Se.uniform),kr(D,tt),fe.needsLights=kl(D),fe.lightsStateVersion=Ze,fe.needsLights&&(at.ambientLightColor.value=se.state.ambient,at.lightProbe.value=se.state.probe,at.directionalLights.value=se.state.directional,at.directionalLightShadows.value=se.state.directionalShadow,at.spotLights.value=se.state.spot,at.spotLightShadows.value=se.state.spotShadow,at.rectAreaLights.value=se.state.rectArea,at.ltc_1.value=se.state.rectAreaLTC1,at.ltc_2.value=se.state.rectAreaLTC2,at.pointLights.value=se.state.point,at.pointLightShadows.value=se.state.pointShadow,at.hemisphereLights.value=se.state.hemi,at.directionalShadowMap.value=se.state.directionalShadowMap,at.directionalShadowMatrix.value=se.state.directionalShadowMatrix,at.spotShadowMap.value=se.state.spotShadowMap,at.spotLightMatrix.value=se.state.spotLightMatrix,at.spotLightMap.value=se.state.spotLightMap,at.pointShadowMap.value=se.state.pointShadowMap,at.pointShadowMatrix.value=se.state.pointShadowMatrix),fe.currentProgram=gt,fe.uniformsList=null,gt}function Zn(D){if(D.uniformsList===null){let te=D.currentProgram.getUniforms();D.uniformsList=Hs.seqWithValue(te.seq,D.uniforms)}return D.uniformsList}function kr(D,te){let ce=Ie.get(D);ce.outputColorSpace=te.outputColorSpace,ce.batching=te.batching,ce.batchingColor=te.batchingColor,ce.instancing=te.instancing,ce.instancingColor=te.instancingColor,ce.instancingMorph=te.instancingMorph,ce.skinning=te.skinning,ce.morphTargets=te.morphTargets,ce.morphNormals=te.morphNormals,ce.morphColors=te.morphColors,ce.morphTargetsCount=te.morphTargetsCount,ce.numClippingPlanes=te.numClippingPlanes,ce.numIntersection=te.numClipIntersection,ce.vertexAlphas=te.vertexAlphas,ce.vertexTangents=te.vertexTangents,ce.toneMapping=te.toneMapping}function ys(D,te,ce,fe,se){te.isScene!==!0&&(te=Ce),R.resetTextureUnits();let Ue=te.fog,Ze=fe.isMeshStandardMaterial?te.environment:null,tt=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Lr,it=(fe.isMeshStandardMaterial?Q:A).get(fe.envMap||Ze),dt=fe.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,gt=!!ce.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),at=!!ce.morphAttributes.position,Ut=!!ce.morphAttributes.normal,jt=!!ce.morphAttributes.color,$t=Ar;fe.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&($t=M.toneMapping);let Wn=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,kt=Wn!==void 0?Wn.length:0,Qe=Ie.get(fe),yn=g.state.lights;if(G===!0&&(ee===!0||D!==k)){let Jn=D===k&&fe.id===N;Se.setState(fe,D,Jn)}let Ot=!1;fe.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==yn.state.version||Qe.outputColorSpace!==tt||se.isBatchedMesh&&Qe.batching===!1||!se.isBatchedMesh&&Qe.batching===!0||se.isBatchedMesh&&Qe.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&Qe.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&Qe.instancing===!1||!se.isInstancedMesh&&Qe.instancing===!0||se.isSkinnedMesh&&Qe.skinning===!1||!se.isSkinnedMesh&&Qe.skinning===!0||se.isInstancedMesh&&Qe.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Qe.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Qe.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Qe.instancingMorph===!1&&se.morphTexture!==null||Qe.envMap!==it||fe.fog===!0&&Qe.fog!==Ue||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Se.numPlanes||Qe.numIntersection!==Se.numIntersection)||Qe.vertexAlphas!==dt||Qe.vertexTangents!==gt||Qe.morphTargets!==at||Qe.morphNormals!==Ut||Qe.morphColors!==jt||Qe.toneMapping!==$t||Qe.morphTargetsCount!==kt)&&(Ot=!0):(Ot=!0,Qe.__version=fe.version);let kn=Qe.currentProgram;Ot===!0&&(kn=Pn(fe,te,se));let dr=!1,In=!1,fo=!1,sn=kn.getUniforms(),Ui=Qe.uniforms;if(we.useProgram(kn.program)&&(dr=!0,In=!0,fo=!0),fe.id!==N&&(N=fe.id,In=!0),dr||k!==D){ht.reverseDepthBuffer?(ae.copy(D.projectionMatrix),ev(ae),tv(ae),sn.setValue(W,"projectionMatrix",ae)):sn.setValue(W,"projectionMatrix",D.projectionMatrix),sn.setValue(W,"viewMatrix",D.matrixWorldInverse);let Jn=sn.map.cameraPosition;Jn!==void 0&&Jn.setValue(W,ye.setFromMatrixPosition(D.matrixWorld)),ht.logarithmicDepthBuffer&&sn.setValue(W,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&sn.setValue(W,"isOrthographic",D.isOrthographicCamera===!0),k!==D&&(k=D,In=!0,fo=!0)}if(se.isSkinnedMesh){sn.setOptional(W,se,"bindMatrix"),sn.setOptional(W,se,"bindMatrixInverse");let Jn=se.skeleton;Jn&&(Jn.boneTexture===null&&Jn.computeBoneTexture(),sn.setValue(W,"boneTexture",Jn.boneTexture,R))}se.isBatchedMesh&&(sn.setOptional(W,se,"batchingTexture"),sn.setValue(W,"batchingTexture",se._matricesTexture,R),sn.setOptional(W,se,"batchingIdTexture"),sn.setValue(W,"batchingIdTexture",se._indirectTexture,R),sn.setOptional(W,se,"batchingColorTexture"),se._colorsTexture!==null&&sn.setValue(W,"batchingColorTexture",se._colorsTexture,R));let Br=ce.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&Je.update(se,ce,kn),(In||Qe.receiveShadow!==se.receiveShadow)&&(Qe.receiveShadow=se.receiveShadow,sn.setValue(W,"receiveShadow",se.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(Ui.envMap.value=it,Ui.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&te.environment!==null&&(Ui.envMapIntensity.value=te.environmentIntensity),In&&(sn.setValue(W,"toneMappingExposure",M.toneMappingExposure),Qe.needsLights&&Ol(Ui,fo),Ue&&fe.fog===!0&&Fe.refreshFogUniforms(Ui,Ue),Fe.refreshMaterialUniforms(Ui,fe,j,F,g.state.transmissionRenderTarget[D.id]),Hs.upload(W,Zn(Qe),Ui,R)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Hs.upload(W,Zn(Qe),Ui,R),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&sn.setValue(W,"center",se.center),sn.setValue(W,"modelViewMatrix",se.modelViewMatrix),sn.setValue(W,"normalMatrix",se.normalMatrix),sn.setValue(W,"modelMatrix",se.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let Jn=fe.uniformsGroups;for(let _s=0,Bl=Jn.length;_s<Bl;_s++){let Ko=Jn[_s];Y.update(Ko,kn),Y.bind(Ko,kn)}}return kn}function Ol(D,te){D.ambientLightColor.needsUpdate=te,D.lightProbe.needsUpdate=te,D.directionalLights.needsUpdate=te,D.directionalLightShadows.needsUpdate=te,D.pointLights.needsUpdate=te,D.pointLightShadows.needsUpdate=te,D.spotLights.needsUpdate=te,D.spotLightShadows.needsUpdate=te,D.rectAreaLights.needsUpdate=te,D.hemisphereLights.needsUpdate=te}function kl(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(D,te,ce){Ie.get(D.texture).__webglTexture=te,Ie.get(D.depthTexture).__webglTexture=ce;let fe=Ie.get(D);fe.__hasExternalTextures=!0,fe.__autoAllocateDepthBuffer=ce===void 0,fe.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),fe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,te){let ce=Ie.get(D);ce.__webglFramebuffer=te,ce.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(D,te=0,ce=0){T=D,P=te,C=ce;let fe=!0,se=null,Ue=!1,Ze=!1;if(D){let it=Ie.get(D);if(it.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(W.FRAMEBUFFER,null),fe=!1;else if(it.__webglFramebuffer===void 0)R.setupRenderTarget(D);else if(it.__hasExternalTextures)R.rebindTextures(D,Ie.get(D.texture).__webglTexture,Ie.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let at=D.depthTexture;if(it.__boundDepthTexture!==at){if(at!==null&&Ie.has(at)&&(D.width!==at.image.width||D.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(D)}}let dt=D.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(Ze=!0);let gt=Ie.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(gt[te])?se=gt[te][ce]:se=gt[te],Ue=!0):D.samples>0&&R.useMultisampledRTT(D)===!1?se=Ie.get(D).__webglMultisampledFramebuffer:Array.isArray(gt)?se=gt[ce]:se=gt,b.copy(D.viewport),w.copy(D.scissor),H=D.scissorTest}else b.copy(xe).multiplyScalar(j).floor(),w.copy(re).multiplyScalar(j).floor(),H=X;if(we.bindFramebuffer(W.FRAMEBUFFER,se)&&fe&&we.drawBuffers(D,se),we.viewport(b),we.scissor(w),we.setScissorTest(H),Ue){let it=Ie.get(D.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+te,it.__webglTexture,ce)}else if(Ze){let it=Ie.get(D.texture),dt=te||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,it.__webglTexture,ce||0,dt)}N=-1},this.readRenderTargetPixels=function(D,te,ce,fe,se,Ue,Ze){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=Ie.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ze!==void 0&&(tt=tt[Ze]),tt){we.bindFramebuffer(W.FRAMEBUFFER,tt);try{let it=D.texture,dt=it.format,gt=it.type;if(!ht.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=D.width-fe&&ce>=0&&ce<=D.height-se&&W.readPixels(te,ce,fe,se,qe.convert(dt),qe.convert(gt),Ue)}finally{let it=T!==null?Ie.get(T).__webglFramebuffer:null;we.bindFramebuffer(W.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(D,te,ce,fe,se,Ue,Ze){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=Ie.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ze!==void 0&&(tt=tt[Ze]),tt){let it=D.texture,dt=it.format,gt=it.type;if(!ht.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(te>=0&&te<=D.width-fe&&ce>=0&&ce<=D.height-se){we.bindFramebuffer(W.FRAMEBUFFER,tt);let at=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,at),W.bufferData(W.PIXEL_PACK_BUFFER,Ue.byteLength,W.STREAM_READ),W.readPixels(te,ce,fe,se,qe.convert(dt),qe.convert(gt),0);let Ut=T!==null?Ie.get(T).__webglFramebuffer:null;we.bindFramebuffer(W.FRAMEBUFFER,Ut);let jt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Q0(W,jt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,at),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ue),W.deleteBuffer(at),W.deleteSync(jt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,te=null,ce=0){D.isTexture!==!0&&(ja("WebGLRenderer: copyFramebufferToTexture function signature has changed."),te=arguments[0]||null,D=arguments[1]);let fe=Math.pow(2,-ce),se=Math.floor(D.image.width*fe),Ue=Math.floor(D.image.height*fe),Ze=te!==null?te.x:0,tt=te!==null?te.y:0;R.setTexture2D(D,0),W.copyTexSubImage2D(W.TEXTURE_2D,ce,0,0,Ze,tt,se,Ue),we.unbindTexture()},this.copyTextureToTexture=function(D,te,ce=null,fe=null,se=0){D.isTexture!==!0&&(ja("WebGLRenderer: copyTextureToTexture function signature has changed."),fe=arguments[0]||null,D=arguments[1],te=arguments[2],se=arguments[3]||0,ce=null);let Ue,Ze,tt,it,dt,gt;ce!==null?(Ue=ce.max.x-ce.min.x,Ze=ce.max.y-ce.min.y,tt=ce.min.x,it=ce.min.y):(Ue=D.image.width,Ze=D.image.height,tt=0,it=0),fe!==null?(dt=fe.x,gt=fe.y):(dt=0,gt=0);let at=qe.convert(te.format),Ut=qe.convert(te.type);R.setTexture2D(te,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,te.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,te.unpackAlignment);let jt=W.getParameter(W.UNPACK_ROW_LENGTH),$t=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Wn=W.getParameter(W.UNPACK_SKIP_PIXELS),kt=W.getParameter(W.UNPACK_SKIP_ROWS),Qe=W.getParameter(W.UNPACK_SKIP_IMAGES),yn=D.isCompressedTexture?D.mipmaps[se]:D.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,yn.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,yn.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,tt),W.pixelStorei(W.UNPACK_SKIP_ROWS,it),D.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,se,dt,gt,Ue,Ze,at,Ut,yn.data):D.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,se,dt,gt,yn.width,yn.height,at,yn.data):W.texSubImage2D(W.TEXTURE_2D,se,dt,gt,Ue,Ze,at,Ut,yn),W.pixelStorei(W.UNPACK_ROW_LENGTH,jt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,$t),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Wn),W.pixelStorei(W.UNPACK_SKIP_ROWS,kt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Qe),se===0&&te.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),we.unbindTexture()},this.copyTextureToTexture3D=function(D,te,ce=null,fe=null,se=0){D.isTexture!==!0&&(ja("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ce=arguments[0]||null,fe=arguments[1]||null,D=arguments[2],te=arguments[3],se=arguments[4]||0);let Ue,Ze,tt,it,dt,gt,at,Ut,jt,$t=D.isCompressedTexture?D.mipmaps[se]:D.image;ce!==null?(Ue=ce.max.x-ce.min.x,Ze=ce.max.y-ce.min.y,tt=ce.max.z-ce.min.z,it=ce.min.x,dt=ce.min.y,gt=ce.min.z):(Ue=$t.width,Ze=$t.height,tt=$t.depth,it=0,dt=0,gt=0),fe!==null?(at=fe.x,Ut=fe.y,jt=fe.z):(at=0,Ut=0,jt=0);let Wn=qe.convert(te.format),kt=qe.convert(te.type),Qe;if(te.isData3DTexture)R.setTexture3D(te,0),Qe=W.TEXTURE_3D;else if(te.isDataArrayTexture||te.isCompressedArrayTexture)R.setTexture2DArray(te,0),Qe=W.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,te.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,te.unpackAlignment);let yn=W.getParameter(W.UNPACK_ROW_LENGTH),Ot=W.getParameter(W.UNPACK_IMAGE_HEIGHT),kn=W.getParameter(W.UNPACK_SKIP_PIXELS),dr=W.getParameter(W.UNPACK_SKIP_ROWS),In=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,$t.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,$t.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,it),W.pixelStorei(W.UNPACK_SKIP_ROWS,dt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,gt),D.isDataTexture||D.isData3DTexture?W.texSubImage3D(Qe,se,at,Ut,jt,Ue,Ze,tt,Wn,kt,$t.data):te.isCompressedArrayTexture?W.compressedTexSubImage3D(Qe,se,at,Ut,jt,Ue,Ze,tt,Wn,$t.data):W.texSubImage3D(Qe,se,at,Ut,jt,Ue,Ze,tt,Wn,kt,$t),W.pixelStorei(W.UNPACK_ROW_LENGTH,yn),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ot),W.pixelStorei(W.UNPACK_SKIP_PIXELS,kn),W.pixelStorei(W.UNPACK_SKIP_ROWS,dr),W.pixelStorei(W.UNPACK_SKIP_IMAGES,In),se===0&&te.generateMipmaps&&W.generateMipmap(Qe),we.unbindTexture()},this.initRenderTarget=function(D){Ie.get(D).__webglFramebuffer===void 0&&R.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?R.setTextureCube(D,0):D.isData3DTexture?R.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?R.setTexture2DArray(D,0):R.setTexture2D(D,0),we.unbindTexture()},this.resetState=function(){P=0,C=0,T=null,we.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===dd?"display-p3":"srgb",t.unpackColorSpace=qt.workingColorSpace===xl?"display-p3":"srgb"}};var Qs=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var eo=class extends Pr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new K,cl=new K,Rf=new Kt,Io=new Fo,ka=new Ys,kc=new K,Pf=new K,Bo=class extends Hn{constructor(e=new Un,t=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ll.fromBufferAttribute(t,r-1),cl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ll.distanceTo(cl);e.setAttribute("lineDistance",new dn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(r),ka.radius+=s,e.ray.intersectsSphere(ka)===!1)return;Rf.copy(r).invert(),Io.copy(e.ray).applyMatrix4(Rf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let h=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let x=h,g=v-1;x<g;x+=l){let f=u.getX(x),S=u.getX(x+1),M=Ba(this,e,Io,c,f,S);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(v-1),g=u.getX(h),f=Ba(this,e,Io,c,x,g);f&&t.push(f)}}else{let h=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let x=h,g=v-1;x<g;x+=l){let f=Ba(this,e,Io,c,x,x+1);f&&t.push(f)}if(this.isLineLoop){let x=Ba(this,e,Io,c,v-1,h);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ba(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(ll.fromBufferAttribute(o,r),cl.fromBufferAttribute(o,s),t.distanceSqToSegment(ll,cl,kc,Pf)>i)return;kc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(kc);if(!(c<e.near||c>e.far))return{distance:c,point:Pf.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var If=new K,Lf=new K,Wu=class extends Bo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)If.fromBufferAttribute(t,r),Lf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+If.distanceTo(Lf);e.setAttribute("lineDistance",new dn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zo=class extends li{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ul=class n extends Un{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new K,p=new K,h=[],v=[],x=[],g=[];for(let f=0;f<=i;f++){let S=[],M=f/i,E=0;f===0&&o===0?E=.5/t:f===i&&c===Math.PI&&(E=-.5/t);for(let P=0;P<=t;P++){let C=P/t;d.x=-e*Math.cos(r+C*s)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(r+C*s)*Math.sin(o+M*a),v.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),g.push(C+E,1-M),S.push(l++)}u.push(S)}for(let f=0;f<i;f++)for(let S=0;S<t;S++){let M=u[f][S+1],E=u[f][S],P=u[f+1][S],C=u[f+1][S+1];(f!==0||o>0)&&h.push(M,E,C),(f!==i-1||c<Math.PI)&&h.push(E,P,C)}this.setIndex(h),this.setAttribute("position",new dn(v,3)),this.setAttribute("normal",new dn(x,3)),this.setAttribute("uv",new dn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ir=class extends Pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jf,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dl=class extends Ir{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function za(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Z1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var to=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qu=class extends to{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oh:s=e,a=2*t-i;break;case kh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Oh:o=e,c=2*i-t;break;case kh:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,h=this._weightNext,v=(i-t)/(r-t),x=v*v,g=x*v,f=-p*g+2*p*x-p*v,S=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*v+1,M=(-1-h)*g+(1.5+h)*x+.5*v,E=h*g-h*x;for(let P=0;P!==a;++P)s[P]=f*o[u+P]+S*o[l+P]+M*o[c+P]+E*o[d+P];return s}},Xu=class extends to{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),d=1-u;for(let p=0;p!==a;++p)s[p]=o[l+p]*d+o[c+p]*u;return s}},ju=class extends to{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ii=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=za(t,this.TimeBufferType),this.values=za(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:za(e.times,Array),values:za(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ya:t=this.InterpolantFactoryMethodDiscrete;break;case Au:t=this.InterpolantFactoryMethodLinear;break;case lc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Au;case this.InterpolantFactoryMethodSmooth:return lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Z1(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===lc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,p=d-i,h=d+i;for(let v=0;v!==i;++v){let x=t[d+v];if(x!==t[p+v]||x!==t[h+v]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,p=o*i;for(let h=0;h!==i;++h)t[p+h]=t[d+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Au;var us=class extends Ii{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Ya;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Yu=class extends Ii{};Yu.prototype.ValueTypeName="color";var $u=class extends Ii{};$u.prototype.ValueTypeName="number";var Zu=class extends to{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Rr.slerpFlat(s,0,o,l-a,o,l,c);return s}},hl=class extends Ii{InterpolantFactoryMethodLinear(e){return new Zu(this.times,this.values,this.getValueSize(),e)}};hl.prototype.ValueTypeName="quaternion";hl.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Ii{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Ya;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ju=class extends Ii{};Ju.prototype.ValueTypeName="vector";var Ku=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=l.length;d<p;d+=2){let h=l[d],v=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return v}return null}}},J1=new Ku,Qu=class{constructor(e){this.manager=e!==void 0?e:J1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Qu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vo=class extends Hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fl=class extends Vo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bc=new Kt,Df=new K,Nf=new K,pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ko,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Df.setFromMatrixPosition(e.matrixWorld),t.position.copy(Df),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Uf=new Kt,Lo=new K,zc=new K,ed=class extends pl{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Lo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Lo),zc.copy(i.position),zc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(zc),i.updateMatrixWorld(),r.makeTranslation(-Lo.x,-Lo.y,-Lo.z),Uf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uf)}},ml=class extends Vo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new ed}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},td=class extends pl{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ho=class extends Vo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new td}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fd="\\[\\]\\.:\\/",K1=new RegExp("["+fd+"]","g"),pd="[^"+fd+"]",Q1="[^"+fd.replace("\\.","")+"]",eb=/((?:WC+[\/:])*)/.source.replace("WC",pd),tb=/(WCOD+)?/.source.replace("WCOD",Q1),nb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),ib=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),rb=new RegExp("^"+eb+tb+nb+ib+"$"),sb=["material","materials","bones","map"],nd=class{constructor(e,t,i){let r=i||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},nn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(K1,"")}static parseTrackName(e){let t=rb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);sb.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=nd;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _M=new Float32Array(1);var Ff=new Kt,hs=class{constructor(e,t,i=0,r=1/0){this.ray=new Fo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ff.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ff),this}intersectObject(e,t=!0,i=[]){return id(e,this,i,t),i.sort(Of),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)id(e[r],this,i,t);return i.sort(Of),i}};function Of(n,e){return n.distance-e.distance}function id(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)id(s[o],e,t,!0)}}var Va=new gi,gl=class extends Wu{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Un;s.setIndex(new bn(i,1)),s.setAttribute("position",new bn(r,3)),super(s,new eo({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Va.setFromObject(this.object),Va.isEmpty())return;let t=Va.min,i=Va.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var io=(n,e,t)=>wo(n,e,Object.entries(t)),lr=Math.PI/180,Gi=n=>+n.toFixed(3),ob=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),fs=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function md(){let n=_t("date"),e=Date.parse(_t("fromDay")),t=Date.parse(_t("toDay"));if(_t("period")==="day")return[n];if(_t("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function gd(n,e,t,i){let[r,s,o]=n.local,a=s*s+o*o;if(a<1e-8||n.alt<=0||s<=0)return null;let c=(i*o+Math.sqrt(Math.max(0,i*i*o*o+a*(e*e-i*i))))/a;return[t-r*c,Math.atan2(i-o*c,s*c)/lr]}function ab({m:n,times:e,position:t,mode:i}){let r=Math.max(un("radius"),Math.ceil(n.radius+3)),s=un("margin"),o=[],a=i==="calendar"?[720]:e;for(let d of md())for(let p of a){let h=t(p,Qt(d));for(let v of[-1,1])for(let x=-6;x<=6;x++){let g=gd(h,r,v*(n.cols*n.axial/2),x/6*n.rows*n.pitch/2);g&&o.push(g)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let c=Math.min(354,Math.ceil(o.reduce((d,p)=>Math.max(d,Math.abs(p[1])*2),15)+2*s/r/lr)),l=Array.from({length:41},(d,p)=>{let h=(p/40-.5)*c,v=o.filter(f=>Math.abs(h-f[1])<c/40+8+s/r/lr);v.length||(v=[o.reduce((f,S)=>Math.abs(f[1]-h)<Math.abs(S[1]-h)?f:S)]);let x=v.reduce((f,S)=>Math.min(f,S[0]),1/0)-s,g=v.reduce((f,S)=>Math.max(f,S[0]),-1/0)+s;return[Gi((x+g)/2),Gi(Math.max(n.length*.55,g-x))]}),u=Math.max(...l.map(([d,p])=>2*Math.abs(d)+p));if(u>un("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");He("radius").value=r,He("aperture").value=c;for(let d of["rx","ry","rz","tilt"])He(d).value=0;return["orbit","sella","petal","double"].includes(_t("receiver"))||(He("receiver").value="orbit"),He("envelope").value=JSON.stringify({rows:l,width:u}),o.length+" puntos \xB7 "+md().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function lp({m:n,marks:e,scale:t,titles:i,color:r="#26363a"}){let s=Math.min(400,Math.ceil(Math.max(n.radius*t,n.length*.14*t))),o=14,a=n.planar?n.height/2:n.radius,c=[];for(let{s:f}of e.filter(S=>S.program))for(let S of[-1,1])for(let M of[-1,1]){let E=gd(f,s,S*n.length/2,M*a);E&&Math.abs(E[1])<150&&c.push(E)}if(!c.length)return null;let l=Math.min(300,Math.max(180,Math.ceil(2*Math.max(...c.map(f=>Math.abs(f[1])))+22/s/lr))),u=Math.min(...c.map(f=>f[0]))-o,d=Math.max(...c.map(f=>f[0]))+o,p=Gi(d-u),h=s*l*lr,v={hours:[],frame:[],signature:[]},x=3.6;v.frame.push([[1,1],[p-1,1],[p-1,h-1],[1,h-1],[1,1]]);let g=[];for(let{s:f,label:S,major:M}of e){let E=gd(f,s,0,0);if(!E)continue;let P=Gi((E[1]/l+.5)*h);if(P<9||P>h-9)continue;let C=M?3.4:1.7;v.hours.push([[1,P],[1+C,P]],[[p-1-C,P],[p-1,P]]),M&&S&&g.every(T=>Math.abs(T-P)>x*1.25)&&g.push(P)&&v.signature.push({x:5.4,y:P+x*.35,t:S,f:x},{x:p-5.4,y:P+x*.35,t:S,f:x,a:"end"})}return v.signature.push({x:p/2,y:6,t:i[0],f:x*.86,a:"middle"},{x:p/2,y:h-4,t:i[1],f:x*.86,a:"middle"}),{r:s,arc:l,profile:{rows:[[Gi((u+d)/2),p],[Gi((u+d)/2),p]],width:p},art:{layers:v,w:p,h,stroke:.3,font:x,exclusion:0,color:r}}}function vd(n,{position:e}){let t=n.width,i=n.height,r=_t("date").slice(0,4),s=_t("date"),o={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},a=(x,g,f)=>o.signature.push({x,y:g,t:f}),c=(x,g)=>{g.length>1&&o[x].push(g)};function l(x,g){let f=e(x,Qt(g));if(f.alt<=0)return null;let S=n.trace(new K,new K(...f.world).negate());return S?.face.materialIndex===0?[Gi(S.uv.x*t),Gi((1-S.uv.y)*i)]:null}function u(x,g){let f=[];for(let S of g)(!S||f.length&&Math.abs(f.at(-1)[1]-S[1])>i*.55)&&(c(x,f),f=[]),S&&f.push(S);c(x,f)}let d=Math.max(1,un("spacing"));if(_t("grid")==="polar"){for(let x=0;x<360;x+=30)c("grid",[[t/2,i/2],[t/2+Math.min(t,i)*.47*Math.cos(x*lr),i/2+Math.min(t,i)*.47*Math.sin(x*lr)]]);for(let x=d;x<Math.min(t,i)/2;x+=d)c("grid",Array.from({length:73},(g,f)=>[t/2+x*Math.cos(f*5*lr),i/2+x*Math.sin(f*5*lr)]))}else if(_t("grid")!=="off"){for(let x=d;x<t;x+=d)c("grid",[[x,0],[x,i]]);for(let x=d;x<i;x+=d)c("grid",[[0,x],[t,x]])}let p=Array.from({length:12},(x,g)=>r+"-"+String(g+1).padStart(2,"0")+"-21"),h=[r+"-12-21",r+"-03-20",r+"-06-21"];if(_t("lines")!=="off"){for(let x of _t("lines")==="monthly"?p:[s,...h])u("tracks",Array.from({length:73},(g,f)=>l(360+f*10,x)));for(let x=360;x<=1080;x+=Math.max(1,un("hourStep")))u("hours",Array.from({length:13},(g,f)=>l(x,new Date(Date.UTC(+r,5,21+f*15)).toISOString().slice(0,10)))),x%60===0&&_t("lines")==="monthly"&&u("analemmas",[...p,p[0]].map(g=>{let f=yo(g,x,un("lon"),_t("zone")).match(/(\d\d):(\d\d)/);if(!f)return null;let S=60*+f[1]+ +f[2]-x;return S-=1440*Math.round(S/1440),l(x-S,g)}))}if(_t("border")!=="off")for(let x of _t("border")==="two"?[.6,1.2]:[.6])c("frame",[[x,x],[t-x,x],[t-x,i-x],[x,i-x],[x,x]]);let v=n.o.kind==="screen"&&_t("marks")?JSON.parse(_t("marks")):null;return v&&(o.hours.push(...v.layers.hours),o.signature.push(...v.layers.signature),_t("border")==="off"&&o.frame.push(...v.layers.frame)),_t("importArt")&&(o.external=JSON.parse(_t("importArt")).map(x=>x.map(([g,f])=>[g*t,f*i]))),_t("legendText")&&!v&&a(un("tx"),un("ty"),_t("legendText")),_t("coords")==="yes"&&a(2,i-2,_t("lat")+"\xB0  "+_t("lon")+"\xB0  "+_t("elev")+" m"),{layers:o,w:t,h:i,stroke:un("stroke"),font:un("letterSize"),exclusion:un("reserve"),color:v&&_t("inkColor")==="#885627"?v.color:_t("inkColor")}}function qo(n,e,t){let{w:i,h:r,layers:s,color:o,font:a,stroke:c,exclusion:l}=n;if(!/^#[a-f0-9]{6}$/i.test(o)||![i,r,c,a,l].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-l)/2+" 0h"+l+"v"+r+"h-"+l+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-l)/2,0,l,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=c,e.font=a+"px Georgia");for(let[d,p]of Object.entries(s))if(!(!/^[a-z]+$/.test(d)||t&&t!==d)){u+='<g id="'+d+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+c+'" fill="none">';for(let h of p){if(h.t!=null){if(![h.x,h.y].every(Number.isFinite))continue;let x=Number.isFinite(h.f)?h.f:a,g=["middle","end"].includes(h.a)?h.a:"start";e&&(e.font=x+"px Georgia",e.textAlign=g==="middle"?"center":g,e.fillText(h.t,h.x,h.y)),u+='<text x="'+h.x+'" y="'+h.y+'" font-size="'+x+'" text-anchor="'+g+'" font-family="Georgia" stroke="none" fill="'+o+'">'+ob(h.t)+"</text>";continue}let v="M"+h.map(x=>x.map(Gi).join(" ")).join("L");e&&e.stroke(new Path2D(v)),u+='<path d="'+v+'"/>'}u+="</g>"}return e&&e.restore(),fs(i,r,u)}function cp(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))He("receiver").add(new Option(e,n));He("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art"><input type="hidden" id="marks">'+io("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+fi("margin","Margen \xB7 mm",3,0,25)+fi("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),He("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+io("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+io("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+io("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+io("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+io("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+fi("spacing","Paso \xB7 mm",5,1,50)+fi("stroke","Trazo \xB7 mm",.12,.02,1)+fi("letterSize","Texto \xB7 mm",2,.5,8)+fi("reserve","Franja libre \xB7 mm",0,0,100)+fi("tx","X \xB7 mm",2,0,600)+fi("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function up(n,e,t,i){He("emptyLines").onclick=()=>{He("importArt").value="",He("applyArt").click()},He("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),c=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!c||c.length!==4||!c.every(Number.isFinite)||c[2]<=0||c[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let l=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let d=u.localName==="line"?["x1","y1","x2","y2"].map(p=>u.getAttribute(p)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!d||/[^0-9ML., +\s-]/.test(d))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let p of d.split("M").filter(Boolean)){let h=p.trim().split(/[ ,L\s]+/).map(Number);if(h.length<4||h.length%2||!h.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");l.push(Array.from({length:h.length/2},(v,x)=>[(h[2*x]-c[0])/c[2],(h[2*x+1]-c[1])/c[3]]))}}if(!l.length)throw Error("No hay trayectorias lineales.");He("importArt").value=JSON.stringify(l),He("applyArt").click()}catch(o){He("artInfo").textContent=o.message}finally{s.target.value=""}},He("adapt").onclick=async()=>{let s=He("adaptInfo");try{let o=ab(n());He("art").value="",e(!1);let{m:a,viewer:c,times:l,position:u,mode:d}=n(),p=c.receiver,h=d==="calendar"?[720]:l,v=md(),x=He("cover"),g=x.getContext("2d");x.hidden=!1,g.clearRect(0,0,480,180);let f=0,S=0;for(let[M,E]of v.entries()){if(c.receiver!==p)return;for(let[P,C]of h.entries()){let T=i(p,a,u(C,Qt(E)));g.fillStyle=T.open?T.hits===T.open?"#479f83":T.hits?"#d19a41":"#c55043":"#566465",g.fillRect(480*P/h.length,180*M/v.length,480/h.length-1,180/v.length-1),f+=T.open,S+=T.hits}s.textContent=o+" "+S+"/"+f+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=n().viewer.receiver;if(!s){He("artInfo").textContent="Activa primero un receptor.";return}return vd(s,n())}He("applyArt").onclick=()=>{let s=r();s&&(He("art").value=JSON.stringify(s),e(!1),He("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},He("clearArt").onclick=()=>{He("art").value="",e(!1)},He("svgArt").onclick=()=>{let s=r();s&&t("svg",qo(s),"inscripciones")}}function dp(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,o=t.H+i.radius+55,a=t.foot+15,c=i.radius+25,l=Gi,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',d=(B,I,F,j)=>u+='<rect x="'+B+'" y="'+I+'" width="'+F+'" height="'+j+'"/>';d(a+t.B,c-i.radius*.58,i.length,i.radius),d(a-5,c+18,10,r),d(a-t.foot,c+t.H,2*t.foot,7),d(a-6,c-6,12,24),d(a+4,c-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+c+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(c+t.H+12)+"M6 "+c+"H"+(s-6)+'"/></g>';let p=(B,I,F)=>'<text x="'+B+'" y="'+I+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+F+"</text>";u+=p(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+p(a+t.B,c-i.radius*.58-3,"L "+l(i.length)+" \xD7 R "+i.radius)+p(a+8,c+18,"Eje \xD84 \xB7 Z")+p(a+8,c+20+r/2,"\xD810 \xD7 "+r)+p(a-t.foot,c+t.H+13,"\xD8"+l(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let h={"planos/alzado.svg":fs(s,o,u)};if(!n)return h;h["receptor/completo.svg"]=qo(e);for(let B of Object.keys(e.layers))h["receptor/"+B+".svg"]=qo(e,null,B);let{o:v,width:x,height:g}=n,f=["screen","orbit","petal","double"].includes(v.kind),S=Array.from({length:121},(B,I)=>f?n.section(I/120):[0,x]),M=Math.min(...S.map(([B,I])=>B-I/2)),E=Math.max(...S.map(([B,I])=>B+I/2));function P([B,I]){let[F,j]=f?n.section(Math.max(0,Math.min(1,I/g))):[0,x];return[l(F-M+(B/x-.5)*j),l(I)]}let C=[...S.map((B,I)=>P([0,g*I/120])),...S.map((B,I)=>P([x,g*I/120])).reverse()],T=["sphere","sella","spiral"].includes(v.kind),N=T?"receptor/mapa-uv":"receptor/desarrollo-interior";C.push(C[0]);let k=[[T?"UV":"CUT",C]];for(let[B,I]of Object.entries(e.layers))for(let F of I)if(Array.isArray(F)){let j=[];for(let Z=1;Z<F.length;Z++){let[ve,xe]=F[Z-1],[re,X]=F[Z],J=Math.min(240,Math.max(1,Math.ceil(Math.hypot(re-ve,X-xe))));for(let G=0;G<=J;G++){let ee=[ve+(re-ve)*G/J,xe+(X-xe)*G/J];e.exclusion>0&&Math.abs(ee[0]-x/2)<e.exclusion/2?(j.length>1&&k.push([B,j]),j=[]):j.push(P(ee))}}j.length>1&&k.push([B,j])}let b=k.map(([B,I])=>'<polyline data-layer="'+B+'" stroke="'+(B==="CUT"?"#d02824":"#175791")+'" points="'+I.map(F=>F.join(",")).join(" ")+'"/>'),w=B=>fs(l(E-M),l(g),'<g fill="none" stroke-width="'+e.stroke+'">'+B+"</g>");h[N+".svg"]=w(b.join("")),h[N+"-contorno.svg"]=w(b[0]);let H=["0","SECTION","2","ENTITIES"];for(let[B,I]of k)for(let F=1;F<I.length;F++){let[j,Z]=I[F-1],[ve,xe]=I[F];(j!==ve||Z!==xe)&&H.push(0,"LINE",8,B,10,l(j),20,l(g-Z),30,0,11,l(ve),21,l(g-xe),31,0)}h[N+".dxf"]=H.concat(0,"ENDSEC",0,"EOF","").join(`
`);let O=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let B=0;B<=12;B++){let I=0;for(let j=0;j<80;j++)I+=n.point(j/80,B/12).distanceTo(n.point((j+1)/80,B/12));let F=S[B*10][1];O.push([l(B/12),l(F),l(I),l(I-F)].join(";"))}return h["receptor/deformacion.csv"]=O.join(`
`),h}var hp={magic:"0.20.0",dial:"0.10.0",digital:"0.12.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.10.1",engine:"0.7.0",custom:"0.8.0",planar:"0.13.0",shadow:"0.5.1"};var ro=n=>!["off","flat","cylinder"].includes(n),xd=(n,e,t=1)=>n.map((i,r)=>i+e[r]*t),fp=(n,e,t)=>n+(e-n)*t,mp=(n,e,t)=>Math.max(e,Math.min(t,n)),yd=n=>Math.sqrt(mp(n,30,260)/60),gp=(n,e)=>({rim:Math.max(0,e.width/2-n.length/2),clear:3.4*yd(e.o.r)+2.5});function vp(n,e){let{rim:t,clear:i}=gp(n,e),r=yd(e.o.r);return t+i+1.5+2.2*r+3.4*r+13.5}function pp(n,e){let t=r=>n[mp(r,0,n.length-1)],i=[];for(let r=0;r<n.length-1;r++)for(let s=0;s<e;s++){let o=s/e,[a,c,l,u]=[t(r-1),t(r),t(r+1),t(r+2)];i.push(c.map((d,p)=>.5*(2*c[p]+(l[p]-a[p])*o+(2*a[p]-5*c[p]+4*l[p]-u[p])*o*o+(3*c[p]-a[p]-3*l[p]+u[p])*o**3)))}return[...i,n.at(-1)]}function xp({lib:n,m:e,s:t,kit:i,rec:r}){let s=n.Manifold,o=[],a=P=>(o.push(P),P),c={mounts:[],error:"",parts:[]},{r:l,thick:u,arc:d}=r.o,p=r.width,h=r.height,v=yd(l),{rim:x,clear:g}=gp(e,r),f=(P,C,T)=>t.inverse(r.point(P/p,.5+C/h,T).toArray()),S=(P,C)=>{let T=k=>a(new s(new n.Mesh({numProp:3,vertProperties:new Float32Array(P.flat()),triVerts:new Uint32Array(k.flat())}))),N=T(C);if(N.status()!=="NoError"||Math.abs(N.volume())<1)throw Error("Geometr\xEDa del soporte no v\xE1lida");return N.volume()<0?T(C.map(k=>[k[0],k[2],k[1]])):N},M=P=>{let C=a(s.sphere(1,28)),T=P.map(([N,k,b,w])=>a(a(C.scale(w)).translate([N,k,b])));return a(s.union(T.slice(1).map((N,k)=>a(s.hull([T[k],N])))))};function E(P){let C=Math.max(24,Math.ceil(d/3)),T=12,N=(C+1)*(T+1),k=[],b=[];for(let O of[-P,u])for(let B=0;B<=C;B++)for(let I=0;I<=T;I++)k.push(t.inverse(r.point(I/T,B/C,O).toArray()));let w=(O,B,I)=>O*N+B*(T+1)+I,H=(O,B,I,F)=>b.push([O,B,I],[O,I,F]);for(let O=0;O<C;O++){for(let B=0;B<T;B++)H(w(0,O,B),w(0,O+1,B),w(0,O+1,B+1),w(0,O,B+1)),H(w(1,O,B),w(1,O,B+1),w(1,O+1,B+1),w(1,O+1,B));H(w(0,O,0),w(1,O,0),w(1,O+1,0),w(0,O+1,0)),H(w(0,O,T),w(0,O+1,T),w(1,O+1,T),w(1,O,T))}for(let O=0;O<T;O++)H(w(0,0,O),w(0,0,O+1),w(1,0,O+1),w(1,0,O)),H(w(0,C,O),w(1,C,O),w(1,C,O+1),w(0,C,O+1));return S(k,b)}try{let P=S(r.mesh.vertices.map(Z=>t.inverse(Z)),r.mesh.faces),C=S(i.parts[0].mesh.vertices.map(Z=>t.inverse(xd(Z,i.center,-1))),i.parts[0].mesh.faces),T=f(-g*.55,0,u+2.6*v),N=[-(e.length/2+x+g+1.5),-i.y-3.2],k=T[1]-N[1],b=pp([[N[0]+1,N[1]+1,0,3.7],[N[0],N[1]-4,0,4.2],[N[0]-2.2*v,N[1]+k*.42,fp(0,T[2],.42),3.2*v],[N[0]-1.2*v,N[1]+k*.78,fp(0,T[2],.78),3.5*v],[...T,4.4*v],[...f(p*.16,0,u+2*v),4.5*v]],9),w=Math.min(h*.43,l*1.35),H=Z=>pp([[p*.05,0,3.9*v],[p*.3,Z*w*.07,3.6*v],[p*.47,Z*w*.3,3.2*v],[p*.52,Z*w*.65,2.6*v],[p*.5,Z*w,1.9*v]],7).map(([ve,xe,re])=>[...f(ve,xe,u+re*.35),re]),B=a(s.difference([a(s.union([M(b),M(H(-1)),M(H(1))])),E(Math.min(12,l*.3)),P,C])).decompose().map(a).sort((Z,ve)=>ve.volume()-Z.volume())[0];if(!B||B.status()!=="NoError")throw Error("No se pudo cerrar el soporte");let I=B.getMesh(),F=[],j=[];for(let Z=0;Z<I.vertProperties.length;Z+=I.numProp)F.push(xd(t.forward(Array.from(I.vertProperties.slice(Z,Z+3))),i.center));for(let Z=0;Z<I.triVerts.length;Z+=3)j.push(Array.from(I.triVerts.slice(Z,Z+3)));c.mounts=[-1,1].map(Z=>xd(t.forward(f(p*.5,Z*w*.9,u)),i.center)),c.parts.push({name:"16-soporte",material:"Cer\xE1mica",dir:t.forward([0,-1,0]),volume:+B.volume().toFixed(3),mesh:{vertices:F,faces:j},smooth:!0,note:"Una pieza, con asiento a medida en el portacartucho y en la espalda de la pantalla. Se pega con epoxi. Medidas ya cocidas: para porcelana, ampl\xEDa el molde seg\xFAn la contracci\xF3n de tu pasta. Tambi\xE9n vale en resina con esmalte en fr\xEDo"})}catch(P){c.error=P.message}finally{o.reverse().forEach(P=>P.delete())}return c}function yp(n){let e=new TextEncoder,t=[],i=[],r=(...a)=>{let c=new Uint8Array(a.reduce((d,p)=>d+(Array.isArray(p)?4:2),0)),l=new DataView(c.buffer),u=0;for(let d of a)Array.isArray(d)?(l.setUint32(u,d[0],!0),u+=4):(l.setUint16(u,d,!0),u+=2);return c},s=0,o=0;for(let[a,c]of Object.entries(n)){let l=e.encode(a),u=typeof c=="string"?e.encode(c):new Uint8Array(c),d=-1;for(let x of u){d^=x;for(let g=0;g<8;g++)d=d>>>1^(d&1?3988292384:0)}let p=[20,2048,0,0,33,[~d],[u.length],[u.length],l.length,0],h=r([67324752],...p),v=r([33639248],20,...p,0,0,0,[0],[s]);t.push(h,l,u),i.push(v,l),s+=h.length+l.length+u.length,o+=v.length+l.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[o],[s],0)],{type:"application/zip"})}var Ht=n=>+n.toFixed(3),vi=Math.PI/180;function xi(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function _d(n,e,t,i,r,s=0,o=!0,a=0,c=0){let l=n.Manifold,u=[],d=b=>(u.push(b),b),p=(b,w,H,O)=>d(b.translate([w,H,O])),h=(b,w,H,O,B,I)=>p(d(l.cube([O,B,I],!0)),b,w,H),v=(b,w,H=0,O=0,B=0,I=2,F=72)=>{let j=d(l.cylinder(w,b,b,F,!0));return I!==2&&(j=d(j.rotate(I===0?[0,90,0]:[-90,0,0]))),p(j,H,O,B)},x=(...b)=>d(l.difference(b)),g=(...b)=>d(l.union(b)),f=e.radius,S=e.length,M=19+f*.67+(e.reach||0),E=i+18,P=Math.max(32,f*1.54+6)+c,C=Math.min(3.2,f*.185),T=[],N=[];function k(b,w,H,O,B,I=!1){if(H.status()!=="NoError"||H.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+b);let F=I?d(H.rotate([0,0,r])):H,j=F.getMesh(),Z={vertices:xi(j.vertProperties),faces:xi(j.triVerts)};return T.push({name:b,material:w,mesh:Z,note:O,dir:B,volume:Ht(F.volume())}),H}try{let j=function(R,A,Q,de,_e){let ge=Math.max(8,Math.ceil(Q/vi)),De=[];for(let[ke,st]of[[R,1],[A,-1]])for(let Se=0;Se<=ge;Se++){let Ge=st*Q*(2*Se/ge-1);De.push([ke*Math.sin(Ge),ke*Math.cos(Ge)-e.bend])}let Fe=d(new n.CrossSection([De]));return p(d(d(Fe.extrude(_e-de)).rotate([0,90,0])),de,H,0)},Z=function(R,A){let{inner:Q,outer:de,angle:_e}=w,ge=Math.min(t,.1);return x(j(Q,de,_e,R,A),j(Math.max(.1,Q-9),de+9,e.edge-I/e.bend,M+I,M+S-I),...[0,e.separation].map(De=>j(e.bend+De-ge,e.bend+De+e.thickness+ge,e.edge+t/e.bend,M-t,M+S+t)))},ve=function(R,A){if(w)return Z(R,A);let Q=(R+A)/2,de=A-R;return x(h(Q,H+b/2,0,de,b+2*B,2*(f+t+O)),h(M+S/2,H+b/2,0,S-2*I,b+20,2*(f-I)),...F())},xe=function(R,A){let Q=R+A*(C-2)/2,de=x(v(f+t+1,C+2,Q,H,0,0),h(Q,H-f-2,0,C+4,2*f+2,2*f+8)),_e=v(f+t,C+1,R+A*(C+1)/2,H,0,0);return x(de,_e,h(R+A*(C+1)/2,H-f,0,C+1,2*f,2*f+6))},b=e.planar?e.separation+e.thickness:0,w=e.curved?fh(e,t,Ms):null,H=w?-(w.lo+w.hi)/2:e.planar?-b/2:-f*.42,{wall:O,cover:B,lip:I}=Ms,F=()=>[0,e.separation].map(R=>h(M+S/2,H+R+e.thickness/2,0,S+2*t,e.thickness+2*Math.min(t,.1),2*(f+t))),re=d(l.hull([h(14,0,0,1,6,9),w?j(w.inner,w.outer,w.angle*.7,M-2.4,M-1.3):e.planar?h(M-2,0,0,1.3,b+2*B,f*1.35):h(M-1.6,0,0,1.3,Math.max(3,f*.65),f*1.35)])),X=x(g(v(5.8,11.8),h(8,0,0,13,6,9),re,e.planar?ve(M-2.4,M+S-1.4):xe(M,1)),v(3.025,14)),J=e.planar?null:p(d(d(l.sphere(f,64)).scale([.68,1,1])),M+S+1,H,0),G=e.planar?null:d(l.intersection([J,h(M+S+1+f/2,H+f/2,0,f,f,2*f+2)])),ee=e.planar?ve(M+S-1.4,M+S+2.4):g(xe(M+S,-1),G);k("01-portacartucho","Aluminio",X,(e.planar?(w?"Marco curvo de radio interior "+Ht(e.bend)+" mm con dos ranuras de ":"Marco con dos ranuras de ")+Ht(e.thickness+2*Math.min(t,.1))+" mm":"Cajera R"+Ht(f+t)+" \xB7 fondo 2")+" \xB7 alojamiento \xD86,05",[-1,0,0],!0),k(e.planar?"02-cierre":"02-nariz","Resina opaca",ee,e.planar?"Testero del marco. Se pega cuando las dos l\xE1minas est\xE1n dentro":"Cajera R"+Ht(f+t)+" \xB7 fondo 2 \xB7 labio "+Ht(C),[2,0,0],!0);let ae=x(g(h(-9,-15.9,0,9,4.2,12),h(-13,-7,0,5,17,12),v(4,27,-24.5,0,0,0),...[-1,1].map(R=>g(h(0,-7,R*7.8,12,14,3.6),v(6,3.6,0,0,R*7.8))),h(0,-15.9,0,12,4.2,19.2)),v(2.15,24),v(1.05,12,-27,0,0,2),v(1.05,12,-27,0,0,1));k("03-horquilla","Aluminio",ae,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let ue=x(v(3,11.7),v(2.05,14));k("04-casquillo","Bronce",ue,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let ye=(R,A,Q,de)=>p(d(d(l.cylinder(Q,R,A,96,!0)).rotate([-90,0,0])),0,de+Q/2,0),Te=P*.88,Ce=i-12,Ve=g(ye(Te,Te,3,-E),ye(Te,Te*.95,Ce*.49,-E+2),ye(Te*.95,10,Ce*.51+1,-E+2+Ce*.49),ye(10,8,7,-27.5),v(6,4,0,-20,0,1)),$e=x(ye(Te-3,6,Ce,-E-.1),v(6,i+1,0,-E+i/2,0,1)),W=x(Ve,$e,v(1.65,14,0,-24,0,1),v(1.65,14,0,-E+6,0,1));k("05-pedestal","Aluminio",W,"Campana \xD8"+Ht(2*Te)+" \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let xt=x(g(v(P,5,0,-E-4.5,0,1),ye(P,P-2,2,-E-2)),v(2.2,10,0,-E-3,0,1),v(4,5,0,-E-5.3,0,1));k("06-base","Lat\xF3n",xt,"\xD8"+Ht(2*P)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),k("07-apoyo","Elast\xF3mero",x(v(P-1,1,0,-E-7.5,0,1),v(5,3,0,-E-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let pt=x(v(13,.8,0,0,-10),v(2.25,2,0,0,-10));k("08-limbo","Lat\xF3n",pt,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),k("09-eje","Acero",g(v(2,25,0,0,2.1),v(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),k("10-tuerca","Acero",x(v(4.04,3.2,0,0,11.2,2,6),v(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let ht=(R,A,Q)=>g(v(3.5,Q,0,R+A*Q/2,0,1),v(1.63,12.1,0,R-A*5.95,0,1));k("11-fijacion-superior","Acero",v(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),k("12-fijacion-inferior","Acero",ht(-E-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let we=d(v(4.075,65,0,0,0,0).rotate([0,0,s])),We=(R,A)=>d(d(v(R,A).rotate([a,0,0])).rotate([0,0,s])),Ie=x(g(d(v(9,18,0,0,0,0).rotate([0,0,s])),v(5,15,0,-10.5,0,1)),we,We(1.1,28),v(1.65,10,0,-14,0,1));k("14-cojinete-polar","Bronce",Ie,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),k("15-pasador","Acero",We(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Ht(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let R of o?[...new Set([...Array.from({length:61},(A,Q)=>Q-30),r])]:[]){let A=d(X.rotate([0,0,R])),Q=d(l.intersection([A,ae])).volume();N.push([R,Ht(Q)])}return{parts:T,tests:N,B:M,H:E,y:H,angle:r,foot:P,gap:t}}finally{u.reverse().forEach(b=>b.delete())}}function Mp(n){let[e,t,i]=n.forward([1,0,0]),r=Math.asin(Math.max(-1,Math.min(1,t)))/vi,s=Math.atan2(-i,e)/vi,o=d=>{let p=Math.cos(s*vi),h=Math.sin(s*vi);return[d[0]*p-d[2]*h,d[1],d[0]*h+d[2]*p]},[a,c,l]=o(n.forward([0,1,0])),u=-a*Math.sin(r*vi)+c*Math.cos(r*vi);return{lat:Ht(r),turn:s,index:Ht(Math.atan2(l,u)/vi)}}function wp(n,e,t,i,r,s=0){let o=i.forward([-27,0,0]),a=o.map(l=>-l),c=(l,u)=>l.map((d,p)=>d+u[p]);n.center=c(t.forward([n.B+e.length/2,n.y,0]),a);for(let l of n.parts){let u=parseInt(l.name),d=u<=2?t.forward:[3,4,8,9,10].includes(u)?i.forward:null;if((u===14||u===15)&&s){let p=Math.cos(s*vi),h=Math.sin(s*vi);l.mesh.vertices=l.mesh.vertices.map(([v,x,g])=>[v*p+g*h,x,-v*h+g*p])}d&&(l.mesh.vertices=l.mesh.vertices.map(p=>c(d(p),a)),l.dir=d(l.dir))}return n.lat=r,n}function _l(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function Sp(n,e,t,i,r,s,o){let a=i&&ro(i.o.kind);e.reach=a?Math.max(0,vp(e,i)-19-e.radius*.67):0;let c=0,l=0,u=s(0,0),d=()=>({name:"13-receptor",material:i.o.material,mesh:{vertices:i.mesh.vertices.map(v=>v.map((x,g)=>x+u.center[g])),faces:i.mesh.faces}});if(a){let v=12-(u.center[1]+u.H+8+i.minY);v>0&&(u=s(c=Math.ceil(v),0));let x=()=>Ep(n,[...u.parts.filter(g=>/^(05|06|07|14)-/.test(g.name)),d()]).some(g=>g.includes("13-receptor"));for(let g=0;g<10&&x();g++)u=s(c+=15,l)}let p=()=>{if(i&&o)try{cb(n,e,t,u,i)}catch(v){u.mountError=v.message}};p();let h={name:"00",material:"Resina opaca",mesh:{vertices:xi(r.points).map(v=>t.forward(v).map((x,g)=>x+u.center[g])),faces:xi(r.indices)}};for(let v=0;v<16;v++){let{weight:x,X:g,Z:f}=Ap([h,...u.parts,...a?[d()]:[]]),S=u.foot-1-Math.hypot(g,f)/x;if(S>=10)break;u=s(c,l+=Math.ceil((13-S)/2.4)),p()}return u}function cb(n,e,t,i,r){if(!ro(r.o.kind))return ub(n,i,r);let s=xp({lib:n,m:e,s:t,kit:i,rec:r});i.parts.push(...s.parts),i.mounts=[],i.arms=s.mounts,i.mountError=s.error}function ub(n,e,t){let i=n.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(_l(n,t.mesh)),c=s(a.translate(e.center));if(c.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let l=[.22,.78,.5,.38,.62].flatMap(p=>Array.from({length:15},(h,v)=>t.point(p,.15+.05*v,t.o.thick).toArray().map((x,g)=>x+e.center[g]))).sort((p,h)=>p[1]-h[1]),u=[],d=0;for(let[p,h,v]of l){if(h-o<12||Math.hypot(p,v)<e.foot+8||u.some(T=>Math.hypot(T[0]-p,T[1]-v)<18))continue;if(++d>24)break;let x=(T,N,k)=>s(s(i.cylinder(N,T,T,32)).rotate([-90,0,0])).translate([p,k,v]),g=s(x(2.5,h-o+10,o)),f=s(x(7,3,o)),S=s(x(1.25,10,o-1)),P=s(i.difference([s(i.union([g,f])),S,c])).decompose().map(s).find(T=>T.boundingBox().min[1]<o+.01);if(!P||P.boundingBox().max[1]>h+9.99)continue;let C=P.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:P.volume(),mesh:{vertices:xi(C.vertProperties),faces:xi(C.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Ht(p)+" Z "+Ht(v)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([p,v]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function Ep(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=_l(n,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let c=0;c<t.length-1;c++){let l=t[c],u=l.boundingBox();if(o.some((p,h)=>p>=u.max[h]-1e-5||a[h]<=u.min[h]+1e-5))continue;let d=n.Manifold.intersection([s,l]);try{if(d.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let p=d.volume();p>1e-4&&i.push([e[c].name,r.name,p.toFixed(5)].join(";"))}finally{d.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function _p(n,e,t,i){let r=(c,l)=>[Ht(13+l*Math.sin(c*vi)),Ht(13-l*Math.cos(c*vi))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',o="";function a(c,l,u){let[d,p]=r(c,12-l),[h,v]=r(c,12);if(s+='<path d="M'+d+" "+p+"L"+h+" "+v+'"/>',u!=null){let[x,g]=r(c,9.3);o+='<text x="'+x+'" y="'+g+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(n==="calendar")for(let c=1;c<=12;c++){let l=Qt(_t("date").slice(0,4)+"-"+String(c).padStart(2,"0")+"-21"),u=t==="digital"?jr(l,Math.min(330,i)):l,d=r(u,12),p=c<7?1.8:24.2,h=5+(c-1)%6*3;s+='<path d="M'+d.join(" ")+"L"+p+" "+h+'"/>',o+='<text x="'+(p-1)+'" y="'+h+'">'+c+"</text>"}else if(n==="vernier")for(let c=0;c<=10;c++)a(c*.9,c%5?1:2,c%5?null:c);else for(let c=-90;c<=90;c+=e)a(c,c%10===0?2:c%5===0?1.4:.75,c%10?null:c);return fs(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+o+"</g>")}function bp({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let d=0;d<=e.cols-i;d++){let p=e.columns.slice(d,d+i).reduce((h,v)=>h+v.cuts.length,0);p>s&&(s=p,r=d)}let o=(e.columns[r].x+e.columns[r+i-1].x)/2,a=_l(n,{vertices:xi(t.points),faces:xi(t.indices)}),c=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),l=c.translate([o,0,0]),u=n.Manifold.intersection([a,l]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let d=u.getMesh();return{first:r+1,count:i,mesh:{vertices:xi(d.vertProperties).map(([p,h,v])=>[p-o,-v,h]),faces:xi(d.triVerts)}}}finally{for(let d of[u,l,c,a])d.delete()}}var db={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Resina blanca":1.24,"Negro de proyecci\xF3n":1.24,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2};function Ap(n){let e=0,t=0,i=0,r=[];for(let{name:s,material:o,mesh:{vertices:a,faces:c}}of n){let l=0,u=0,d=0;for(let[g,f,S]of c){let[M,E,P]=a[g],[C,T,N]=a[f],[k,b,w]=a[S],H=M*(T*w-N*b)-E*(C*w-N*k)+P*(C*b-T*k);l+=H,u+=H*(M+C+k),d+=H*(P+N+w)}if(Math.abs(l)<1e-8)throw Error("Volumen nulo \xB7 "+s);let p=db[o]||1,h=p*Math.abs(l)/6e3,v=u/(4*l),x=d/(4*l);r.push([s,p,Ht(h),Ht(v),Ht(x)].join(";")),e+=h,t+=h*v,i+=h*x}return{weight:e,X:t,Z:i,rows:r}}function Tp(){He("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),He("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function Cp(n,e){let t;function i(){let{m:s,mesh:o,lib:a,valid:c,viewer:l}=n();if(!c)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...l.kit,parts:[...l.kit.parts]};u.tests=_d(a,s,u.gap,u.H-18,-un("trim"),un("lat")).tests;let d={vertices:xi(o.points).map(([P,C,T])=>n().sun.forward([P,C,T]).map((N,k)=>N+u.center[k])),faces:xi(o.indices)};u.parts.unshift({name:s.planar?"00-laminas":"00-matriz",mesh:d,volume:o.volume,material:_t("process")==="filament"?"Filamento opaco":_t("process")==="own"?"Material personalizado":"Resina opaca",note:s.planar?"Dos l\xE1minas de "+s.thickness+" mm. Corta los SVG de l\xE1minas y desliza cada una en su ranura"+(s.curved?". Se curvan al entrar":""):"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],l.receiver&&t.push({name:"13-receptor",mesh:{vertices:l.receiver.mesh.vertices.map(P=>P.map((C,T)=>C+u.center[T])),faces:l.receiver.mesh.faces},material:_t("surface"),note:"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=Ep(a,t);let p=u.tests.some(P=>P[1]>1e-4),h=s.axial-s.slot,v=d.vertices.reduce((P,C)=>Math.min(P,C[1]),1/0)+u.H+8;He("measures").textContent="Barrido terminal / horquilla \xB7 "+(p?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Ht(h)+" mm"+(h<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Ht(v)+" mm"+(v<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let{weight:x,X:g,Z:f,rows:S}=Ap(t);u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm",...S];let M=u.foot-1-Math.hypot(g,f)/x;u.balance="Masa estimada "+Ht(x)+" g \xB7 margen est\xE1tico "+Ht(M)+" mm sobre el apoyo. "+(M<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",He("measures").textContent+=" "+u.balance+(l.receiver?(u.arms?u.arms.length?" \xB7 Soporte de la pantalla en una pieza. ":" \xB7 Sin soporte para la pantalla. ":" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. ")+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let E=He("parts");E.replaceChildren();for(let P of t){let C=document.createElement("button");C.textContent=P.name+" \xB7 STL",C.onclick=()=>e("stl",Ei(P.mesh),P.name);let T=document.createElement("p");T.textContent=P.note,E.append(C,T)}return u}function r(s){try{s()}catch(o){He("measures").textContent=o.message,console.error(o)}}return He("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let o=bp(s);e("stl",Ei(o.mesh),"probeta-"+o.first+"-"+(o.first+o.count-1))}),He("inspect").onclick=()=>r(i),He("collection").onchange=()=>{let[s,o,a,c]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][He("collection").selectedIndex];He("finish").value=s,He("surface").value=o,He("sheen").value=a,He("inkColor").value=c},He("scale").onclick=()=>e("svg",_p("angular",un("tick")),"limbo"),He("exportKit").onclick=()=>{He("files").close(),He("machine").open=!0,He("machine").scrollIntoView(),He("package").click()},He("package").onclick=()=>r(()=>{let s=i(),o=n(),a=o.viewer.receiver,c={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:hp},null,2)},l=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[d,p]of t.entries()){let h=(d===0||p.name.startsWith("02-")||m.planar&&d===1?"aditiva/":d===7?"corte/":d>=9&&d<=12?"comerciales/":p.name.startsWith("13-")?"receptor/":p.name.startsWith("15-")?"comerciales/":"cnc/")+p.name;c[h+".stl"]=Ei(p.mesh),p.mesh.faces.length<=35e3&&(c[h+".step"]=Yr(p.mesh)),l.push([p.name,1,p.material,p.note].join(";")),u.push('color("'+(d===0?"DimGray":d%2?"Goldenrod":"Silver")+'") import("'+h+'.stl");')}if(a&&!s.arms?.length){let d=(s.mounts||[]).map(([p,h])=>'<circle cx="'+Ht(p+300)+'" cy="'+Ht(h+300)+'" r="1.7"/>').join("");c["planos/anclajes.svg"]=fs(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+d+"</g>"),c["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}if(o.m.planar)for(let[d,p]of[["front","salida"],["back","entrada"]])c["laminas/"+p+".svg"]=oa(o.m,d),o.m.curved&&(c["laminas/"+p+"-curva.stl"]=Ei(sa(o.m,d)));else try{let d=bp(o);c["control/probeta.stl"]=Ei(d.mesh),c["control/probeta.txt"]="Columnas "+d.first+" a "+(d.first+d.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(d){c["control/probeta.txt"]=d.message}c["solapes.csv"]=s.clashes.join(`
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
`);for(let d of["angular","calendar","vernier"])c["escalas/"+d+".svg"]=_p(d,un("tick"),o.mode,(un("count")-1)*o.step/2);Object.assign(c,dp(a,a?vd(a,o):null,s,o.m,s.H-18)),c["planos/alzado.svg"]=hb(o.lib,t),e("zip",yp(c),"fabricacion")}),()=>{He("parts").replaceChildren(),He("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function hb(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,o=[];for(let l of e){let u=_l(n,l.mesh);try{let d=u.project();try{let p="";for(let h of d.toPolygons()){for(let[v,[x,g]]of h.entries())t=Math.min(t,x),i=Math.max(i,x),r=Math.min(r,g),s=Math.max(s,g),p+=(v?"L":"M")+Ht(x)+" "+Ht(-g);p+="Z"}o.push('<path id="p-'+l.name+'" d="'+p+'"/>')}finally{d.delete()}}finally{u.delete()}}let a=Ht(i-t),c=Ht(s-r);return fs(Math.max(110,a+16),c+26,'<g transform="translate('+Ht(8-t)+" "+Ht(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(c+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+c+" mm \xB7 1:1</text>")}var bl=Math.PI/180,Tn=(...n)=>new K(...n),ps="Negro de proyecci\xF3n",oo="Resina blanca",Dr={shadow:[9,12,13],direct:[36,41,43],table:[27,32,33],signal:[255,221,150]};function Pp(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art")||(n("receiver")==="screen"?n("marks"):""),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),engrave:n("marking")}}function Ml(n,e,t){let{kind:i,r,arc:s,thick:o}=n;if(i==="off")return null;let a=i==="flat"||i==="axial",c=i==="sphere",l=i==="spiral",u=["screen","orbit","sella","petal","double"].includes(i),d=u?n.profile:null,p=s*bl,h=d?.width||e.length+6,v=Math.min(2.6,h/r),[x,g,f]=i==="cylinder"||i==="flat"?[Tn(0,1,0),Tn(-1,0,0),Tn(0,0,1)]:[Tn(...t.forward([1,0,0])),Tn(...t.forward([0,1,0])),Tn(...t.forward([0,0,1]))];g.applyAxisAngle(x,n.tilt*bl),f.applyAxisAngle(x,n.tilt*bl);let S=Tn(n.x,n.y,n.z),M=s===360&&!a&&!l,E=c?32:i==="sella"?12:1,P=a?1:Math.max(8,Math.ceil(s/3)),C=c?r*v:h,T=a?h:r*p*(l?1.2:1);function N(ae){let ue=d?.rows.length-1,ye=Math.floor(ae*ue),Te=ae*ue-ye,[Ce,Ve]=d?d.rows[ye].map((W,xt)=>W*(1-Te)+d.rows[Math.min(ye+1,ue)][xt]*Te):[0,h],$e=i==="double"?1+.15*Math.sin(2*Math.PI*ae)**2:i==="petal"?1+.12*Math.sin(Math.PI*ae):1;return[Ce,Ve*$e]}function k(ae,ue,ye=0){let Te=(ue-.5)*p,Ce=(ae-.5)*v,Ve=r*(l?1+.4*ue:i==="sella"?1+.12*((2*ae-1)**2-Math.sin(Math.PI*ue)**2):1)+ye,$e=Ve*(c?Math.cos(Ce):1),[W,xt]=N(ue);return S.clone().addScaledVector(x,c?Ve*Math.sin(Ce):W+(ae-.5)*xt).addScaledVector(g,a?-Ve:-$e*Math.cos(Te)).addScaledVector(f,a?(ue-.5)*h:$e*Math.sin(Te))}let b=[],w=[],H=[],O=[],B=[],I=[];for(let ae=0;ae<2;ae++)for(let ue=0;ue<=P;ue++)for(let ye=0;ye<=E;ye++)b.push(k(ye/E,ue/P,ae*o).toArray()),H.push(ye/E,1-ue/P);let F=(E+1)*(P+1);function j(ae,ue,ye,Te,Ce){ae.push([ue,ye,Te],[ue,Te,Ce])}for(let ae=0;ae<P;ae++)for(let ue=0;ue<E;ue++){let ye=ae*(E+1)+ue,Te=ye+1,Ce=Te+E+1,Ve=Ce-1;j(O,ye,Ve,Ce,Te),j(B,ye+F,Te+F,Ce+F,Ve+F),ue===0&&j(I,ye,ye+F,Ve+F,Ve),ue===E-1&&j(I,Te,Ce,Ce+F,Te+F),!M&&ae===0&&j(I,ye,Te,Te+F,ye+F),!M&&ae===P-1&&j(I,Ve,Ve+F,Ce+F,Ce)}let Z=new Map,ve=[],xe=b.map((ae,ue)=>{let ye=M&&ue%F>=F-(E+1)?ue-P*(E+1):ue;return Z.has(ye)||(Z.set(ye,ve.length),ve.push(b[ye])),Z.get(ye)});for(let ae of[...O,...B,...I])w.push(ae.map(ue=>xe[ue]));let re=new Un;re.setAttribute("position",new dn(b.flat(),3)),re.setAttribute("uv",new dn(H,2)),re.setIndex([...O,...B,...I].flat()),re.addGroup(0,O.length*3,0),re.addGroup(O.length*3,B.length*3,1),re.addGroup(3*(O.length+B.length),I.length*3,2),re.computeVertexNormals();let X=new ci({side:Nn}),J=new Xt(re,[X,X,X]),G=Math.min(...b.map(ae=>ae[1]));function ee(ae,ue){return new hs(ae,ue,.001).intersectObject(J,!1)[0]}return{point:k,section:N,width:C,height:T,minY:G,g:re,trace:ee,inner:O,vertices:b,mesh:{vertices:ve,faces:w},o:n,dispose(){re.dispose(),X.dispose()}}}var fb=.533*bl;function Ip(n,e){let t=n*fb,i=Math.min(e.axial||1/0,e.pitch||1/0);if(!Number.isFinite(i))return{edge:t,clear:1};let r=Math.PI*t/(2*i),s=.5,o=.5;for(let a=1;a<30;a++)s*=-r*r/4/(a*(a+1)),o+=s;return{edge:t,clear:r<3.83?2*o:0}}function Rp(n,e,t,i,r){let s=Tn(...e).normalize(),o=Tn(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/i);let a=s.clone().cross(o),c=r/2-t.dot(o),l=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:d,indices:p}of n){let h=new Float32Array(d.length),v=Tn();for(let x=0;x<d.length;x+=3)v.fromArray(d,x),h[x]=v.dot(o)+c,h[x+1]=v.dot(a)+l,h[x+2]=v.dot(s);for(let x=0;x<p.length;x+=3){let g=3*p[x],f=3*p[x+1],S=3*p[x+2];h[g+1]>h[f+1]&&([g,f]=[f,g]),h[f+1]>h[S+1]&&([f,S]=[S,f]),h[g+1]>h[f+1]&&([g,f]=[f,g]);let M=h[g+1],E=h[f+1],P=h[S+1];for(let C=Math.max(0,Math.ceil(M-.5));C<Math.min(r,P-.5);C++){let T=C+.5,N=T<E?g:f,k=T<E?f:S,b=(T-M)/(P-M),w=(T-h[N+1])/(h[k+1]-h[N+1]),H=h[g]+(h[S]-h[g])*b,O=h[N]+(h[k]-h[N])*w,B=h[g+2]+(h[S+2]-h[g+2])*b,I=h[N+2]+(h[k+2]-h[N+2])*w;H>O&&([H,O]=[O,H],[B,I]=[I,B]);let F=(I-B)/(O-H);for(let j=Math.max(0,Math.ceil(H-.5));j<Math.min(r,O-.5);j++){let Z=C*r+j;u[Z]=Math.max(u[Z],B+(j+.5-H)*F)}}}}return(d,p)=>{let h=Math.floor(d.dot(o)+c),v=Math.floor(d.dot(a)+l);return h>=0&&h<r&&v>=0&&v<r&&u[v*r+h]>d.dot(s)+p}}function bd(n,e,t){let i=n.length/2,r=n.planar?n.height/2:n.radius;if(n.curved){let o=Math.ceil(n.edge*60),a=[],c=[];for(let l=0;l<=o;l++){let u=n.edge*(2*l/o-1);for(let d of[-i,i])a.push(...Tn(...e.forward([d,n.bend*(Math.cos(u)-1),n.bend*Math.sin(u)])).add(t).toArray());l&&c.push(2*l-2,2*l-1,2*l,2*l-1,2*l+1,2*l)}return{points:new Float32Array(a),indices:c,fine:!0}}let s=[[-i,-r],[i,-r],[i,r],[-i,r]].flatMap(([o,a])=>Tn(...e.forward([o,0,a])).add(t).toArray());return{points:new Float32Array(s),indices:[0,1,2,0,2,3],fine:n.planar}}var so;function Lp(n,e,t,i,r,s,o){let a=r,c=a.getContext("2d");so??(so=document.createElement("canvas"));let l=so.width=s?a.width/2:a.width,u=so.height=s?a.height/2:a.height,d=so.getContext("2d"),p=d.createImageData(l,u),h=p.data,v=2.1*Math.max(...n.vertices.map(k=>Tn(...k).length())),x=o?.fine&&!s?2048:1024,g=Xr(t.world,s?1:7),f=new Uint8Array(l*u),S=new Uint8Array(l*u),M=Tn();if(n.coords?.length!==l*u*3){let k=n.coords=new Float32Array(l*u*3);for(let b=0;b<u;b++)for(let w=0;w<l;w++)n.point((w+.5)/l,(b+.5)/u).toArray(k,3*(b*l+w))}if(n.facing?.length!==l*u*3){let k=n.facing=new Float32Array(l*u*3),b=Tn();for(let w=0;w<u;w++)for(let H=0;H<l;H++){let O=(H+.5)/l,B=(w+.5)/u;b.copy(n.point(O,B,0)).sub(n.point(O,B,1)).normalize().toArray(k,3*(w*l+H))}}let E=Tn(...t.world).normalize();if(t.alt>0)for(let k of g){if(k[1]<=0)continue;let b=Rp(e,k,i,v,x),w=o&&Rp([o],k,i,v,x);for(let H=0;H<f.length;H++)b(M.fromArray(n.coords,3*H).add(i),v/x*1.6)||(f[H]++,w?.(M,v/x*1.6)&&S[H]++)}let P={Cer\u00E1mica:[251,247,238],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230],[oo]:[250,249,245]}[n.o.material],C=n.o.material===ps,T=g.length,N=k=>Math.max(0,Math.min(1,M.fromArray(n.facing,3*k).dot(E)*1.6));for(let k=0;k<f.length;k++){if(C){let w=N(k),H=w*(f[k]-S[k])/T,O=w*(S[k]/T)**(o?.fine?.5:.8);for(let B=0;B<3;B++)h[4*k+B]=Dr.shadow[B]*Math.max(0,1-H-O)+Dr.direct[B]*H+Dr.signal[B]*O;h[4*k+3]=255;continue}let b=.17+.83*N(k)*((f[k]-S[k])/T+(S[k]/T)**(o?.fine?.5:.8));for(let w=0;w<3;w++)h[4*k+w]=P[w]*b;h[4*k+3]=255}if(d.putImageData(p,0,0),c.imageSmoothingEnabled=!0,c.drawImage(so,0,0,a.width,a.height),n.o.art&&qo(JSON.parse(n.o.art),c),n.o.engrave!=="Ninguno"){let{width:k,height:b}=a;c.fillStyle=C?"#e9d9b4":[oo,"Cer\xE1mica"].includes(n.o.material)?"#26363a":"#765235";for(let w=0;w<=20;w++)c.fillRect(0,w*(b-2)/20,w%5?7:15,2);n.o.engrave==="Escala y nombre"&&(c.font="bold 14px Georgia",c.fillText("SunMagic",20,18))}}function ao(n,e,t,i=!1){let r=0,s=0,o=0,a=0,c=Tn(...t.world).normalize(),l=c.clone().negate();if(t.alt>0)for(let u of e.cells){if(!pr(e,u,t.local).open)continue;r++;let d=Tn(...t.forward([u.x,u.y||0,u.z])),p=n.trace(d,l);if(!(!p||p.face.materialIndex!==0)){if(n.trace(d,c)){o++;continue}s++,a+=1-Math.abs(p.face.normal.dot(c))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=v=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[v]+"</svg>",i=["digital","planar","shadow","ring","dial"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=v=>v==="custom"?n[v]:"Sun"+n[v],a=v=>v==="digital"?"SunClock":o(v);function c(v){try{return localStorage.getItem("solar.nav."+v)}catch{}}function l(v,x){try{localStorage.setItem("solar.nav."+v,x)}catch{}}function u(v){let x=c(v);return r.includes(x)?x:"digital"}function d(v,x){return"#"+(v==="ring"?"ring":(v==="planar"?"planar/":"")+x)}function p(){let v=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||c("last")||"digital",[x,g]=v.split("/"),f=x==="planar"||x==="lab"?"planar":x==="ring"?"ring":"digital",S=f==="planar"||g&&x==="digital"?g:x;return{family:f,mode:r.includes(S)?S:u(f)}}function h(v,x=!1,g=!1){let f=I=>document.querySelector(I),S=x?"lab":v,M=document.createElement("style");M.textContent=`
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
`,document.head.append(M);let E=document.createElement("button"),P=matchMedia("(prefers-color-scheme: light)");E.id="tone",f("#help").before(E);let C="auto";try{C=localStorage.getItem("solar.theme")||C}catch{}function T(){document.documentElement.dataset.theme=C==="auto"?P.matches?"light":"dark":C;let I=j=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+j+"</svg>";E.innerHTML=I({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[C]);let F=f("button#reset[aria-label*=Restablecer]");F&&(F.innerHTML=I('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),E.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[C]+" \xB7 Cambiar",E.setAttribute("aria-label",E.title)}E.onclick=()=>{C={auto:"light",light:"dark",dark:"auto"}[C];try{localStorage.setItem("solar.theme",C)}catch{}T()},P.addListener(T),T(),document.addEventListener("DOMContentLoaded",T),addEventListener("storage",I=>{I.key==="solar.theme"&&(C=I.newValue||"auto",T())}),f("header").id="bar",f("#brand").href="/sunmagic/",f("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",f("#help").textContent=g?"Taller":"Manual";let N=f("nav");N.id="tools",N.setAttribute("aria-label","Instrumentos");let k=f("h1");k.className=g?"guideTitle":"instrument",M.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let b=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,w={};for(let I of i){let F=w[I]=document.createElement("a");F.innerHTML=t(I)+"<span>"+o(I)+"</span>",F.onclick=j=>{j.ctrlKey||j.metaKey||j.shiftKey||j.altKey||(I==="shadow"||I==="dial")&&v!==I||(b&&I!=="ring"?(j.preventDefault(),parent.postMessage({sunFamily:I},location.origin)):!g&&F.hasAttribute("aria-current")&&j.preventDefault())},N.append(F)}let H=f("link[rel=icon]")||document.createElement("link");H.rel="icon",document.head.append(H);function O(I,F,j=""){let Z=I==="ring";!g&&I!=="shadow"&&I!=="dial"&&(l("last",d(I,F).slice(1)),Z||l(I,F));for(let xe of i){let re=w[xe];re.removeAttribute("aria-current"),xe===I&&re.setAttribute("aria-current","page"),re.href=xe==="dial"||xe==="shadow"?"/sunmagic/"+xe+"/":(g||Z||v==="shadow"||v==="dial"?"/sunmagic/":"")+d(xe,u(xe)),b&&(re.target="_top")}k.innerHTML="";let ve=Z?"ring":F;if(g)k.innerHTML=t(ve)+"Manual \xB7 "+(I==="planar"?"SunPlanar \xB7 ":"")+a(ve);else if(I==="dial"){k.innerHTML="";let xe=document.createElement("span");xe.className="caption",xe.textContent=j,k.append(xe)}else{let xe=document.createElement("label"),re=document.createElement("select");xe.innerHTML=t(ve),re.id="variant",re.setAttribute("aria-label","Modo de "+o(I));for(let J of Z?Object.keys(s):r)re.add(new Option(Z?s[J]:a(J),J));re.value=F,re.onchange=()=>{Z?f('#forms [data-mode="'+re.value+'"]')?.click():location.hash=d(I,re.value)},xe.append(re),k.append(xe);let X=document.createElement("span");X.className="caption",X.textContent=j,k.append(X)}H.href="data:image/svg+xml,"+encodeURIComponent(t(I).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=O,O(v==="dial"?"dial":v==="shadow"?"shadow":v==="ring"?"ring":x?"planar":"digital",v==="ring"?"movil1":v),f("#brand").href="/sunmagic/changelog.html#magic",f("#brand").title="Versiones e historial de SunMagic",g&&b&&(f("#help").href="./")}globalThis.SunIdentity={mount:h,icon:t,route:p,last:u,hash:d,label:o,program:a}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
html body nav#tools{gap:6px;padding-block:8px;background:transparent!important}
html body nav#tools a{border:1px solid var(--line);background:var(--panel);border-radius:10px;height:46px}
@media(max-width:600px){html body nav#tools{gap:4px}html body nav#tools a{height:50px}html body #bar #tone{width:36px;min-width:36px}html body #bar .actions>*:not(#tone){padding-inline:10px!important;font-size:13px!important}html body #bar .actions{gap:5px!important}}
@media(max-width:540px){body .sizer{height:25px;line-height:24px}body #stage #scene{height:clamp(240px,45dvh,460px)}}
@media(prefers-reduced-motion:no-preference){button,select{transition:box-shadow .16s,filter .16s}.menuGrid button:is(:hover,:focus-visible) svg,#helpBox svg .moving{animation:solarPulse 2.4s ease-in-out infinite alternate;transform-origin:center;transform-box:fill-box}@keyframes solarPulse{to{transform:translateX(4px) rotate(9deg)}}}
`,document.head.append(e);let t=h=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[h][1]+'"/></svg>';SunIdentity.glyph=t,SunIdentity.about=h=>n[h]?.[0]||"",SunIdentity.help=function({title:h,art:v,lead:x,rows:g=[],more:f=[],link:S}){let M=document.getElementById("helpBox"),E=(k,b)=>{let w=document.createElement(k);return b&&(w.textContent=b),w};M||(M=E("dialog"),M.id="helpBox",M.onclick=k=>{k.target===M&&M.close()},document.body.append(M));let P=E("div"),C=E("button","\xD7"),T=E("div");if(P.className="helpBar",C.type="button",C.setAttribute("aria-label","Cerrar"),C.onclick=()=>M.close(),P.append(E("h2",h),C),T.className="helpText",v){let k=E("figure");k.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+v+"</svg>",T.append(k)}for(let k of[x].flat().filter(Boolean))T.append(E("p",k));let N=k=>{let b=E("dl");for(let[w,H]of k)b.append(E("dt",w),E("dd",H));T.append(b)};g.length&&N(g);for(let k of f)T.append(E("h3",k.title),E("p",k.lead)),k.rows?.length&&N(k.rows);if(S){let k=E("a",S[0]);k.href=S[1],T.append(k)}M.setAttribute("aria-label",h),M.replaceChildren(P,T),M.showModal(),M.scrollTop=0},SunIdentity.infoButton=function(h,v){let x=document.createElement("button");return x.type="button",x.className="infoBtn",x.setAttribute("aria-label","Informaci\xF3n \xB7 "+h),x.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',x.onclick=g=>{g.preventDefault(),g.stopPropagation(),v()},x};let i="solar.open",r="solar.before",s="/sunmagic/abrir/",o=16e3,a=3e7,c=h=>{let v="";for(let x=0;x<h.length;x+=8192)v+=String.fromCharCode(...h.subarray(x,x+8192));return btoa(v).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")},l=h=>Uint8Array.from(atob(h.replaceAll("-","+").replaceAll("_","/")),v=>v.charCodeAt(0));async function u(h){let v=[],x=h.getReader(),g=0;for(;;){let{done:f,value:S}=await x.read();if(f)break;if(g+=S.length,g>a)throw x.cancel(),Error("tama\xF1o");v.push(S)}return new Uint8Array(await new Blob(v).arrayBuffer())}SunIdentity.pack=async function(h){let v=new TextEncoder().encode(JSON.stringify(h));return globalThis.CompressionStream?"z"+c(await u(new Blob([v]).stream().pipeThrough(new CompressionStream("deflate-raw")))):"j"+c(v)},SunIdentity.unpack=async function(h){let v=l(h.slice(1));if(h[0]==="z")v=await u(new Blob([v]).stream().pipeThrough(new DecompressionStream("deflate-raw")));else if(h[0]!=="j")throw Error("formato");return JSON.parse(new TextDecoder().decode(v))},SunIdentity.receive=async function(h){try{let v=await SunIdentity.unpack(location.hash.slice(1)),x=SunIdentity.owner(v);if(!x)throw Error("tipo");sessionStorage.setItem(i,JSON.stringify(v)),sessionStorage.setItem(i+".shared","1"),location.replace(x.url)}catch(v){console.warn(v),h()}},SunIdentity.owner=function(h){if(!h||typeof h!="object")return null;if(typeof h.type=="string"&&h.type.startsWith("sundial-")){let v=h.model||"libra";return/^[a-z]+$/.test(v)?{family:"dial",mode:v,url:"/sunmagic/dial/#"+v}:null}if(h.type==="sunshadow-1"||h.state?.parts&&Array.isArray(h.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(h.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof h.mode=="string"&&h.values&&typeof h.values=="object"){let v=h.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(h.mode)?{family:v,mode:h.mode,url:"/sunmagic/"+SunIdentity.hash(v,h.mode)}:null}return null},SunIdentity.project=function({panel:h,here:v,save:x,open:g,restore:f,inset:S=!1}){let M=(re,X,J)=>{let G=document.createElement(re);return X&&!document.getElementById(X)&&(G.id=X),J&&(G.textContent=J),G},E=M("summary","","Proyecto"),P=M("div"),C=M("p","projectNote"),T=M("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),N=M("button","save","Guardar archivo"),k=M("button","open","Abrir archivo"),b=M("button","","Restaurar modelo"),w=M("button","share","Copiar enlace"),H=M("input","load");for(let re of[N,k,w,b])re.type="button";P.className="projectActions",C.setAttribute("role","status"),H.type="file",H.accept=".json,application/json",H.hidden=!0,H.setAttribute("aria-label","Archivo de proyecto");let O=M("div");O.className=S?"projectInset":"",P.append(N,k,w,b),O.append(P,H,C,T),h.append(E,O);let B=re=>C.textContent=re;E.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Copiar enlace","Prepara una direcci\xF3n con el dise\xF1o dentro, incluido el lugar. Quien la abra lo ver\xE1 en su navegador. No se sube a ning\xFAn servidor."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),N.onclick=()=>{try{let re=v(),X=x(),J=document.createElement("a"),G=new Date,ee=ae=>String(ae).padStart(2,"0");J.href=URL.createObjectURL(new Blob([JSON.stringify(X,null,1)],{type:"application/json"})),J.download="sun"+re.family+(re.mode===re.family?"":"-"+re.mode)+"-"+G.getFullYear()+ee(G.getMonth()+1)+ee(G.getDate())+".json",J.click(),setTimeout(()=>URL.revokeObjectURL(J.href),3e4),B("Proyecto guardado en "+J.download+".")}catch(re){B("No se pudo guardar el proyecto."),console.error(re)}},k.onclick=()=>H.click(),b.onclick=()=>{f(),B("Modelo restaurado.")};async function I(re){try{return await g(re),B("Proyecto abierto."),!0}catch(X){B("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(X)}}H.onchange=async()=>{let re=H.files[0];if(re)try{if(re.size>3e7)throw Error("tama\xF1o");let X=JSON.parse(await re.text()),J=SunIdentity.owner(X),G=v();if(!J)throw Error("tipo");if(J.family===G.family&&(J.mode===G.mode||!["digital","planar"].includes(J.family)))return await I(X);try{sessionStorage.setItem(i,JSON.stringify(X))}catch{return B("Este proyecto es de Sun"+J.family[0].toUpperCase()+J.family.slice(1)+". \xC1brelo desde ese taller.")}let ee=window.top,ae=new URL(J.url,location.origin).pathname===ee.location.pathname;ee.location.href=J.url,ae&&ee.location.reload()}catch(X){B("El archivo no es un proyecto de SunMagic."),console.warn(X)}finally{H.value=""}};async function F(){let re=await SunIdentity.pack(x());if(re.length>o)throw RangeError("largo");return location.origin+s+"#"+re}w.onclick=async()=>{w.disabled=!0;try{let re=F(),X=!0;try{await navigator.clipboard.write([new ClipboardItem({"text/plain":re.then(J=>new Blob([J],{type:"text/plain"}))})])}catch{let J=await re;try{await navigator.clipboard.writeText(J)}catch{X=!1,j(J)}}await re,X&&B("Enlace copiado. Lleva el dise\xF1o completo, incluido el lugar.")}catch(re){B(re instanceof RangeError?"Este dise\xF1o no cabe en un enlace. Usa Guardar archivo y env\xEDalo.":"No se pudo crear el enlace."),re instanceof RangeError||console.error(re)}finally{w.disabled=!1}};function j(re){let X=M("input");X.readOnly=!0,X.value=re,X.setAttribute("aria-label","Enlace del dise\xF1o"),C.replaceChildren("Copia este enlace:",X),X.focus(),X.select()}let Z=()=>{let{family:re,mode:X}=v();return r+"."+(["ring","shadow"].includes(re)?re:re+"."+X)};function ve(){let re=Z(),X;try{X=JSON.parse(localStorage.getItem(re))}catch{}SunIdentity.owner(X)&&xe("Est\xE1s viendo un dise\xF1o compartido.",X,re)}function xe(re,X,J){document.querySelector(".shareNote")?.remove();let G=M("div"),ee=M("span","",re),ae=M("button","","Volver al m\xEDo"),ue=M("button","","\xD7");G.className="shareNote",G.setAttribute("role","status"),ue.setAttribute("aria-label",X?"Quedarme con este dise\xF1o":"Cerrar aviso");for(let Te of[ae,ue])Te.type="button";let ye=()=>{G.remove(),J&&localStorage.removeItem(J)};ae.onclick=async()=>{ae.disabled=!0,await I(X),ye()},ue.onclick=ye,G.append(...X?[ee,ae,ue]:[ee,ue]),document.body.append(G)}return{say:B,resume(){let re;try{re=JSON.parse(sessionStorage.getItem(i))}catch{}let X=SunIdentity.owner(re),J=v();if(!X||X.family!==J.family||["digital","planar"].includes(X.family)&&X.mode!==J.mode)return ve(),!1;let G=sessionStorage.getItem(i+".shared");if(sessionStorage.removeItem(i),sessionStorage.removeItem(i+".shared"),h.open=!0,G){let ee=Z();try{localStorage.getItem(ee)||localStorage.setItem(ee,JSON.stringify(x()))}catch{}I(re).then(ae=>{ae?ve():(localStorage.removeItem(ee),xe("El enlace no contiene un dise\xF1o v\xE1lido. Se conserva el tuyo."))})}else I(re);return!0}}},SunIdentity.chooser=function(h,v,x){let g=document.createElement("dialog");g.className="modeMenu",g.setAttribute("aria-label",h);let f=document.createElement("div"),S=document.createElement("strong"),M=document.createElement("button"),E=document.createElement("div");return f.className="menuBar",S.textContent=h,M.type="button",M.textContent="\xD7",M.setAttribute("aria-label","Cerrar"),M.onclick=()=>g.close(),f.append(S,M),E.className="menuGrid",g.append(f,E),document.body.append(g),g.onclick=P=>{P.target===g&&g.close()},g.fill=P=>{E.replaceChildren();for(let C of v()){let T=document.createElement("button"),N=document.createElement("span"),k=document.createElement("strong"),b=document.createElement("small"),w=document.createElement("i");T.type="button",T.dataset.model=C.key,w.innerHTML=t(C.key),k.textContent=C.name,b.textContent=C.text||n[C.key][0],N.append(k,b),T.append(w,N),T.setAttribute("aria-pressed",String(C.key===P)),T.onclick=()=>{g.close(),C.key!==P&&x(C.key)},E.append(T)}},g.show_=P=>{g.fill(P),g.showModal(),g.querySelector("[aria-pressed=true]")?.focus()},g},SunIdentity.face=(h,v,x)=>{h.innerHTML=t(v)+'<span></span><em aria-hidden="true">\u25BE</em>',h.children[1].textContent=x};function d(h){let v=document.createElement("button");v.type="button",v.className="modeOpen",v.setAttribute("aria-haspopup","dialog");let x=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",g=SunIdentity.chooser(x+" \xB7 Elige modalidad",()=>[...h.options].map(M=>({key:M.value,name:M.text})),M=>{h.value=M,h.dispatchEvent(new Event("change",{bubbles:!0}))});h.after(v),h.classList.add("enhanced"),h.tabIndex=-1,h.setAttribute("aria-hidden","true");function f(){let M=h.selectedOptions[0];!M||!n[M.value]||(SunIdentity.face(v,M.value,M.text),v.setAttribute("aria-label","Modo \xB7 "+M.text))}h.addEventListener("change",()=>queueMicrotask(f)),h.syncMenu=f,f(),v.onclick=M=>{M.preventDefault(),g.show_(h.value)};let S=new MutationObserver(()=>{h.isConnected||(g.remove(),S.disconnect())});S.observe(h.closest("h1")||h.parentNode,{childList:!0,subtree:!0})}function p(){for(let h of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))h.options.length&&[...h.options].every(v=>n[v.value])&&d(h)}addEventListener("DOMContentLoaded",()=>{p(),new MutationObserver(p).observe(document.body,{childList:!0,subtree:!0})})})();var Zt=n=>document.getElementById(n),Md=()=>Pp(n=>Zt(n).value);function Dp({receptor:n,height:e,check:t},i,r){Zt("scene").hidden=i,Zt("unfold").hidden=!i,Zt("surfaceInfo").hidden=!n,Zt("controls").hidden=Zt("flat").hidden=Zt("wallFormats").hidden=!n,Zt("shadow").hidden=!!n,Zt("aperture").closest("label").hidden=["axial","flat","screen"].includes(n?.o.kind);let s=n?.o.kind==="screen";for(let o of["radius","tilt","rx","ry","rz"])Zt(o).closest("label").hidden=s;if(Zt("screenSize").closest("label").hidden=!s,Zt("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?" La elevaci\xF3n extra se suma a la holgura autom\xE1tica.":" Elige la geometr\xEDa del receptor."),!!n){if(r&&ro(n.o.kind)&&n.o.kind!=="axial"){let{edge:o,clear:a}=Ip(n.o.r,r);Zt("wallInfo").textContent+=" Los bordes se difuminan "+o.toFixed(1).replace(".",",")+" mm."+(a<.35?" Las cifras no se leer\xE1n bien. Reduce el di\xE1metro de la pantalla.":a<.6?" Las cifras pierden contraste. Con una pantalla menor se leen mejor.":""),Zt("wallInfo").classList.toggle("warn",a<.6)}else Zt("wallInfo").classList.remove("warn");Zt("mounts").options[0].text=ro(n.o.kind)?document.body.dataset.family==="planar"?"Unida a las l\xE1minas":"Unida al gnomon":"Dos pies atornillados",Zt("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",Zt("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 ")}}function Np({refresh:n,save:e,viewer:t,get:i,stop:r}){Zt("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),c=o.width,l=o.height,u=o.o.engrave==="Ninguno"?"":Array.from({length:21},(p,h)=>'<path d="M0 '+h*l/20+"h"+(h%5?7:15)*c/512+'"/>').join(""),d='<svg xmlns="http://www.w3.org/2000/svg" width="'+c+'mm" height="'+l+'mm" viewBox="0 0 '+c+" "+l+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+c+'" height="'+l+'"/>'+u+"</g>"+(o.o.engrave==="Escala y nombre"?'<text x="'+20*c/512+'" y="'+18*l/512+'" font-size="'+14*l/512+'">SunMagic</text>':"")+"</svg>";e(a,a==="svg"?d:a==="step"?Yr(o.mesh):Ei(o.mesh),"receptor")},Zt("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:c}=i();if(!s)return;r();let l,u=Zt("searchResult");Zt("searchWall").disabled=!0;try{let d=o.filter((p,h)=>h%Math.ceil(o.length/7)===0);for(let p of["coax","cylinder","sphere","spiral","flat"])for(let h of[1.6,2.1,2.7].map(v=>Math.ceil(v*s.radius))){let v={...Md(),kind:p,r:h,arc:p==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(h<10||h>180)continue;let x=Ml(v,s,a(o[0])),g=0,f=0,S=0;for(let M of d){let E=ao(x,s,a(M));f+=E.hits,S+=E.open,g+=(E.hits*(1-.35*E.stretch)-E.blocked)/(E.open||1)}if(g=g/d.length-8e-4*(2*h+Math.max(0,-x.minY)),x.dispose(),S&&f&&(!l||l.score<g)&&(l={o:v,score:g,hits:f,total:S}),u.textContent="Comparando "+p+" \xB7 "+h+" mm\u2026",await new Promise(M=>setTimeout(M,0)),c!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!l){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}Zt("receiver").value=l.o.kind,Zt("radius").value=l.o.r,Zt("aperture").value=l.o.arc;for(let p of["rx","ry","rz","tilt"])Zt(p).value=0;n(),u.textContent=l.hits+"/"+l.total+" rayos sobre "+d.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{Zt("searchWall").disabled=!1}}}async function pb(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:y}=await import("node:module");var o=y(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function y(V,$,pe=(Pe=>Pe)){if($)for(let Pe of $)V.push_back(pe(Pe));return V}function _(V=0){return typeof V!="object"&&(V={segments:V}),{...t._DefaultCircularQuality(),...V}}t.segmentsFor=function(V,$){return t._SegmentsFor(_($),V)},t.forDivisions=function(V,$){return t._ForDivisions(V,$)};function L(V,$=(pe=>pe)){let pe=[],Pe=V.size();for(let Be=0;Be<Pe;Be++)pe.push($(V.get(Be)));return pe}function U(V,$,pe){let Pe={failed:!1,failure:void 0},Be=Gd(V(Pe),$),rt;try{rt=pe(Be)}finally{Wd(Be)}if(Pe.failed)throw rt.delete(),Pe.failure;return rt}function q(V){return V._IsEmpty()?V.status():"NoError"}function ne(V){let $=q(V);if($!=="NoError")throw new t.ManifoldError($)}function oe(V){for(let $ of V){let pe=q($);if(pe!=="NoError"){for(let Pe of V)Pe.delete();throw new t.ManifoldError(pe)}}return V}function ie(V){return oe([V])[0]}function me(V){return typeof V?.[0]=="number"||typeof V?.x=="number"}function Ee(V){let $=Array.isArray(V)?V:[...V];if($.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};me($[0])&&($=[$]);let pe=$.length,Pe=0,Be=$!==V;for(let ln=0;ln<pe;ln++){let ii=$[ln];Array.isArray(ii)||(Be||($=$.slice(),Be=!0),ii=[...ii],$[ln]=ii),Pe+=ii.length}let rt=new Float64Array(Pe*2),Vt=new Uint32Array(pe+1),Mt=0,Jt=0;for(let ln=0;ln<pe;ln++){let ii=$[ln],tn=ii.length;for(let mo=0;mo<tn;mo++){let go=ii[mo];Array.isArray(go)?(rt[Mt++]=go[0],rt[Mt++]=go[1]):(rt[Mt++]=go.x,rt[Mt++]=go.y)}Jt+=tn,Vt[ln+1]=Jt}return{points:rt,offsets:Vt}}function Re(V){return V[0]instanceof Array?{x:V[0][0],y:V[0][1]}:typeof V[0]=="number"?{x:V[0],y:V[1]??0}:V[0]}function Le(V){return V[0]instanceof Array?{x:V[0][0],y:V[0][1],z:V[0][2]}:typeof V[0]=="number"?{x:V[0],y:V[1]??0,z:V[2]??0}:V[0]}function Ye(V){if(V==="Square")return 0;if(V==="Round")return 1;if(V==="Miter")return 2;if(V==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ke(V,$){if(V.length!==$)throw new TypeError(`Expected matrix with ${$} elements`)}let nt=t.CrossSection;function ct(V,$){if(V instanceof nt)return $(V);let pe=new t.CrossSection(V);try{return $(pe)}finally{pe.delete()}}t.CrossSection.prototype.translate=function(...V){return this._Translate(Re(V))},t.CrossSection.prototype.scale=function(V){return typeof V=="number"?this._Scale({x:V,y:V}):this._Scale(Re([V]))},t.CrossSection.prototype.transform=function(V){return Ke(V,9),this._Transform(V)},t.CrossSection.prototype.mirror=function(V){return this._Mirror(Re([V]))},t.CrossSection.prototype.warp=function(V){return U($=>function(pe){if(!$.failed)try{let Pe=We(pe,"double"),Be=We(pe+8,"double"),rt=[Pe,Be];V(rt),R(pe,rt[0],"double"),R(pe+8,rt[1],"double")}catch(Pe){$.failed=!0,$.failure=Pe}},"vi",$=>this._Warp($))},t.CrossSection.prototype.warpBatch=function(V){return U($=>function(pe,Pe){if(!$.failed)try{let Be=t.HEAPF64??I;if(!Be)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let rt=new Float64Array(Be.buffer,pe,Pe*2).slice();V(rt,Pe);let Vt=t.HEAPF64??I;new Float64Array(Vt.buffer,pe,Pe*2).set(rt)}catch(Be){$.failed=!0,$.failure=Be}},"vii",$=>this._WarpBatch($))},t.CrossSection.prototype.decompose=function(){let V=this._Decompose(),$=L(V);return V.delete(),$},t.CrossSection.prototype.bounds=function(){let V=this._Bounds();return{min:["x","y"].map($=>V.min[$]),max:["x","y"].map($=>V.max[$])}},t.CrossSection.prototype.windingNumber=function(V){let $=new t.Vector_vec2;for(let Be of V)$.push_back(Re([Be]));let pe=this._WindingNumber($);$.delete();let Pe=L(pe);return pe.delete(),Pe},t.CrossSection.prototype.offset=function(V,$="Round",pe=2,Pe=0){return this._Offset(V,Ye($),pe,_(Pe))},t.CrossSection.prototype.simplify=function(V=0){return this._Simplify(V)},t.CrossSection.prototype.extrude=function(V,$=0,pe=0,Pe=[1,1],Be=!1){typeof Pe=="number"&&(Pe=[Pe,Pe]),Pe=Re([Pe]);let rt=this._ToPolygons(),Vt=t._Extrude(rt,V,$,pe,Pe);rt.delete();let Mt=ie(Vt);if(!Be)return Mt;let Jt=Mt._Translate({x:0,y:0,z:-V/2});return Mt.delete(),Jt},t.CrossSection.prototype.revolve=function(V=0,$=360){let pe=this._ToPolygons(),Pe=t._Revolve(pe,_(V),$);return pe.delete(),ie(Pe)},t.CrossSection.prototype.add=function(V){return ct(V,$=>this._add($))},t.CrossSection.prototype.subtract=function(V){return ct(V,$=>this._subtract($))},t.CrossSection.prototype.intersect=function(V){return ct(V,$=>this._intersect($))},t.CrossSection.prototype.toPolygons=function(){let{points:V,offsets:$}=this._ToPolygonsPacked(),pe=$.length-1,Pe=new Array(pe);for(let Be=0;Be<pe;Be++){let rt=$[Be],Vt=$[Be+1],Mt=new Array(Vt-rt);for(let Jt=rt,ln=0;Jt<Vt;Jt++,ln++)Mt[ln]=[V[Jt*2],V[Jt*2+1]];Pe[Be]=Mt}return Pe},t.Manifold.prototype.warp=function(V){let $=U(pe=>function(Pe){if(!pe.failed)try{let Be=We(Pe,"double"),rt=We(Pe+8,"double"),Vt=We(Pe+16,"double"),Mt=[Be,rt,Vt];V(Mt),R(Pe,Mt[0],"double"),R(Pe+8,Mt[1],"double"),R(Pe+16,Mt[2],"double")}catch(Be){pe.failed=!0,pe.failure=Be}},"vi",pe=>this._Warp(pe));return ie($)},t.Manifold.prototype.warpBatch=function(V){let $=U(pe=>function(Pe,Be){if(!pe.failed)try{let rt=t.HEAPF64??I;if(!rt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Vt=new Float64Array(rt.buffer,Pe,Be*3).slice();V(Vt,Be);let Mt=t.HEAPF64??I;new Float64Array(Mt.buffer,Pe,Be*3).set(Vt)}catch(rt){pe.failed=!0,pe.failure=rt}},"vii",pe=>this._WarpBatch(pe));return ie($)};for(let V of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let $=t.Manifold.prototype["_"+V[0].toUpperCase()+V.slice(1)];t.Manifold.prototype[V]=function(...pe){return ie($.apply(this,pe))}}t.Manifold.prototype.asOriginal=function(V=-1){return ie(this._AsOriginal(V))};for(let V of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let $=t.Manifold.prototype["_"+V[0].toUpperCase()+V.slice(1)];t.Manifold.prototype[V]=function(...pe){return ne(this),$.apply(this,pe)}}t.Manifold.prototype.getPrecision=function(){let V=this._GetPrecision();return ne(this),V},t.Manifold.prototype.minGap=function(V,$){return ne(this),ne(V),this._MinGap(V,$)},t.Manifold.prototype.calculateNormals=function(V=52.5){return ie(this._CalculateNormals(V))},t.Manifold.prototype.smoothByNormals=function(){return ie(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(V,$){let pe=this._NumProp(),Pe=U(Be=>function(rt,Vt,Mt){if(!Be.failed)try{let Jt=[];for(let tn=0;tn<V;++tn)Jt[tn]=We(rt+8*tn,"double");let ln=[];for(let tn=0;tn<3;++tn)ln[tn]=We(Vt+8*tn,"double");let ii=[];for(let tn=0;tn<pe;++tn)ii[tn]=We(Mt+8*tn,"double");$(Jt,ln,ii);for(let tn=0;tn<V;++tn)R(rt+8*tn,Jt[tn],"double")}catch(Jt){Be.failed=!0,Be.failure=Jt}},"viii",Be=>this._SetProperties(V,Be));return ie(Pe)},t.Manifold.prototype.translate=function(...V){return this._Translate(Le(V))},t.Manifold.prototype.rotate=function(V,$,pe){return Array.isArray(V)?this._Rotate(...V):this._Rotate(V,$??0,pe??0)},t.Manifold.prototype.scale=function(V){return typeof V=="number"?this._Scale({x:V,y:V,z:V}):this._Scale(Le([V]))},t.Manifold.prototype.transform=function(V){return Ke(V,16),this._Transform(V)},t.Manifold.prototype.mirror=function(V){return this._Mirror(Le([V]))},t.Manifold.prototype.trimByPlane=function(V,$=0){return this._TrimByPlane(Le([V]),$)},t.Manifold.prototype.slice=function(V=0){ne(this);let $=this._Slice(V),pe=new nt($);return $.delete(),pe},t.Manifold.prototype.project=function(){ne(this);let V=this._Project(),$=new nt(V);return V.delete(),$},t.Manifold.prototype.windingNumber=function(V){ne(this);let $=new t.Vector_vec3;for(let Be of V)$.push_back(Le([Be]));let pe=this._WindingNumber($);$.delete();let Pe=L(pe);return pe.delete(),Pe},t.Manifold.prototype.rayCast=function(V,$){ne(this);let pe=this._RayCast(Le([V]),Le([$])),Pe=L(pe,Be=>({originalID:Be.originalID,faceID:Be.faceID,distance:Be.distance,position:["x","y","z"].map(rt=>Be.position[rt]),normal:["x","y","z"].map(rt=>Be.normal[rt]),crossing:Be.crossing}));return pe.delete(),Pe},t.Manifold.prototype.split=function(V){let $=this._Split(V),pe=L($);return $.delete(),oe(pe)},t.Manifold.prototype.splitByPlane=function(V,$=0){let pe=this._SplitByPlane(Le([V]),$),Pe=L(pe);return pe.delete(),oe(Pe)},t.Manifold.prototype.decompose=function(){let V=this._Decompose(),$=L(V);return V.delete(),oe($)},t.Manifold.prototype.boundingBox=function(){ne(this);let V=this._boundingBox();return{min:["x","y","z"].map($=>V.min[$]),max:["x","y","z"].map($=>V.max[$])}},t.Manifold.prototype.simplify=function(V=0){return ie(this._Simplify(V))};class mt{constructor($,{numProp:pe=3,triVerts:Pe=new Uint32Array,vertProperties:Be=new $,mergeFromVert:rt=new Uint32Array,mergeToVert:Vt=new Uint32Array,runIndex:Mt=new Uint32Array,runOriginalID:Jt=new Uint32Array,faceID:ln=new Uint32Array,halfedgeTangent:ii=new $,runTransform:tn=new $,runFlags:mo=new Uint8Array}={}){this.numProp=pe,this.triVerts=Pe,this.vertProperties=Be,this.mergeFromVert=rt,this.mergeToVert=Vt,this.runIndex=Mt,this.runOriginalID=Jt,this.faceID=ln,this.halfedgeTangent=ii,this.runTransform=tn,this.runFlags=mo}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts($){return this.triVerts.subarray(3*$,3*($+1))}position($){return this.vertProperties.subarray(this.numProp*$,this.numProp*$+3)}extras($){return this.vertProperties.subarray(this.numProp*$+3,this.numProp*($+1))}tangent($){return this.halfedgeTangent.subarray(4*$,4*($+1))}transform($){let pe=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!($>=0&&12*($+1)<=(this.runTransform?.length??0)))return pe;for(let Pe of[0,1,2,3])for(let Be of[0,1,2])pe[4*Pe+Be]=this.runTransform[12*$+3*Pe+Be];return pe}backside($){return this.runFlags!=null&&$<this.runFlags.length&&(this.runFlags[$]&1)!==0}hasNormals($){return this.runFlags!=null&&$<this.runFlags.length&&(this.runFlags[$]&2)!==0}}class bt extends mt{constructor($){super(Float32Array,$)}merge($=0){return new bt(t._Merge(this,$))}}class Gt extends mt{constructor($){super(Float64Array,$)}merge($=0){return new Gt(t._Merge64(this,$))}}let Wt=Symbol.for("manifold-3d.Mesh64");Gt.prototype[Wt]=!0,t.Mesh=bt,t.Mesh64=Gt,t.Manifold.prototype.getMesh=function(){return ne(this),new bt(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return ne(this),new Gt(this._GetMesh64JS())},t.ManifoldError=function($,...pe){let Pe=t._ErrorMessage(t.status[$]?.value??-1),Be=Error.apply(this,[Pe,...pe]);Be.name=this.name="ManifoldError",this.message=Be.message,this.stack=Be.stack,this.code=$},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(V){let{points:$,offsets:pe}=Ee(V);return t._OfPolygonsPacked($,pe)},t.CrossSection.evenOdd=function(V){let{points:$,offsets:pe}=Ee(V);return t._EvenOdd($,pe)},t.CrossSection.nonZero=function(V){let{points:$,offsets:pe}=Ee(V);return t._NonZero($,pe)},t.CrossSection.square=function(...V){let $;V.length==0?$={x:1,y:1}:typeof V[0]=="number"?$={x:V[0],y:V[0]}:$=Re(V);let pe=V[1]||!1;return t._Square($,pe)},t.CrossSection.circle=function(V,$=0){return t._Circle(V,_($))};function En(V){return function(...$){$.length==1&&($=$[0]);let pe=new t.Vector_crossSection;for(let Be of $)ct(Be,rt=>pe.push_back(rt));let Pe=t["_crossSection"+V](pe);return pe.delete(),Pe}}t.CrossSection.union=En("UnionN"),t.CrossSection.difference=En("DifferenceN"),t.CrossSection.intersection=En("IntersectionN");function _n(V,$){y(V,$,pe=>pe instanceof Array?{x:pe[0],y:pe[1]}:pe)}t.CrossSection.hull=function(...V){V.length==1&&(V=V[0]);let $=new t.Vector_vec2;for(let Pe of V)if(Pe instanceof nt)t._crossSectionCollectVertices($,Pe);else if(me(Pe))_n($,[Pe]);else{let Be=me(Pe[0])?[Pe]:Pe;for(let rt of Be)_n($,rt)}let pe=t._crossSectionHullPoints($);return $.delete(),pe},t.CrossSection.prototype=Object.create(nt.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>V=>V instanceof nt});let Ln=t.Manifold;t.Manifold=function(V){return ie(V?.[Wt]?t._FromMesh64(V):t._FromMesh(V))},t.Manifold.tetrahedron=function(){return ie(t._Tetrahedron())},t.Manifold.cube=function(...V){let $;V.length==0?$={x:1,y:1,z:1}:typeof V[0]=="number"?$={x:V[0],y:V[0],z:V[0]}:$=Le(V);let pe=V[1]||!1;return ie(t._Cube($,pe))},t.Manifold.cylinder=function(V,$,pe=-1,Pe=0,Be=!1){return ie(t._Cylinder(V,$,pe,_(Pe),Be))},t.Manifold.sphere=function(V,$=0){return ie(t._Sphere(V,_($)))},t.Manifold.extrude=function(V,$,pe=0,Pe=0,Be=[1,1],rt=!1){return ct(V,Vt=>Vt.extrude($,pe,Pe,Be,rt))},t.Manifold.revolve=function(V,$=0,pe=360){return ct(V,Pe=>Pe.revolve($,pe))},t.Manifold.reserveIDs=function(V){return t._ReserveIDs(V)};function Dn(V){return function(...$){$.length==1&&($=$[0]);let pe=new t.Vector_manifold;for(let Be of $)pe.push_back(Be);let Pe=t["_manifold"+V+"N"](pe);return pe.delete(),Pe}}t.Manifold.union=Dn("Union"),t.Manifold.difference=Dn("Difference"),t.Manifold.intersection=Dn("Intersection");function Kn(V,$,pe){return U(Pe=>function(Be){if(Pe.failed)return $-1;try{let rt=We(Be,"double"),Vt=We(Be+8,"double"),Mt=We(Be+16,"double");return V([rt,Vt,Mt])}catch(rt){return Pe.failed=!0,Pe.failure=rt,$-1}},"di",pe)}t.Manifold.levelSet=function(V,$,pe,Pe=0,Be=-1){let rt={min:{x:$.min[0],y:$.min[1],z:$.min[2]},max:{x:$.max[0],y:$.max[1],z:$.max[2]}};return ie(Kn(V,Pe,Vt=>t._LevelSet(Vt,rt,pe,Pe,Be)))},t.ExecutionContext.prototype.fromMesh=function(V){return ie(V?.[Wt]?this._FromMesh64(V):this._FromMesh(V))},t.ExecutionContext.prototype.levelSet=function(V,$,pe,Pe=0,Be=-1){let rt={min:{x:$.min[0],y:$.min[1],z:$.min[2]},max:{x:$.max[0],y:$.max[1],z:$.max[2]}};return ie(Kn(V,Pe,Vt=>this._LevelSet(Vt,rt,pe,Pe,Be)))};function ni(V,$){y(V,$,pe=>pe instanceof Array?{x:pe[0],y:pe[1],z:pe[2]}:pe)}t.Manifold.hull=function(...V){V.length==1&&(V=V[0]);let $=[],pe=new t.Vector_vec3;for(let Mt of V)Mt instanceof Ln?$.push(Mt):me(Mt)?ni(pe,[Mt]):ni(pe,Mt);if(pe.size()==0){let Mt=new t.Vector_manifold;y(Mt,$),pe.delete();let Jt=t._manifoldHull(Mt);return Mt.delete(),ie(Jt)}let Pe=1/0;for(let Mt of $){let Jt=q(Mt);if(Jt!=="NoError")throw pe.delete(),new t.ManifoldError(Jt);t._manifoldCollectVertices(pe,Mt),Mt._IsEmpty()||(Pe=Math.min(Pe,Mt._GetPrecision()))}let Be=t._manifoldHullPoints(pe);if(pe.delete(),!isFinite(Pe)||Pe==Be._GetPrecision())return ie(Be);let rt=Be._WithPrecision(Pe);Be.delete();let Vt=rt._Hull();return rt.delete(),ie(Vt)},t.Manifold.prototype=Object.create(Ln.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>V=>V instanceof Ln}),t.triangulate=function(V,$=-1,pe=!0){let{points:Pe,offsets:Be}=Ee(V),rt=t._Triangulate(Pe,Be,$,pe),Vt=rt.length/3,Mt=new Array(Vt);for(let Jt=0,ln=0;Jt<Vt;Jt++,ln+=3)Mt[Jt]=[rt[ln],rt[ln+1],rt[ln+2]];return Mt},t.version=function(){let V=t._Version();return[V[0],V[1],V[2]]}};var c=[],l="./this.program",u=(y,_)=>{throw _},d=document.currentScript.src,p="";function h(y){return t.locateFile?t.locateFile(y,p):p+y}var v,x;if(s){var g=o("node:fs");d.startsWith("file:")&&(p=o("node:path").dirname(o("node:url").fileURLToPath(d))+"/"),x=y=>{y=P(y)?new URL(y):y;var _=g.readFileSync(y);return _},v=async(y,_=!0)=>{y=P(y)?new URL(y):y;var L=g.readFileSync(y,_?void 0:"utf8");return L},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),u=(y,_)=>{throw process.exitCode=y,_}}else if(i||r){try{p=new URL(".",d).href}catch{}r&&(x=y=>{var _=new XMLHttpRequest;return _.open("GET",y,!1),_.responseType="arraybuffer",_.send(null),new Uint8Array(_.response)}),v=async y=>{if(P(y))return new Promise((L,U)=>{var q=new XMLHttpRequest;q.open("GET",y,!0),q.responseType="arraybuffer",q.onload=()=>{if(q.status==200||q.status==0&&q.response){L(q.response);return}U(q.status)},q.onerror=U,q.send(null)});var _=await fetch(y,{credentials:"same-origin"});if(_.ok)return _.arrayBuffer();throw new Error(_.status+" : "+_.url)}}var f=console.log.bind(console),S=console.error.bind(console),M,E=!1,P=y=>y.startsWith("file://"),C,T,N,k,b,w,H,O,B,I,F,j,Z=!1;function ve(){var y=Qo.buffer;N=new Int8Array(y),b=new Int16Array(y),k=new Uint8Array(y),w=new Uint16Array(y),H=new Int32Array(y),O=new Uint32Array(y),B=new Float32Array(y),I=new Float64Array(y),F=new BigInt64Array(y),j=new BigUint64Array(y)}function xe(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)we(t.preRun.shift());W(ht)}function re(){Z=!0,Hr.K()}function X(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)pt(t.postRun.shift());W(xt)}function J(y){t.onAbort?.(y),y="Aborted("+y+")",S(y),E=!0,y+=". Build with -sASSERTIONS for more info.";var _=new WebAssembly.RuntimeError(y);throw T?.(_),_}var G;function ee(){return t.locateFile?h("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function ae(y){if(y==G&&M)return new Uint8Array(M);if(x)return x(y);throw"both async and sync fetching of the wasm failed"}async function ue(y){if(!M)try{var _=await v(y);return new Uint8Array(_)}catch{}return ae(y)}async function ye(y,_){try{var L=await ue(y),U=await WebAssembly.instantiate(L,_);return U}catch(q){S(`failed to asynchronously prepare wasm: ${q}`),J(q)}}async function Te(y,_,L){if(!y&&!P(_)&&!s)try{var U=fetch(_,{credentials:"same-origin"}),q=await WebAssembly.instantiateStreaming(U,L);return q}catch(ne){S(`wasm streaming compile failed: ${ne}`),S("falling back to ArrayBuffer instantiation")}return ye(_,L)}function Ce(){var y={a:eg};return y}async function Ve(){function y(ne,oe){return Hr=ne.exports,Hr=tg(Hr),Qm(Hr),ve(),Hr}function _(ne){return y(ne.instance)}var L=Ce();if(t.instantiateWasm)return new Promise((ne,oe)=>{t.instantiateWasm(L,(ie,me)=>{ne(y(ie,me))})});G??(G=ee());var U=await Te(M,G,L),q=_(U);return q}class $e{constructor(_){jd(this,"name","ExitStatus");this.message=`Program terminated with exit(${_})`,this.status=_}}var W=y=>{for(;y.length>0;)y.shift()(t)},xt=[],pt=y=>xt.push(y),ht=[],we=y=>ht.push(y);function We(y,_="i8"){switch(_.endsWith("*")&&(_="*"),_){case"i1":return N[y>>>0];case"i8":return N[y>>>0];case"i16":return b[y>>>1>>>0];case"i32":return H[y>>>2>>>0];case"i64":return F[y>>>3>>>0];case"float":return B[y>>>2>>>0];case"double":return I[y>>>3>>>0];case"*":return O[y>>>2>>>0];default:J(`invalid type for getValue: ${_}`)}}var Ie=!0;function R(y,_,L="i8"){switch(L.endsWith("*")&&(L="*"),L){case"i1":N[y>>>0]=_;break;case"i8":N[y>>>0]=_;break;case"i16":b[y>>>1>>>0]=_;break;case"i32":H[y>>>2>>>0]=_;break;case"i64":F[y>>>3>>>0]=BigInt(_);break;case"float":B[y>>>2>>>0]=_;break;case"double":I[y>>>3>>>0]=_;break;case"*":O[y>>>2>>>0]=_;break;default:J(`invalid type for setValue: ${L}`)}}class A{constructor(_){this.excPtr=_,this.ptr=_-24}set_type(_){O[this.ptr+4>>>2>>>0]=_}get_type(){return O[this.ptr+4>>>2>>>0]}set_destructor(_){O[this.ptr+8>>>2>>>0]=_}get_destructor(){return O[this.ptr+8>>>2>>>0]}set_caught(_){_=_?1:0,N[this.ptr+12>>>0]=_}get_caught(){return N[this.ptr+12>>>0]!=0}set_rethrown(_){_=_?1:0,N[this.ptr+13>>>0]=_}get_rethrown(){return N[this.ptr+13>>>0]!=0}init(_,L){this.set_adjusted_ptr(0),this.set_type(_),this.set_destructor(L)}set_adjusted_ptr(_){O[this.ptr+16>>>2>>>0]=_}get_adjusted_ptr(){return O[this.ptr+16>>>2>>>0]}}var Q=0,de=0;function _e(y,_,L){y>>>=0,_>>>=0,L>>>=0;var U=new A(y);throw U.init(_,L),Q=y,de++,Q}var ge=()=>J(""),De={},Fe=y=>{for(;y.length;){var _=y.pop(),L=y.pop();L(_)}};function ke(y){return this.fromWireType(O[y>>>2>>>0])}var st={},Se={},Ge={},lt=class extends Error{constructor(_){super(_),this.name="InternalError"}},Je=y=>{throw new lt(y)},Ne=(y,_,L)=>{y.forEach(ie=>Ge[ie]=_);function U(ie){var me=L(ie);me.length!==y.length&&Je("Mismatched type converter count");for(var Ee=0;Ee<y.length;++Ee)he(y[Ee],me[Ee])}var q=new Array(_.length),ne=[],oe=0;for(let[ie,me]of _.entries())Se.hasOwnProperty(me)?q[ie]=Se[me]:(ne.push(me),st.hasOwnProperty(me)||(st[me]=[]),st[me].push(()=>{q[ie]=Se[me],++oe,oe===ne.length&&U(q)}));ne.length===0&&U(q)},ft=function(y){y>>>=0;var _=De[y];delete De[y];var L=_.rawConstructor,U=_.rawDestructor,q=_.fields,ne=q.map(oe=>oe.getterReturnType).concat(q.map(oe=>oe.setterArgumentType));Ne([y],ne,oe=>{var ie={};for(var[me,Ee]of q.entries()){let Re=oe[me],Le=Ee.getter,Ye=Ee.getterContext,Ke=oe[me+q.length],nt=Ee.setter,ct=Ee.setterContext;ie[Ee.fieldName]={read:mt=>Re.fromWireType(Le(Ye,mt)),write:(mt,bt)=>{var Gt=[];nt(ct,mt,Ke.toWireType(Gt,bt)),Fe(Gt)},optional:Re.optional}}return[{name:_.name,fromWireType:Re=>{var Le={};for(var Ye in ie)Le[Ye]=ie[Ye].read(Re);return U(Re),Le},toWireType:(Re,Le)=>{for(var Ye in ie)if(!(Ye in Le)&&!ie[Ye].optional)throw new TypeError(`Missing field: "${Ye}"`);var Ke=L();for(Ye in ie)ie[Ye].write(Ke,Le[Ye]);return Re!==null&&Re.push(U,Ke),Ke},readValueFromPointer:ke,destructorFunction:U}]})},qe=y=>{y>>>=0;for(var _="";;){var L=k[y++>>>0];if(!L)return _;_+=String.fromCharCode(L)}},Tt=class extends Error{constructor(_){super(_),this.name="BindingError"}},Y=y=>{throw new Tt(y)};function je(y,_,L={}){var U=_.name;if(y||Y(`type "${U}" must have a positive integer typeid pointer`),Se.hasOwnProperty(y)){if(L.ignoreDuplicateRegistrations)return;Y(`Cannot register type '${U}' twice`)}if(Se[y]=_,delete Ge[y],st.hasOwnProperty(y)){var q=st[y];delete st[y],q.forEach(ne=>ne())}}function he(y,_,L={}){return je(y,_,L)}var Me=(y,_,L)=>{switch(_){case 1:return L?U=>N[U>>>0]:U=>k[U>>>0];case 2:return L?U=>b[U>>>1>>>0]:U=>w[U>>>1>>>0];case 4:return L?U=>H[U>>>2>>>0]:U=>O[U>>>2>>>0];case 8:return L?U=>F[U>>>3>>>0]:U=>j[U>>>3>>>0];default:throw new TypeError(`invalid integer width (${_}): ${y}`)}},le=function(y,_,L,U,q){y>>>=0,_>>>=0,L>>>=0,_=qe(_);let ne=U===0n,oe=ie=>ie;if(ne){let ie=L*8;oe=me=>BigInt.asUintN(ie,me),q=oe(q)}he(y,{name:_,fromWireType:oe,toWireType:(ie,me)=>(typeof me=="number"&&(me=BigInt(me)),me),readValueFromPointer:Me(_,L,!ne),destructorFunction:null})};function be(y,_,L,U){y>>>=0,_>>>=0,_=qe(_),he(y,{name:_,fromWireType:function(q){return!!q},toWireType:function(q,ne){return ne?L:U},readValueFromPointer:function(q){return this.fromWireType(k[q>>>0])},destructorFunction:null})}var Oe=y=>({count:y.count,deleteScheduled:y.deleteScheduled,preservePointerOnDelete:y.preservePointerOnDelete,ptr:y.ptr,ptrType:y.ptrType,smartPtr:y.smartPtr,smartPtrType:y.smartPtrType}),ot=y=>{function _(L){return L.$$.ptrType.registeredClass.name}Y(_(y)+" instance already deleted")},yt=!1,et=y=>{},Dt=y=>{y.smartPtr?y.smartPtrType.rawDestructor(y.smartPtr):y.ptrType.registeredClass.rawDestructor(y.ptr)},zt=y=>{y.count.value-=1;var _=y.count.value===0;_&&Dt(y)},cn=y=>globalThis.FinalizationRegistry?(yt=new FinalizationRegistry(_=>{zt(_.$$)}),cn=_=>{var L=_.$$,U=!!L.smartPtr;if(U){var q={$$:L};yt.register(_,q,_)}return _},et=_=>yt.unregister(_),cn(y)):(cn=_=>_,y),di=[],Rn=()=>{for(;di.length;){var y=di.pop();y.$$.deleteScheduled=!1,y.delete()}},bi,Mi=()=>{let y=wi.prototype;Object.assign(y,{isAliasOf(L){if(!(this instanceof wi)||!(L instanceof wi))return!1;var U=this.$$.ptrType.registeredClass,q=this.$$.ptr;L.$$=L.$$;for(var ne=L.$$.ptrType.registeredClass,oe=L.$$.ptr;U.baseClass;)q=U.upcast(q),U=U.baseClass;for(;ne.baseClass;)oe=ne.upcast(oe),ne=ne.baseClass;return U===ne&&q===oe},clone(){if(this.$$.ptr||ot(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var L=cn(Object.create(Object.getPrototypeOf(this),{$$:{value:Oe(this.$$)}}));return L.$$.count.value+=1,L.$$.deleteScheduled=!1,L},delete(){this.$$.ptr||ot(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Y("Object already scheduled for deletion"),et(this),zt(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ot(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Y("Object already scheduled for deletion"),di.push(this),di.length===1&&bi&&bi(Rn),this.$$.deleteScheduled=!0,this}});let _=Symbol.dispose;_&&(y[_]=y.delete)};function wi(){}var Si=(y,_)=>Object.defineProperty(_,"name",{value:y}),an={},Pn=(y,_,L)=>{if(y[_].overloadTable===void 0){var U=y[_];y[_]=function(...q){return y[_].overloadTable.hasOwnProperty(q.length)||Y(`Function '${L}' called with an invalid number of arguments (${q.length}) - expects one of (${y[_].overloadTable})!`),y[_].overloadTable[q.length].apply(this,q)},y[_].overloadTable=[],y[_].overloadTable[U.argCount]=U}},Zn=(y,_,L)=>{t.hasOwnProperty(y)?((L===void 0||t[y].overloadTable!==void 0&&t[y].overloadTable[L]!==void 0)&&Y(`Cannot register public name '${y}' twice`),Pn(t,y,y),t[y].overloadTable.hasOwnProperty(L)&&Y(`Cannot register multiple overloads of a function with the same number of arguments (${L})!`),t[y].overloadTable[L]=_):(t[y]=_,t[y].argCount=L)},kr=48,ys=57,Ol=y=>{y=y.replace(/[^a-zA-Z0-9_]/g,"$");var _=y.charCodeAt(0);return _>=kr&&_<=ys?`_${y}`:y};function kl(y,_,L,U,q,ne,oe,ie){this.name=y,this.constructor=_,this.instancePrototype=L,this.rawDestructor=U,this.baseClass=q,this.getActualType=ne,this.upcast=oe,this.downcast=ie,this.pureVirtualFunctions=[]}var D=(y,_,L)=>{for(;_!==L;)_.upcast||Y(`Expected null or instance of ${L.name}, got an instance of ${_.name}`),y=_.upcast(y),_=_.baseClass;return y},te=y=>{if(y===null)return"null";var _=typeof y;return _==="object"||_==="array"||_==="function"?y.toString():""+y};function ce(y,_){if(_===null)return this.isReference&&Y(`null is not a valid ${this.name}`),0;_.$$||Y(`Cannot pass "${te(_)}" as a ${this.name}`),_.$$.ptr||Y(`Cannot pass deleted object as a pointer of type ${this.name}`);var L=_.$$.ptrType.registeredClass,U=D(_.$$.ptr,L,this.registeredClass);return U}function fe(y,_){var L;if(_===null)return this.isReference&&Y(`null is not a valid ${this.name}`),this.isSmartPointer?(L=this.rawConstructor(),y!==null&&y.push(this.rawDestructor,L),L):0;(!_||!_.$$)&&Y(`Cannot pass "${te(_)}" as a ${this.name}`),_.$$.ptr||Y(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&_.$$.ptrType.isConst&&Y(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);var U=_.$$.ptrType.registeredClass;if(L=D(_.$$.ptr,U,this.registeredClass),this.isSmartPointer)switch(_.$$.smartPtr===void 0&&Y("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:_.$$.smartPtrType===this?L=_.$$.smartPtr:Y(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:L=_.$$.smartPtr;break;case 2:if(_.$$.smartPtrType===this)L=_.$$.smartPtr;else{var q=_.clone();L=this.rawShare(L,hn.toHandle(()=>q.delete())),y!==null&&y.push(this.rawDestructor,L)}break;default:Y("Unsupported sharing policy")}return L}function se(y,_){if(_===null)return this.isReference&&Y(`null is not a valid ${this.name}`),0;_.$$||Y(`Cannot pass "${te(_)}" as a ${this.name}`),_.$$.ptr||Y(`Cannot pass deleted object as a pointer of type ${this.name}`),_.$$.ptrType.isConst&&Y(`Cannot convert argument of type ${_.$$.ptrType.name} to parameter type ${this.name}`);var L=_.$$.ptrType.registeredClass,U=D(_.$$.ptr,L,this.registeredClass);return U}var Ue=(y,_,L)=>{if(_===L)return y;if(L.baseClass===void 0)return null;var U=Ue(y,_,L.baseClass);return U===null?null:L.downcast(U)},Ze={},tt=(y,_)=>{for(_===void 0&&Y("ptr should not be undefined");y.baseClass;)_=y.upcast(_),y=y.baseClass;return _},it=(y,_)=>(_=tt(y,_),Ze[_]),dt=(y,_)=>{(!_.ptrType||!_.ptr)&&Je("makeClassHandle requires ptr and ptrType");var L=!!_.smartPtrType,U=!!_.smartPtr;return L!==U&&Je("Both smartPtrType and smartPtr must be specified"),_.count={value:1},cn(Object.create(y,{$$:{value:_,writable:!0}}))};function gt(y){var _=this.getPointee(y);if(!_)return this.destructor(y),null;var L=it(this.registeredClass,_);if(L!==void 0){if(L.$$.count.value===0)return L.$$.ptr=_,L.$$.smartPtr=y,L.clone();var U=L.clone();return this.destructor(y),U}function q(){return this.isSmartPointer?dt(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:_,smartPtrType:this,smartPtr:y}):dt(this.registeredClass.instancePrototype,{ptrType:this,ptr:y})}var ne=this.registeredClass.getActualType(_),oe=an[ne];if(!oe)return q.call(this);var ie;this.isConst?ie=oe.constPointerType:ie=oe.pointerType;var me=Ue(_,this.registeredClass,ie.registeredClass);return me===null?q.call(this):this.isSmartPointer?dt(ie.registeredClass.instancePrototype,{ptrType:ie,ptr:me,smartPtrType:this,smartPtr:y}):dt(ie.registeredClass.instancePrototype,{ptrType:ie,ptr:me})}var at=()=>{Object.assign(Ut.prototype,{getPointee(y){return this.rawGetPointee&&(y=this.rawGetPointee(y)),y},destructor(y){this.rawDestructor?.(y)},readValueFromPointer:ke,fromWireType:gt})};function Ut(y,_,L,U,q,ne,oe,ie,me,Ee,Re){this.name=y,this.registeredClass=_,this.isReference=L,this.isConst=U,this.isSmartPointer=q,this.pointeeType=ne,this.sharingPolicy=oe,this.rawGetPointee=ie,this.rawConstructor=me,this.rawShare=Ee,this.rawDestructor=Re,!q&&_.baseClass===void 0?U?(this.toWireType=ce,this.destructorFunction=null):(this.toWireType=se,this.destructorFunction=null):this.toWireType=fe}var jt=(y,_,L)=>{t.hasOwnProperty(y)||Je("Replacing nonexistent public symbol"),t[y].overloadTable!==void 0&&L!==void 0?t[y].overloadTable[L]=_:(t[y]=_,t[y].argCount=L)},$t=y=>po.get(y),Wn=(y,_,L=[],U=!1)=>{var q=$t(_),ne=q(...L);function oe(ie){return y[0]=="p"?ie>>>0:ie}return oe(ne)},kt=(y,_,L=!1)=>(...U)=>Wn(y,_,U,L),Qe=(y,_,L=!1)=>{y=qe(y);function U(){if(y.includes("p"))return kt(y,_,L);var ne=$t(_);return ne}var q=U();return typeof q!="function"&&Y(`unknown function pointer with signature ${y}: ${_}`),q};class yn extends Error{}var Ot=y=>{var _=qd(y),L=qe(_);return ji(_),L},kn=(y,_)=>{var L=[],U={};function q(ne){if(!U[ne]&&!Se[ne]){if(Ge[ne]){Ge[ne].forEach(q);return}L.push(ne),U[ne]=!0}}throw _.forEach(q),new yn(`${y}: `+L.map(Ot).join([", "]))};function dr(y,_,L,U,q,ne,oe,ie,me,Ee,Re,Le,Ye){y>>>=0,_>>>=0,L>>>=0,U>>>=0,q>>>=0,ne>>>=0,oe>>>=0,ie>>>=0,me>>>=0,Ee>>>=0,Re>>>=0,Le>>>=0,Ye>>>=0,Re=qe(Re),ne=Qe(q,ne),ie&&(ie=Qe(oe,ie)),Ee&&(Ee=Qe(me,Ee)),Ye=Qe(Le,Ye);var Ke=Ol(Re);Zn(Ke,function(){kn(`Cannot construct ${Re} due to unbound types`,[U])}),Ne([y,_,L],U?[U]:[],nt=>{var Dn;nt=nt[0];var ct,mt;U?(ct=nt.registeredClass,mt=ct.instancePrototype):mt=wi.prototype;var bt=Si(Re,function(...Kn){if(Object.getPrototypeOf(this)!==Gt)throw new Tt(`Use 'new' to construct ${Re}`);if(Wt.constructor_body===void 0)throw new Tt(`${Re} has no accessible constructor`);var ni=Wt.constructor_body[Kn.length];if(ni===void 0)throw new Tt(`Tried to invoke ctor of ${Re} with invalid number of parameters (${Kn.length}) - expected (${Object.keys(Wt.constructor_body).toString()}) parameters instead!`);return ni.apply(this,Kn)}),Gt=Object.create(mt,{constructor:{value:bt}});bt.prototype=Gt;var Wt=new kl(Re,bt,Gt,Ye,ct,ne,ie,Ee);Wt.baseClass&&((Dn=Wt.baseClass).__derivedClasses??(Dn.__derivedClasses=[]),Wt.baseClass.__derivedClasses.push(Wt));var En=new Ut(Re,Wt,!0,!1,!1),_n=new Ut(Re+"*",Wt,!1,!1,!1),Ln=new Ut(Re+" const*",Wt,!1,!0,!1);return an[y]={pointerType:_n,constPointerType:Ln},jt(Ke,bt),[En,_n,Ln]})}var In=(y,_)=>{for(var L=[],U=0;U<y;U++)L.push(O[_+U*4>>>2>>>0]);return L};function fo(y){for(var _=1;_<y.length;++_)if(y[_]!==null&&y[_].destructorFunction===void 0)return!0;return!1}var sn={ftfn:function(_,L,U,q,ne,oe,ie,me){return function(Ee){var Re=me(null,Ee),Le=U(q,Re),Ye=oe(Le);return Ye}},ftf:function(_,L,U,q,ne,oe,ie){return function(){var me=U(q),Ee=oe(me);return Ee}},tffn:function(_,L,U,q,ne,oe,ie){return function(){var me=ie(null,this);U(q,me)}},ttfn:function(_,L,U,q,ne,oe,ie){return function(){var me=ie(null,this),Ee=U(q,me),Re=oe(Ee);return Re}},ttfnn:function(_,L,U,q,ne,oe,ie,me){return function(Ee){var Re=ie(null,this),Le=me(null,Ee),Ye=U(q,Re,Le),Ke=oe(Ye);return Ke}},ttfnntnnn:function(_,L,U,q,ne,oe,ie,me,Ee,Re,Le,Ye,Ke){return function(nt,ct,mt,bt,Gt){var Wt=ie(null,this),En=me(null,nt),_n=Ee(null,ct),Ln=Re(null,mt),Dn=Le(null,bt),Kn=Ye(null,Gt),ni=U(q,Wt,En,_n,Ln,Dn,Kn);Ke(_n);var V=oe(ni);return V}},tffnt:function(_,L,U,q,ne,oe,ie,me,Ee){return function(Re){var Le=ie(null,this),Ye=me(null,Re);U(q,Le,Ye),Ee(Ye)}},tffnnt:function(_,L,U,q,ne,oe,ie,me,Ee,Re){return function(Le,Ye){var Ke=ie(null,this),nt=me(null,Le),ct=Ee(null,Ye);U(q,Ke,nt,ct),Re(ct)}},ttfnnt:function(_,L,U,q,ne,oe,ie,me,Ee,Re){return function(Le,Ye){var Ke=ie(null,this),nt=me(null,Le),ct=Ee(null,Ye),mt=U(q,Ke,nt,ct);Re(ct);var bt=oe(mt);return bt}},tffnn:function(_,L,U,q,ne,oe,ie,me){return function(Ee){var Re=ie(null,this),Le=me(null,Ee);U(q,Re,Le)}},tffnnn:function(_,L,U,q,ne,oe,ie,me,Ee){return function(Re,Le){var Ye=ie(null,this),Ke=me(null,Re),nt=Ee(null,Le);U(q,Ye,Ke,nt)}},ttfnnn:function(_,L,U,q,ne,oe,ie,me,Ee){return function(Re,Le){var Ye=ie(null,this),Ke=me(null,Re),nt=Ee(null,Le),ct=U(q,Ye,Ke,nt),mt=oe(ct);return mt}},ttfnt:function(_,L,U,q,ne,oe,ie,me,Ee){return function(Re){var Le=ie(null,this),Ye=me(null,Re),Ke=U(q,Le,Ye);Ee(Ye);var nt=oe(Ke);return nt}},ttfnnnnt:function(_,L,U,q,ne,oe,ie,me,Ee,Re,Le,Ye){return function(Ke,nt,ct,mt){var bt=ie(null,this),Gt=me(null,Ke),Wt=Ee(null,nt),En=Re(null,ct),_n=Le(null,mt),Ln=U(q,bt,Gt,Wt,En,_n);Ye(_n);var Dn=oe(Ln);return Dn}},ftfnn:function(_,L,U,q,ne,oe,ie,me,Ee){return function(Re,Le){var Ye=me(null,Re),Ke=Ee(null,Le),nt=U(q,Ye,Ke),ct=oe(nt);return ct}},ftftn:function(_,L,U,q,ne,oe,ie,me,Ee,Re){return function(Le,Ye){var Ke=me(null,Le),nt=Ee(null,Ye),ct=U(q,Ke,nt);Re(Ke);var mt=oe(ct);return mt}},ftfnt:function(_,L,U,q,ne,oe,ie,me,Ee,Re){return function(Le,Ye){var Ke=me(null,Le),nt=Ee(null,Ye),ct=U(q,Ke,nt);Re(nt);var mt=oe(ct);return mt}},fffnn:function(_,L,U,q,ne,oe,ie,me,Ee){return function(Re,Le){var Ye=me(null,Re),Ke=Ee(null,Le);U(q,Ye,Ke)}},ttfntn:function(_,L,U,q,ne,oe,ie,me,Ee,Re){return function(Le,Ye){var Ke=ie(null,this),nt=me(null,Le),ct=Ee(null,Ye),mt=U(q,Ke,nt,ct);Re(nt);var bt=oe(mt);return bt}},ttfnnnn:function(_,L,U,q,ne,oe,ie,me,Ee,Re){return function(Le,Ye,Ke){var nt=ie(null,this),ct=me(null,Le),mt=Ee(null,Ye),bt=Re(null,Ke),Gt=U(q,nt,ct,mt,bt),Wt=oe(Gt);return Wt}},ttfntt:function(_,L,U,q,ne,oe,ie,me,Ee,Re,Le){return function(Ye,Ke){var nt=ie(null,this),ct=me(null,Ye),mt=Ee(null,Ke),bt=U(q,nt,ct,mt);Re(ct),Le(mt);var Gt=oe(bt);return Gt}},ftfnnntn:function(_,L,U,q,ne,oe,ie,me,Ee,Re,Le,Ye,Ke){return function(nt,ct,mt,bt,Gt){var Wt=me(null,nt),En=Ee(null,ct),_n=Re(null,mt),Ln=Le(null,bt),Dn=Ye(null,Gt),Kn=U(q,Wt,En,_n,Ln,Dn);Ke(Ln);var ni=oe(Kn);return ni}},ftfnnnnt:function(_,L,U,q,ne,oe,ie,me,Ee,Re,Le,Ye,Ke){return function(nt,ct,mt,bt,Gt){var Wt=me(null,nt),En=Ee(null,ct),_n=Re(null,mt),Ln=Le(null,bt),Dn=Ye(null,Gt),Kn=U(q,Wt,En,_n,Ln,Dn);Ke(Dn);var ni=oe(Kn);return ni}},ftfnnnn:function(_,L,U,q,ne,oe,ie,me,Ee,Re,Le){return function(Ye,Ke,nt,ct){var mt=me(null,Ye),bt=Ee(null,Ke),Gt=Re(null,nt),Wt=Le(null,ct),En=U(q,mt,bt,Gt,Wt),_n=oe(En);return _n}},ftfntn:function(_,L,U,q,ne,oe,ie,me,Ee,Re,Le){return function(Ye,Ke,nt){var ct=me(null,Ye),mt=Ee(null,Ke),bt=Re(null,nt),Gt=U(q,ct,mt,bt);Le(mt);var Wt=oe(Gt);return Wt}},ftfntnnn:function(_,L,U,q,ne,oe,ie,me,Ee,Re,Le,Ye,Ke){return function(nt,ct,mt,bt,Gt){var Wt=me(null,nt),En=Ee(null,ct),_n=Re(null,mt),Ln=Le(null,bt),Dn=Ye(null,Gt),Kn=U(q,Wt,En,_n,Ln,Dn);Ke(En);var ni=oe(Kn);return ni}},fff:function(_,L,U,q,ne,oe,ie){return function(){U(q)}}};function Ui(y,_,L,U){let q=[_?"t":"f",L?"t":"f",U?"t":"f"];for(let ne=_?1:2;ne<y.length;++ne){let oe=y[ne],ie="";oe.destructorFunction===void 0?ie="u":oe.destructorFunction===null?ie="n":ie="t",q.push(ie)}return q.join("")}function Br(y,_,L,U,q,ne){var oe=_.length;oe<2&&Y("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var ie=_[1]!==null&&L!==null,me=fo(_),Ee=!_[0].isVoid,Re=_[0],Le=_[1],Ye=[y,Y,U,q,Fe,Re.fromWireType.bind(Re),Le?.toWireType.bind(Le)],Ke=2;Ke<oe;++Ke){var nt=_[Ke];Ye.push(nt.toWireType.bind(nt))}if(!me)for(var Ke=ie?1:2;Ke<_.length;++Ke)_[Ke].destructorFunction!==null&&Ye.push(_[Ke].destructorFunction);var ct=Ui(_,ie,Ee,ne),mt=sn[ct](...Ye);return Si(y,mt)}var Jn=function(y,_,L,U,q,ne){y>>>=0,L>>>=0,U>>>=0,q>>>=0,ne>>>=0;var oe=In(_,L);q=Qe(U,q),Ne([],[y],ie=>{ie=ie[0];var me=`constructor ${ie.name}`;if(ie.registeredClass.constructor_body===void 0&&(ie.registeredClass.constructor_body=[]),ie.registeredClass.constructor_body[_-1]!==void 0)throw new Tt(`Cannot register multiple constructors with identical number of parameters (${_-1}) for class '${ie.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return ie.registeredClass.constructor_body[_-1]=()=>{kn(`Cannot construct ${ie.name} due to unbound types`,oe)},Ne([],oe,Ee=>(Ee.splice(1,0,null),ie.registeredClass.constructor_body[_-1]=Br(me,Ee,null,q,ne),[])),[]})},_s=y=>{y=y.trim();let _=y.indexOf("(");return _===-1?y:y.slice(0,_)},Bl=function(y,_,L,U,q,ne,oe,ie,me,Ee){y>>>=0,_>>>=0,U>>>=0,q>>>=0,ne>>>=0,oe>>>=0;var Re=In(L,U);_=qe(_),_=_s(_),ne=Qe(q,ne,me),Ne([],[y],Le=>{Le=Le[0];var Ye=`${Le.name}.${_}`;_.startsWith("@@")&&(_=Symbol[_.substring(2)]),ie&&Le.registeredClass.pureVirtualFunctions.push(_);function Ke(){kn(`Cannot call ${Ye} due to unbound types`,Re)}var nt=Le.registeredClass.instancePrototype,ct=nt[_];return ct===void 0||ct.overloadTable===void 0&&ct.className!==Le.name&&ct.argCount===L-2?(Ke.argCount=L-2,Ke.className=Le.name,nt[_]=Ke):(Pn(nt,_,Ye),nt[_].overloadTable[L-2]=Ke),Ne([],Re,mt=>{var bt=Br(Ye,mt,Le,ne,oe,me);return nt[_].overloadTable===void 0?(bt.argCount=L-2,nt[_]=bt):nt[_].overloadTable[L-2]=bt,[]}),[]})},Ko=function(y,_,L){y>>>=0,_>>>=0,y=qe(y),Ne([],[_],U=>(U=U[0],t[y]=U.fromWireType(L),[]))},Nd=[],zr=[0,1,,1,null,1,!0,1,!1,1];function zl(y){y>>>=0,y>9&&--zr[y+1]===0&&(zr[y]=void 0,Nd.push(y))}var hn={toValue:y=>(y||Y(`Cannot use deleted val. handle = ${y}`),zr[y]),toHandle:y=>{switch(y){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let _=Nd.pop()||zr.length;return zr[_]=y,zr[_+1]=1,_}}}},Ud={name:"emscripten::val",fromWireType:y=>{var _=hn.toValue(y);return zl(y),_},toWireType:(y,_)=>hn.toHandle(_),readValueFromPointer:ke,destructorFunction:null};function Qp(y){return y>>>=0,he(y,Ud)}var Vl=(y,_,L)=>{switch(_){case 1:return L?function(U){return this.fromWireType(N[U>>>0])}:function(U){return this.fromWireType(k[U>>>0])};case 2:return L?function(U){return this.fromWireType(b[U>>>1>>>0])}:function(U){return this.fromWireType(w[U>>>1>>>0])};case 4:return L?function(U){return this.fromWireType(H[U>>>2>>>0])}:function(U){return this.fromWireType(O[U>>>2>>>0])};default:throw new TypeError(`invalid integer width (${_}): ${y}`)}};function em(y){return y===0?"object":y===1?"number":"string"}function tm(y,_,L,U,q){y>>>=0,_>>>=0,L>>>=0,_=qe(_);let ne=em(q);switch(ne){case"object":{let Ee=function(){};Ee.values={},he(y,{name:_,constructor:Ee,valueType:ne,fromWireType:function(Re){return this.constructor.values[Re]},toWireType:(Re,Le)=>Le.value,readValueFromPointer:Vl(_,L,U),destructorFunction:null}),Zn(_,Ee);break}case"number":{var oe={};he(y,{name:_,keysMap:oe,valueType:ne,fromWireType:Ee=>Ee,toWireType:(Ee,Re)=>Re,readValueFromPointer:Vl(_,L,U),destructorFunction:null}),Zn(_,oe),delete t[_].argCount;break}case"string":{var ie={},me={},oe={};he(y,{name:_,valuesMap:ie,reverseMap:me,keysMap:oe,valueType:ne,fromWireType:function(Re){return this.reverseMap[Re]},toWireType:function(Re,Le){return this.valuesMap[Le]},readValueFromPointer:Vl(_,L,U),destructorFunction:null}),Zn(_,oe),delete t[_].argCount;break}}}var Fd=(y,_)=>{var L=Se[y];return L===void 0&&Y(`${_} has unknown type ${Ot(y)}`),L};function nm(y,_,L){y>>>=0,_>>>=0;var U=Fd(y,"enum");switch(_=qe(_),U.valueType){case"object":{var q=U.constructor,ne=Object.create(U.constructor.prototype,{value:{value:L},constructor:{value:Si(`${U.name}_${_}`,function(){})}});q.values[L]=ne,q[_]=ne;break}case"number":{U.keysMap[_]=L;break}case"string":{U.valuesMap[_]=L,U.reverseMap[L]=_,U.keysMap[_]=_;break}}}var im=(y,_)=>{switch(_){case 4:return function(L){return this.fromWireType(B[L>>>2>>>0])};case 8:return function(L){return this.fromWireType(I[L>>>3>>>0])};default:throw new TypeError(`invalid float width (${_}): ${y}`)}},rm=function(y,_,L){y>>>=0,_>>>=0,L>>>=0,_=qe(_),he(y,{name:_,fromWireType:U=>U,toWireType:(U,q)=>q,readValueFromPointer:im(_,L),destructorFunction:null})};function sm(y,_,L,U,q,ne,oe,ie){y>>>=0,L>>>=0,U>>>=0,q>>>=0,ne>>>=0;var me=In(_,L);y=qe(y),y=_s(y),q=Qe(U,q,oe),Zn(y,function(){kn(`Cannot call ${y} due to unbound types`,me)},_-1),Ne([],me,Ee=>{var Re=[Ee[0],null].concat(Ee.slice(1));return jt(y,Br(y,Re,null,q,ne,oe),_-1),[]})}var om=function(y,_,L,U,q){y>>>=0,_>>>=0,L>>>=0,_=qe(_);let ne=U===0,oe=me=>me;if(ne){var ie=32-8*L;oe=me=>me<<ie>>>ie,q=oe(q)}he(y,{name:_,fromWireType:oe,toWireType:(me,Ee)=>Ee,readValueFromPointer:Me(_,L,U!==0),destructorFunction:null})},am=(y,_,L)=>{let U=(q,ne)=>{let oe=0;return{next(){if(oe>=q)return{done:!0};let ie=oe;return oe++,{value:ne(ie),done:!1}},[Symbol.iterator](){return this}}};y[Symbol.iterator]||(y[Symbol.iterator]=function(){let q=this[_]();return U(q,ne=>this[L](ne))})},lm=function(y,_,L,U){y>>>=0,_>>>=0,L>>>=0,U>>>=0,L=qe(L),U=qe(U),Ne([],[y,_],q=>{let ne=q[0];return am(ne.registeredClass.instancePrototype,L,U),[]})};function cm(y,_,L){y>>>=0,L>>>=0;var U=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],q=U[_];function ne(oe){var ie=O[oe>>>2>>>0],me=O[oe+4>>>2>>>0];return new q(N.buffer,me,ie)}L=qe(L),he(y,{name:L,fromWireType:ne,readValueFromPointer:ne},{ignoreDuplicateRegistrations:!0})}var um=Object.assign({optional:!0},Ud);function dm(y,_){y>>>=0,_>>>=0,he(y,um)}var hm=(y,_,L,U)=>{if(L>>>=0,!(U>0))return 0;for(var q=L,ne=L+U-1,oe=0;oe<y.length;++oe){var ie=y.codePointAt(oe);if(ie<=127){if(L>=ne)break;_[L++>>>0]=ie}else if(ie<=2047){if(L+1>=ne)break;_[L++>>>0]=192|ie>>6,_[L++>>>0]=128|ie&63}else if(ie<=65535){if(L+2>=ne)break;_[L++>>>0]=224|ie>>12,_[L++>>>0]=128|ie>>6&63,_[L++>>>0]=128|ie&63}else{if(L+3>=ne)break;_[L++>>>0]=240|ie>>18,_[L++>>>0]=128|ie>>12&63,_[L++>>>0]=128|ie>>6&63,_[L++>>>0]=128|ie&63,oe++}}return _[L>>>0]=0,L-q},fm=(y,_,L)=>hm(y,k,_,L),pm=y=>{for(var _=0,L=0;L<y.length;++L){var U=y.charCodeAt(L);U<=127?_++:U<=2047?_+=2:U>=55296&&U<=57343?(_+=4,++L):_+=3}return _},Od=globalThis.TextDecoder&&new TextDecoder,kd=(y,_,L,U)=>{var q=_+L;if(U)return q;for(;y[_]&&!(_>=q);)++_;return _},mm=(y,_=0,L,U)=>{_>>>=0;var q=kd(y,_,L,U);if(q-_>16&&y.buffer&&Od)return Od.decode(y.subarray(_,q));for(var ne="";_<q;){var oe=y[_++];if(!(oe&128)){ne+=String.fromCharCode(oe);continue}var ie=y[_++]&63;if((oe&224)==192){ne+=String.fromCharCode((oe&31)<<6|ie);continue}var me=y[_++]&63;if((oe&240)==224?oe=(oe&15)<<12|ie<<6|me:oe=(oe&7)<<18|ie<<12|me<<6|y[_++]&63,oe<65536)ne+=String.fromCharCode(oe);else{var Ee=oe-65536;ne+=String.fromCharCode(55296|Ee>>10,56320|Ee&1023)}}return ne},gm=(y,_,L)=>(y>>>=0,y?mm(k,y,_,L):"");function vm(y,_){y>>>=0,_>>>=0,_=qe(_);var L=!0;he(y,{name:_,fromWireType(U){var q=O[U>>>2>>>0],ne=U+4,oe;if(L)oe=gm(ne,q,!0);else{oe="";for(var ie=0;ie<q;++ie)oe+=String.fromCharCode(k[ne+ie>>>0])}return ji(U),oe},toWireType(U,q){q instanceof ArrayBuffer&&(q=new Uint8Array(q));var ne,oe=typeof q=="string";oe||ArrayBuffer.isView(q)&&q.BYTES_PER_ELEMENT==1||Y("Cannot pass non-string to std::string"),L&&oe?ne=pm(q):ne=q.length;var ie=ql(4+ne+1),me=ie+4;if(O[ie>>>2>>>0]=ne,oe)if(L)fm(q,me,ne+1);else for(var Ee=0;Ee<ne;++Ee){var Re=q.charCodeAt(Ee);Re>255&&(ji(ie),Y("String has UTF-16 code units that do not fit in 8 bits")),k[me+Ee>>>0]=Re}else k.set(q,me>>>0);return U!==null&&U.push(ji,ie),ie},readValueFromPointer:ke,destructorFunction(U){ji(U)}})}var Bd=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,xm=(y,_,L)=>{var U=y>>>1,q=kd(w,U,_/2,L);if(q-U>16&&Bd)return Bd.decode(w.subarray(U>>>0,q>>>0));for(var ne="",oe=U;oe<q;++oe){var ie=w[oe>>>0];ne+=String.fromCharCode(ie)}return ne},ym=(y,_,L)=>{if(L??(L=2147483647),L<2)return 0;L-=2;for(var U=_,q=L<y.length*2?L/2:y.length,ne=0;ne<q;++ne){var oe=y.charCodeAt(ne);b[_>>>1>>>0]=oe,_+=2}return b[_>>>1>>>0]=0,_-U},_m=y=>y.length*2,bm=(y,_,L)=>{for(var U="",q=y>>>2,ne=0;!(ne>=_/4);ne++){var oe=O[q+ne>>>0];if(!oe&&!L)break;U+=String.fromCodePoint(oe)}return U},Mm=(y,_,L)=>{if(_>>>=0,L??(L=2147483647),L<4)return 0;for(var U=_,q=U+L-4,ne=0;ne<y.length;++ne){var oe=y.codePointAt(ne);if(oe>65535&&ne++,H[_>>>2>>>0]=oe,_+=4,_+4>q)break}return H[_>>>2>>>0]=0,_-U},wm=y=>{for(var _=0,L=0;L<y.length;++L){var U=y.codePointAt(L);U>65535&&L++,_+=4}return _};function Sm(y,_,L){y>>>=0,_>>>=0,L>>>=0,L=qe(L);var U,q,ne;_===2?(U=xm,q=ym,ne=_m):(U=bm,q=Mm,ne=wm),he(y,{name:L,fromWireType:oe=>{var ie=O[oe>>>2>>>0],me=U(oe+4,ie*_,!0);return ji(oe),me},toWireType:(oe,ie)=>{typeof ie!="string"&&Y(`Cannot pass non-string to C++ string type ${L}`);var me=ne(ie),Ee=ql(4+me+_);return O[Ee>>>2>>>0]=me/_,q(ie,Ee+4,me+_),oe!==null&&oe.push(ji,Ee),Ee},readValueFromPointer:ke,destructorFunction(oe){ji(oe)}})}function Em(y,_,L,U,q,ne){y>>>=0,_>>>=0,L>>>=0,U>>>=0,q>>>=0,ne>>>=0,De[y]={name:qe(_),rawConstructor:Qe(L,U),rawDestructor:Qe(q,ne),fields:[]}}function Am(y,_,L,U,q,ne,oe,ie,me,Ee){y>>>=0,_>>>=0,L>>>=0,U>>>=0,q>>>=0,ne>>>=0,oe>>>=0,ie>>>=0,me>>>=0,Ee>>>=0,De[y].fields.push({fieldName:qe(_),getterReturnType:L,getter:Qe(U,q),getterContext:ne,setterArgumentType:oe,setter:Qe(ie,me),setterContext:Ee})}var Tm=function(y,_){y>>>=0,_>>>=0,_=qe(_),he(y,{isVoid:!0,name:_,fromWireType:()=>{},toWireType:(L,U)=>{}})};function Cm(y,_){y>>>=0,_>>>=0,y=hn.toValue(y),_=hn.toValue(_),y.set(_)}var Hl=[],Rm=y=>{var _=Hl.length;return Hl.push(y),_},Pm=(y,_)=>{for(var L=new Array(y),U=0;U<y;++U)L[U]=Fd(O[_+U*4>>>2>>>0],`parameter ${U}`);return L},Im=(y,_,L)=>{var U=[],q=y(U,L);return U.length&&(O[_>>>2>>>0]=hn.toHandle(U)),q},Lm={},zd=y=>{var _=Lm[y];return _===void 0?qe(y):_},Dm=function(y,_,L){_>>>=0;var U=8,[q,...ne]=Pm(y,_),oe=q.toWireType.bind(q),ie=ne.map(Le=>Le.readValueFromPointer.bind(Le));y--;var me=new Array(y),Ee=(Le,Ye,Ke,nt)=>{for(var ct=0,mt=0;mt<y;++mt)me[mt]=ie[mt](nt+ct),ct+=U;var bt;switch(L){case 0:bt=hn.toValue(Le).apply(null,me);break;case 2:bt=Reflect.construct(hn.toValue(Le),me);break;case 3:bt=me[0];break;case 1:bt=hn.toValue(Le)[zd(Ye)](...me);break}return Im(oe,Ke,bt)},Re=`methodCaller<(${ne.map(Le=>Le.name)}) => ${q.name}>`;return Rm(Si(Re,Ee))};function Nm(y,_){return y>>>=0,_>>>=0,y=hn.toValue(y),_=hn.toValue(_),y==_}function Um(y,_){return y>>>=0,_>>>=0,y=hn.toValue(y),_=hn.toValue(_),hn.toHandle(y[_])}function Fm(y){y>>>=0,y>9&&(zr[y+1]+=1)}function Om(y,_,L,U,q){return y>>>=0,_>>>=0,L>>>=0,U>>>=0,q>>>=0,Hl[y](_,L,U,q)}function km(y){return y>>>=0,hn.toHandle(zd(y))}function Bm(){return hn.toHandle({})}function zm(y){y>>>=0;var _=hn.toValue(y);Fe(_),zl(y)}function Vm(y,_,L){y>>>=0,_>>>=0,L>>>=0,y=hn.toValue(y),_=hn.toValue(_),L=hn.toValue(L),y[_]=L}var Hm=()=>4294901760,Gm=(y,_)=>Math.ceil(y/_)*_,Wm=y=>{var _=Qo.buffer.byteLength,L=(y-_+65535)/65536|0;try{return Qo.grow(L),ve(),1}catch{}};function qm(y){y>>>=0;var _=k.length,L=Hm();if(y>L)return!1;for(var U=1;U<=4;U*=2){var q=_*(1+.2/U);q=Math.min(q,y+100663296);var ne=Math.min(L,Gm(Math.max(y,q),65536)),oe=Wm(ne);if(oe)return!0}return!1}var Xm=(y,_)=>{if(Vr)for(var L=y;L<y+_;L++){var U=$t(L);U&&Vr.set(U,L)}},Vr,jm=y=>(Vr||(Vr=new WeakMap,Xm(0,po.length)),Vr.get(y)||0),Gl=[],Ym=()=>Gl.length?Gl.pop():po.grow(1),Wl=(y,_)=>po.set(y,_),Vd=y=>{let _=y.length;return[_%128|128,_>>7,...y]},$m={i:127,p:127,j:126,f:125,d:124,e:111},Hd=y=>Vd(Array.from(y,_=>{var L=$m[_];return L})),Zm=(y,_)=>{var L=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Vd([1,96,...Hd(_.slice(1)),...Hd(_[0]==="v"?"":_[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),U=new WebAssembly.Module(L),q=new WebAssembly.Instance(U,{e:{f:y}}),ne=q.exports.f;return ne},Gd=(y,_)=>{var L=jm(y);if(L)return L;var U=Ym();try{Wl(U,y)}catch(ne){if(!(ne instanceof TypeError))throw ne;var q=Zm(y,_);Wl(U,q)}return Vr.set(y,U),U},Wd=y=>{Vr.delete($t(y)),Wl(y,null),Gl.push(y)};if(Mi(),at(),t.noExitRuntime&&(Ie=t.noExitRuntime),t.print&&(f=t.print),t.printErr&&(S=t.printErr),t.wasmBinary&&(M=t.wasmBinary),t.arguments&&(c=t.arguments),t.thisProgram&&(l=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=Gd,t.removeFunction=Wd;var qd,ql,ji,Jm,Km,Qo,po;function Qm(y){qd=y.L,ql=y.N,ji=y.O,Jm=Qo=y.J,Km=po=y.M}var eg={q:_e,C:ge,l:ft,x:le,F:be,i:dr,k:Jn,a:Bl,I:Ko,D:Qp,A:tm,z:nm,w:rm,c:sm,j:om,n:lm,d:cm,o:dm,E:vm,s:Sm,m:Em,h:Am,G:Tm,r:Cm,g:Dm,b:zl,p:Nm,H:Um,y:Fm,f:Om,t:km,u:Bm,e:zm,v:Vm,B:qm};function tg(y){y=Object.assign({},y);var _=U=>q=>U(q)>>>0,L=U=>()=>U()>>>0;return y.L=_(y.L),y.N=_(y.N),y._emscripten_stack_alloc=_(y._emscripten_stack_alloc),y.emscripten_stack_get_current=L(y.emscripten_stack_get_current),y}function ng(){xe();function y(){t.calledRun=!0,!E&&(re(),C?.(t),t.onRuntimeInitialized?.(),X())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),y()},1)):y()}var Hr;return Hr=await Ve(),ng(),Z?e=t:e=new Promise((y,_)=>{C=y,T=_}),e}var Up=pb;function Fp(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,r=[new K,new K,new K],s=new K,o=new K,a=new K,c=new K;function l(x){let g=~~(x.x*i),f=~~(x.y*i),S=~~(x.z*i);return`${g},${f},${S}`}let u=n.index?n.toNonIndexed():n,d=u.attributes.position,p={};for(let x=0,g=d.count/3;x<g;x++){let f=3*x,S=r[0].fromBufferAttribute(d,f+0),M=r[1].fromBufferAttribute(d,f+1),E=r[2].fromBufferAttribute(d,f+2);s.subVectors(E,M),o.subVectors(S,M);let P=new K().crossVectors(s,o).normalize();for(let C=0;C<3;C++){let T=r[C],N=l(T);N in p||(p[N]=[]),p[N].push(P)}}let h=new Float32Array(d.count*3),v=new bn(h,3,!1);for(let x=0,g=d.count/3;x<g;x++){let f=3*x,S=r[0].fromBufferAttribute(d,f+0),M=r[1].fromBufferAttribute(d,f+1),E=r[2].fromBufferAttribute(d,f+2);s.subVectors(E,M),o.subVectors(S,M),a.crossVectors(s,o).normalize();for(let P=0;P<3;P++){let C=r[P],T=l(C),N=p[T];c.set(0,0,0);for(let k=0,b=N.length;k<b;k++){let w=N[k];a.dot(w)>t&&c.add(w)}c.normalize(),v.setXYZ(f+P,c.x,c.y,c.z)}}return u.setAttribute("normal",v),u}var wl=class extends Qs{constructor(){super();let e=new cs;e.deleteAttribute("uv");let t=new Ir({side:Vn}),i=new Ir,r=new ml(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Xt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Xt(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Xt(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new Xt(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Xt(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new Xt(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new Xt(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let p=new Xt(e,lo(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let h=new Xt(e,lo(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let v=new Xt(e,lo(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);let x=new Xt(e,lo(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new Xt(e,lo(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let f=new Xt(e,lo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function lo(n){let e=new ci;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function o(l,u){n.dispatchEvent(new PointerEvent(l,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:l==="pointerdown"?1:0,bubbles:!0}))}function a(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let l of e.values())l.sent||(l.sent=!0,o("pointerdown",l.start))}}function c(l){if(l.pointerType!=="touch"||!l.isTrusted)return;let u=l.pointerId,d=e.get(u);if(l.type==="pointerdown"){l.stopImmediatePropagation(),e.set(u,{start:l}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(a,350)):e.size===2&&a();return}if((!d||!d.sent)&&l.stopImmediatePropagation(),!!d){if(l.type==="pointermove"){if(!i&&Math.hypot(l.clientX-d.start.clientX,l.clientY-d.start.clientY)>7){if(!r&&Math.abs(l.clientX-d.start.clientX)>1.4*Math.abs(l.clientY-d.start.clientY)){a();return}clearTimeout(t),n.classList.remove("touchPending"),r=!0}return}clearTimeout(t),!i&&!r&&l.type==="pointerup"&&(o("pointerdown",d.start),o("pointerup",l)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let l of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(l,c,!0);n.addEventListener("touchmove",l=>{i&&l.cancelable&&l.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",l=>l.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let l of e.values())l.sent&&o("pointercancel",l.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarFrame=function(n,e,t,i,r=1.12){return Math.max(1,i,t*e/Math.max(1,n))*r};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:r=8,low:s=-1.5,high:o=1.5,joint:a,home:c,begin:l,drag:u,finish:d,interrupt:p,pan:h=!0,anchor:v,direction:x=1}={}){let g=(J,G,ee)=>Math.max(G,Math.min(J,ee)),f=e.active,S=!1,M,E,P,C=0,T=0,N,k=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",b=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function w(){C||(C=requestAnimationFrame(()=>{C=0,t()}))}function H(J,G){if(!h)return;let ee=n.clientWidth,ae=n.clientHeight;e.panX=g(e.panX+J,-ee*.95,ee*.95),e.panY=g(e.panY+G,-ae*.95,ae*.95)}function O(J,G,ee){let ae=n.getBoundingClientRect(),ue=g(J,i,r),ye=ue/e.magnify,[Te,Ce]=v?.()||[ae.width/2,ae.height/2];H((G-ae.left-Te-e.panX)*(1-ye),(ee-ae.top-Ce-e.panY)*(1-ye)),e.magnify=ue}function B(){clearTimeout(N),cancelAnimationFrame(T),T=0,e.wheeling=!1}e.cancelCamera=B;function I(){let[J,G]=f.values();return{x:(J.x+G.x)/2,y:(J.y+G.y)/2,d:Math.hypot(J.x-G.x,J.y-G.y)}}function F(){P!=null&&d?.(P),P=null}function j(){B(),F(),S=!1,f.clear(),E=M=null,n.style.cursor=k()?"move":"grab",w()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",J=>{if(!(J.button===2||f.size>=2)){if(B(),p?.(),J.pointerType!=="touch"&&n.setPointerCapture(J.pointerId),f.set(J.pointerId,{x:J.clientX,y:J.clientY}),n.style.cursor="grabbing",f.size===2){S=!0,M=E=null,F(),n.dispatchEvent(new Event("panning"));return}M={x:J.clientX,y:J.clientY,t:J.timeStamp,button:J.button},!k()&&J.button===0&&(P=l?.(J))}}),n.addEventListener("pointermove",J=>{let G=f.get(J.pointerId);if(!G)return;let ee=f.size===2?I():null,ae=J.clientX,ue=J.clientY,ye=ae-G.x,Te=ue-G.y;if(f.set(J.pointerId,{x:ae,y:ue}),S){if(!ee)return;let Ce=I();H(Ce.x-ee.x,Ce.y-ee.y),ee.d>=10&&Ce.d>=10&&O(e.magnify*Ce.d/ee.d,Ce.x,Ce.y)}else{if(!M)return;Math.hypot(ae-M.x,ue-M.y)>5&&(M.moved=!0,E=null);let Ce=k()||M.button===1,Ve=Ce?null:a?.();if(P!=null&&!Ce){u?.(P,ye,Te,J);return}if(Ve&&Ve!=="camera"){let $e=document.querySelector('[data-joint="'+Ve+'"]');$e&&($e.value=String(+$e.value+(ye-Te)*.5),$e.dispatchEvent(new Event("input",{bubbles:!0})))}else if(h&&(Ce||J.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),H(ye,Te);else{let $e=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=x*ye*$e,e.pitch=g(e.pitch+Te*$e,s,o)}}w()});function Z(J){f.delete(J.pointerId)&&(!S&&M&&!M.moved&&M.button===0&&J.type==="pointerup"&&J.timeStamp-M.t<260&&Math.hypot(J.clientX-M.x,J.clientY-M.y)<7?E&&J.timeStamp-E.t<320&&Math.hypot(M.x-E.x,M.y-E.y)<24?(c?.(),E=null):E=M:E=null,M=null,F(),f.size||(S=!1,n.style.cursor=k()?"move":"grab"),w())}for(let J of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(J,Z);window.addEventListener("blur",j);let ve,xe,re;function X(){let J=Math.log(ve/e.magnify),G=b()||Math.abs(J)<.002;O(G?ve:e.magnify*Math.exp(.46*J),xe,re),T=G?0:requestAnimationFrame(X),t()}return n.addEventListener("wheel",J=>{if(J.preventDefault(),f.size)return;p?.();let G=J.deltaY*(J.deltaMode===1?16:J.deltaMode===2?n.clientHeight:1);ve=g((T?ve:e.magnify)*Math.exp(-g(G,-300,300)*.0015),i,r),xe=J.clientX,re=J.clientY,T||(T=requestAnimationFrame(X)),e.wheeling=!0,clearTimeout(N),N=setTimeout(()=>{e.wheeling=!1,w()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(w),e.observer.observe(n)):window.addEventListener("resize",w),e};function Op(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{t.cancelCamera?.(),Object.assign(t,{auto:!0,yaw:-1,pitch:1,magnify:1,panX:0,panY:0}),i()},t.home(),n.addEventListener("pointerdown",()=>t.auto=!1),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home,anchor:()=>[(n.clientWidth-Math.min(48,n.clientWidth*.15))/2,n.clientHeight/2]}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}var jn=n=>new K(...n),_w=new K(0,1,0),bw=2*Math.PI,Sl=(n,e,t)=>Math.max(e,Math.min(n,t));function kp(n,e,t,i,r,s,o){let a=Xr(e,o),c=new Uint8Array(t*t),l=new Uint8Array(t*t),u=t/i;for(let[d,p,h]of a){if(p<=0){for(let v=0;v<c.length;v++)c[v]++;continue}l.fill(0);for(let{points:v,indices:x}of n){let g=new Float32Array(v.length);for(let f=0;f<v.length;f+=3)g[f]=(v[f]-v[f+1]*d/p-r)*u+t/2,g[f+1]=(v[f+2]-v[f+1]*h/p-s)*u+t/2;for(let f=0;f<x.length;f+=3){let S=3*x[f],M=3*x[f+1],E=3*x[f+2];g[S+1]>g[M+1]&&([S,M]=[M,S]),g[M+1]>g[E+1]&&([M,E]=[E,M]),g[S+1]>g[M+1]&&([S,M]=[M,S]);let P=g[S+1],C=g[M+1],T=g[E+1];if(!(T<=0||P>=t||P===T))for(let N=Math.max(0,Math.ceil(P-.5));N<Math.min(t,T-.5);N++){let k=N+.5,b=k<C?S:M,w=k<C?M:E,H=g[S]+(k-P)*(g[E]-g[S])/(T-P),O=g[b]+(k-g[b+1])*(g[w]-g[b])/(g[w+1]-g[b+1]),B=Math.max(0,Math.ceil(Math.min(H,O)-.5)),I=Math.min(t,Math.ceil(Math.max(H,O)-.5));B<I&&l.fill(1,N*t+B,N*t+I)}}}for(let v=0;v<c.length;v++)c[v]+=l[v]}return c}function Al(n,e=.34,t=.76){return new Ir({color:n,roughness:e,metalness:t,side:Nn})}function wd(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function El(n,e,t,i){let r=new Xt(e,t);return r.position.copy(jn(i)),n.add(r),r}function mb(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}var gb=Al(13145420,.28,.85),Bp=(n=8369062)=>new dl({color:n,roughness:.34,metalness:0,clearcoat:.85,clearcoatRoughness:.12,side:Nn});function zp(n){let e=new Qs,t=new Js(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new al({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let we=new wl,We=new Ks(i);e.environment=We.fromScene(we,.04).texture,we.dispose(),We.dispose(),e.environmentIntensity=.75,i.toneMapping=rd,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new fl(16775404,9008482,.9),o=new Ho(16770747,3),a=new Ho(13891327,2.4);a.position.set(-1,1,-2);let c=new zi,l=new zi,u=new zi;e.add(c,l,u,s,o,a);let d=document.createElement("canvas");d.width=d.height=1024;let p=new zo(d);p.colorSpace=ai;let h=new ci({map:p,side:Nn,toneMapped:!1});p.anisotropy=8;let v=Al(8873025),x=new ci({map:p,side:Nn,toneMapped:!1,color:13816530}),g,f,S,M=0,E=!1,P=document.createElement("canvas"),C=P.getContext("2d"),T=n.clientWidth<500?1152:1536,N=T;P.width=P.height=N;let k=new zo(P);k.colorSpace=ai,k.anisotropy=4;let b=El(e,new Zs(1,1),new ci({map:k,toneMapped:!1,side:Nn}),[0,0,0]);b.rotation.x=-Math.PI/2,e.background=new wt(1449504);let w=Op(n,ht),H=new gl(c,14920258);H.visible=!1,e.add(H);let O=-1,B=-1;function I(we){if(we===B)return;B=we;let We=[c,f,l][we];H.visible=!!We,We&&H.setFromObject(We),ht()}n.addEventListener("part",we=>I(we.detail<0?O:we.detail)),n.addEventListener("pick",we=>{O=we.detail,I(O)}),n.addEventListener("pointerleave",()=>I(O)),n.addEventListener("pointermove",we=>{if(we.buttons||we.pointerType!=="mouse")return;let We=n.getBoundingClientRect(),Ie=new hs;Ie.setFromCamera(new Nt(2*(we.clientX-We.left)/We.width-1,1-2*(we.clientY-We.top)/We.height),t);let R=Ie.intersectObjects([c,f,l].filter(A=>A?.visible),!0)[0]?.object;for(;R&&![c,f,l].includes(R);)R=R.parent;I(R?[c,f,l].indexOf(R):O)});let F;n.addEventListener("pointerdown",we=>F=w.active.size>1?null:[we.clientX,we.clientY]),n.addEventListener("pointerup",we=>{if(!F||Math.hypot(we.clientX-F[0],we.clientY-F[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let We=n.getBoundingClientRect(),Ie=new hs;Ie.setFromCamera(new Nt(2*(we.clientX-We.left)/We.width-1,1-2*(we.clientY-We.top)/We.height),t);let R=Ie.intersectObjects([c,f,l].filter(A=>A?.visible),!0)[0];R&&n.dispatchEvent(new CustomEvent("pick",{detail:R.object===f?1:R.object.parent===c?0:2}))});let j,Z,ve,xe,re,X="scene",J=[],G=new K,ee=150,ae,ue,ye,Te,Ce=!1,Ve,$e=12683846,W=1516327;function xt(we,We,Ie){ve=we,xe=We,Ve=Ie,wd(c);let R=new Un;R.setAttribute("position",new bn(We.points,3)),R.setIndex(new bn(We.indices,1));let A=R.toNonIndexed();A.computeVertexNormals(),R.dispose();let Q=new wt(Ie),de=[],_e=A.attributes.position;for(let De=0;De<_e.count;De+=3){let Fe=we.planar||[De,De+1,De+2].every(st=>Math.hypot(_e.getY(st),_e.getZ(st))>we.radius*.998)||[De,De+1,De+2].every(st=>Math.abs(_e.getX(st))>we.length/2-.001)||[De,De+1,De+2].every(st=>_e.getY(st)<.001),ke=Q.clone().multiplyScalar(Fe?1.38:.055);for(let st=0;st<3;st++)de.push(ke.r,ke.g,ke.b)}A.setAttribute("color",new dn(de,3));let ge=Al(16777215,.34,.54);ge.vertexColors=!0,ge.envMapIntensity=.48,El(c,A,ge,[0,0,0]),we.planar&&(A.userData.assembled=_e.array.slice())}function pt(we,We,Ie,R){(We!==xe||Ve!==R.finish)&&xt(we,We,R.finish),re=Ie,re.references=R.references,X=R.view,w.fixed=X==="shadow"||X==="sun",Ce=R.explode,wd(u);let A=we.radius,Q=we.length,de=[[1,0,0],[0,1,0],[0,0,1]].map(le=>jn(Ie.forward(le)));c.quaternion.setFromRotationMatrix(new Kt().makeBasis(...de));let _e=de[0].y>=0?-1:1,ge=Math.min(...[0,1].map(le=>le*de[1].y))-Math.abs(de[2].y),De=JSON.stringify([R.receiver,de,Q]);if(E=R.follow,S!==De&&(f&&e.remove(f),g?.dispose(),f=null,g=Ml(R.receiver,we,Ie),S=De,g)){let le=Oe=>Ie.inverse(Oe);(g.vertices.some(Oe=>{let[ot,yt,et]=le(Oe);return Math.abs(ot)<Q/2&&yt>=0&&Math.hypot(yt,et)<A})||R.receiver.r<=A&&["coax","spiral"].includes(R.receiver.kind))&&(g.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),f=new Xt(g.g,R.receiver.material===ps?[h,x,x]:R.receiver.material==="Cer\xE1mica"?[h,Bp(16183524),gb]:[h,v,v]),e.add(f),v.color.set({Cer\u00E1mica:16183524,[oo]:16184558,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388,[ps]:1317146}[R.receiver.material]),v.transparent=h.transparent=R.receiver.finish==="Transl\xFAcido",v.opacity=h.opacity=v.transparent?.65:1,v.roughness=R.receiver.finish==="Mate"?.84:.32,v.metalness=["Cer\xE1mica",oo].includes(R.receiver.material)?.05:.52}let Fe=JSON.stringify([we.planar,we.separation,we.curved,we.arc,we.bend,we.edge,de,Q,A,R.post,R.gap,R.lift,R.lat,R.polar.forward([1,0,0]),R.polar.forward([0,1,0]),R.receiver,R.mounts,R.indexAngle,Ce]);if(Fe!==Z){wd(l);let le=Mp(R.polar),be=(Oe,ot)=>wp(_d(R.lib,we,R.gap,R.post+R.lift+Oe,0,le.lat,!1,le.index,ot),we,Ie,R.polar,le.lat,le.turn);j=Sp(R.lib,we,Ie,g,xe,be,R.mounts),g&&R.mounts&&(j.arms?j.mountError:j.mounts?.length!==2)&&(g.warning="Sujeci\xF3n incompleta. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.");for(let Oe of j.parts){let ot=new Un;ot.setAttribute("position",new dn(Oe.mesh.vertices.flat(),3)),ot.setIndex(Oe.mesh.faces.flat());let yt=Oe.smooth?Fp(ot,.7):ot.toNonIndexed();Oe.smooth||yt.computeVertexNormals(),yt!==ot&&ot.dispose();let et={Lat\u00F3n:$e,Aluminio:2372408,"Resina opaca":2372408,[oo]:16184558,Cer\u00E1mica:16051424,Bronce:11959875,Acero:11188412}[Oe.material]||W;El(l,yt,Oe.material==="Cer\xE1mica"?Bp():Al(et),Oe.dir.map(Dt=>Ce?Dt*(Oe.name==="16-soporte"?A*1.5+30:9):0))}Z=Fe}let ke=jn([0,j.H+8,0]);l.position.copy(ke),ue=ke.clone().add(jn(j.center));let st=ue.y;if(c.position.copy(ue),f){f.position.copy(ue);let le=j.parts.find(be=>be.name==="16-soporte")?.dir;Ce&&le?f.position.addScaledVector(jn(le),A*1.5):Ce&&(f.position.z+=A*2)}if(we.planar){let le=c.children[0].geometry,be=le.attributes.position;if(le.userData.expanded!==Ce){let Oe=le.userData.assembled;for(let ot=1;ot<Oe.length;ot+=3)be.array[ot]=Oe[ot]+(Ce&&ot>=3*xe.split?A*.7:0);be.needsUpdate=!0,le.computeBoundingSphere(),le.userData.expanded=Ce}}else Ce&&c.position.addScaledVector(de[0],10);if(o.position.copy(jn(Ie.world)).multiplyScalar(200),o.intensity=Ie.alt>0?3.5:0,e.updateMatrixWorld(!0),J=[...c.children,...l.children].map(mb),f){let le=f.geometry.attributes.position.clone().applyMatrix4(f.matrixWorld).array;J.push({points:le,indices:f.geometry.index.array,color:v.color,wall:!0}),Lp(g,J,Ie,ue,d,R.fast,bd(we,Ie,ue)),p.needsUpdate=!0}if(f&&E&&w.auto&&X==="scene"&&Ie.alt>0&&!we.seasonal){let le=jn(Ie.world).addScaledVector(de[0],-jn(Ie.world).dot(de[0])).normalize(),be=Ie.world[2]>0?-1:1;M=R.fast&&M?Sl(be,M-.12,M+.12):be;let Oe=le.applyAxisAngle(de[0],48*M*Math.PI/180);Oe.y+=.35,Oe.normalize(),w.yaw=Math.atan2(Oe.x,Oe.z),w.pitch=Sl(Math.asin(Oe.y),.3,1.3)}let Se=jn(Ie.world),Ge=le=>le.clone().addScaledVector(Se,-le.y/Se.y);ae=Ie.alt>.5?Ge(ue):new K;let lt=new gi;for(let le of[ue,ae,new K,ke])lt.expandByPoint(le);let Je=new gi;for(let le of[-Q/2,Q/2])for(let be of[-A,A]){let Oe=ue.clone().addScaledVector(de[0],le).addScaledVector(de[2],be);lt.expandByPoint(Oe),lt.expandByPoint(Oe.clone().addScaledVector(de[1],A)),Ie.alt>2&&Je.expandByPoint(Ge(Oe))}Ie.alt>2&&lt.union(Je),G=lt.getCenter(new K);let Ne=lt.getSize(new K);if(ee=Math.max(Ne.x,Ne.z,Ne.y,Q)*1.09,X==="detail"&&(G=ue.clone().addScaledVector(de[1],A*.4),ee=Q*1.1),X==="shadow"&&Ie.alt>2){G=ae.clone();let le=Je.getSize(new K);ee=Math.max(le.x,le.z,A*2)*1.12}if(Te=G.clone(),Te.y=0,ye=ee*2.45,X==="scene"&&(G=ue.clone().multiplyScalar(.5),ee=Math.max(Q*2,st*2),Te=G.clone(),Te.y=0,ye=Math.max(ee*3.2,...Ie.references.filter(le=>le.alt>=12).map(le=>2.35*(st+Q/2+A)/le.world[1]))),X==="scene"&&E&&!f&&Ie.alt>0&&(Te.copy(ae).multiplyScalar(.5),Te.y=0,ye=Math.max(ye,2.4*ae.length()+Q*2),ee=Math.max(ee,ae.length())),X==="scene"&&f&&(ye=Math.max(ye,Math.max(...g.vertices.map(le=>jn(le).length()))*3)),R.rays&&Ie.alt>0&&!Ce){let le=0,be=0;for(let Oe of we.cells){let ot=pr(we,Oe,Ie.local);if(ot.open?le>=16:be>=5)continue;ot.open?le++:be++;let yt=ue.clone().add(jn(Ie.forward([Oe.x,Oe.y||0,Oe.z]))),et=ot.open&&g?.trace(yt.clone().sub(ue),Se.clone().negate()),Dt=et?et.point.clone().add(ue):ot.open?Ge(yt):yt,zt=yt.clone().addScaledVector(Se,ot.open?A*2.35:ot.end/Math.max(.001,Ie.local[1])),cn=new Bo(new Un().setFromPoints([zt,Dt]),new eo({color:ot.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));cn.renderOrder=5,u.add(cn),ot.open&&El(u,new ul(.31,8,6),new ci({color:16757557}),Dt)}}let ft=R.fast;N=ft?Math.round(T*2/3):T,P.width!==N&&(k.dispose(),P.width=P.height=N);let qe=ft?1:7,Tt=Ie.alt>0?kp(J,Ie.world,N,ye,Te.x,Te.z,qe):null,Y=Ie.alt>0&&!f?kp([bd(we,Ie,ue)],Ie.world,N,ye,Te.x,Te.z,1):null,je=C.createImageData(N,N),he=je.data,Me=327;for(let le=0;le<N*N;le++){let be=le%N/N-.5,Oe=Math.floor(le/N)/N-.5;Me=Me*16807%2147483647;let ot=(Me/2147483647*7-3.5)*Sl((.5-Math.max(Math.abs(be),Math.abs(Oe)))*22,0,1),yt=Tt?1-Tt[le]/qe:0,et=(Tt?1:0)+Sl((.5-Math.max(Math.abs(be),Math.abs(Oe)))*22,0,1)*(yt-(Tt?1:0)+.012*Math.sin(75*be+12*Oe)),Dt=Y?.[le]?Dr.signal:Dr.table;for(let zt=0;zt<3;zt++)he[4*le+zt]=Dr.shadow[zt]+(Dt[zt]-Dr.shadow[zt])*et+ot*.35;he[4*le+3]=255}return C.putImageData(je,0,0),k.wrapS=k.wrapT=ir,b.position.copy(Te),b.scale.set(ye,ye,1),e.background.set(Ie.alt>0?1777697:790545),k.needsUpdate=!0,ht(),{receptor:g,height:st,check:g&&!R.fast?ao(g,we,Ie):null}}function ht(){if(H.visible&&[c,f,l][B]&&H.setFromObject([c,f,l][B]),!ve||!n.clientWidth||!n.clientHeight)return;if(X==="flat"&&g){let Je=document.getElementById("unfold");Je.width=d.width,Je.height=d.height,Je.getContext("2d").drawImage(d,0,0),Je.style.aspectRatio=g.width+"/"+g.height;return}let we=n.clientWidth,We=n.clientHeight,Ie=we/We,{yaw:R,pitch:A}=w,Q=new K(Math.sin(R)*Math.cos(A),Math.sin(A),Math.cos(R)*Math.cos(A));X==="shadow"&&Q.set(0,1,1e-5),X==="sun"&&(Q=jn(re.world)),b.visible=X!=="sun",t.up.set(0,1,0),X==="shadow"&&t.up.set(...ve.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(G).addScaledVector(Q,ee*3),t.lookAt(G),t.updateMatrixWorld();let de=new gi,_e=new K,ge=jn(re.world),De=Je=>de.expandByPoint(Je.clone().applyMatrix4(t.matrixWorldInverse));for(let Je of J.slice(0,X==="detail"||X==="shadow"?1:J.length)){let Ne=Je.points;for(let ft=0;ft<Ne.length;ft+=3)_e.fromArray(Ne,ft),X!=="shadow"&&De(_e),X==="scene"&&E&&!f&&re.alt>2&&De(_e.clone().addScaledVector(ge,-_e.y/ge.y)),X==="shadow"&&re.alt>2&&De(_e.addScaledVector(ge,-_e.y/ge.y))}if(X==="scene"&&!f)for(let Je of E?[re]:re.references.slice(0,1)){if(Je.alt<=(E?0:12))continue;let Ne=jn(Je.world),ft=J[0].points;for(let qe=0;qe<ft.length;qe+=3)_e.fromArray(ft,qe),De(_e.addScaledVector(Ne,-_e.y/Math.max(Ne.y,.045)))}de.isEmpty()&&De(G);let Fe=de.getSize(new K),ke=de.getCenter(new K),st=Math.min(48,we*.15),Se=globalThis.solarFrame(we-st,We,Fe.x,Math.max(ve.radius*1.6,Fe.y),1.12)/w.magnify,Ge=ke.x-(w.panX-st/2)*Se/We,lt=ke.y+w.panY*Se/We;if(Object.assign(t,{left:Ge-Se*Ie/2,right:Ge+Se*Ie/2,top:lt+Se/2,bottom:lt-Se/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),f&&(f.visible=X!=="shadow"),c.visible=l.visible=X!=="shadow",u.visible=X==="scene",i)i.setPixelRatio(w.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(we,We,!1),i.render(e,t);else{n.width=we,n.height=We;let Je=le=>{let be=le.project(t);return[(1+be.x)*we/2,(1-be.y)*We/2,be.z]},Ne=(le,be)=>Je(Te.clone().add(new K(le,0,be))),[ft,qe]=Ne(-ye/2,-ye/2),[Tt,Y]=Ne(ye/2,-ye/2),[je,he]=Ne(-ye/2,ye/2);if(r.fillStyle=re.alt>0?"#1b2021":"#0c1011",r.fillRect(0,0,we,We),r.save(),r.setTransform(Tt-ft,Y-qe,je-ft,he-qe,ft,qe),b.visible&&r.drawImage(P,0,0,1,1),r.restore(),X==="shadow")return;let Me=[];for(let{points:le,indices:be,color:Oe,wall:ot}of J){let yt=[];for(let et=0;et<le.length;et+=3)yt.push(Je(new K().fromArray(le,et)));for(let et=0;et<be.length;et+=3){let[Dt,zt,cn]=[yt[be[et]],yt[be[et+1]],yt[be[et+2]]];if((zt[0]-Dt[0])*(cn[1]-Dt[1])>(cn[0]-Dt[0])*(zt[1]-Dt[1]))continue;let di=new nr(...[0,1,2].map(Rn=>new K().fromArray(le,be[et+Rn]*3))).getNormal(new K);if(ot&&et<g.inner.length*3){let Rn=g.g.attributes.uv,bi=[be[et],be[et+1],be[et+2]].map(Mi=>[Rn.getX(Mi)*d.width,(1-Rn.getY(Mi))*d.height]);Me.push([Dt,zt,cn,Dt[2]+zt[2]+cn[2],bi]);continue}Me.push([Dt,zt,cn,Dt[2]+zt[2]+cn[2],(le===J[0].points?new wt(Ve):Oe.clone()).multiplyScalar(.45+Math.max(0,di.dot(jn(re.world)))).getStyle()])}}for(let[le,be,Oe,,ot]of Me.sort((yt,et)=>et[3]-yt[3])){if(Array.isArray(ot)){let bi=function(an){let Pn=((be[an]-le[an])*(di-et)-(Oe[an]-le[an])*(zt-et))/Rn,Zn=((Oe[an]-le[an])*(Dt-yt)-(be[an]-le[an])*(cn-yt))/Rn;return[Pn,Zn,le[an]-Pn*yt-Zn*et]},[[yt,et],[Dt,zt],[cn,di]]=ot,Rn=(Dt-yt)*(di-et)-(cn-yt)*(zt-et),Mi=bi(0),wi=bi(1);r.save(),r.beginPath();let Si=Math.sign((be[0]-le[0])*(Oe[1]-le[1])-(Oe[0]-le[0])*(be[1]-le[1]));for(let[an,Pn]of[[le,be],[be,Oe],[Oe,le]]){let Zn=.8*Si/(Math.hypot(Pn[0]-an[0],Pn[1]-an[1])||1),kr=(Pn[1]-an[1])*Zn,ys=(an[0]-Pn[0])*Zn;r.lineTo(an[0]+kr,an[1]+ys),r.lineTo(Pn[0]+kr,Pn[1]+ys)}r.closePath(),r.clip(),r.setTransform(Mi[0],wi[0],Mi[1],wi[1],Mi[2],wi[2]),r.drawImage(d,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=ot,r.lineWidth=.55,r.beginPath(),r.moveTo(...le.slice(0,2)),r.lineTo(...be.slice(0,2)),r.lineTo(...Oe.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let le of u.children.filter(be=>be.isLine)){let be=le.geometry.attributes.position;r.strokeStyle=le.material.color.getStyle(),r.beginPath();for(let Oe=0;Oe<2;Oe++)r.lineTo(...Je(new K().fromBufferAttribute(be,Oe)).slice(0,2));r.stroke()}}}return{update:pt,state:w,draw:ht,webgl:!!i,get kit(){return j},get receiver(){return g},surface:d}}var Tl,Vp,z=n=>document.getElementById(n),Wp=n=>document.querySelector(n),Fn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Hp=n=>Math.round(n*100)+" %",vb=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function xb(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=vb[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function yb(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function Cl(n,e,t,i){if(i?.startsWith("Micro"))return jl(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,c)=>Array.from({length:e},(l,u)=>+(o[4*(c*e+u)+3]>85)))}var Cd=n=>n.map(e=>z("font").value==="Digital"?xb(Fn(e)):z("font").value==="Typewriter"?yb(Fn(e)):Cl(Fn(e),31,13,z("font").value)),Ni=SunIdentity,Rl=Ni.route(),It=Rl.family==="ring"?Ni.last("digital"):Rl.mode,Lt=Rl.family==="planar",co=!1,ut=n=>Number(z(n).value),Fl=new URL(".",document.currentScript.src);Ni.mount(It,Lt);z("date").value=new Date().toISOString().slice(0,10);gh();cp();Tp();Ih(z);$d(z);z("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Forma de las l\xE1minas<select id="shape"><option value="flat">Planas</option><option value="curved">Curvas</option></select></label><label id="arcLabel">Arco<select id="arc"><option value="auto">Autom\xE1tico</option>'+[...ra].reverse().map(n=>'<option value="'+n+'">'+n+"\xB0</option>").join("")+'</select></label><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="40" value="4" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="3" value=".1" required></label><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');z("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var Pl=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),xs=()=>Object.fromEntries(Pl.map(n=>[n.id,n.value])),Gp=xs(),Il,Rd;function qi(n){for(let e of Pl)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var _b=["lat","lon","city","zone","date","locality","elev"],Sd=()=>Lt&&z("shape").value==="curved",qp=()=>(Lt?"planar.":"")+It;function Xp(n){if(n?.surface==="Blanco mate"&&(n={...n,surface:"Cer\xE1mica"}),!(n&&("screenSize"in n?["3.4","2.6","2"].includes(n.screenSize):n.receiver==="off")))return n;let t=["screenSize","mounts",..."screenSize"in n?n.surface===ps?["surface"]:[]:["receiver","surface","sheen"]];return Object.fromEntries(Object.entries(n).filter(([i])=>!t.includes(i)))}function jp(){Il=(Lt?"sunmagic.planar.3.":"sunmagic.3.")+It;let n=It==="digital";qi(Gp),z("font").value=It==="poem"?"MicroPlus":Lt||It==="custom"?"Micro":"Digital",z("count").value=n?19:It==="video"?7:3,z("center").value=n?"13:00":"12:00",z("width").value=Lt?.24:n?.66:It==="calendar"?.64:.52,z("webMin").value=n&&!Lt?Gp.webMin:.4,z("program").value="custom",Rd=xs();try{let i=JSON.parse(localStorage.getItem(Il));qi(Xp(i)),qi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}document.body.dataset.family=Lt?"planar":"digital";let e={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},t=z("defaults");Ni.refresh(document.body.dataset.family,It,e[It]),t.textContent="Restaurar modelo",z("variant").parentElement.after(t),document.title=(Lt?"SunPlanar \xB7 ":"")+Ni.program(It)+" \xB7 Taller solar"}jp();function Yp(){try{let n=JSON.parse(localStorage.getItem(Il))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var vn=zp(z("scene"));z("render").textContent=vn.webgl?"WebGL 2":"Canvas 3D";var Bt,jo=0,Pd=[],Yo,Ae,_i,cr,Di,Ft,Wi,On,Ll,Dl,xn=!1,rn=Yp(),Li="scene",on=0,Ed="",Sn,$o,gs=n=>z(n).getAttribute("aria-pressed")==="true",Yn=(n,e)=>z(n).setAttribute("aria-pressed",String(e));function Gn(){clearTimeout(Ll),Ll=null,z("play").textContent="\u25B6 Simular"}function ho(){cancelAnimationFrame(Dl),Dl=null,Yn("spin",!1)}function Zo(n){xn=!1,jo++,Gn(),z("status").hidden=!1,z("status").textContent=n,z("scene").hidden=!_i,_i&&(z("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),z("fit").disabled=!0,z("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])z(e).disabled=!0}var Xi=()=>z("program")?.value==="dual",Fr=()=>({m:Ae,mesh:_i,frames:cr,times:Xi()&&Ft?[...Ft.slice(0,-1),...Ft.map(n=>n+360)]:Ft,position:$n,target:uo,lib:Yo,sun:Sn,viewer:vn,valid:xn,minute:On,mode:It,center:Di,step:Wi});up(Fr,Cn,Nr,ao);var bb=Cp(Fr,Nr),Mb=vh(Fr,Cn),Pt,ur,vs;function ms(){if(z("sequenceData").value)return JSON.parse(z("sequenceData").value);let n=z("date").value,e=n.slice(0,4),t=ut("count"),i=parseInt(z("interval").value),r=Array.from({length:t},(o,a)=>z("center").valueAsNumber/6e4+(a-(t-1)/2)*i),s=It==="digital"?Cd(r):It==="poem"?aa[0].split(`
`).map(o=>Cl(o,48,14,"MicroPlus")):It==="calendar"?["-23","0","+23"].map(o=>Cl(o,17,5,"Micro")):It==="custom"?[jl("SOL",!1)]:r.map((o,a)=>la(It,0,a/Math.max(1,t-1)));return{date:n,n:t,step:i,center:z("center").value,kind:It==="calendar"?"point":"series",type:It==="digital"?"clock":"custom",preset:z("program").value,font:z("font").value,base:s,art:{},points:It==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:n,hour:z("center").value,duration:0}]}}function Ad(n,e=0){let t=Yi(n),i=z("font").value;z("font").value=n.font;let r=n.type==="clock"?Cd(t.map(u=>u.t+e)):n.base;z("font").value=i;let s=t.map((u,d)=>!e&&n.art[d]||r[d%r.length]),o=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,a=z("resolution").value==="native",c=a?Math.max(...s.map(u=>u[0].length)):ut("mx"),l=a?Math.max(...s.map(u=>u.length)):ut("my");if(!(c>=2&&c<=256&&l>=2&&l<=64))throw Error("Revisa la resoluci\xF3n");if(o&&s.some((u,d)=>n.texts[d]!=null&&(u.length>l||u[0].length>c)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,d)=>a||o&&n.texts[d]!=null?Yd(u,c,l):Eh(u,c,l))}function Id(n){let e=ga(n,ut("lat"));z("sequenceData").value=JSON.stringify(n),z("program").value=e.point?"custom":n.preset,z("font").value=n.font,z("center").value=Fn(e.center),z("count").value=e.slots.length,z("interval").value=n.step+" min",z("designDelta").value=e.slots[0].delta.toFixed(3)}function $p(n){xn&&(Gn(),n.date!==z("date").value?(z("date").value=n.date,On=n.t,Cn(!1)):ti(n.t))}var Ur=Ch(qp(),Ad,async n=>{let e=xs(),t=rn;Id(n),z("date").value=Yi(n)[0].date,rn=-1;let i=on+1;if(await Cn(),on!==i)return!1;if(!xn){let r=z("status").textContent;throw qi(e),rn=t,await Cn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},$p,ms,(n,e)=>Cl(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function Jo(n=!1){let e=ms();Id(e),Ur.recover(e,n)}Jo(!0);function Ld(){ur?.terminate(),ur=null,vs?.(Error("C\xE1lculo cancelado")),vs=null}var ui=$l(It,Fl,()=>{++on,Ld(),Cn(!1,!0)},()=>{xn&&ti(On)});function wb(n){return new Promise((e,t)=>{ur??(ur=new Worker(new URL("worker.js?v=070",Fl))),vs=t,ur.onmessage=({data:i})=>{vs=null,i.error?t(Error(i.error)):e(i.mesh)},ur.onerror=i=>{vs=null,ur.terminate(),ur=null,t(Error(i.message||"Motor no disponible"))},ur.postMessage(n)})}async function Cn(n=!0,e=!1){if(!Yo)return;z("fit").disabled=!1;let t=++on;if(vs&&Ld(),ui.idle(),e){if(!Tl){Zo("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),z("generate").disabled=!1;return}qi(Tl),rn=Vp}Gn(),clearTimeout($o),z("report").textContent="";try{for(let u of Pl)u.removeAttribute("aria-invalid");let i=Pl.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=ms();Pt=ga(r,ut("lat")),Di=Pt.center,co=Pt.calendar,Wi=+r.step,Ft=Pt.slots.map(u=>u.t);let s=Ft.length;if(!Pt.point&&(s-1)*Wi>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(Pt.point&&Pt.slots.some((u,d)=>Pt.slots.slice(0,d).some(p=>Math.hypot(u.delta-p.delta,(u.t-p.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(z("tracking").value==="auto"&&(z("trim").value=(Pt.point?Pt.tilt:jr(Qt(z("date").value),(s-1)*Wi/2)).toFixed(2)),yo(z("date").value,Di,ut("lon"),z("zone").value),cr=Ad(r),Xi()){let u=Ad(r,360);cr=cr.map((d,p)=>d.map((h,v)=>[...h,0,0,...u[p][v]]))}ui.dimensions(cr[0]);let o=ut("webMin"),a=z("lockD").value==="yes",c=Lt?{d:ut("diam"),w:ut("width")}:Rh(cr[0].length,ut("diam"),ut("width"),ut("ratio"),o,a,z("lockW").value==="yes");if(a&&c.d>ut("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(c.d*100)/100+" mm o reduce filas.");a||(z("diam").value=Math.ceil(c.d*1e4)/1e4),z("width").value=Math.max(.05,c.w),ui.dimensions(cr[0]);let l=JSON.stringify([o,cr,Pt.slots,Pt.point,Lt,z("shape").value,z("arc").value,ut("separation"),ut("foil"),ut("diam"),ut("width"),Wi,rn,ut("ratio"),ut("designDelta")]);if(l!==Ed){let u=Jl(cr,ut("diam")/2,ut("width"),Wi,co,rn);if(Lt)ph(u,Pt,ut("separation"),ut("foil"),o,z("shape").value,z("arc").value);else{Pt.point?Th(u,Pt):Ql(u,Pt.slots[0].delta,Wi),u.seasonal=co;let p=ut("ratio")/100;u.axial*=p,u.slot=Math.min(u.slot*p,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let h of u.columns)h.x*=p;for(let h of u.cells)h.x*=p;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((p,h)=>p+h.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");xn=!1;for(let p of["play","save","export","generate","fit","auto","audit","minute"])z(p).disabled=!0;ui.busy(Lt?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((p,h)=>p+h.cuts.length,0)+" conductos");let d=await wb(u);if(t!==on)return;_i=d,Ae=u,Ed=l}Sb();for(let[u,d]of[["col",Ae.cols],["row",Ae.rows]])z(u).max=d,z(u).value=Math.max(1,Math.min(d,Math.round(ut(u))||1));Bt=ih(ut("lat"),Qt(z("date").value)),z("minute").min=Bt.start,z("minute").max=Bt.end,z("rise").textContent=Bt.kind==="normal"?"\u2191 "+Fn(Bt.start):Bt.kind==="day"?"D\xEDa polar":"Noche polar",z("set").textContent=(Bt.kind==="normal"?"\u2193 ":"")+Fn(Bt.end),z("minute").disabled=z("play").disabled=!1,z("strip").replaceChildren();for(let[u,d]of Fr().times.entries()){let p=document.createElement("button");p.textContent=(Pt.point?Pt.slots[u].date.slice(5)+" \xB7 ":"")+Fn(d),p.disabled=!Pt.point&&(d<Bt.start||d>Bt.end||Bt.kind==="night"),p.onclick=()=>{Gn(),Pt.point?$p(Pt.slots[u]):ti(d)},z("strip").append(p)}z("span").textContent=Ae.cols+" \xD7 "+Ae.rows+" celdas \xB7 "+Fn(Ft[0])+" \u2013 "+Fn(Ft[s-1]+(Xi()?360:0)),z("size").textContent=z("dimensions").textContent=Ae.length.toFixed(1)+" \xD7 "+(2*Ae.radius).toFixed(1)+" \xD7 "+(Ae.curved?Ae.separation+Ae.thickness+Ae.bend*(1-Math.cos(Ae.edge)):Lt?Ae.separation+Ae.thickness:Ae.radius).toFixed(2)+" mm \xB7 Tabique "+(Lt?Ae.web:Ae.axial-Ae.slot).toFixed(2)+(Ae.curved?" mm \xB7 Arco "+Ae.arc+"\xB0 \xB7 Radio interior "+Ae.bend.toFixed(1):"")+" mm \xB7 "+(_i.volume/1e3).toFixed(1)+" cm\xB3",z("status").textContent="",z("status").hidden=!0,z("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])z(u).disabled=!1;if(xn=!0,Mb(),Ur.refresh(),ui.sync(Ae),Dd(),Lt){let u=Ae.curved?50*Ae.thickness/Ae.bend:0,d=[Ae.missed?.length?Ae.missed.length===1?"1 hora incompleta":Ae.missed.length+" horas incompletas":"",u>1?"l\xE1mina r\xEDgida para curvar":"",Ae.web<ut("wallLimit")?"tabique fino":"",Ae.width<ut("detailLimit")?"abertura peque\xF1a":"",Ae.merged?Ae.merged+" ventanas unidas":""].filter(Boolean);z("risk").textContent=d.length?"\u26A0 Revisar \xB7 "+d.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",z("buildAdvice").textContent=z("exportAdvice").textContent="Dos l\xE1minas de "+Ae.thickness+" mm. Hueco libre "+(Ae.separation-Ae.thickness).toFixed(3)+" mm. Abertura "+Ae.width+" mm. Tabique m\xEDnimo de dise\xF1o "+Ae.web.toFixed(3)+" mm. "+(Ae.curved?"Radio interior "+Ae.bend.toFixed(1)+" mm. Se cortan en plano, con "+Ae.spans.back.toFixed(1)+" mm de desarrollo la entrada y "+Ae.spans.front.toFixed(1)+" mm la salida, y se curvan al meterlas en el marco. "+(u>1?"Con este grosor se estiran un "+u.toFixed(1)+" % al curvarlas. Usa una l\xE1mina m\xE1s fina o imprime el modelo 3D. ":"El modelo STL ya sale curvado. "):"")+"Comprueba el ancho de corte y las fugas antes de fabricar."}else Zd(z,Ae);bb(),Pd=[],Rb(++jo),ti(n?Ft[Pt.point?0:Math.floor(s/2)]:On??Di),Tl=xs(),Vp=rn;try{localStorage.setItem(Il,JSON.stringify({...xs(),blocked:rn})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(_b.map(u=>[u,z(u).value]))))}catch{}}catch(i){if(t!==on)return;Zo(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===on&&(ui.idle(),z("generate").disabled=!1,z("fit").disabled=!xn)}}var $n=(n,e)=>qr(ut("lat"),e,n,Di+(Xi()&&n>=720?360:0),ut("trim"),co,ut("offset"));function Sb(){if(z("receiver").value!=="screen")return;let n=Qt(z("date").value),e=[];if(Pt.point)for(let i of Pt.slots)e.push({s:$n(i.t,i.delta),label:i.date.slice(8)+"/"+i.date.slice(5,7),major:!0,program:!0});else{for(let i of Ft)e.push({s:$n(i,n),label:Fn(i),major:i%60===0||Ft.length<8,program:!0});for(let i=Math.ceil(Ft[0]/60)*60;i<=Ft.at(-1);i+=60)Ft.includes(i)||e.push({s:$n(i,n),label:Fn(i),major:!0})}let t=lp({m:Ae,marks:e,scale:ut("screenSize"),color:z("surface").value===ps?"#e9d9b4":void 0,titles:[Pt.point?"D\xCDA / MES":"HORA SOLAR","LATITUD "+ut("lat").toFixed(1).replace(".",",")+"\xB0"]});if(t){z("radius").value=t.r,z("aperture").value=t.arc,z("envelope").value=JSON.stringify(t.profile),z("marks").value=JSON.stringify(t.art);for(let i of["rx","ry","rz","tilt"])z(i).value=0}}var uo=(n,e)=>Pt.point?Ah(Pt,n,e):co?e<-11.72?0:e>11.72?2:1:Math.round((n-(Xi()&&n>=720?360:0)-Ft[0])/Wi);function Eb(n=!1){if(xn){Li==="shadow"&&z("receiver").value!=="off"&&(Li="flat",Yn("shadow",!1),Yn("flat",!0)),Li==="flat"&&z("receiver").value==="off"&&(Li="scene",Yn("flat",!1),Yn("sceneView",!0)),z("scene").hidden=!1;let e=vn.update(Ae,_i,Sn,{receiver:Md(),indexAngle:-(Di-720)/4+ut("offset"),mounts:z("mounts").value==="yes",lib:Yo,lat:ut("lat"),post:ut("post"),gap:ut("clearance"),polar:co?Sn:qr(ut("lat"),0,720,Di+(Xi()&&On>=720?360:0),0,!1,ut("offset")),follow:gs("follow"),view:Li,references:[720,Di].map(t=>$n(t,Qt(z("date").value))),fast:n,rays:gs("rays"),explode:gs("explode"),lift:ut("lift"),finish:z("finish").value});Dp(e,Li==="flat",Ae)}}function ti(n,e=!1){if(!xn)return;On=n=Math.min(Bt.end,Math.max(Bt.start,Math.round(n))),z("minute").value=n;let t=z("date").value,i=Qt(t);Sn=$n(n,i);let r=Zp(n,i),s=ri(Ae,Sn,r,!e);Ph(Ae,r,s,Td),z("state").textContent=Cb[fr(Sn,s,r>=0)],Ul(),Wp("output").textContent=Fn(n),Xi()&&(z("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),z("civil").textContent=yo(t,n,ut("lon"),z("zone").value),z("metrics").innerHTML=["Altura "+Sn.alt.toFixed(1)+"\xB0","Se\xF1al "+Hp(s.signal),"Fuga "+Hp(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),z("notice").textContent=[Ae.missed?.length?"Con este arco faltan puntos a las "+Ae.missed.map(({k:a})=>(Pt.point?Pt.slots[a].date.slice(5)+" ":"")+Fn(Pt.slots[a].t)).join(", ")+". Reduce el arco o el espesor, o ampl\xEDa la abertura y la separaci\xF3n":"",vn.kit&&vn.receiver&&vn.kit.center[1]+vn.kit.H+8+vn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",Sn.alt<=0?"Sol bajo el horizonte":Sn.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Ae.axial-Ae.slot<.35?"Tabiques menores de 0,35 mm":"",gs("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",rn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(z("strip").children).forEach((a,c)=>a.setAttribute("aria-pressed",String(Fr().times[c]===n&&(!Pt.point||c===r))));let o=z("strip").querySelector('[aria-pressed="true"]');if(o){let a=z("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}Eb(e),Td()}var Nl=()=>Ae.cells[(ut("row")-1)*Ae.cols+ut("col")-1];function Ab(n,e,t){let[i,r,s]=Sn.local,o=Math.floor(e.id/Ae.cols),a=230/(Ae.separation+2*Ae.thickness),c=Ae.bend+Ae.separation,l=g=>300+a*(g-e.z),u=g=>285-a*(g-e.y),d=(g,f,S)=>{let M=(E,P)=>{n.beginPath();for(let C of[g,g+Ae.thickness]){let T=Array.from({length:121},(N,k)=>E+(P-E)*(C===g?k:120-k)/120);for(let N of T)n.lineTo(l(C*Math.sin(N)),u(C*Math.cos(N)-Ae.bend))}n.closePath(),n.fill()};n.fillStyle=S,M(-Ae.edge,Ae.edge),n.fillStyle="#efe5cd";for(let[E,P]of f)M(E,P)},p=Ae.rowsAt.flatMap((g,f)=>Ae.cells[f*Ae.cols+e.col].windows.length?[[g.lo,g.hi]]:[]);d(Ae.bend,p,"#223535"),d(c,Ae.rowsAt.flatMap((g,f)=>Ae.cells[f*Ae.cols+e.col].windows.map(S=>[S.lo,S.hi])),"#223535");let h=t.open?Ae.separation*1.35:t.end,v=s/Math.max(1e-4,r),x=t.open?-Ae.separation*.12:0;n.beginPath(),n.moveTo(l(e.z+v*x),u(e.y+x)),n.lineTo(l(e.z+v*h),u(e.y+h)),n.lineWidth=4,n.strokeStyle=t.open?"#168459":"#b65229",n.stroke(),z("probe").textContent=(Sn.alt<=0?"Noche":t.open?"Paso libre":"Bloqueado")+" \xB7 Fila "+(o+1)+" a "+(e.phi*180/Math.PI).toFixed(1)+"\xB0 del centro del arco \xB7 "+Ae.separation+" mm entre l\xE1minas",z("block").textContent=rn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}function Td(){if(!xn||!Nl())return;let n=z("cut").getContext("2d"),e=Nl(),t=Ae.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),Lt){let s=pr(Ae,e,Sn.local);if(Ae.curved)return Ab(n,e,s);n.fillStyle="#223535";let o=560/Ae.pitch;for(let[a,c]of[[265,Ae.front],[60,Ae.back]]){n.fillRect(20,a,560,12),n.save(),n.fillStyle="#efe5cd";for(let l of c)e.x+Ae.length/2>=l.x&&e.x+Ae.length/2<=l.x+l.w&&Math.abs(l.y+l.h/2-Ae.height/2-e.z)<Ae.pitch/2&&n.fillRect(300+o*(l.y-Ae.height/2-e.z),a,l.h*o,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+o*s.end*Sn.local[2]/Math.max(1e-4,Sn.local[1]),277-217*s.end/Ae.separation),n.lineWidth=4,n.strokeStyle=s.open?"#168459":"#b65229",n.stroke(),z("probe").textContent=(Sn.alt<=0?"Noche":s.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+Ae.separation+" mm",z("block").textContent=rn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";for(let{z:s,slope:o}of Ae.columns[e.col].cuts)n.beginPath(),n.moveTo(s-Ae.width/2,0),n.lineTo(s+Ae.width/2,0),n.lineTo(s+Ae.width/2+o*t,t),n.lineTo(s-Ae.width/2+o*t,t),n.fill();n.restore();let r=pr(Ae,e,Sn.local);n.lineWidth=3/i,n.strokeStyle=r.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+r.end*Sn.local[2]/Math.max(Sn.local[1],1e-8),r.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),z("probe").textContent=Sn.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",z("block").textContent=rn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}z("block").onclick=()=>{Nl()&&(rn=rn>=0?-1:Nl().id,Cn(!1))};z("date").onchange=()=>Cn(!1);Wp("aside").onchange=n=>{if(n.target.id==="shape"){Dd();let[e,t]=Sd()?[["4","0.24"],["5","0.3"]]:[["5","0.3"],["4","0.24"]];It==="digital"&&+z("separation").value==+e[0]&&+z("width").value==+e[1]&&([z("separation").value,z("width").value]=t)}if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&It==="digital"){let e=(ut("count")-1)*Wi/2;z("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(z("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(z("city").value="Personalizada"),["row","col"].includes(n.target.id))return Td();["count","center","interval","font"].includes(n.target.id)&&(rn=-1),Cn(["count","center","interval","program"].includes(n.target.id))}};z("align").onclick=()=>{z("tracking").value="auto",Cn(!1)};z("auto").onclick=async()=>{if(Gn(),z("lockW").value==="yes"){z("notice").textContent="Libera la ranura para optimizar.";return}let n=++on,e=Qt(z("date").value),t=Math.min(6,Ae.pitch*.89,Ae.pitch-ut("webMin"),Ae.radius*Math.tan(Wi*Math.PI/720)*1.32),i=-1/0,r=Ae.width;z("auto").disabled=!0,z("audit").disabled=!0,z("fit").disabled=!0;let s=Math.max(1,Math.ceil((Ft[Ft.length-1]-Ft[0])*Ae.cells.length*Ft.length/18e4));for(let o=4;o<=13;o++){if(z("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(d=>setTimeout(d,0)),n!==on)return;let a={...Ae,width:Math.max(.05,o*t/13)},c=0,l=new Set(Fr().times);for(let d=Ft[0];d<=Ft[Ft.length-1];d+=s)l.add(d);let u=Pt.point?Pt.slots:[...l].map(d=>({t:d,delta:e}));for(let{t:d,delta:p}of u){let h=ri(a,$n(d,p),uo(d,p),!0);c+=(Ft.includes(d)?3:1)*((ws(h)?1:0)+h.signal*.1-h.leak*.25)}c>i&&(i=c,r=a.width)}z("width").value=r.toFixed(3),await Cn(!1),!(!xn||on!==n+1)&&(z("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};z("minute").oninput=n=>{Gn(),ti(+n.target.value,!0),clearTimeout($o),$o=setTimeout(()=>ti(On),160)};z("play").onclick=()=>{if(Yn("explode",!1),clearTimeout($o),Ll){Gn(),ti(On);return}On>=Bt.end&&ti(Bt.start,!0),z("play").textContent="\u2161 Pausa";let n=performance.now(),e=On>=Bt.end?Bt.start:On;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*ut("speed"),n=i,e>=Bt.end){Gn(),ti(Bt.end);return}Math.floor(e)!==On&&ti(Math.floor(e),!0),Ll=setTimeout(t,32)}t()};z("scene").addEventListener("pointerdown",ho);document.addEventListener("visibilitychange",()=>{document.hidden&&(Gn(),ho())});function Or(n){Li=n;for(let e of["sceneView","shadow","sun","detail","flat"])Yn(e,(e==="sceneView"?"scene":e)===Li);n!=="scene"&&(ho(),Yn("explode",!1),Yn("rays",!1)),vn.state.home(),ti(On)}z("flat").onclick=()=>Or("flat");z("follow").onclick=()=>{Yn("follow",!gs("follow")),vn.state.auto=!0,ti(On)};z("sceneView").onclick=()=>Or("scene");z("detail").onclick=()=>Or("detail");z("shadow").onclick=()=>Or("shadow");z("sun").onclick=()=>Or("sun");for(let n of["rays","explode"])z(n).onclick=()=>{Gn();let e=gs(n);Li!=="scene"&&Or("scene"),Yn(n,!e),Yn(n==="rays"?"explode":"rays",!1),ti(On)};z("spin").onclick=()=>{if(Dl)return ho();Li!=="scene"&&Or("scene"),Yn("spin",!0);function n(){vn.state.auto=!1,vn.state.yaw+=.009,vn.draw(),Dl=requestAnimationFrame(n)}n()};z("reset").onclick=()=>{ho(),Yn("explode",!1),Yn("rays",!1),Or("scene")};for(let n of["minus","plus"])z(n).onclick=()=>{vn.state.cancelCamera(),vn.state.magnify=Math.max(.32,Math.min(8,vn.state.magnify*(n==="plus"?1.25:.8))),vn.draw()};z("audit").onclick=async()=>{if(Pt.point){let d=0,p=++on;for(let[h,v]of Pt.slots.entries()){if(await new Promise(g=>setTimeout(g,0)),on!==p)return;let x=$n(v.t,v.delta);x.alt>0&&ws(ri(Ae,x,h,!0))&&d++}z("report").textContent=d+" de "+Pt.slots.length+" fechas con lectura clara";return}let n=++on,e=+z("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=ws,r=Fr().times,s=[],o=0,a=0,c=0;z("audit").disabled=!0,z("auto").disabled=!0,z("fit").disabled=!0;let l=()=>new Promise(d=>setTimeout(d,0));for(let d=0;d<t;d++){if(d%8===0&&(z("report").textContent="D\xEDa "+(d+1)+" de "+t,await l(),n!==on))return;let p=Qt(new Date(Date.UTC(e,0,d+1)).toISOString().slice(0,10));i(ri(Ae,$n(Di,p),uo(Di,p),!1))&&o++}let u=Qt(z("date").value);for(let d=r[0];d<=r[r.length-1];d++){if(d%5===0&&(z("report").textContent="Comprobando "+Fn(d),await l(),n!==on))return;let p=i(ri(Ae,$n(d,u),uo(d,u),!0));p||a++,r.includes(d)&&(p?c++:s.push(Fn(d)))}z("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+c+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",z("audit").disabled=!1,z("auto").disabled=!1,z("fit").disabled=!1};function Nr(n,e,t="gnomon"){if(!xn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:It,planar:Lt,releases:Fi})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(Lt?"sunplanar-":"sun")+It+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}z("help").onclick=()=>{Gn(),location.href=new URL("guia.html?instrument="+It+(Lt?"&family=planar":""),Fl)};z("export").onclick=()=>z("files").showModal();z("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!xn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return z("save").click();if(e==="png")return vn.draw(),(Li==="flat"?vn.surface:z("scene")).toBlob(r=>Nr(e,r));if(Lt&&["stl","step","svg"].includes(e)){let r=z("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return Nr(e,oa(Ae,r),s);let o=sa(Ae,r);return e==="step"&&o.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):Nr(e,(e==="step"?Yr:Ei)(o),s)}if(e==="step"&&_i.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<_i.points.length;r+=3)t.push(Array.from(_i.points.subarray(r,r+3)));for(let r=0;r<_i.indices.length;r+=3)i.push(Array.from(_i.indices.subarray(r,r+3)));if(e==="openscad")return Nr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");Nr(e,(e==="step"?Yr:Ei)({vertices:t,faces:i}))};var Tb=Ni.project({panel:z("project"),here:()=>({family:Lt?"planar":"digital",mode:It}),save:()=>({mode:It,planar:Lt,version:3,releases:Fi,values:xs(),blocked:rn}),restore:()=>z("defaults").click(),async open(n){let e=xs(),t=rn;try{if(n.mode!==It||n.version!==2&&!!n.planar!==Lt||![2,3].includes(n.version))throw Error("Proyecto incompatible");if(qi(Rd),n.version===2&&(Lt?(n.values.gap&&(n.values.separation=n.values.gap),n.values.slit&&(n.values.width=n.values.slit),n.values.thickness&&(n.values.foil=n.values.thickness)):delete n.values.width),n.values.designDelta||(z("designDelta").value=0),qi(Xp(n.values)),rn=Number.isInteger(n.blocked)?n.blocked:-1,Jo(),await Cn(),!xn)throw Error("Geometr\xEDa no v\xE1lida")}catch(i){throw qi(e),rn=t,Jo(),await Cn(),i}}});z("defaults").onclick=()=>{Gn(),Ur.pause(),ui.profile(It,Lt);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(e=>z(e)).map(e=>[e,z(e).value]));qi(Rd),qi(n),gs("pan")&&z("pan").click(),rn=-1,Jo(),Cn(),z("reset").click()};z("tone").addEventListener("click",()=>{xn&&Ul()});var Cb={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},Zp=(n,e)=>Pt.point?uo(n,e):n<Ft[0]||n>Ft[Ft.length-1]+(Xi()?360:0)?-1:uo(n,e);function Ul(){let n=z("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=c=>i*(c-Bt.start)/Math.max(1,Bt.end-Bt.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(Ft[0]),0,s(Ft[Ft.length-1]+(Xi()?360:0))-s(Ft[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[c,l,u,d,p]of Pd)t.fillStyle=a[d],t.fillRect(s(c),109,Math.ceil(s(c+p)-s(c)),10),t.fillStyle="#81d6bc",t.fillRect(s(c),104-l*96,Math.ceil(s(c+p)-s(c)),l*96),t.fillStyle="#ff857c",u&&t.fillRect(s(c),104-u*96,Math.ceil(s(c+p)-s(c)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let c=0;c<1440;c+=120)s(c)>29&&s(c)<i-29&&t.fillText(Fn(c),s(c),145);Number.isFinite(On)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(On)),0,3,118))}async function Rb(n){let e=Qt(z("date").value),t=Math.max(1,Math.ceil((Bt.end-Bt.start)/350));z("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...Fr().times.filter(a=>a>=Bt.start&&a<=Bt.end),Bt.end])];for(let a=Bt.start;a<Bt.end;a+=t)i.push(a);let r=[...new Set(i)].sort((a,c)=>a-c),s=0,o=performance.now();for(let[a,c]of r.entries()){if(n!==jo)return;let l=$n(c,e),u=Zp(c,e),d=ri(Ae,l,u,!1),p=fr(l,d,u>=0);Pd.push([c,d.signal,d.leak,p,(r[a+1]??c+1)-c]),p==="clear"&&s++,performance.now()-o>14&&(Ul(),await new Promise(h=>setTimeout(h,10)),o=performance.now())}n===jo&&(Ul(),z("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}z("curve").onclick=n=>{if(!xn)return;Gn();let e=n.target.getBoundingClientRect();ti(Bt.start+(Bt.end-Bt.start)*(n.clientX-e.left)/e.width)};z("six").hidden=It!=="digital";z("six").onclick=()=>{z("program").value="custom",z("center").value="13:00",z("count").value=1+360/parseInt(z("interval").value),rn=-1,z("lockW").value!=="yes"&&(z("width").value=(.66*ut("diam")/30).toFixed(3)),z("designDelta").value=Qt(z("date").value).toFixed(2),z("align").click()};z("fit").onclick=async()=>{if(!xn)return;if(Pt.point||ms().type!=="clock"||Object.keys(ms().art).length||z("lockW").value==="yes"){z("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Xi()||z("resolution").value!=="native"||ut("webMin")){z("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Gn();let n=++on,e=Qt(z("date").value),t=(Ft[Ft.length-1]-Ft[0])/2,i=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];z("fit").disabled=!0,z("auto").disabled=z("audit").disabled=!0;try{for(let o of i){let a=Array.from({length:1+2*t/o},(l,u)=>Di-t+u*o),c=Cd(a);if(!(c.flat(2).reduce((l,u)=>l+u,0)>8500))for(let l of[...new Set(z("lockD").value==="yes"?[ut("diam")]:[18,24,30,40,ut("diam")])]){let u=Jl(c,l/2,.5,o,!1,rn);Ql(u,ut("designDelta"),o);let d=ut("ratio")/100;if(u.slot*=d,u.axial*=d,!(u.axial-u.slot<.35)){for(let p of z("lockW").value==="yes"?[ut("width")]:[.32,.48,.66,.72,1.05]){if(p>=u.pitch*.9)continue;u.width=p;let h=0,v=0,x=Math.ceil(a.length/13),g=0;for(let f=0;f<a.length;f+=x){let S=ri(u,$n(a[f],e),f,!1),M=ws(S);if(M&&v++,h+=Number(M)+S.signal*.3-S.leak*.45,g++,f+1<a.length){let E=ri(u,$n(a[f]+o*.35,e),f,!1);h+=.2*E.signal-.15*E.leak}}h=h/g-.003*l-.003*o,s.push({score:h,diameter:l,width:p,interval:o,count:a.length,clear:v,n:g,base:{...u},seq:a})}if(z("notice").textContent="Comparando \xD8 "+l+" mm \xB7 "+o+" min\u2026",await new Promise(p=>setTimeout(p,0)),n!==on)return}}}for(let o of s.sort((a,c)=>c.score-a.score).slice(0,4)){let a=0;for(let[l,u]of o.seq.entries()){let d=ri(o.base,$n(u,e),l,!0);if(ws(d)&&a++,l%3===0&&(z("notice").textContent="Validando finalistas \xB7 "+Fn(u),await new Promise(p=>setTimeout(p,0)),n!==on))return}let c=o.score+2*a/o.count;(!r||c>r.score)&&(r={...o,score:c,clear:a,n:o.count})}if(!r){z("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}z("diam").value=r.diameter,z("width").value=r.width,z("count").value=r.count,z("interval").value=r.interval+" min",Id({...ms(),n:r.count,step:r.interval,preset:"custom"}),Ur.recover(ms()),await Cn(!1),z("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{xn&&(z("fit").disabled=z("audit").disabled=z("auto").disabled=!1)}};Np({refresh:()=>Cn(!1),save:Nr,viewer:vn,get:()=>({m:Ae,times:Ft,position:n=>$n(n,Qt(z("date").value)),token:on}),stop:Gn});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=z(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=on;ui.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===on&&await t(i)}finally{r===on&&ui.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=z(n).onclick;e&&(z(n).onclick=async t=>{ui.busy(z(n).title||z(n).textContent);try{await e(t)}finally{vs||ui.idle()}})}z("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');z("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');z("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');function Dd(){z("arcLabel").hidden=!Sd(),z("sheetLabel").previousElementSibling.textContent=Lt?Sd()?"L\xE1minas curvas. El SVG es el corte en plano. STL y STEP salen curvados":"L\xE1minas independientes":"Gnomon"}function Jp(){ui.profile(It,Lt),z("sheetLabel").hidden=z("laser").hidden=!Lt,z("files").querySelector("h2").textContent=Lt?"Exportar SunPlanar":"Exportar gnomon",Dd(),z("formats").nextElementSibling.hidden=Lt,z("transfer").textContent="Copiar a "+(Lt?"SunDigital":"SunPlanar"),z("generate").textContent=Lt?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",z("width").closest("label").firstChild.textContent=Lt?"Abertura \xB7 mm":"Ranura \xB7 mm",z("six").hidden=Lt||It!=="digital"}var Xo,yi;z("transfer").onclick=()=>{try{let n=Lt?"digital":"planar",e=(Lt?"":"planar.")+It,t=Ur.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;Xo={dest:n,mode:It,draft:t},location.hash=Ni.hash(n,It)}catch(n){z("pending").textContent=n.message}};function Kp(){let n=Ni.route();++on,++jo,Gn(),ho(),Ur.pause(),clearTimeout($o),Ld(),ui.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(yi)return;yi=document.createElement("iframe"),yi.title="SunRing",yi.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",yi.src="/sunring-design/?v="+encodeURIComponent(Fi.ring),document.body.append(yi);return}if(yi){yi.remove(),yi=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(It=n.mode,Lt=n.family==="planar",rn=-1,Tl=null,Ed="",_i=null,Ae=null,xn=!1,jp(),rn=Yp(),Jp(),Ur.profile(qp()),Jo(!0),Xo?.dest===n.family&&Xo.mode===It)try{Ur.loadDraft(Xo.draft),z("sequence").open=!0,z("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){z("pending").textContent=e.message}Xo=null,z("reset").click(),Zo("Preparando "+Ni.label(n.family)+"\u2026"),Cn()}addEventListener("message",n=>{if(n.origin!==location.origin||!yi||n.source!==yi.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=Ni.hash(e,Ni.last(e)))});addEventListener("hashchange",Kp);Jp();Rl.family==="ring"&&(history.replaceState(null,"","#ring"),Kp());Zo("Preparando geometr\xEDa\u2026");Up({locateFile:()=>new URL("geometry.wasm",Fl).href}).then(n=>{Yo=n,Yo.setup(),yi||Promise.resolve(Cn()).then(()=>Tb.resume())}).catch(n=>{Zo("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
