(()=>{var ng=Object.create;var ql=Object.defineProperty;var ig=Object.getOwnPropertyDescriptor;var rg=Object.getOwnPropertyNames;var sg=Object.getPrototypeOf,og=Object.prototype.hasOwnProperty;var ag=(n,e,t)=>e in n?ql(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var lg=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var _s=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var cg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of rg(e))!og.call(n,r)&&r!==t&&ql(n,r,{get:()=>e[r],enumerable:!(i=ig(e,r))||i.enumerable});return n};var qd=(n,e,t)=>(t=n!=null?ng(sg(n)):{},cg(e||!n||!n.__esModule?ql(t,"default",{value:n,enumerable:!0}):t,n));var Xd=(n,e,t)=>ag(n,typeof e!="symbol"?e+"":e,t);var rc=_s(pr=>{"use strict";Object.defineProperty(pr,"__esModule",{value:!0});pr.loop=pr.conditional=pr.parse=void 0;var Ng=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(o){return n(e,o,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};pr.parse=Ng;var Ug=function(e,t){return function(i,r,s,o){t(i,r,s)&&o(i,e,r,s)}};pr.conditional=Ug;var Fg=function(e,t){return function(i,r,s,o){for(var a=[],c=i.pos;t(i,r,s);){var l={};if(o(i,e,r,l),i.pos===c)break;c=i.pos,a.push(l)}return a}};pr.loop=Fg});var sc=_s(fn=>{"use strict";Object.defineProperty(fn,"__esModule",{value:!0});fn.readBits=fn.readArray=fn.readUnsigned=fn.readString=fn.peekBytes=fn.readBytes=fn.peekByte=fn.readByte=fn.buildStream=void 0;var kg=function(e){return{data:e,pos:0}};fn.buildStream=kg;var vh=function(){return function(e){return e.data[e.pos++]}};fn.readByte=vh;var Og=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};fn.peekByte=Og;var la=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};fn.readBytes=la;var Bg=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};fn.peekBytes=Bg;var zg=function(e){return function(t){return Array.from(la(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};fn.readString=zg;var Vg=function(e){return function(t){var i=la(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};fn.readUnsigned=Vg;var Hg=function(e,t){return function(i,r,s){for(var o=typeof t=="function"?t(i,r,s):t,a=la(e),c=new Array(o),l=0;l<o;l++)c[l]=a(i);return c}};fn.readArray=Hg;var Gg=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},Wg=function(e){return function(t){for(var i=vh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(o,a){var c=e[a];return c.length?o[a]=Gg(r,c.index,c.length):o[a]=r[c.index],o},{})}};fn.readBits=Wg});var xh=_s(ua=>{"use strict";Object.defineProperty(ua,"__esModule",{value:!0});ua.default=void 0;var mr=rc(),Ct=sc(),ca={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,o=(0,Ct.readByte)()(e);o!==t&&o;o=(0,Ct.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;i.push((0,Ct.readBytes)(a)(e)),s+=a;break}i.push((0,Ct.readBytes)(o)(e)),s+=o}for(var c=new Uint8Array(s),l=0,u=0;u<i.length;u++)c.set(i[u],l),l+=i[u].length;return c}},qg=(0,mr.conditional)({gce:[{codes:(0,Ct.readBytes)(2)},{byteSize:(0,Ct.readByte)()},{extras:(0,Ct.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,Ct.readUnsigned)(!0)},{transparentColorIndex:(0,Ct.readByte)()},{terminator:(0,Ct.readByte)()}]},function(n){var e=(0,Ct.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),Xg=(0,mr.conditional)({image:[{code:(0,Ct.readByte)()},{descriptor:[{left:(0,Ct.readUnsigned)(!0)},{top:(0,Ct.readUnsigned)(!0)},{width:(0,Ct.readUnsigned)(!0)},{height:(0,Ct.readUnsigned)(!0)},{lct:(0,Ct.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,mr.conditional)({lct:(0,Ct.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,Ct.readByte)()},ca]}]},function(n){return(0,Ct.peekByte)()(n)===44}),jg=(0,mr.conditional)({text:[{codes:(0,Ct.readBytes)(2)},{blockSize:(0,Ct.readByte)()},{preData:function(e,t,i){return(0,Ct.readBytes)(i.text.blockSize)(e)}},ca]},function(n){var e=(0,Ct.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),Yg=(0,mr.conditional)({application:[{codes:(0,Ct.readBytes)(2)},{blockSize:(0,Ct.readByte)()},{id:function(e,t,i){return(0,Ct.readString)(i.blockSize)(e)}},ca]},function(n){var e=(0,Ct.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),$g=(0,mr.conditional)({comment:[{codes:(0,Ct.readBytes)(2)},ca]},function(n){var e=(0,Ct.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),Zg=[{header:[{signature:(0,Ct.readString)(3)},{version:(0,Ct.readString)(3)}]},{lsd:[{width:(0,Ct.readUnsigned)(!0)},{height:(0,Ct.readUnsigned)(!0)},{gct:(0,Ct.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,Ct.readByte)()},{pixelAspectRatio:(0,Ct.readByte)()}]},(0,mr.conditional)({gct:(0,Ct.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,mr.loop)([qg,Yg,$g,Xg,jg],function(n){var e=(0,Ct.peekByte)()(n);return e===33||e===44})}],Jg=Zg;ua.default=Jg});var yh=_s(da=>{"use strict";Object.defineProperty(da,"__esModule",{value:!0});da.deinterlace=void 0;var Kg=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(h,m){var g=e.slice(m*t,(m+1)*t);i.splice.apply(i,[h*t,t].concat(g))},o=[0,4,2,1],a=[8,8,4,2],c=0,l=0;l<4;l++)for(var u=o[l];u<r;u+=a[l])s(u,c),c++;return i};da.deinterlace=Kg});var _h=_s(ha=>{"use strict";Object.defineProperty(ha,"__esModule",{value:!0});ha.lzw=void 0;var Qg=function(e,t,i){var r=4096,s=-1,o=i,a,c,l,u,d,h,m,E,g,v,T,p,N,O,b,_,f=new Array(i),w=new Array(r),M=new Array(r),C=new Array(r+1);for(p=e,c=1<<p,d=c+1,a=c+2,m=s,u=p+1,l=(1<<u)-1,g=0;g<c;g++)w[g]=0,M[g]=g;var T,E,S,N,O,_,b;for(T=E=S=N=O=_=b=0,v=0;v<o;){if(O===0){if(E<u){T+=t[b]<<E,E+=8,b++;continue}if(g=T&l,T>>=u,E-=u,g>a||g==d)break;if(g==c){u=p+1,l=(1<<u)-1,a=c+2,m=s;continue}if(m==s){C[O++]=M[g],m=g,N=g;continue}for(h=g,g==a&&(C[O++]=N,g=m);g>c;)C[O++]=M[g],g=w[g];N=M[g]&255,C[O++]=N,a<r&&(w[a]=m,M[a]=N,a++,(a&l)===0&&a<r&&(u++,l+=a)),m=h}O--,f[_++]=C[O],v++}for(v=_;v<o;v++)f[v]=0;return f};ha.lzw=Qg});var Mh=_s(gr=>{"use strict";Object.defineProperty(gr,"__esModule",{value:!0});gr.decompressFrames=gr.decompressFrame=gr.parseGIF=void 0;var e0=s0(xh()),t0=rc(),n0=sc(),i0=yh(),r0=_h();function s0(n){return n&&n.__esModule?n:{default:n}}var o0=function(e){var t=new Uint8Array(e);return(0,t0.parse)((0,n0.buildStream)(t),e0.default)};gr.parseGIF=o0;var a0=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];i[s]=a[0],i[s+1]=a[1],i[s+2]=a[2],i[s+3]=o!==e.transparentIndex?255:0}return i},bh=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,r0.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,i0.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),i&&(a.patch=a0(a)),a};gr.decompressFrame=bh;var l0=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return bh(i,e.gct,t)})};gr.decompressFrames=l0});var ug={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},dg={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function Xl(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&dg[r],o=s?5:3,a=s||ug[r];if(!a)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(a,c=>Array.from({length:o},(l,u)=>+c>>o-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(o=>[...o[s],0]).slice(0,-1))}function jd(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,o)=>Array.from({length:e},(a,c)=>n[o-r]?.[c-i]||0))}function hg(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),o=[],a=u=>u.toFixed(3)+" mm";i<e-1e-8&&o.push("Tabique axial "+a(i)),r<e-1e-8&&o.push("Tabique transversal "+a(r)),s<t-1e-8&&o.push("Abertura peque\xF1a "+a(s));let c=0,l=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let d=1;d<=16;d++){let h=n.radius*d/17,m=Math.sqrt(n.radius**2-h**2),g=u.cuts.filter(v=>Math.abs((v.axialSlope||0)*h)<=n.slot/2).map(v=>v.z+h*v.slope).filter(v=>Math.abs(v)<m+n.width/2).sort((v,p)=>v-p);for(let v=1;v<g.length;v++){let p=g[v]-g[v-1]-n.width;p>1e-6&&(l++,p<e-1e-8&&c++)}}return c&&o.push("Secciones interiores bajo el l\xEDmite en "+c+" de "+l+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&o.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||o.push("Matriz sin perforaciones"),{messages:o,thin:c,axial:i,transverse:r,detail:s}}function Yd(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";n("machine").insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function $d(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:o}=hg(e,t,i),a=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=a,n("buildReport").classList.toggle("warning",!!r.length);let c=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+o.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=c,n("exportAdvice").textContent=a+". "+c}var Ui={magic:"0.22.0",dial:"0.12.0",digital:"0.13.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.11.0",engine:"0.7.0",custom:"0.8.0",planar:"0.14.0",shadow:"0.5.2"};var Tt=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',wt=n=>'<path d="'+n+'"/>',go=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',yn={place:wt("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+go(146,34,5)+Tt("M214 14L156 31"),hours:wt("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+Tt("M74 50V33",!1)+Tt("M194 50L208 38"),file:wt("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+Tt("M148 50H196M184 38L196 50 184 62"),library:wt("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+Tt("M136 50H186M174 38L186 50 174 62")+wt("M200 26V74"),matrix:wt("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+Tt("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:wt("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+Tt("M66 10L122 50 178 90"),sequence:wt("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+Tt("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:wt("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+Tt("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:wt("M38 80H230M38 80V16")+Tt("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:wt("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+Tt("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:wt("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+Tt("M84 66Q134 20 184 66")+wt("M116 74H152"),mechanics:wt("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+Tt("M142 50H70M80 42L70 50 80 58"),channel:wt("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+Tt("M40 34L82 45 186 55 228 66"),warning:wt("M88 14H122V86H88ZM132 14H166V86H132Z")+Tt("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:wt("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+Tt("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:wt("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+Tt("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:wt("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+Tt("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+go(134,50,8),axis:wt("M50 84H218M134 84L190 18M134 84V22")+Tt("M134 40A44 44 0 0 1 162 51"),balance:wt("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+Tt("M134 18V82"),grating:wt("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+Tt("M40 30L77 40 177 66 232 80"),hanging:wt("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+Tt("M104 62Q134 78 164 54"),spindle:wt("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+Tt("M60 26L128 50"),prism:wt("M102 16H166L196 84H72Z")+Tt("M96 2L134 16 126 84"),ticks:wt("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+Tt("M112 14L120 48"),band:wt("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+Tt("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:wt("M60 10L208 90")+go(134,50,12)+Tt("M92 34L112 44M156 56L176 66",!1),style:wt("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+Tt("M126 28L150 56"),dome:wt("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+Tt("M190 24L134 82 86 44"),height:wt("M92 20H176V80H92Z")+Tt("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:wt("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+Tt("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:wt("M56 12V88H216")+Tt("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:wt("M104 18H164V82H104Z")+Tt("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:wt("M54 30H214V70H54ZM64 50h.1M204 50h.1")+Tt("M88 50H180"),silhouette:wt("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+Tt("M100 50H124M116 43L124 50 116 57"),lamp:wt("M236 10V90M124 28Q88 56 132 72L146 36Z")+go(20,50,8)+Tt("M32 48L232 14M32 52L232 86"),pieces:wt("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+Tt("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:wt("M40 8H236M88 8V42M186 8V42")+wt("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+Tt("M128 66H148"),about:wt("M42 84H226M134 84V36")+go(70,22,9)+Tt("M134 36L200 84")},pg=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),Zd=(n,e)=>{let t=pg(e);return n.filter(([i,,r])=>r||t.some(s=>s.startsWith(i))).map(i=>i.slice(0,2))},Jd={title:"Sol y ubicaci\xF3n",art:yn.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},mg=[[/^Secuenciador/,{art:yn.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:yn.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:yn.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:yn.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Di\xE1metro de la pantalla","Cu\xE1ntas veces mide lo que el gnomon, de 3 a 10. M\xE1s grande luce m\xE1s, pero difumina los bordes, porque el Sol no es un punto. El panel avisa si las cifras dejan de leerse."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","La cer\xE1mica es porcelana blanca con el borde dorado. Refleja mucha luz y se lee bien de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas se apoyan en dos ramas de cer\xE1mica que salen de debajo del gnomon y las abrazan por detr\xE1s, sin dar sombra en las cifras. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:yn.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:yn.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:yn.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:yn.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,Jd],[/^Inspección/,{art:yn.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:yn.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],gg={art:yn.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},vg={art:yn.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando un agujero de la primera queda alineado con otro de la segunda.",rows:[["Forma de las l\xE1minas","Planas, o curvas como dos trozos de tubo, uno dentro del otro. En las curvas la parte abombada mira al Sol."],["Arco","Cu\xE1nto se curvan. Autom\xE1tico usa el arco m\xE1s cerrado que conserva todas las horas."],["Abertura","Tama\xF1o de cada ventana. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},xg=[[/^Sol y aro/,{art:yn.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:yn.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:yn.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,Jd]];function jl(n,e,t){return e==="ring"?xg.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?axes:/^Instrumento/.test(n)?t?vg:gg:mg.find(([i])=>i.test(n))?.[1]}var Lb={title:"Simulaci\xF3n solar",art:yn.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},Db={title:"Equilibrio",art:yn.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},Nb={title:"\xD3ptica y fabricaci\xF3n",art:yn.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var yg={planar:"Dos l\xE1minas, planas o curvas, con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},ut=n=>document.getElementById(n),_g={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},Kd=n=>_g[n]||"Sun"+n[0].toUpperCase()+n.slice(1),bg=`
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
`;function Mg(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector("aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let c=()=>r?n.querySelector("aside").offsetWidth:t.offsetHeight;s.setAttribute("aria-valuemin",r?310:240),s.setAttribute("aria-valuenow",Math.round(c()));function l(d,h=!0){let m=Math.round(Math.max(r?310:240,Math.min(d,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",m+"px"):t.style.setProperty("height",m+"px","important"),s.setAttribute("aria-valuenow",m),h&&localStorage.setItem(a,m)}let u=()=>{+localStorage.getItem(a)&&l(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=d=>{if(d.target!==s)return;d.preventDefault(),s.setPointerCapture(d.pointerId);let h=c(),m=r?d.clientX:d.clientY;s.onpointermove=g=>l(h+(r?m-g.clientX:g.clientY-m)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=d=>{d.key.startsWith("Arrow")&&(d.preventDefault(),l(c()+(/Left|Down/.test(d.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function Yl(n,e,t,i){let r=n==="ring",s=ut(r?"stage":"viewport"),o=ut(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:bg})),Mg(document.querySelector(r?".workspace":"main"),s,r?s:o),ut("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function a(){ut("follow")?.getAttribute("aria-pressed")==="true"&&ut("follow").click()}ut("pan").onclick=()=>{let L=ut("pan").getAttribute("aria-pressed")!=="true";ut("pan").setAttribute("aria-pressed",L),o.style.cursor=L?"move":"grab",ut("pan").title=L?"Volver a girar":"Desplazar vista",L&&(a(),r&&ut("turn")?.getAttribute("aria-pressed")==="true"&&ut("turn").click())},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let c=ut("infobox"),l=ut("working");l.querySelector("button").onclick=t;function u(L,P){c.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+P,c.querySelector("h2").textContent=L,c.querySelector("button").onclick=()=>c.close(),c.showModal()}let d=r?"guia.html":new URL("guia.html?instrument="+n,e).href,h=L=>L.textContent.trim().replace(/^⚠\s*/,""),m=L=>L.parentNode.parentNode.closest("details");function g(){for(let L of document.querySelectorAll("aside summary,#orn summary")){if(L.querySelector(".infoBtn")||m(L))continue;let P=L.textContent.trim();L.append(SunIdentity.infoButton(P,()=>{let U=L.textContent.trim(),k=document.body.dataset.family==="planar",z=jl(U,n,k),Y=[...L.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(j=>j!==L&&!j.parentNode.parentNode.closest("[hidden]")).map(j=>({title:h(j),...jl(j.textContent.trim(),n,k)})).filter(j=>j.lead);z&&SunIdentity.help({title:h(L),...z,rows:Zd(z.rows,L.parentNode),more:Y,link:["Manual de "+(k?"SunPlanar":Kd(n)),d]})}))}}g(),new MutationObserver(g).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",L=>L.target.classList.add("modified"));let v=document.createElement("div");v.id="history",(r?document.querySelector(".left"):ut("render").parentElement).append(v);function p(L){v.replaceChildren();for(let P of["magic",...L?["planar"]:[],n,...r?[]:["engine"]]){let U=document.createElement("button"),k="read."+P,z=Kd(P)+" "+Ui[P];U.textContent=z+(localStorage.getItem(k)===Ui[P]?"":" \u2022"),U.onclick=()=>{localStorage.setItem(k,Ui[P]),U.textContent=z,u(z,"<p>"+(Ui[P]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+yg[P]+"</p><a href='"+new URL("changelog.html#"+P,e)+"'>Historial completo</a>")},v.append(U)}}p(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(L=>L.json()).then(L=>{if(L[n]!==Ui[n]){let P=document.createElement("button");P.textContent="Actualizar a "+L[n],P.onclick=()=>location.reload(),v.append(P)}}).catch(()=>{});let f=document.createElement("a");if(f.textContent="Cuaderno de uso \xB7 PDF",f.href=d+"#pdf",r?ut("outputs").before(f):ut("files").append(f),r)return;let w=L=>ut(L).closest("label");for(let L of["finish","lockD","lockW","tracking","trim","offset","lift"])w(L).hidden=!0;ut("dial").hidden=ut("align").hidden=!0;let M=document.createElement("div");M.className="pair",ut("matrix").querySelector("summary").after(M),M.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(w)),M.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let C=!1,T=!1,E=1;function S(L,P){let U=document.createElement("button");U.className="lock",U.type="button";function k(){let z=P?ut(P).value==="yes":L==="lengthMm"?C:T;U.title=(z?"Desbloquear ":"Bloquear ")+(L==="mx"?"proporciones":w(L).firstChild.textContent),U.setAttribute("aria-label",U.title),U.setAttribute("aria-pressed",z);let Y=L==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(z?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):z?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";U.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+Y+'"/></svg>'}return U.onclick=z=>{z.preventDefault(),P?ut(P).value=ut(P).value==="yes"?"no":"yes":L==="lengthMm"?C=!C:(T=!T,E=+ut("mx").value/+ut("my").value),k(),P&&ut(P).dispatchEvent(new Event("change",{bubbles:!0}))},ut(L).before(U),k(),k}let N=[S("diam","lockD"),S("width","lockW"),S("lengthMm"),S("mx")];for(let L of["mx","my"])ut(L).addEventListener("change",()=>{T&&(L==="mx"?ut("my").value=Math.round(ut("mx").value/E):ut("mx").value=Math.round(ut("my").value*E))},!0);ut("lengthMm").onchange=()=>{C=!0,N[2]()},ut("ratio").step="any";let O=ut("align").parentElement;ut("matrix").append(O);for(let[L,P]of[["auto","\u2194"],["fit","\u2699"]]){let U=ut(L);U.hidden=!1,U.title=U.textContent,U.setAttribute("aria-label",U.title),U.textContent=P}document.querySelector("aside").prepend(ut("matrix"),ut("sequence"));let _=[ut("matrix"),ut("panel"),document.querySelector("#matrix")];_[2]=[...document.querySelectorAll("aside details")].find(L=>/Mecánica/.test(L.querySelector("summary")?.textContent))||_[0],_.forEach((L,P)=>{for(let U of["pointerenter","pointerleave"])L.addEventListener(U,()=>o.dispatchEvent(new CustomEvent("part",{detail:U==="pointerenter"?P:-1})))}),o.addEventListener("pick",L=>{let P=_[L.detail];P.open=!0,P.scrollIntoView({block:"nearest"}),P.classList.add("lit"),setTimeout(()=>P.classList.remove("lit"),1300)});let b;return{profile(L,P){n=L,d=new URL("guia.html?instrument="+n+(P?"&family=planar":""),e).href,f.href=d+"#pdf",p(P),T=C=!1;for(let U of["diam","ratio","lengthMm"])w(U).hidden=P;w("width").querySelector("button").hidden=P;for(let U of["coupon","fit","auto","reviewLimits"])ut(U).hidden=P;ut("plates").hidden=!P},dimensions(L){if(C){let P=+ut("diam").value,U=(ut("lengthMm").value-.22*P)*100*L.length/(L[0].length*P*.68*.96);if(U<45||U>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");ut("ratio").value=U}},sync(L){N.forEach(P=>P()),ut("resolution").value==="native"&&(ut("mx").value=L.cols,ut("my").value=L.rows),ut("lengthMm").value=L.length.toFixed(5),ut("dimensions").textContent+=" \xB7 Paso "+L.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(L.pitch-L.width).toFixed(3)+" mm \xB7 Inclinaci\xF3n para la fecha "+(+ut("trim").value).toFixed(1).replace(".",",")+"\xB0"},busy(L,P=!0){l.querySelector("button").hidden=!P,clearInterval(b);let U=performance.now();l.hidden=!1;function k(){l.firstChild.textContent=L+" \xB7 "+((performance.now()-U)/1e3).toFixed(1)+" s"}k(),b=setInterval(k,200)},idle(){clearInterval(b),l.hidden=!0}}}if(ut("stage")&&ut("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0220",document.head.append(n);let e=ut("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}Yl("ring",new URL("/sunmagic/",location.href))}var vo=Math.PI/180,{sin:Hr,cos:Qo,tan:Bb,atan2:wg,asin:Sg,max:zb,min:Vb,abs:Hb}=Math;function Eg(n){let e=n/864e5-10957.5,t=280.46+.9856474*e,i=(357.528+.9856003*e)*vo,r=(t+1.915*Hr(i)+.02*Hr(2*i))*vo,s=(23.439-4e-7*e)*vo,o=wg(Qo(s)*Hr(r),Qo(r))/vo;return{dec:Sg(Hr(s)*Hr(r))/vo,equation:4*(((t-o+180)%360+360)%360-180)}}var Ag=n=>Eg(Date.parse(n+"T12:00Z")),Kt=n=>Ag(n).dec;function xo(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(n+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),c=229.18*(75e-6+.001868*Qo(a)-.032077*Hr(a)-.014615*Qo(2*a)-.040849*Hr(2*a)),l=new Date(o+Math.round(e-4*t-c)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(l)}var dr=Math.PI/180,{sin:yo,cos:_o,tan:Tg,sqrt:Qd,abs:$l,min:bo,max:Gr}=Math;function ea(n,e,t){let i=t*dr,r=_o(i),s=yo(i),o=(e+1)%3,a=(e+2)%3,c=[...n];return c[o]=r*n[o]-s*n[a],c[a]=s*n[o]+r*n[a],c}function Wr(n,e,t,i,r,s=!1,o=0){let a=(t-720)/4,c=e*dr,l=ea(ea([yo(c),_o(c),0],0,-a),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+o],[2,n]],d=m=>u.reduce((g,[v,p])=>ea(g,v,p),m),h=m=>u.reduceRight((g,[v,p])=>ea(g,v,-p),m);return{world:l,forward:d,inverse:h,local:h(l),alt:Math.asin(bo(1,Gr(-1,l[1])))/dr}}function Zl(n,e,t,i,r=!1,s=-1){let o=n[0].length,a=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(g=>g.length!==o||g.some(v=>v.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let c=e*1.36/o,l=c*.96,u=l*.85,d=a*l+e*.44,h=Array.from({length:a},(g,v)=>({x:(v-(a-1)/2)*l,cuts:[]})),m=[];for(let g=0;g<o;g++)for(let v=0;v<a;v++){let p=h[v],f=(g-(o-1)/2)*c,w=g*a+v;m.push({id:w,x:p.x,z:f,col:v}),w!==s&&n.forEach((M,C)=>{M[g][v]&&p.cuts.push({z:f,slope:Tg((C-(n.length-1)/2)*(r?23.44:-i/4)*dr),id:w,k:C})})}return{rows:o,cols:a,columns:h,cells:m,radius:e,width:t,slot:u,length:d,pitch:c,axial:l,frames:n,block:s}}function Jl(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,c=(Qd((1+o*o)*n.radius*n.radius-a*a)-o*a)/(1+o*o);if(n.directions)return Cg(n,e.x+i,a,s,o,c);let l=$l(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/$l(s),u=0,d=[];for(let m of n.columns[e.col].cuts){let g=o-m.slope,v=m.z-a-n.width/2,p=v+n.width;if($l(g)<1e-10){v<=0&&p>=0&&d.push([0,c]);continue}let f=bo(v/g,p/g),w=Gr(v/g,p/g);w>=0&&f<=c&&d.push([f,w])}d.sort((m,g)=>m[0]-g[0]);for(let[m,g]of d)if(m>u+1e-8||(u=Gr(u,g),u>=c))break;let h=bo(c,l,u);return{open:h>=c-1e-8,end:h}}function Cg(n,e,t,i,r,s){let o=[];for(let c of n.columns)for(let l of c.cuts){let u=0,d=s,h=i-l.axialSlope,m=r-l.slope,g=c.x-e,v=l.z-t;if(Math.abs(h)<1e-10){if(Math.abs(g)>n.slot/2)continue}else{let p=g/h,f=n.slot/2/Math.abs(h);if(u=Gr(u,p-f),d=bo(d,p+f),u>d)continue}if(Math.abs(m)<1e-10){if(Math.abs(v)>n.width/2)continue}else{let p=v/m,f=n.width/2/Math.abs(m);if(u=Gr(u,p-f),d=bo(d,p+f),u>d)continue}if(u===0&&d>=s)return{open:!0,end:s};o.push([u,d])}o.sort((c,l)=>c[0]-l[0]);let a=0;for(let[c,l]of o){if(c>a+1e-8)break;a=Gr(a,l)}return{open:a>=s-1e-8,end:a}}function eh(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,o]=e[i.k];i.slope=o/s,i.axialSlope=r/s}return n.directions=e,n}function qr(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,o=[0,r/s,-i/s],a=[-s,t*i/s,t*r/s];return Array.from({length:e},(c,l)=>{let u=2.39996323*l,d=Math.tan(.266*dr)*Qd(l/e);return n.map((h,m)=>h+d*(o[m]*_o(u)+a[m]*yo(u)))})}function th(n,e,t,i=!0){let r=qr(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,c=0,l=0,u=0,d=n.frames[t]?.flat()??[];return{flux:n.cells.map(m=>{let g=0;if(e.alt>0)for(let p of r)for(let[f,w]of s)Jl(n,m,p,f*n.slot,w*n.width).open&&g++;let v=g/(r.length*s.length);return d[m.id]?(o++,a+=v,v<.25&&l++):(c=Gr(c,v),v>=.25&&u++),v}),signal:a/(o||1),leak:c,ghosts:u,lost:l}}function nh(n,e){let t=n*dr,i=e*dr,r=yo(t)*yo(i),s=_o(t)*_o(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/dr*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function hr(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}function Xr(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function Kl(n,e,t){let i=(n.frames.length-1)/2,r=Xr(e,i*t),s=n.frames.map((o,a)=>{let[c,l,u]=Wr(0,e,720+(a-i)*t,720,r).local;return u/l});for(let o of n.columns)for(let a of o.cuts)a.slope=s[a.k];return n}var Rg={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function Pg(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||Rg[e]||""}var ih=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],rh=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function sh({root:n,lat:e,lon:t,name:i,elev:r,zone:s,select:o,commit:a}){n.classList.add("sunPlace");let c=n.querySelector("#atlas"),l=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),c.after(u);let d,h=()=>d?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let v of[e,t])v.addEventListener("input",h),v.addEventListener("change",()=>{v.value&&v.checkValidity()&&(i.value="",o.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function m([v,p,f,w]){if(f<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",o.value="Personalizada";return}i.value=v,e.value=(+f).toFixed(4),t.value=(+w).toFixed(4),o.value="Personalizada",r.value=0,l.replaceChildren();let M=Pg(v,p,+w);M&&(s.value=M),u.textContent=M?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",h(),a()}if(!o.options.length)for(let v of[...ih.map(p=>p[0]),"Personalizada"])o.add(new Option(v,v));o.value="Personalizada",o.onchange=v=>{v.stopPropagation();let p=ih[o.selectedIndex];p&&m(p)};function g(){c.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let v=c.firstChild;d=v.lastChild,h(),v.onclick=p=>{let f=new DOMPoint(p.clientX,p.clientY).matrixTransform(v.getScreenCTM().inverse());m(["","",Math.max(-90,Math.min(90,90-f.y)),Math.max(-180,Math.min(180,f.x-180))])},i.oninput=()=>{let p=rh(i.value.trim());if(l.replaceChildren(),p.length<2)return;let f={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let w of cities.filter(M=>rh(M[0]).startsWith(p)||f[M[0]]?.startsWith(p)).slice(0,6)){let M=document.createElement("button");M.type="button",M.textContent=w[0]+" \xB7 "+w[1],M.onclick=()=>m(w),l.append(M)}}}if(typeof coast<"u"&&typeof cities<"u")g();else{let v=document.createElement("script");v.src="/sunring-design/atlas.js",v.onload=()=>{g(),document.dispatchEvent(new Event("solar-atlas"))},v.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(v)}return h}function Ql(n,e,t,i=[]){let r=[],s=[],o=new Map,a=new Map;function c(m,g){let v=m+","+g;return o.has(v)||(o.set(v,r.length),r.push([m,g,0],[m,g,t])),o.get(v)}let l=n[e],u=(m,g)=>m-g,d=[...new Set([0,n.height,...l.flatMap(m=>[m.y,m.y+m.h]),...i])].sort(u),h=d.map(m=>[0,...l.filter(g=>g.y<=m&&g.y+g.h>=m).flatMap(g=>[g.x,g.x+g.w]),n.length].sort(u));for(let m=1;m<d.length;m++){let g=d[m-1],v=d[m],p=[0,...l.filter(f=>f.y<=g&&f.y+f.h>=v).flatMap(f=>[f.x,f.x+f.w]),n.length].sort(u);for(let f=0;f<p.length;f+=2){let w=p[f],M=p[f+1],C=S=>h[S].filter(N=>N>=w&&N<=M).map(N=>c(N,d[S])),T=[...C(m-1),...C(m).reverse()],E=c((w+M)/2,(g+v)/2);T.forEach((S,N)=>{let O=T[(N+1)%T.length];s.push([O,S,E],[S+1,O+1,E+1]),a.delete(O+","+S)||a.set(S+","+O,[S,O])})}}for(let[m,g]of a.values())s.push([m,g,g+1],[m,g+1,m+1]);return{vertices:r,faces:s}}function Si({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,c]=s.map(m=>n[m]),l=a.map((m,g)=>m-o[g]),u=c.map((m,g)=>m-o[g]),d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],h=Math.hypot(...d);if(!h)throw Error("Tri\xE1ngulo degenerado");for(let m of[...d.map(g=>g/h),...o,...a,...c])i.setFloat32(r,m,!0),r+=4;r+=2}return t}function jr({vertices:n,faces:e}){let t=[];function i(C){let T="#"+(t.length+1);return t.push(T+"="+C+";"),T}let r=n.map(C=>i("CARTESIAN_POINT('',("+C.map(T=>T.toFixed(8)).join(",")+"))")),s=e.map(C=>{let T=i("POLY_LOOP('',("+C.map(z=>r[z]).join(",")+"))"),E=i("FACE_OUTER_BOUND('',"+T+",.T.)"),[S,N,O]=C.map(z=>n[z]),_=N.map((z,Y)=>z-S[Y]),b=O.map((z,Y)=>z-S[Y]),L=[_[1]*b[2]-_[2]*b[1],_[2]*b[0]-_[0]*b[2],_[0]*b[1]-_[1]*b[0]],P=z=>i("DIRECTION('',("+z.map(Y=>(Y/Math.hypot(...z)).toFixed(10)).join(",")+"))"),U=i("AXIS2_PLACEMENT_3D('',"+r[C[0]]+","+P(L)+","+P(_)+")"),k=i("PLANE('',"+U+")");return i("FACE_SURFACE('',("+E+"),"+k+",.T.)")}),o=i("CLOSED_SHELL('',("+s.join(",")+"))"),a=i("FACETED_BREP('SunMagic',"+o+")"),c=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),l=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),d=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[c,l,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),h=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+d+")"),m=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+m+")");let g=i("PRODUCT_CONTEXT('',"+m+",'mechanical')"),v=i("PRODUCT('Mask','Mask','',("+g+"))"),p=i("PRODUCT_DEFINITION_FORMATION('','',"+v+")"),f=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+m+",'design')"),w=i("PRODUCT_DEFINITION('','',"+p+","+f+")"),M=i("PRODUCT_DEFINITION_SHAPE('','',"+w+")");return i("SHAPE_DEFINITION_REPRESENTATION("+M+","+h+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}var{sin:$r,cos:Zr,asin:ta,atan2:Ig,hypot:ec,sqrt:Yr,abs:Fi,min:di,max:hn,PI:tc}=Math,nc=tc/180,ah=80*nc,bs={wall:2.4,cover:1.4,lip:1},lh=([,n,e])=>Ig(e,n),na=n=>ta(hn(-1,di(1,n)));function oh(n,e,t,i,r){let s=lh(e),o=e[0]/ec(e[1],e[2]),a=[t,t+r].map(g=>[g*$r(n.lo-s),g*$r(n.hi-s)]),c=hn(...a.map(g=>g[0])),l=di(...a.map(g=>g[1])),u=l-c;if(Zr(n.phi-s)<Zr(ah)||hn(Fi(c),Fi(l))>=t)return{clear:0};let d=(g,v)=>.0047*(Yr(v*v-g*g)-Yr(t*t-g*g))/Yr(v*v-g*g),h=[],m=[];for(let g of[c,l])for(let v of[t+i,t+i+r]){h.push(s+na(g/v)-d(g,v),s+na(g/v)+d(g,v));for(let p of[t,t+r])m.push(o*(Yr(v*v-g*g)-Yr(p*p-g*g)))}for(let g of[c,l])for(let v of[t-bs.cover,t+i+r+bs.cover])h.push(s+na(g/v));return{rail:hn(...h.map(Fi)),clear:hn(0,u)/di(...a.map(g=>g[1]-g[0])),lo:di(...h.slice(0,8)),hi:hn(...h.slice(0,8)),l:di(...m),r:hn(...m)}}function Lg(n,e,t,i,r,s,o){let a=n.width/2,c=n.rows*o/2,l=c/$r(s/2*nc),u=Array.from({length:n.rows},(g,v)=>{let p=(v-(n.rows-1)/2)*o,f={z:p,phi:ta(p/l)},w=a;for(let M=0;M<4;M++){f.lo=ta((p-w)/l),f.hi=ta((p+w)/l);let C=e.vectors.map(E=>oh(f,E.local,l,t,i)).filter(E=>E.clear>0).sort((E,S)=>E.lo-S.lo),T=0;for(let E=1;E<C.length;E++){let[S,N]=[C[E-1],C[E]];(N.lo-S.lo)*(l+t)>n.width/2&&(T=hn(T,n.width/3-(N.lo-S.hi)*(l+t)))}if(T<1e-4||w<=a*.6)break;w=hn(a*.6,w-T/2*Zr(f.phi))}return f}),d=1/0,h=0,m=0;for(let[g,v]of u.entries()){v.beams=e.vectors.map((f,w)=>{let M=oh(v,f.local,l,t,i);return M.lost=M.clear<.5,M.lit=n.frames[w][g].some(Boolean),M});let p=v.beams.filter(f=>f.clear>0);if(v.from=di(v.phi,...p.map(f=>f.lo)),v.to=hn(v.phi,...p.map(f=>f.hi)),m=hn(m,...p.map(f=>hn(Fi(f.l),Fi(f.r)))),h=hn(h,Fi(v.lo),Fi(v.hi),...p.map(f=>f.rail)),g){let f=u[g-1];d=di(d,(v.from-f.to)*(l+t),(v.lo-f.hi)*l)}}return{R:l,rows:u,room:d,side:m,edge:h+(bs.lip+r)/l}}var ia=[90,80,70,60,50,40,30,20];function Dg(n,e,t,i,r){let s;for(let o of ia)try{let a=ic({...n,columns:n.columns.map(c=>({...c})),cells:n.cells.map(c=>({...c}))},e,t,i,r,o);if(o===ia.at(-1)||!a.missed.length)return Object.assign(n,a)}catch(a){s=a}throw s}function ic(n,e,t,i,r,s){if(s==="auto")return Dg(n,e,t,i,r);let o=+s,a=hn(.4,r),c=n.width/2;if(!(o>=10&&o<=120))throw Error("El arco admite de 10\xB0 a 120\xB0.");for(let{local:[,_]}of e.vectors)if(_<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");for(let _ of e.slots)if(Math.tan((_.duration||0)*tc/1440)*t>c)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");let l=_=>Lg(n,e,t,i,a,o,_),u=n.width+a,d=u;for(;l(d).room<a;)if(u=d,d*=1.3,d*n.rows>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");if(d>u)for(let _=0;_<24;_++){let b=(u+d)/2;l(b).room<a?u=b:d=b}let h=d,{R:m,rows:g,side:v,edge:p}=l(h);if(p>ah)throw Error("Las l\xE1minas se cierran demasiado. Reduce el arco o la separaci\xF3n.");let f=2*(c+v)+a,w=n.cols*f+4,M={front:m+i/2,back:m+t+i/2},C={front:2*p*M.front,back:2*p*M.back},T=2*(m+t+i)*$r(p);if(hn(w,...Object.values(C))>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");let E=[],S=[],N=new Map;Object.assign(n,{planar:!0,curved:!0,arc:o,bend:m,edge:p,rowsAt:g,fold:M,spans:C,axial:f,pitch:h,length:w,height:T,radius:T/2,slot:n.width,separation:t,thickness:i,front:E,back:S,merged:0,web:a});let O=(_,b,L,P,U)=>({x:b+w/2,y:(L+p)*M[_],w:P,h:(U-L)*M[_]});for(let _ of n.cells){let b=Math.floor(_.id/n.cols),L=g[b],P=_.x=(_.col-(n.cols-1)/2)*f;if(_.z=L.z,_.phi=L.phi,_.y=m*(Zr(L.phi)-1),n.columns[_.col].x=P,_.windows=[],n.block!==_.id){for(let[U,k]of L.beams.entries()){if(!n.frames[U][b][_.col])continue;if(k.lost){N.set(U,(N.get(U)||0)+1);continue}let z=P+k.l-c,Y=P+k.r+c,{lo:j,hi:ye}=k;for(let ve=0;ve<_.windows.length;){let xe=_.windows[ve];if(xe.l>Y+1e-6||z>xe.r+1e-6||xe.lo>ye+1e-8||j>xe.hi+1e-8){ve++;continue}z=di(z,xe.l),Y=hn(Y,xe.r),j=di(j,xe.lo),ye=hn(ye,xe.hi),_.windows.splice(ve,1),n.merged++,ve=0}_.windows.push({l:z,r:Y,lo:j,hi:ye})}if(_.windows.length){E.push(O("front",P-c,L.lo,n.width,L.hi));for(let U of _.windows){S.push(O("back",U.l,U.lo,U.r-U.l,U.hi));for(let k of _.windows)U!==k&&(n.web=di(n.web,ec(hn(0,U.l-k.r,k.l-U.r),hn(0,U.lo-k.hi,k.lo-U.hi)*(m+t))))}}}}if(n.reach=di(...g.flatMap(_=>_.beams.filter(b=>b.lit).map(b=>b.clear))),n.missed=[...N].map(([_,b])=>({k:_,cells:b})).sort((_,b)=>_.k-b.k),!E.length)throw Error(N.size?"Ninguna hora llega a las l\xE1minas. Reduce el arco.":"No hay puntos encendidos. Edita un fotograma.");if(S.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function ch(n,e,t,i=0,r=0){if(t[1]<=0||!e.windows.length)return{open:!1,end:0};let s=n.bend,o=n.separation,a=n.thickness,c=n.width/2,l=n.rowsAt[Math.floor(e.id/n.cols)];if(hn(Fi(i),Fi(r))>c)return{open:!1,end:0};let u=lh(t),d=ec(t[1],t[2]),h=(l.lo+l.hi)/2,m=h+(l.hi-l.lo)/2*r/c;if(Zr(m-u)<=0)return{open:!1,end:0};let g=s*$r(m-u),v=Yr(s*s-g*g),p=T=>{let E=Yr(T*T-g*g)-v;return{phi:u+na(g/T),x:e.x+i+E*t[0]/d,end:E*t[1]/d}},f=p(s+a);if(f.phi<l.lo-1e-12||f.phi>l.hi+1e-12||Fi(f.x-e.x)>c)return{open:!1,end:0};let w=p(s+o),M=p(s+o+a),C=Math.round(w.x/n.axial+(n.cols-1)/2);if(C>=0&&C<n.cols){for(let T=0;T<n.rows;T++)if(!(w.phi<n.rowsAt[T].from-.2||w.phi>n.rowsAt[T].to+.2)){for(let E of n.cells[T*n.cols+C].windows)if([w,M].every(S=>S.x>=E.l-1e-9&&S.x<=E.r+1e-9&&S.phi>=E.lo-1e-12&&S.phi<=E.hi+1e-12))return{open:!0,end:M.end}}}return{open:!1,end:w.end}}var uh=(n,e)=>{let t=Math.ceil(2*n.edge/(1.5*nc));return Array.from({length:t-1},(i,r)=>n.spans[e]*(r+1)/t)};function dh(n,e,[t,i,r]){let s=i/n.fold[e]-n.edge,o=n.bend+(e==="back"?n.separation:0)+r;return[t-n.length/2,o*Zr(s)-n.bend,o*$r(s)]}function hh(n,e,{wall:t,cover:i}){let r=n.bend-i,s=n.bend+n.separation+n.thickness+i,o=di(tc/2,n.edge+(e+t)/n.bend);return{inner:r,outer:s,angle:o,lo:r*Zr(o)-n.bend,hi:s-n.bend,half:s*$r(o)}}function fh(n,e,t,i,r,s="flat",o="auto"){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");if(s==="curved")return ic(n,e,t,i,r,o);let a=e.vectors.map(({local:[w,M,C]},T)=>{if(M<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[T].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[w/M,C/M]}),c=n.width/2,l=Math.max(.4,r),u=w=>2*(c+Math.max(...a.map(M=>Math.abs(M[w])))*(t+i))+l,d=u(0),h=u(1),m=n.rows*h+4,g=n.cols*d+4;if(Math.max(g,m)>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz o intervalo.");let v=[],p=[];Object.assign(n,{planar:!0,axial:d,pitch:h,length:g,height:m,radius:m/2,slot:n.width,separation:t,thickness:i,front:v,back:p,merged:0,web:l});let f=(w,M,C,T)=>({x:w+g/2,y:M+m/2,w:C,h:T});for(let w of n.cells){let M=w.x=(w.col-(n.cols-1)/2)*d,C=w.z=(Math.floor(w.id/n.cols)-(n.rows-1)/2)*h;if(n.columns[w.col].x=M,w.windows=[],n.block===w.id)continue;let T=Math.floor(w.id/n.cols);for(let[E,[S,N]]of a.entries()){if(!n.frames[E][T][w.col])continue;let O=t+i/2,_=M+O*S-c-Math.abs(S)*i/2,b=M+O*S+c+Math.abs(S)*i/2,L=C+O*N-c-Math.abs(N)*i/2,P=C+O*N+c+Math.abs(N)*i/2;for(let U=0;U<w.windows.length;){let k=w.windows[U];if(k.l>b+1e-6||_>k.r+1e-6||k.lo>P+1e-6||L>k.hi+1e-6){U++;continue}_=Math.min(_,k.l),b=Math.max(b,k.r),L=Math.min(L,k.lo),P=Math.max(P,k.hi),w.windows.splice(U,1),n.merged++,U=0}w.windows.push({l:_,r:b,lo:L,hi:P})}if(w.windows.length){v.push(f(M-c,C-c,n.width,n.width));for(let E of w.windows){p.push(f(E.l,E.lo,E.r-E.l,E.hi-E.lo));for(let S of w.windows)E!==S&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,E.l-S.r,S.l-E.r),Math.max(0,E.lo-S.hi,S.lo-E.hi))))}}}if(!v.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(p.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function fr(n,e,t,i=0,r=0){if(!n.planar)return Jl(n,e,t,i,r);if(n.curved)return ch(n,e,t,i,r);let[s,o,a]=t,c=n.thickness,l=n.separation;if(o<=0||!e.windows.length)return{open:!1,end:0};let u=s/o,d=a/o;if(Math.max(Math.abs(i),Math.abs(r),Math.abs(i+u*c),Math.abs(r+d*c))>n.width/2)return{open:!1,end:0};let h=e.x+i+u*l,m=e.z+r+d*l,g=Math.round(h/n.axial+(n.cols-1)/2),v=Math.round(m/n.pitch+(n.rows-1)/2),p=g<0||g>=n.cols?[]:n.cells[v*n.cols+g]?.windows||[];for(let f of p)if(h>=f.l&&h<=f.r&&m>=f.lo&&m<=f.hi&&h+c*u>=f.l&&h+c*u<=f.r&&m+c*d>=f.lo&&m+c*d<=f.hi)return{open:!0,end:l+c};return{open:!1,end:l}}function ii(n,e,t,i=!0){if(!n.planar)return th(n,e,t,i);let r=qr(e.local,i?7:1),s=n.width*.32,o=i?[[0,0],[s,s],[-s,s],[s,-s],[-s,-s]]:[[0,0]],a=n.frames[t]?.flat()||[],c=0,l=0,u=0,d=0,h=0;return{flux:n.cells.map(g=>{let v=0;if(e.alt>0)for(let f of r)for(let[w,M]of o)fr(n,g,f,w,M).open&&v++;let p=v/(r.length*o.length);return a[g.id]?(c++,l+=p,p<.25&&h++):(u=Math.max(u,p),p>=.25&&d++),p}),signal:l/(c||1),leak:u,ghosts:d,lost:h}}var ph=(n,e)=>({length:n.length,height:n.curved?n.spans[e]:n.height,[e]:n[e]});function ra(n,e){if(!n.curved)return Ql(n,e,n.thickness);let t=Ql(ph(n,e),e,n.thickness,uh(n,e));return{faces:t.faces,vertices:t.vertices.map(i=>{let[r,s,o]=dh(n,e,i);return[o,s,r+n.length/2]})}}function sa(n,e){let t=ph(n,e);return'<svg xmlns="http://www.w3.org/2000/svg" width="'+t.length+'mm" height="'+t.height+'mm" viewBox="0 0 '+t.length+" "+t.height+'"><g fill="none" stroke="black" stroke-width=".01"><rect width="'+t.length+'" height="'+t.height+'"/>'+t[e].map(i=>'<rect x="'+i.x+'" y="'+(t.height-i.y-i.h)+'" width="'+i.w+'" height="'+i.h+'"/>').join("")+"</g></svg>"}var Ve=n=>document.getElementById(n),yt=n=>Ve(n).value,cn=n=>+yt(n),Mo=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",hi=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',oa=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function aa(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let c=(a-11.5)/8,l=(7.5-s)/8,u=Math.hypot(c,l),d=c+.85-1.7*t;return n==="video"?+[Math.abs(l-Math.abs(d)*Math.cos(i))<.13&&Math.abs(d)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(l,c))),(c*c+l*l-.26-.09*Math.sin(i))**3<c*c*l*l*l,u<.75&&Math.hypot(d,l)>.62,u<.23||Math.hypot(c-Math.cos(i),l-.7*Math.sin(i))<.19][e]:+[Math.abs(l-(.67-Math.min(Math.abs(c-.42),Math.abs(c+.6))*1.6-.2*t))<.14||Math.hypot(d,l-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([h,m])=>Math.hypot(c-h,l-m)<.1+.05*t),(u<.61||Math.abs(c)>.28&&Math.abs(c)<.57&&l<.85&&l>0&&l<Math.abs(c)*1.6)&&Math.hypot(Math.abs(c)-.27,l-.12)>.12,u<.74&&Math.hypot(c-1.8*t,l)>.65,Math.abs(c)<(.9-l)*(.35+.1*t)&&l>-.5||Math.abs(c)<.1&&l<0][e]}))}function mh(){let n=(e,t)=>Ve(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+hi("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+Mo("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+hi("mx","Columnas",24,2,128,1)+hi("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",Mo("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),Ve("trim").closest("label").insertAdjacentHTML("afterend",Mo("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function gh(n,e){Ve("resolution").onchange=()=>{yt("resolution").includes("\xD7")&&([Ve("mx").value,Ve("my").value]=yt("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||yt("lockW")==="yes"||yt("resolution")!=="native"&&(Ve("width").value=Math.max(.05,Math.min(cn("width"),cn("diam")*.42/cn("my"))).toFixed(3))}for(let i of["mx","my"])Ve(i).onchange=()=>{Ve("resolution").value="Personalizada",t()};return Ve("trim").onchange=()=>Ve("tracking").value="manual",Ve("scan").onclick=async()=>{let{m:i,times:r,position:s,target:o}=n(),a=Ve("yearMap").getContext("2d"),c=yt("date").slice(0,4);if(!i)return;let l=i.seasonal?[720]:r;a.fillStyle="#132422",a.fillRect(0,0,540,300),a.font="15px system-ui";for(let u=0;u<12;u++){if(n().m!==i)return;let d=Kt(c+"-"+String(u+1).padStart(2,"0")+"-15");a.fillStyle="#ecd5ae",a.fillText(u+1,3,18+u*25),l.forEach((h,m)=>{let g=s(h,d),v=o(h,d),p=hr(g,ii(i,g,v,!1),!0);a.fillStyle=g.alt<=0?"#445255":p==="clear"?"#56be94":p==="weak"?"#e8b769":"#d66954",a.fillRect(32+505*m/l.length,u*25,505/l.length-1,23)}),await new Promise(requestAnimationFrame)}},Ve("compare").onclick=()=>{let{m:i,mesh:r,position:s,times:o,target:a}=n();if(!i)return;let c=0,l=0,u=Kt(yt("date")),d=i.seasonal?[720]:o;for(let m of d){let g=s(m,u),v=ii(i,g,a(m,u),!1);l+=v.signal-v.leak,c+=hr(g,v,!0)==="clear"}let h=document.createElement("p");h.textContent=yt("date")+(i.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*i.radius+" \xD7 "+i.length.toFixed(1)+" mm \xB7 "+(r.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+c+"/"+d.length+" claras \xB7 contraste medio "+Math.round(l*100/d.length)+" %",Ve("compareRows").prepend(h),Ve("compareRows").children.length>2&&Ve("compareRows").lastChild.remove()},sh({root:Ve("city").closest("details"),lat:Ve("lat"),lon:Ve("lon"),name:Ve("locality"),elev:Ve("elev"),zone:Ve("zone"),select:Ve("city"),commit:()=>e(!1)}),()=>{Ve("lat").dispatchEvent(new Event("input")),Ve("programHint").textContent=yt("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var pa=qd(Mh(),1),vt=n=>document.getElementById(n),ki=n=>JSON.parse(JSON.stringify(n)),wo=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),fa=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},Sh=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,o)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((o+.5)*n[0].length/e)]));function ji(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:fa(r.hour),delta:Kt(r.date)}})}let e=+n.n,t=fa(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:Kt(n.date)}))}function ma(n,e){let t=ji(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(c=>c.t))+Math.max(...t.map(c=>c.t)))/2):fa(n.center),s=i&&t.length>1&&t.every(c=>c.t===r),o=s?0:i?t.reduce((c,l)=>c+l.delta,0)/t.length:Xr(t[0].delta,(n.n-1)*n.step/2),a=t.map(({t:c,delta:l})=>Wr(e,l,c,r,o,s));return{slots:t,point:i,calendar:s,center:r,tilt:o,vectors:a}}function Eh(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,i=a)}),r}function Ah(n,e){eh(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var wh=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function Th(n,e,t,i,r,s){let o=vt("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${wh([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${wh([5,10,15,20,30,60].map($=>[$,$+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label class="stack">Tipograf\xEDa<select id="seqFont">${vt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map(($,K)=>'<button data-pen="'+K+'">'+$+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map(($,K)=>'<option value="'+K+'">'+$+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json" aria-label="Abrir secuencia JSON"><div id="stored"></div></details>`;let c={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},l,u=0,d,h=[],m=new Set,g=60,v,p=[],f=[],w=1,M=!1,C="sunmagic.sequences",T=0,E="sunmagic.draft."+n;function S($){vt("pending").textContent=$}function N(){M=!0;try{sessionStorage.setItem(E,JSON.stringify(l))}catch{}S("Cambios pendientes de aplicar")}function O(){for(let[K,q]of Object.entries(c))vt(K).value=l[q];let $=l.kind==="point";vt("seriesFields").hidden=$,vt("points").hidden=vt("addPoint").hidden=!$,vt("contentKind").closest("label").hidden=$,vt("preset").closest("label").hidden=l.type!=="clock",vt("points").replaceChildren(),$&&l.points.forEach((K,q)=>{let ie=document.createElement("div");ie.className="eventRow",ie.innerHTML='<button title="Seleccionar">'+(q+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[ue,he,_e]=ie.querySelectorAll("button");ue.onclick=()=>L(q),ie.querySelectorAll("input").forEach((fe,Ee)=>{let Le=["date","hour","duration"][Ee];fe.value=K[Le],fe.onchange=()=>{K[Le]=Ee===2?+fe.value:fe.value,u=q,N(),P()}});function se(fe){if(!fe&&l.points.length===1||fe===2&&l.points.length>=97)return;let Ee=l.points.map((H,lt)=>l.texts?.[lt]);Ee.splice(q,1,...Array(fe).fill(Ee[q])),l.texts=Object.fromEntries(Ee.map((H,lt)=>[lt,H]).filter(H=>H[1]));let Le=l.points.map((H,lt)=>l.art[lt]||h[lt]);Le.splice(q,1,...Array(fe).fill(Le[q])),l.points.splice(q,1,...Array.from({length:fe},()=>ki(K))),l.art=Object.fromEntries(Le.map((H,lt)=>[lt,H]).filter(H=>H[1])),N(),O(),P()}he.onclick=()=>se(2),_e.onclick=()=>se(0),vt("points").append(ie)}),$&&vt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function _($,K){let q=$.getContext("2d");q.fillStyle="#101b20",q.fillRect(0,0,$.width,$.height),q.fillStyle="#f1c783";let ie=$.width/K[0].length,ue=$.height/K.length;K.forEach((he,_e)=>he.forEach((se,fe)=>{q.fillStyle=se?"#f1c783":"#213537",q.fillRect(ie*fe,ue*_e,ie*.92,ue*.92)}))}function b(){if(!h.length)return;let $=h[u],K=ji(l)[u];_(vt("frame"),$),vt("frameLabel").textContent=u+1+" / "+h.length+" \xB7 "+K.date+" \xB7 "+wo(K.t)+" \xB7 "+$[0].length+" \xD7 "+$.length+" \xB7 Declinaci\xF3n de dise\xF1o "+K.delta.toFixed(2)+"\xB0",[...vt("timeline").children].forEach((q,ie)=>{if(q.setAttribute("aria-pressed",ie===u||m.has(ie)),ie===u){_(q.firstChild,$);let ue=vt("timeline");ue.scrollLeft+=q.getBoundingClientRect().left-ue.getBoundingClientRect().left-(ue.clientWidth-q.offsetWidth)/2}})}function L($,K=!0){h.length&&(u=($+h.length)%h.length,b(),K&&i(ji(l)[u]))}function P(){try{let{slots:$,vectors:K}=ma(l,+vt("lat").value);h=e(l),u=Math.min(u,h.length-1),vt("rangeInfo").textContent=wo($[0].t)+" \u2013 "+wo($[$.length-1].t)+" \xB7 "+$.length+" estados"+(l.kind==="series"?" \xB7 "+l.step/4+"\xB0 entre lecturas":""),K.some(q=>q.alt<=0)&&(vt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),l.kind==="point"&&$.some((q,ie)=>$.slice(0,ie).some(ue=>Math.hypot(q.delta-ue.delta,(q.t-ue.t)/4)<.53))&&(vt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),vt("timeline").replaceChildren(),h.forEach((q,ie)=>{let ue=document.createElement("button"),he=document.createElement("canvas");he.width=100,he.height=64,_(he,q),ue.append(he,wo($[ie].t)),ue.onclick=_e=>{_e.ctrlKey||_e.shiftKey||_e.metaKey?m.has(ie)?m.delete(ie):m.add(ie):m.clear(),L(ie)},vt("timeline").append(ue)}),b()}catch($){h=[],S($.message)}}function U($,K=!1){if(k(),l=ki($),M=!1,p=[],f=[],m.clear(),u=0,K||sessionStorage.removeItem(E),K)try{let q=sessionStorage.getItem(E);q&&(l=JSON.parse(q),M=!0)}catch{}O(),S(M?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),P()}a.addEventListener("change",$=>$.stopPropagation());for(let[$,K]of Object.entries(c))vt($).onchange=()=>{if(l[K]=["step","n"].includes(K)?+vt($).value:vt($).value,K==="font")try{let q={...l.art};for(let[ie,ue]of Object.entries(l.texts||{}))q[ie]=s(ue,l.font);l.art=q}catch(q){S(q.message);return}["step","center","n","kind","type"].includes(K)&&(l.preset="custom"),K==="preset"&&l.preset!=="custom"&&(l.center=["am","dual"].includes(l.preset)?"09:00":l.preset==="pm"?"15:00":"12:00",l.step=20,l.n=l.preset==="full"?35:19),K==="kind"&&l.kind==="point"&&(l.type==="clock"&&(l.base=ki(h)),l.type="custom"),N(),O(),P()};vt("addPoint").onclick=()=>{if(l.points.length>=97)return;let $=l.points[l.points.length-1];l.points.push({...$,hour:wo((fa($.hour)+20)%1440)}),u=l.points.length-1,N(),O(),P()},vt("prev").onclick=()=>L(u-1),vt("next").onclick=()=>L(u+1);function k(){clearInterval(d),d=null,vt("previewPlay").textContent="\u25B6 Vista previa"}vt("previewPlay").onclick=()=>{if(d)return k();d=setInterval(()=>L(u+1,!1),420),vt("previewPlay").textContent="\u2161 Pausa"};for(let $ of["grow","shrink"])vt($).onclick=()=>{vt("timeline").style.setProperty("--thumb",(g=Math.min(150,Math.max(46,g+($==="grow"?14:-14))))+"px")};function z(){p.push(ki([l.art,l.texts||{}])),p.length>24&&p.shift(),f=[]}let Y=vt("frame"),j=vt("paintTools");Y.onkeydown=$=>{$.key==="Enter"&&(j.hidden=!1)},Y.onpointerdown=$=>{if(!h.length)return;if(k(),j.hidden){j.hidden=!1;return}Y.setPointerCapture($.pointerId),z(),l.texts&&delete l.texts[u];let K=l.art[u]=ki(h[u]);h[u]=K;let q=ie=>{let ue=Y.getBoundingClientRect(),he=Math.floor(K[0].length*(ie.clientX-ue.left)/ue.width),_e=Math.floor(K.length*(ie.clientY-ue.top)/ue.height);K[_e]?.[he]!=null&&(K[_e][he]=w,b(),N())};Y.onpointermove=q,Y.onlostpointercapture=()=>Y.onpointermove=null,q($)},j.onclick=$=>{if(!$.target.dataset.pen||!h.length)return;let K=+$.target.dataset.pen;if(K<2){w=1-K;for(let q of j.children)q.setAttribute("aria-pressed",q===$.target);return}if(K===8){j.hidden=!0;return}if(K===4){v=ki(h[u]);return}if(K===6||K===7){let q=K===6?p:f,ie=K===6?f:p;if(!q.length)return;ie.push(ki([l.art,l.texts||{}])),[l.art,l.texts]=q.pop()}else{z();for(let q of new Set([u,...m]))h[q]&&(l.texts&&delete l.texts[q],l.art[q]=K===5&&v?ki(v):h[q].map(ie=>ie.map(ue=>K===2?1-ue:K===3?0:ue)))}N(),P()};function ye($,K){!h.length||!$.length||(z(),$.slice(0,h.length-u).forEach((q,ie)=>{l.art[u+ie]=q,l.texts??(l.texts={}),K?l.texts[u+ie]=K[ie]:delete l.texts[u+ie]}),N(),P(),$.length>h.length-u&&S("Se insertaron "+(h.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}vt("putText").onclick=()=>{try{let $=vt("caption").value.split(`
`);ye($.map(K=>s(K,l.font)),$)}catch($){S($.message)}},vt("examples").onchange=$=>{if(!$.target.value)return;let K=+$.target.value;K>=10?(vt("caption").value=oa[K-10],vt("putText").click()):ye(Array.from({length:K<5?h.length-u:1},(q,ie)=>aa(K<5?"video":"picture",K%5,ie/Math.max(1,h.length-u-1)))),$.target.value=""},vt("importMedia").onchange=async $=>{let K=T,q=[...$.target.files];$.target.value="";let ie=document.createElement("canvas"),ue=ie.getContext("2d",{willReadFrequently:!0}),he=[];if(!h.length)return;ie.width=h[0][0].length,ie.height=h[0].length;function _e(fe){if(K!==T)throw Error();ue.fillStyle="#000",ue.fillRect(0,0,ie.width,ie.height),ue.drawImage(fe,0,0,ie.width,ie.height);let Ee=ue.getImageData(0,0,ie.width,ie.height).data;he.push(h[0].map((Le,H)=>Le.map((lt,ct)=>{let dt=4*(ct+H*ie.width);return+(Ee[dt]*.3+Ee[dt+1]*.59+Ee[dt+2]*.11>127)})))}let se=h.length-u;try{S("Leyendo archivos\u2026");for(let fe of q){if(he.length>=se)break;if(fe.type==="image/gif"){let Ee=(0,pa.parseGIF)(await fe.arrayBuffer()),Le=document.createElement("canvas"),H=Le.getContext("2d");if(Le.width=Ee.lsd.width,Le.height=Ee.lsd.height,Le.width*Le.height*Ee.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let lt of(0,pa.decompressFrames)(Ee,!0)){let{left:ct,top:dt,width:we,height:Ge}=lt.dims,Ie=document.createElement("canvas");Ie.width=we,Ie.height=Ge,Ie.getContext("2d").putImageData(new ImageData(lt.patch,we,Ge),0,0);let R=lt.disposalType===3?H.getImageData(0,0,Le.width,Le.height):null;if(H.drawImage(Ie,ct,dt),_e(Le),he.length>=se)break;lt.disposalType===2&&H.clearRect(ct,dt,we,Ge),R&&H.putImageData(R,0,0)}}else if(fe.type.startsWith("video")){let Ee=document.createElement("video"),Le=URL.createObjectURL(fe);try{await new Promise((lt,ct)=>{Ee.onloadeddata=lt,Ee.onerror=ct,Ee.src=Le});let H=se-he.length;for(let lt=0;lt<H;lt++)await new Promise((ct,dt)=>{Ee.onseeked=ct,Ee.onerror=dt,Ee.currentTime=Ee.duration*(lt+.5)/H}),_e(Ee)}finally{URL.revokeObjectURL(Le)}}else{let Ee=await createImageBitmap(fe);_e(Ee),Ee.close()}}K===T&&ye(he)}catch(fe){K===T&&S(fe.message||"No se pudo leer el archivo.")}};function ve($){if(ji($),!["series","point"].includes($.kind)||!["clock","custom"].includes($.type)||!Array.isArray($.points)||!$.points.length||$.points.length>97)throw Error();if(e($),!Array.isArray($.points)||!$.art||!Array.isArray($.base)||!$.base.length)throw Error("Formato incompatible");U($),N()}function xe(){let $=JSON.parse(localStorage.getItem(C)||"[]");return vt("stored").replaceChildren(),$.forEach((K,q)=>{let ie=document.createElement("button");ie.textContent=K.name,ie.onclick=()=>ve(K.data),vt("stored").append(ie)}),$}vt("storeSeq").onclick=()=>{let $=prompt("Nombre de la secuencia");if($)try{localStorage.setItem(C,JSON.stringify([{name:$,data:l},...xe().filter(K=>K.name!==$)])),xe()}catch{S("Sin espacio. Exporta el JSON.")}},vt("downloadSeq").onclick=()=>{let $=document.createElement("a");$.href=URL.createObjectURL(new Blob([JSON.stringify(l)],{type:"application/json"})),$.download="secuencia-solar.json",$.click(),setTimeout(()=>URL.revokeObjectURL($.href),3e3)},vt("loadSeq").onchange=async $=>{try{ve(JSON.parse(await $.target.files[0].text()))}catch{S("Secuencia incompatible.")}$.target.value=""};try{xe()}catch{}return vt("discard").onclick=()=>{k(),sessionStorage.removeItem(E),U(r())},vt("generate").onclick=async()=>{k();let $=T;try{ji(l);let K=JSON.stringify(l);S("Calculando geometr\xEDa\u2026");let q=await t(ki(l));if($!==T)return;q&&JSON.stringify(l)===K?(M=!1,sessionStorage.removeItem(E),S("Modelo actualizado.")):S("Revisa los cambios pendientes.")}catch(K){S(K.message)}},{recover:U,refresh:P,pause:k,loadDraft:ve,snapshot(){return ji(l),e(l),ki(l)},profile($){T++,k(),E="sunmagic.draft."+$,v=null,j.hidden=!0}}}var Ms=n=>hr({alt:1},n,!0)==="clear";function Ch(n,e,t,i,r,s,o){let a=.68/n,c=a*.96*i/100;if(r>0){let l=Math.max((r+.05)/a,(r+.05)/c);if(e=Math.max(e,o?(t+r)/a:0,l),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function Rh(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let o=294/n.cols,a=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let c=n.frames[e]?.flat()||[];t.flux.forEach((l,u)=>{let d=10+u%n.cols*o,h=40+Math.floor(u/n.cols)*a;s.fillStyle=c[u]?"#f5da99":"#283537",s.fillRect(d,h,o*.92,a*.92),s.fillStyle=c[u]?l<.25?"#eb995e":"#72d9c3":l>=.25?"#ff6576":"#283537",s.fillRect(d+309,h,o*.92,a*.92)}),r.onclick=l=>{let u=r.getBoundingClientRect(),d=Math.floor(((l.clientX-u.left)*620/u.width%309-10)/o),h=Math.floor(((l.clientY-u.top)*r.height/u.height-40)/a);if(d<0||h<0||d>=n.cols||h>=n.rows)return;let m=document.getElementById("col");m.value=d+1,document.getElementById("row").value=h+1,m.closest("details").open=!0,i(),m.scrollIntoView({block:"center"})}}function Ph(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div></div>'),n("viewport").prepend(n("scene"),n("unfold"));for(let o of["plus","minus","reset"])n("lens").append(n(o));SunIdentity.dock(n("views"),n("viewport")),n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=["flat","axial","screen"].includes(n("receiver").value)};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var c0=0,Ih=1,u0=2;var kf=1,d0=2,Qi=3,Ar=0,zn=1,Dn=2,Sr=0,Os=1,Lh=2,Dh=3,Nh=4,h0=5,rs=100,f0=101,p0=102,m0=103,g0=104,v0=200,x0=201,y0=202,_0=203,zc=204,Vc=205,b0=206,M0=207,w0=208,S0=209,E0=210,A0=211,T0=212,C0=213,R0=214,Hc=0,Gc=1,Wc=2,Hs=3,qc=4,Xc=5,jc=6,Yc=7,Of=0,P0=1,I0=2,Er=0,L0=1,D0=2,N0=3,id=4,U0=5,F0=6,k0=7;var Bf=300,Gs=301,Ws=302,$c=303,Zc=304,gl=306,Jc=1e3,nr=1001,Kc=1002,pi=1003,O0=1004;var ga=1005;var Ci=1006,oc=1007;var os=1008;var sr=1009,zf=1010,Vf=1011,No=1012,rd=1013,as=1014,ir=1015,Ho=1016,sd=1017,od=1018,qs=1020,Hf=35902,Gf=1021,Wf=1022,Ri=1023,qf=1024,Xf=1025,Bs=1026,Xs=1027,jf=1028,ad=1029,Yf=1030,ld=1031;var cd=1033,Va=33776,Ha=33777,Ga=33778,Wa=33779,Qc=35840,eu=35841,tu=35842,nu=35843,iu=36196,ru=37492,su=37496,ou=37808,au=37809,lu=37810,cu=37811,uu=37812,du=37813,hu=37814,fu=37815,pu=37816,mu=37817,gu=37818,vu=37819,xu=37820,yu=37821,qa=36492,_u=36494,bu=36495,$f=36283,Mu=36284,wu=36285,Su=36286;var ja=2300,Eu=2301,ac=2302,Uh=2400,Fh=2401,kh=2402;var B0=3200,z0=3201;var Zf=0,V0=1,wr="",oi="srgb",Ir="srgb-linear",ud="display-p3",vl="display-p3-linear",Ya="linear",Qt="srgb",$a="rec709",Za="p3";var ws=7680;var Oh=519,H0=512,G0=513,W0=514,Jf=515,q0=516,X0=517,j0=518,Y0=519,Bh=35044;var zh="300 es",rr=2e3,Ja=2001,Tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lc=Math.PI/180,Au=180/Math.PI;function Go(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function qn(n,e,t){return Math.max(e,Math.min(t,n))}function $0(n,e){return(n%e+e)%e}function cc(n,e,t){return(1-t)*n+t*e}function So(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Dt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],m=i[5],g=i[8],v=r[0],p=r[3],f=r[6],w=r[1],M=r[4],C=r[7],T=r[2],E=r[5],S=r[8];return s[0]=o*v+a*w+c*T,s[3]=o*p+a*M+c*E,s[6]=o*f+a*C+c*S,s[1]=l*v+u*w+d*T,s[4]=l*p+u*M+d*E,s[7]=l*f+u*C+d*S,s[2]=h*v+m*w+g*T,s[5]=h*p+m*M+g*E,s[8]=h*f+m*C+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*s,m=l*s-o*c,g=t*d+i*h+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(r*l-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=h*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=m*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(uc.makeScale(e,t)),this}rotate(e){return this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uc=new Et;function Kf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Z0(){let n=Ka("canvas");return n.style.display="block",n}var Vh={};function Xa(n){n in Vh||(Vh[n]=!0,console.warn(n))}function J0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function K0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Q0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Hh=new Et().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gh=new Et().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Eo={[Ir]:{transfer:Ya,primaries:$a,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[oi]:{transfer:Qt,primaries:$a,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[vl]:{transfer:Ya,primaries:Za,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Gh),fromReference:n=>n.applyMatrix3(Hh)},[ud]:{transfer:Qt,primaries:Za,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Gh),fromReference:n=>n.applyMatrix3(Hh).convertLinearToSRGB()}},ev=new Set([Ir,vl]),Wt={enabled:!0,_workingColorSpace:Ir,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ev.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Eo[e].toReference,r=Eo[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Eo[n].primaries},getTransfer:function(n){return n===wr?Ya:Eo[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Eo[e].luminanceCoefficients)}};function zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ss,Tu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ss===void 0&&(Ss=Ka("canvas")),Ss.width=e.width,Ss.height=e.height;let i=Ss.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ss}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ka("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=zs(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zs(t[i]/255)*255):t[i]=zs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tv=0,Qa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=Go(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(hc(r[o].image)):s.push(hc(r[o]))}else s=hc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function hc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nv=0,ai=class n extends Tr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=nr,r=nr,s=Ci,o=os,a=Ri,c=sr,l=n.DEFAULT_ANISOTROPY,u=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Go(),this.name="",this.source=new Qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jc:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case Kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jc:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case Kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Bf;ai.DEFAULT_ANISOTROPY=1;var jt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],m=c[5],g=c[9],v=c[2],p=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,C=(m+1)/2,T=(f+1)/2,E=(u+h)/4,S=(d+v)/4,N=(g+p)/4;return M>C&&M>T?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=E/i,s=S/i):C>T?C<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),i=E/r,s=N/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=S/s,r=N/s),this.set(i,r,s,t),this}let w=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(d-v)/w,this.z=(h-u)/w,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cu=class extends Tr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new ai(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Qa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},or=class extends Cu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},el=class extends ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pi,this.minFilter=pi,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ru=class extends ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pi,this.minFilter=pi,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],m=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==h||l!==m||u!==g){let p=1-a,f=c*h+l*m+u*g+d*v,w=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let T=Math.sqrt(M),E=Math.atan2(T,f*w);p=Math.sin(p*E)/T,a=Math.sin(a*E)/T}let C=a*w;if(c=c*p+h*C,l=l*p+m*C,u=u*p+g*C,d=d*p+v*C,p===1-a){let T=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=T,l*=T,u*=T,d*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[o],h=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*d+c*m-l*h,e[t+1]=c*g+u*h+l*d-a*m,e[t+2]=l*g+u*m+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),h=c(i/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*d+l*m*g,this._y=l*m*d-h*u*g,this._z=l*u*g+h*m*d,this._w=l*u*d-h*m*g;break;case"YXZ":this._x=h*u*d+l*m*g,this._y=l*m*d-h*u*g,this._z=l*u*g-h*m*d,this._w=l*u*d+h*m*g;break;case"ZXY":this._x=h*u*d-l*m*g,this._y=l*m*d+h*u*g,this._z=l*u*g+h*m*d,this._w=l*u*d-h*m*g;break;case"ZYX":this._x=h*u*d-l*m*g,this._y=l*m*d+h*u*g,this._z=l*u*g-h*m*d,this._w=l*u*d+h*m*g;break;case"YZX":this._x=h*u*d+l*m*g,this._y=l*m*d+h*u*g,this._z=l*u*g-h*m*d,this._w=l*u*d-h*m*g;break;case"XZY":this._x=h*u*d-l*m*g,this._y=l*m*d-h*u*g,this._z=l*u*g+h*m*d,this._w=l*u*d+h*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(i>a&&i>d){let m=2*Math.sqrt(1+i-a-d);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>d){let m=2*Math.sqrt(1+a-i-d);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-i-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fc=new Z,Wh=new Cr,mi=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(s,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ao),xa.subVectors(this.max,Ao),Es.subVectors(e.a,Ao),As.subVectors(e.b,Ao),Ts.subVectors(e.c,Ao),vr.subVectors(As,Es),xr.subVectors(Ts,As),Jr.subVectors(Es,Ts);let t=[0,-vr.z,vr.y,0,-xr.z,xr.y,0,-Jr.z,Jr.y,vr.z,0,-vr.x,xr.z,0,-xr.x,Jr.z,0,-Jr.x,-vr.y,vr.x,0,-xr.y,xr.x,0,-Jr.y,Jr.x,0];return!pc(t,Es,As,Ts,xa)||(t=[1,0,0,0,1,0,0,0,1],!pc(t,Es,As,Ts,xa))?!1:(ya.crossVectors(vr,xr),t=[ya.x,ya.y,ya.z],pc(t,Es,As,Ts,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ei=new Z,va=new mi,Es=new Z,As=new Z,Ts=new Z,vr=new Z,xr=new Z,Jr=new Z,Ao=new Z,xa=new Z,ya=new Z,Kr=new Z;function pc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Kr.fromArray(n,s);let a=r.x*Math.abs(Kr.x)+r.y*Math.abs(Kr.y)+r.z*Math.abs(Kr.z),c=e.dot(Kr),l=t.dot(Kr),u=i.dot(Kr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var iv=new mi,To=new Z,mc=new Z,js=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):iv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(To,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(mc)),this.expandByPoint(To.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new Z,gc=new Z,_a=new Z,yr=new Z,vc=new Z,ba=new Z,xc=new Z,Uo=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){gc.copy(e).add(t).multiplyScalar(.5),_a.copy(t).sub(e).normalize(),yr.copy(this.origin).sub(gc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(_a),a=yr.dot(this.direction),c=-yr.dot(_a),l=yr.lengthSq(),u=Math.abs(1-o*o),d,h,m,g;if(u>0)if(d=o*c-a,h=o*a-c,g=s*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,m=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=s,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-c),s),m=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-s,-c),s),m=h*(h+2*c)+l):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-c),s),m=-d*d+h*(h+2*c)+l);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(gc).addScaledVector(_a,h),m}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let i=$i.dot(this.direction),r=$i.dot($i)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,r,s){vc.subVectors(t,e),ba.subVectors(i,e),xc.crossVectors(vc,ba);let o=this.direction.dot(xc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yr.subVectors(this.origin,e);let c=a*this.direction.dot(ba.crossVectors(yr,ba));if(c<0)return null;let l=a*this.direction.dot(vc.cross(yr));if(l<0||c+l>o)return null;let u=-a*yr.dot(xc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class n{constructor(e,t,i,r,s,o,a,c,l,u,d,h,m,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,d,h,m,g,v,p)}set(e,t,i,r,s,o,a,c,l,u,d,h,m,g,v,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=m,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Cs.setFromMatrixColumn(e,0).length(),s=1/Cs.setFromMatrixColumn(e,1).length(),o=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,m=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=m+g*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,m=c*d,g=l*u,v=l*d;t[0]=h+v*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,m=c*d,g=l*u,v=l*d;t[0]=h-v*a,t[4]=-o*d,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,m=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=g*l-m,t[8]=h*l+v,t[1]=c*d,t[5]=v*l+h,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,m=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-h*d,t[8]=g*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*d+g,t[10]=h-v*d}else if(e.order==="XZY"){let h=o*c,m=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+v,t[5]=o*u,t[9]=m*d-g,t[2]=g*d-m,t[6]=a*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rv,e,sv)}lookAt(e,t,i){let r=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),_r.crossVectors(i,ri),_r.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),_r.crossVectors(i,ri)),_r.normalize(),Ma.crossVectors(ri,_r),r[0]=_r.x,r[4]=Ma.x,r[8]=ri.x,r[1]=_r.y,r[5]=Ma.y,r[9]=ri.y,r[2]=_r.z,r[6]=Ma.z,r[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],m=i[13],g=i[2],v=i[6],p=i[10],f=i[14],w=i[3],M=i[7],C=i[11],T=i[15],E=r[0],S=r[4],N=r[8],O=r[12],_=r[1],b=r[5],L=r[9],P=r[13],U=r[2],k=r[6],z=r[10],Y=r[14],j=r[3],ye=r[7],ve=r[11],xe=r[15];return s[0]=o*E+a*_+c*U+l*j,s[4]=o*S+a*b+c*k+l*ye,s[8]=o*N+a*L+c*z+l*ve,s[12]=o*O+a*P+c*Y+l*xe,s[1]=u*E+d*_+h*U+m*j,s[5]=u*S+d*b+h*k+m*ye,s[9]=u*N+d*L+h*z+m*ve,s[13]=u*O+d*P+h*Y+m*xe,s[2]=g*E+v*_+p*U+f*j,s[6]=g*S+v*b+p*k+f*ye,s[10]=g*N+v*L+p*z+f*ve,s[14]=g*O+v*P+p*Y+f*xe,s[3]=w*E+M*_+C*U+T*j,s[7]=w*S+M*b+C*k+T*ye,s[11]=w*N+M*L+C*z+T*ve,s[15]=w*O+M*P+C*Y+T*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],m=e[14],g=e[3],v=e[7],p=e[11],f=e[15];return g*(+s*c*d-r*l*d-s*a*h+i*l*h+r*a*m-i*c*m)+v*(+t*c*m-t*l*h+s*o*h-r*o*m+r*l*u-s*c*u)+p*(+t*l*d-t*a*m-s*o*d+i*o*m+s*a*u-i*l*u)+f*(-r*a*u-t*c*d+t*a*h+r*o*d-i*o*h+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],m=e[11],g=e[12],v=e[13],p=e[14],f=e[15],w=d*p*l-v*h*l+v*c*m-a*p*m-d*c*f+a*h*f,M=g*h*l-u*p*l-g*c*m+o*p*m+u*c*f-o*h*f,C=u*v*l-g*d*l+g*a*m-o*v*m-u*a*f+o*d*f,T=g*d*c-u*v*c-g*a*h+o*v*h+u*a*p-o*d*p,E=t*w+i*M+r*C+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return e[0]=w*S,e[1]=(v*h*s-d*p*s-v*r*m+i*p*m+d*r*f-i*h*f)*S,e[2]=(a*p*s-v*c*s+v*r*l-i*p*l-a*r*f+i*c*f)*S,e[3]=(d*c*s-a*h*s-d*r*l+i*h*l+a*r*m-i*c*m)*S,e[4]=M*S,e[5]=(u*p*s-g*h*s+g*r*m-t*p*m-u*r*f+t*h*f)*S,e[6]=(g*c*s-o*p*s-g*r*l+t*p*l+o*r*f-t*c*f)*S,e[7]=(o*h*s-u*c*s+u*r*l-t*h*l-o*r*m+t*c*m)*S,e[8]=C*S,e[9]=(g*d*s-u*v*s-g*i*m+t*v*m+u*i*f-t*d*f)*S,e[10]=(o*v*s-g*a*s+g*i*l-t*v*l-o*i*f+t*a*f)*S,e[11]=(u*a*s-o*d*s-u*i*l+t*d*l+o*i*m-t*a*m)*S,e[12]=T*S,e[13]=(u*v*r-g*d*r+g*i*h-t*v*h-u*i*p+t*d*p)*S,e[14]=(g*a*r-o*v*r-g*i*c+t*v*c+o*i*p-t*a*p)*S,e[15]=(o*d*r-u*a*r+u*i*c-t*d*c-o*i*h+t*a*h)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,h=s*l,m=s*u,g=s*d,v=o*u,p=o*d,f=a*d,w=c*l,M=c*u,C=c*d,T=i.x,E=i.y,S=i.z;return r[0]=(1-(v+f))*T,r[1]=(m+C)*T,r[2]=(g-M)*T,r[3]=0,r[4]=(m-C)*E,r[5]=(1-(h+f))*E,r[6]=(p+w)*E,r[7]=0,r[8]=(g+M)*S,r[9]=(p-w)*S,r[10]=(1-(h+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Cs.set(r[0],r[1],r[2]).length(),o=Cs.set(r[4],r[5],r[6]).length(),a=Cs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ai.copy(this);let l=1/s,u=1/o,d=1/a;return Ai.elements[0]*=l,Ai.elements[1]*=l,Ai.elements[2]*=l,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,t.setFromRotationMatrix(Ai),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=rr){let c=this.elements,l=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),m,g;if(a===rr)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ja)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=rr){let c=this.elements,l=1/(t-e),u=1/(i-r),d=1/(o-s),h=(t+e)*l,m=(i+r)*u,g,v;if(a===rr)g=(o+s)*d,v=-2*d;else if(a===Ja)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Cs=new Z,Ai=new Jt,rv=new Z(0,0,0),sv=new Z(1,1,1),_r=new Z,Ma=new Z,ri=new Z,qh=new Jt,Xh=new Cr,zi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(qn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-qn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-qn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var Fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ov=0,jh=new Z,Rs=new Cr,Zi=new Jt,wa=new Z,Co=new Z,av=new Z,lv=new Cr,Yh=new Z(1,0,0),$h=new Z(0,1,0),Zh=new Z(0,0,1),Jh={type:"added"},cv={type:"removed"},Ps={type:"childadded",child:null},yc={type:"childremoved",child:null},Vn=class n extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Z,t=new zi,i=new Cr,r=new Z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Et}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Yh,e)}rotateY(e){return this.rotateOnAxis($h,e)}rotateZ(e){return this.rotateOnAxis(Zh,e)}translateOnAxis(e,t){return jh.copy(e).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yh,e)}translateY(e){return this.translateOnAxis($h,e)}translateZ(e){return this.translateOnAxis(Zh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wa.copy(e):wa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Co,wa,this.up):Zi.lookAt(wa,Co,this.up),this.quaternion.setFromRotationMatrix(Zi),r&&(Zi.extractRotation(r.matrixWorld),Rs.setFromRotationMatrix(Zi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jh),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cv),yc.child=e,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jh),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,av),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,lv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Vn.DEFAULT_UP=new Z(0,1,0);Vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new Z,Ji=new Z,_c=new Z,Ki=new Z,Is=new Z,Ls=new Z,Kh=new Z,bc=new Z,Mc=new Z,wc=new Z,Sc=new jt,Ec=new jt,Ac=new jt,tr=class n{constructor(e=new Z,t=new Z,i=new Z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ti.subVectors(e,t),r.cross(Ti);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ti.subVectors(r,t),Ji.subVectors(i,t),_c.subVectors(e,t);let o=Ti.dot(Ti),a=Ti.dot(Ji),c=Ti.dot(_c),l=Ji.dot(Ji),u=Ji.dot(_c),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,m=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ki.x),c.addScaledVector(o,Ki.y),c.addScaledVector(a,Ki.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Sc.setScalar(0),Ec.setScalar(0),Ac.setScalar(0),Sc.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,i),Ac.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Sc,s.x),o.addScaledVector(Ec,s.y),o.addScaledVector(Ac,s.z),o}static isFrontFacing(e,t,i,r){return Ti.subVectors(i,t),Ji.subVectors(e,t),Ti.cross(Ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Ti.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Is.subVectors(r,i),Ls.subVectors(s,i),bc.subVectors(e,i);let c=Is.dot(bc),l=Ls.dot(bc);if(c<=0&&l<=0)return t.copy(i);Mc.subVectors(e,r);let u=Is.dot(Mc),d=Ls.dot(Mc);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Is,o);wc.subVectors(e,s);let m=Is.dot(wc),g=Ls.dot(wc);if(g>=0&&m<=g)return t.copy(s);let v=m*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Ls,a);let p=u*g-m*d;if(p<=0&&d-u>=0&&m-g>=0)return Kh.subVectors(s,r),a=(d-u)/(d-u+(m-g)),t.copy(r).addScaledVector(Kh,a);let f=1/(p+v+h);return o=v*f,a=h*f,t.copy(i).addScaledVector(Is,o).addScaledVector(Ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Tc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Mt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Wt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Wt.workingColorSpace){if(e=$0(e,1),t=qn(t,0,1),i=qn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Tc(o,s,e+1/3),this.g=Tc(o,s,e),this.b=Tc(o,s,e-1/3)}return Wt.toWorkingColorSpace(this,r),this}setStyle(e,t=oi){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){let i=Qf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}copyLinearToSRGB(e){return this.r=dc(e.r),this.g=dc(e.g),this.b=dc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return Wt.fromWorkingColorSpace(Bn.copy(this),e),Math.round(qn(Bn.r*255,0,255))*65536+Math.round(qn(Bn.g*255,0,255))*256+Math.round(qn(Bn.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.fromWorkingColorSpace(Bn.copy(this),t);let i=Bn.r,r=Bn.g,s=Bn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=oi){Wt.fromWorkingColorSpace(Bn.copy(this),e);let t=Bn.r,i=Bn.g,r=Bn.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(br),e.getHSL(Sa);let i=cc(br.h,Sa.h,t),r=cc(br.s,Sa.s,t),s=cc(br.l,Sa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Mt;Mt.NAMES=Qf;var uv=0,Rr=class extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=Go(),this.name="",this.type="Material",this.blending=Os,this.side=Ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Vc,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Ar&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zc&&(i.blendSrc=this.blendSrc),this.blendDst!==Vc&&(i.blendDst=this.blendDst),this.blendEquation!==rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},li=class extends Rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pn=new Z,Ea=new Dt,_n=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bh,this.updateRanges=[],this.gpuType=ir,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=So(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=So(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=So(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=So(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=So(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),i=Kn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),i=Kn(i,this.array),r=Kn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),i=Kn(i,this.array),r=Kn(r,this.array),s=Kn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bh&&(e.usage=this.usage),e}};var tl=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var nl=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var un=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}},dv=0,fi=new Jt,Cc=new Vn,Ds=new Z,si=new mi,Ro=new mi,En=new Z,Nn=class n extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=Go(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kf(e)?nl:tl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return Cc.lookAt(e),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new un(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];si.setFromBufferAttribute(s),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(si.min,Ro.min),si.expandByPoint(En),En.addVectors(si.max,Ro.max),si.expandByPoint(En)):(si.expandByPoint(Ro.min),si.expandByPoint(Ro.max))}si.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)En.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(En));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)En.fromBufferAttribute(a,l),c&&(Ds.fromBufferAttribute(e,l),En.add(Ds)),r=Math.max(r,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<i.count;N++)a[N]=new Z,c[N]=new Z;let l=new Z,u=new Z,d=new Z,h=new Dt,m=new Dt,g=new Dt,v=new Z,p=new Z;function f(N,O,_){l.fromBufferAttribute(i,N),u.fromBufferAttribute(i,O),d.fromBufferAttribute(i,_),h.fromBufferAttribute(s,N),m.fromBufferAttribute(s,O),g.fromBufferAttribute(s,_),u.sub(l),d.sub(l),m.sub(h),g.sub(h);let b=1/(m.x*g.y-g.x*m.y);isFinite(b)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(b),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(b),a[N].add(v),a[O].add(v),a[_].add(v),c[N].add(p),c[O].add(p),c[_].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,O=w.length;N<O;++N){let _=w[N],b=_.start,L=_.count;for(let P=b,U=b+L;P<U;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new Z,C=new Z,T=new Z,E=new Z;function S(N){T.fromBufferAttribute(r,N),E.copy(T);let O=a[N];M.copy(O),M.sub(T.multiplyScalar(T.dot(O))).normalize(),C.crossVectors(E,O);let b=C.dot(c[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,b)}for(let N=0,O=w.length;N<O;++N){let _=w[N],b=_.start,L=_.count;for(let P=b,U=b+L;P<U;P+=3)S(e.getX(P+0)),S(e.getX(P+1)),S(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let r=new Z,s=new Z,o=new Z,a=new Z,c=new Z,l=new Z,u=new Z,d=new Z;if(e)for(let h=0,m=e.count;h<m;h+=3){let g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),m=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*u;for(let f=0;f<u;f++)h[g++]=l[m++]}return new _n(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],m=e(h,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let m=l[d];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qh=new Jt,Qr=new Uo,Aa=new js,ef=new Z,Ta=new Z,Ca=new Z,Ra=new Z,Rc=new Z,Pa=new Z,tf=new Z,Ia=new Z,qt=class extends Vn{constructor(e=new Nn,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Pa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(Rc.fromBufferAttribute(d,e),o?Pa.addScaledVector(Rc,u):Pa.addScaledVector(Rc.sub(t),u))}t.add(Pa)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(s),Qr.copy(e.ray).recast(e.near),!(Aa.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(Aa,ef)===null||Qr.origin.distanceToSquared(ef)>(e.far-e.near)**2))&&(Qh.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(Qh),!(i.boundingBox!==null&&Qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let p=h[g],f=o[p.materialIndex],w=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let C=w,T=M;C<T;C+=3){let E=a.getX(C),S=a.getX(C+1),N=a.getX(C+2);r=La(this,f,e,i,l,u,d,E,S,N),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){let w=a.getX(p),M=a.getX(p+1),C=a.getX(p+2);r=La(this,o,e,i,l,u,d,w,M,C),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let p=h[g],f=o[p.materialIndex],w=Math.max(p.start,m.start),M=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let C=w,T=M;C<T;C+=3){let E=C,S=C+1,N=C+2;r=La(this,f,e,i,l,u,d,E,S,N),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){let w=p,M=p+1,C=p+2;r=La(this,o,e,i,l,u,d,w,M,C),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function hv(n,e,t,i,r,s,o,a){let c;if(e.side===zn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ar,a),c===null)return null;Ia.copy(a),Ia.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ia);return l<t.near||l>t.far?null:{distance:l,point:Ia.clone(),object:n}}function La(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Ta),n.getVertexPosition(c,Ca),n.getVertexPosition(l,Ra);let u=hv(n,e,t,i,Ta,Ca,Ra,tf);if(u){let d=new Z;tr.getBarycoord(tf,Ta,Ca,Ra,d),r&&(u.uv=tr.getInterpolatedAttribute(r,a,c,l,d,new Dt)),s&&(u.uv1=tr.getInterpolatedAttribute(s,a,c,l,d,new Dt)),o&&(u.normal=tr.getInterpolatedAttribute(o,a,c,l,d,new Z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new Z,materialIndex:0};tr.getNormal(Ta,Ca,Ra,h.normal),u.face=h,u.barycoord=d}return u}var ls=class n extends Nn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new un(l,3)),this.setAttribute("normal",new un(u,3)),this.setAttribute("uv",new un(d,2));function g(v,p,f,w,M,C,T,E,S,N,O){let _=C/S,b=T/N,L=C/2,P=T/2,U=E/2,k=S+1,z=N+1,Y=0,j=0,ye=new Z;for(let ve=0;ve<z;ve++){let xe=ve*b-P;for(let $=0;$<k;$++){let K=$*_-L;ye[v]=K*w,ye[p]=xe*M,ye[f]=U,l.push(ye.x,ye.y,ye.z),ye[v]=0,ye[p]=0,ye[f]=E>0?1:-1,u.push(ye.x,ye.y,ye.z),d.push($/S),d.push(1-ve/N),Y+=1}}for(let ve=0;ve<N;ve++)for(let xe=0;xe<S;xe++){let $=h+xe+k*ve,K=h+xe+k*(ve+1),q=h+(xe+1)+k*(ve+1),ie=h+(xe+1)+k*ve;c.push($,K,ie),c.push(K,q,ie),j+=6}a.addGroup(m,j,O),m+=j,h+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Wn(n){let e={};for(let t=0;t<n.length;t++){let i=Ys(n[t]);for(let r in i)e[r]=i[r]}return e}function fv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ep(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var pv={clone:Ys,merge:Wn},mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends Rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mv,this.fragmentShader=gv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=fv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},il=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=rr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mr=new Z,nf=new Dt,rf=new Dt,Qn=class extends il{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Au*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Au*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,nf,rf),t.subVectors(rf,nf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ns=-90,Us=1,Pu=class extends Vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qn(Ns,Us,e,t);r.layers=this.layers,this.add(r);let s=new Qn(Ns,Us,e,t);s.layers=this.layers,this.add(s);let o=new Qn(Ns,Us,e,t);o.layers=this.layers,this.add(o);let a=new Qn(Ns,Us,e,t);a.layers=this.layers,this.add(a);let c=new Qn(Ns,Us,e,t);c.layers=this.layers,this.add(c);let l=new Qn(Ns,Us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===rr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},rl=class extends ai{constructor(e,t,i,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Gs,super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Iu=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new rl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ci}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ls(5,5,5),s=new Vi({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:Sr});s.uniforms.tEquirect.value=t;let o=new qt(r,s),a=t.minFilter;return t.minFilter===os&&(t.minFilter=Ci),new Pu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Pc=new Z,vv=new Z,xv=new Et,er=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Pc.subVectors(i,t).cross(vv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Pc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xv.getNormalMatrix(e),r=this.coplanarPoint(Pc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new js,Da=new Z,ko=class{constructor(e=new er,t=new er,i=new er,r=new er,s=new er,o=new er){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=rr){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],d=r[6],h=r[7],m=r[8],g=r[9],v=r[10],p=r[11],f=r[12],w=r[13],M=r[14],C=r[15];if(i[0].setComponents(c-s,h-l,p-m,C-f).normalize(),i[1].setComponents(c+s,h+l,p+m,C+f).normalize(),i[2].setComponents(c+o,h+u,p+g,C+w).normalize(),i[3].setComponents(c-o,h-u,p-g,C-w).normalize(),i[4].setComponents(c-a,h-d,p-v,C-M).normalize(),t===rr)i[5].setComponents(c+a,h+d,p+v,C+M).normalize();else if(t===Ja)i[5].setComponents(a,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Da.x=r.normal.x>0?e.max.x:e.min.x,Da.y=r.normal.y>0?e.max.y:e.min.y,Da.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function yv(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((m,g)=>m.start-g.start);let h=0;for(let m=1;m<d.length;m++){let g=d[h],v=d[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let m=0,g=d.length;m<g;m++){let v=d[m];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var $s=class n extends Nn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,h=t/c,m=[],g=[],v=[],p=[];for(let f=0;f<u;f++){let w=f*h-o;for(let M=0;M<l;M++){let C=M*d-s;g.push(C,-w,0),v.push(0,0,1),p.push(M/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let M=w+l*f,C=w+l*(f+1),T=w+1+l*(f+1),E=w+1+l*f;m.push(M,C,E),m.push(C,T,E)}this.setIndex(m),this.setAttribute("position",new un(g,3)),this.setAttribute("normal",new un(v,3)),this.setAttribute("uv",new un(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},_v=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bv=`#ifdef USE_ALPHAHASH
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
#endif`,Mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ev=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Av=`#ifdef USE_AOMAP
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
#endif`,Tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cv=`#ifdef USE_BATCHING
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
#endif`,Rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dv=`#ifdef USE_IRIDESCENCE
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
#endif`,Nv=`#ifdef USE_BUMPMAP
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
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gv=`#define PI 3.141592653589793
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
} // validated`,Wv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qv=`vec3 transformedNormal = objectNormal;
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
#endif`,Xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jv=`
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
}`,Kv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ax=`#ifdef USE_GRADIENTMAP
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
}`,lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dx=`uniform bool receiveShadow;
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
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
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
#endif`,xx=`struct PhysicalMaterial {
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
}`,yx=`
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rx=`#if defined( USE_POINTS_UV )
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
#endif`,Px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`#ifdef USE_MORPHTARGETS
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
#endif`,Fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hx=`#ifdef USE_NORMALMAP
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
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ry=`float getShadowMask() {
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
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ay=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_y=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`#include <common>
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
}`,Ay=`#if DEPTH_PACKING == 3200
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
}`,Ty=`#define DISTANCE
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
}`,Cy=`#define DISTANCE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`uniform float scale;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Uy=`#define LAMBERT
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
}`,Fy=`#define LAMBERT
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
}`,ky=`#define MATCAP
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
}`,Oy=`#define MATCAP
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
}`,By=`#define NORMAL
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
}`,zy=`#define NORMAL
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
}`,Vy=`#define PHONG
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
}`,Hy=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Wy=`#define STANDARD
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
}`,qy=`#define TOON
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
}`,Xy=`#define TOON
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
}`,jy=`uniform float size;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,Zy=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:_v,alphahash_pars_fragment:bv,alphamap_fragment:Mv,alphamap_pars_fragment:wv,alphatest_fragment:Sv,alphatest_pars_fragment:Ev,aomap_fragment:Av,aomap_pars_fragment:Tv,batching_pars_vertex:Cv,batching_vertex:Rv,begin_vertex:Pv,beginnormal_vertex:Iv,bsdfs:Lv,iridescence_fragment:Dv,bumpmap_pars_fragment:Nv,clipping_planes_fragment:Uv,clipping_planes_pars_fragment:Fv,clipping_planes_pars_vertex:kv,clipping_planes_vertex:Ov,color_fragment:Bv,color_pars_fragment:zv,color_pars_vertex:Vv,color_vertex:Hv,common:Gv,cube_uv_reflection_fragment:Wv,defaultnormal_vertex:qv,displacementmap_pars_vertex:Xv,displacementmap_vertex:jv,emissivemap_fragment:Yv,emissivemap_pars_fragment:$v,colorspace_fragment:Zv,colorspace_pars_fragment:Jv,envmap_fragment:Kv,envmap_common_pars_fragment:Qv,envmap_pars_fragment:ex,envmap_pars_vertex:tx,envmap_physical_pars_fragment:hx,envmap_vertex:nx,fog_vertex:ix,fog_pars_vertex:rx,fog_fragment:sx,fog_pars_fragment:ox,gradientmap_pars_fragment:ax,lightmap_pars_fragment:lx,lights_lambert_fragment:cx,lights_lambert_pars_fragment:ux,lights_pars_begin:dx,lights_toon_fragment:fx,lights_toon_pars_fragment:px,lights_phong_fragment:mx,lights_phong_pars_fragment:gx,lights_physical_fragment:vx,lights_physical_pars_fragment:xx,lights_fragment_begin:yx,lights_fragment_maps:_x,lights_fragment_end:bx,logdepthbuf_fragment:Mx,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:Ex,map_fragment:Ax,map_pars_fragment:Tx,map_particle_fragment:Cx,map_particle_pars_fragment:Rx,metalnessmap_fragment:Px,metalnessmap_pars_fragment:Ix,morphinstance_vertex:Lx,morphcolor_vertex:Dx,morphnormal_vertex:Nx,morphtarget_pars_vertex:Ux,morphtarget_vertex:Fx,normal_fragment_begin:kx,normal_fragment_maps:Ox,normal_pars_fragment:Bx,normal_pars_vertex:zx,normal_vertex:Vx,normalmap_pars_fragment:Hx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:Wx,clearcoat_pars_fragment:qx,iridescence_pars_fragment:Xx,opaque_fragment:jx,packing:Yx,premultiplied_alpha_fragment:$x,project_vertex:Zx,dithering_fragment:Jx,dithering_pars_fragment:Kx,roughnessmap_fragment:Qx,roughnessmap_pars_fragment:ey,shadowmap_pars_fragment:ty,shadowmap_pars_vertex:ny,shadowmap_vertex:iy,shadowmask_pars_fragment:ry,skinbase_vertex:sy,skinning_pars_vertex:oy,skinning_vertex:ay,skinnormal_vertex:ly,specularmap_fragment:cy,specularmap_pars_fragment:uy,tonemapping_fragment:dy,tonemapping_pars_fragment:hy,transmission_fragment:fy,transmission_pars_fragment:py,uv_pars_fragment:my,uv_pars_vertex:gy,uv_vertex:vy,worldpos_vertex:xy,background_vert:yy,background_frag:_y,backgroundCube_vert:by,backgroundCube_frag:My,cube_vert:wy,cube_frag:Sy,depth_vert:Ey,depth_frag:Ay,distanceRGBA_vert:Ty,distanceRGBA_frag:Cy,equirect_vert:Ry,equirect_frag:Py,linedashed_vert:Iy,linedashed_frag:Ly,meshbasic_vert:Dy,meshbasic_frag:Ny,meshlambert_vert:Uy,meshlambert_frag:Fy,meshmatcap_vert:ky,meshmatcap_frag:Oy,meshnormal_vert:By,meshnormal_frag:zy,meshphong_vert:Vy,meshphong_frag:Hy,meshphysical_vert:Gy,meshphysical_frag:Wy,meshtoon_vert:qy,meshtoon_frag:Xy,points_vert:jy,points_frag:Yy,shadow_vert:$y,shadow_frag:Zy,sprite_vert:Jy,sprite_frag:Ky},qe={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Oi={basic:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Wn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Wn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Wn([qe.points,qe.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Wn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Wn([qe.common,qe.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Wn([qe.sprite,qe.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:Wn([qe.common,qe.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:Wn([qe.lights,qe.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Oi.physical={uniforms:Wn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var Na={r:0,b:0,g:0},ts=new zi,Qy=new Jt;function e_(n,e,t,i,r,s,o){let a=new Mt(0),c=s===!0?0:1,l,u,d=null,h=0,m=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function v(w){let M=!1,C=g(w);C===null?f(a,c):C&&C.isColor&&(f(C,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(w,M){let C=g(M);C&&(C.isCubeTexture||C.mapping===gl)?(u===void 0&&(u=new qt(new ls(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:Ys(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ts.copy(M.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(ts)),u.material.toneMapped=Wt.getTransfer(C.colorSpace)!==Qt,(d!==C||h!==C.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=C,h=C.version,m=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new qt(new $s(2,2),new Vi({name:"BackgroundMaterial",uniforms:Ys(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Ar,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(C.colorSpace)!==Qt,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||h!==C.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,d=C,h=C.version,m=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,M){w.getRGB(Na,ep(n)),i.buffers.color.setClear(Na.r,Na.g,Na.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),c=M,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(a,c)},render:v,addToRenderList:p}}function t_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(_,b,L,P,U){let k=!1,z=d(P,L,b);s!==z&&(s=z,l(s.object)),k=m(_,P,L,U),k&&g(_,P,L,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,C(_,b,L,P),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function d(_,b,L){let P=L.wireframe===!0,U=i[_.id];U===void 0&&(U={},i[_.id]=U);let k=U[b.id];k===void 0&&(k={},U[b.id]=k);let z=k[P];return z===void 0&&(z=h(c()),k[P]=z),z}function h(_){let b=[],L=[],P=[];for(let U=0;U<t;U++)b[U]=0,L[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:L,attributeDivisors:P,object:_,attributes:{},index:null}}function m(_,b,L,P){let U=s.attributes,k=b.attributes,z=0,Y=L.getAttributes();for(let j in Y)if(Y[j].location>=0){let ve=U[j],xe=k[j];if(xe===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(xe=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(xe=_.instanceColor)),ve===void 0||ve.attribute!==xe||xe&&ve.data!==xe.data)return!0;z++}return s.attributesNum!==z||s.index!==P}function g(_,b,L,P){let U={},k=b.attributes,z=0,Y=L.getAttributes();for(let j in Y)if(Y[j].location>=0){let ve=k[j];ve===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(ve=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(ve=_.instanceColor));let xe={};xe.attribute=ve,ve&&ve.data&&(xe.data=ve.data),U[j]=xe,z++}s.attributes=U,s.attributesNum=z,s.index=P}function v(){let _=s.newAttributes;for(let b=0,L=_.length;b<L;b++)_[b]=0}function p(_){f(_,0)}function f(_,b){let L=s.newAttributes,P=s.enabledAttributes,U=s.attributeDivisors;L[_]=1,P[_]===0&&(n.enableVertexAttribArray(_),P[_]=1),U[_]!==b&&(n.vertexAttribDivisor(_,b),U[_]=b)}function w(){let _=s.newAttributes,b=s.enabledAttributes;for(let L=0,P=b.length;L<P;L++)b[L]!==_[L]&&(n.disableVertexAttribArray(L),b[L]=0)}function M(_,b,L,P,U,k,z){z===!0?n.vertexAttribIPointer(_,b,L,U,k):n.vertexAttribPointer(_,b,L,P,U,k)}function C(_,b,L,P){v();let U=P.attributes,k=L.getAttributes(),z=b.defaultAttributeValues;for(let Y in k){let j=k[Y];if(j.location>=0){let ye=U[Y];if(ye===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(ye=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(ye=_.instanceColor)),ye!==void 0){let ve=ye.normalized,xe=ye.itemSize,$=e.get(ye);if($===void 0)continue;let K=$.buffer,q=$.type,ie=$.bytesPerElement,ue=q===n.INT||q===n.UNSIGNED_INT||ye.gpuType===rd;if(ye.isInterleavedBufferAttribute){let he=ye.data,_e=he.stride,se=ye.offset;if(he.isInstancedInterleavedBuffer){for(let fe=0;fe<j.locationSize;fe++)f(j.location+fe,he.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let fe=0;fe<j.locationSize;fe++)p(j.location+fe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let fe=0;fe<j.locationSize;fe++)M(j.location+fe,xe/j.locationSize,q,ve,_e*ie,(se+xe/j.locationSize*fe)*ie,ue)}else{if(ye.isInstancedBufferAttribute){for(let he=0;he<j.locationSize;he++)f(j.location+he,ye.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let he=0;he<j.locationSize;he++)p(j.location+he);n.bindBuffer(n.ARRAY_BUFFER,K);for(let he=0;he<j.locationSize;he++)M(j.location+he,xe/j.locationSize,q,ve,xe*ie,xe/j.locationSize*he*ie,ue)}}else if(z!==void 0){let ve=z[Y];if(ve!==void 0)switch(ve.length){case 2:n.vertexAttrib2fv(j.location,ve);break;case 3:n.vertexAttrib3fv(j.location,ve);break;case 4:n.vertexAttrib4fv(j.location,ve);break;default:n.vertexAttrib1fv(j.location,ve)}}}}w()}function T(){N();for(let _ in i){let b=i[_];for(let L in b){let P=b[L];for(let U in P)u(P[U].object),delete P[U];delete b[L]}delete i[_]}}function E(_){if(i[_.id]===void 0)return;let b=i[_.id];for(let L in b){let P=b[L];for(let U in P)u(P[U].object),delete P[U];delete b[L]}delete i[_.id]}function S(_){for(let b in i){let L=i[b];if(L[_.id]===void 0)continue;let P=L[_.id];for(let U in P)u(P[U].object),delete P[U];delete L[_.id]}}function N(){O(),o=!0,s!==r&&(s=r,l(s.object))}function O(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:O,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:p,disableUnusedAttributes:w}}function n_(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];t.update(m,i,1)}function c(l,u,d,h){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];for(let v=0;v<h.length;v++)t.update(g,i,h[v])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function i_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Ri&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let N=S===Ho&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==sr&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ir&&!N)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(h===!0){let S=e.get("EXT_clip_control");S.clipControlEXT(S.LOWER_LEFT_EXT,S.ZERO_TO_ONE_EXT)}let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:C,vertexTextures:T,maxSamples:E}}function r_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new er,a=new Et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||i!==0||r;return r=h,i=d.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,f=n.get(d);if(!r||g===null||g.length===0||s&&!p)s?u(null):l();else{let w=s?0:i,M=w*4,C=f.clippingState||null;c.value=C,C=u(g,h,M,m);for(let T=0;T!==M;++T)C[T]=t[T];f.clippingState=C,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,m,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let f=m+v*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<f)&&(p=new Float32Array(f));for(let M=0,C=m;M!==v;++M,C+=4)o.copy(d[M]).applyMatrix4(w,a),o.normal.toArray(p,C),p[C+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function s_(n){let e=new WeakMap;function t(o,a){return a===$c?o.mapping=Gs:a===Zc&&(o.mapping=Ws),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===Zc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Iu(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Zs=class extends il{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ks=4,sf=[.125,.215,.35,.446,.526,.582],ss=20,Ic=new Zs,of=new Mt,Lc=null,Dc=0,Nc=0,Uc=!1,is=(1+Math.sqrt(5))/2,Fs=1/is,af=[new Z(-is,Fs,0),new Z(is,Fs,0),new Z(-Fs,0,is),new Z(Fs,0,is),new Z(0,is,-Fs),new Z(0,is,Fs),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Js=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Lc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lc,Dc,Nc),this._renderer.xr.enabled=Uc,e.scissorTest=!1,Ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gs||e.mapping===Ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ci,minFilter:Ci,generateMipmaps:!1,type:Ho,format:Ri,colorSpace:Ir,depthBuffer:!1},r=lf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lf(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o_(s)),this._blurMaterial=a_(s,e,t)}return r}_compileMaterial(e){let t=new qt(this._lodPlanes[0],e);this._renderer.compile(t,Ic)}_sceneToCubeUV(e,t,i,r){let a=new Qn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(of),u.toneMapping=Er,u.autoClear=!1;let m=new li({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),g=new qt(new ls,m),v=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,v=!0):(m.color.copy(of),v=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):w===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let M=this._cubeSize;Ua(r,w*M,f>2?M:0,M,M),u.setRenderTarget(r),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Gs||e.mapping===Ws;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Ua(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ic)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=af[(r-s-1)%af.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new qt(this._lodPlanes[r],l),h=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*ss-1),v=s/g,p=isFinite(s)?1+Math.floor(u*v):ss;p>ss&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ss}`);let f=[],w=0;for(let S=0;S<ss;++S){let N=S/v,O=Math.exp(-N*N/2);f.push(O),S===0?w+=O:S<p&&(w+=2*O)}for(let S=0;S<f.length;S++)f[S]=f[S]/w;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=f,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-i;let C=this._sizeLods[r],T=3*C*(r>M-ks?r-M+ks:0),E=4*(this._cubeSize-C);Ua(t,T,E,3*C,2*C),c.setRenderTarget(t),c.render(d,Ic)}};function o_(n){let e=[],t=[],i=[],r=n,s=n-ks+1+sf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-ks?c=sf[o-n+ks-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,v=3,p=2,f=1,w=new Float32Array(v*g*m),M=new Float32Array(p*g*m),C=new Float32Array(f*g*m);for(let E=0;E<m;E++){let S=E%3*2/3-1,N=E>2?0:-1,O=[S,N,0,S+2/3,N,0,S+2/3,N+1,0,S,N,0,S+2/3,N+1,0,S,N+1,0];w.set(O,v*g*E),M.set(h,p*g*E);let _=[E,E,E,E,E,E];C.set(_,f*g*E)}let T=new Nn;T.setAttribute("position",new _n(w,v)),T.setAttribute("uv",new _n(M,p)),T.setAttribute("faceIndex",new _n(C,f)),e.push(T),r>ks&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function lf(n,e,t){let i=new or(n,e,t);return i.texture.mapping=gl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ua(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function a_(n,e,t){let i=new Float32Array(ss),r=new Z(0,1,0);return new Vi({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:dd(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function cf(){return new Vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dd(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function uf(){return new Vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function dd(){return`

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
	`}function l_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===$c||c===Zc,u=c===Gs||c===Ws;if(l||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Js(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Js(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function c_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Xa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function u_(n,e,t,i){let r={},s=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let v=h.morphAttributes[g];for(let p=0,f=v.length;p<f;p++)e.remove(v[p])}h.removeEventListener("dispose",o),delete r[h.id];let m=s.get(h);m&&(e.remove(m),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let g in h)e.update(h[g],n.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let v=m[g];for(let p=0,f=v.length;p<f;p++)e.update(v[p],n.ARRAY_BUFFER)}}function l(d){let h=[],m=d.index,g=d.attributes.position,v=0;if(m!==null){let w=m.array;v=m.version;for(let M=0,C=w.length;M<C;M+=3){let T=w[M+0],E=w[M+1],S=w[M+2];h.push(T,E,E,S,S,T)}}else if(g!==void 0){let w=g.array;v=g.version;for(let M=0,C=w.length/3-1;M<C;M+=3){let T=M+0,E=M+1,S=M+2;h.push(T,E,E,S,S,T)}}else return;let p=new(Kf(h)?nl:tl)(h,1);p.version=v;let f=s.get(d);f&&e.remove(f),s.set(d,p)}function u(d){let h=s.get(d);if(h){let m=d.index;m!==null&&h.version<m.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function d_(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,m){n.drawElements(i,m,s,h*o),t.update(m,i,1)}function l(h,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,h*o,g),t.update(m,i,g))}function u(h,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,h,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];t.update(p,i,1)}function d(h,m,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<h.length;f++)l(h[f]/o,m[f],v[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,h,0,v,0,g);let f=0;for(let w=0;w<g;w++)f+=m[w];for(let w=0;w<v.length;w++)t.update(f,i,v[w])}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function h_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function f_(n,e,t){let i=new WeakMap,r=new jt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let O=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",O)};h!==void 0&&h.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let C=a.attributes.position.count*M,T=1;C>e.maxTextureSize&&(T=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let E=new Float32Array(C*T*4*d),S=new el(E,C,T,d);S.type=ir,S.needsUpdate=!0;let N=M*4;for(let _=0;_<d;_++){let b=p[_],L=f[_],P=w[_],U=C*T*4*_;for(let k=0;k<b.count;k++){let z=k*N;m===!0&&(r.fromBufferAttribute(b,k),E[U+z+0]=r.x,E[U+z+1]=r.y,E[U+z+2]=r.z,E[U+z+3]=0),g===!0&&(r.fromBufferAttribute(L,k),E[U+z+4]=r.x,E[U+z+5]=r.y,E[U+z+6]=r.z,E[U+z+7]=0),v===!0&&(r.fromBufferAttribute(P,k),E[U+z+8]=r.x,E[U+z+9]=r.y,E[U+z+10]=r.z,E[U+z+11]=P.itemSize===4?r.w:1)}}h={count:d,texture:S,size:new Dt(C,T)},i.set(a,h),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function p_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return d}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var sl=class extends ai{constructor(e,t,i,r,s,o,a,c,l,u=Bs){if(u!==Bs&&u!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Bs&&(i=as),i===void 0&&u===Xs&&(i=qs),super(null,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pi,this.minFilter=c!==void 0?c:pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},np=new ai,df=new sl(1,1),ip=new el,rp=new Ru,sp=new rl,hf=[],ff=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function to(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=hf[r];if(s===void 0&&(s=new Float32Array(r),hf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xl(n,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function m_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),Mn(t,e)}}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),Mn(t,e)}}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),Mn(t,e)}}function y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;gf.set(i),n.uniformMatrix2fv(this.addr,!1,gf),Mn(t,i)}}function __(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;mf.set(i),n.uniformMatrix3fv(this.addr,!1,mf),Mn(t,i)}}function b_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;pf.set(i),n.uniformMatrix4fv(this.addr,!1,pf),Mn(t,i)}}function M_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),Mn(t,e)}}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),Mn(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),Mn(t,e)}}function A_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),Mn(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),Mn(t,e)}}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),Mn(t,e)}}function P_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(df.compareFunction=Jf,s=df):s=np,t.setTexture2D(e||s,r)}function I_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rp,r)}function L_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||sp,r)}function D_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ip,r)}function N_(n){switch(n){case 5126:return m_;case 35664:return g_;case 35665:return v_;case 35666:return x_;case 35674:return y_;case 35675:return __;case 35676:return b_;case 5124:case 35670:return M_;case 35667:case 35671:return w_;case 35668:case 35672:return S_;case 35669:case 35673:return E_;case 5125:return A_;case 36294:return T_;case 36295:return C_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}function U_(n,e){n.uniform1fv(this.addr,e)}function F_(n,e){let t=to(e,this.size,2);n.uniform2fv(this.addr,t)}function k_(n,e){let t=to(e,this.size,3);n.uniform3fv(this.addr,t)}function O_(n,e){let t=to(e,this.size,4);n.uniform4fv(this.addr,t)}function B_(n,e){let t=to(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function z_(n,e){let t=to(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function V_(n,e){let t=to(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function H_(n,e){n.uniform1iv(this.addr,e)}function G_(n,e){n.uniform2iv(this.addr,e)}function W_(n,e){n.uniform3iv(this.addr,e)}function q_(n,e){n.uniform4iv(this.addr,e)}function X_(n,e){n.uniform1uiv(this.addr,e)}function j_(n,e){n.uniform2uiv(this.addr,e)}function Y_(n,e){n.uniform3uiv(this.addr,e)}function $_(n,e){n.uniform4uiv(this.addr,e)}function Z_(n,e,t){let i=this.cache,r=e.length,s=xl(t,r);bn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||np,s[o])}function J_(n,e,t){let i=this.cache,r=e.length,s=xl(t,r);bn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||rp,s[o])}function K_(n,e,t){let i=this.cache,r=e.length,s=xl(t,r);bn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||sp,s[o])}function Q_(n,e,t){let i=this.cache,r=e.length,s=xl(t,r);bn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ip,s[o])}function e1(n){switch(n){case 5126:return U_;case 35664:return F_;case 35665:return k_;case 35666:return O_;case 35674:return B_;case 35675:return z_;case 35676:return V_;case 5124:case 35670:return H_;case 35667:case 35671:return G_;case 35668:case 35672:return W_;case 35669:case 35673:return q_;case 5125:return X_;case 36294:return j_;case 36295:return Y_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Q_}}var Lu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=N_(t.type)}},Du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e1(t.type)}},Nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function vf(n,e){n.seq.push(e),n.map[e.id]=e}function t1(n,e,t){let i=n.name,r=i.length;for(Fc.lastIndex=0;;){let s=Fc.exec(i),o=Fc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){vf(t,l===void 0?new Lu(a,n,e):new Du(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Nu(a),vf(t,d)),t=d}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);t1(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function xf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var n1=37297,i1=0;function r1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function s1(n){let e=Wt.getPrimaries(Wt.workingColorSpace),t=Wt.getPrimaries(n),i;switch(e===t?i="":e===Za&&t===$a?i="LinearDisplayP3ToLinearSRGB":e===$a&&t===Za&&(i="LinearSRGBToLinearDisplayP3"),n){case Ir:case vl:return[i,"LinearTransferOETF"];case oi:case ud:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function yf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+r1(n.getShaderSource(e),o)}else return r}function o1(n,e){let t=s1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function a1(n,e){let t;switch(e){case L0:t="Linear";break;case D0:t="Reinhard";break;case N0:t="Cineon";break;case id:t="ACESFilmic";break;case F0:t="AgX";break;case k0:t="Neutral";break;case U0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fa=new Z;function l1(){Wt.getLuminanceCoefficients(Fa);let n=Fa.x.toFixed(4),e=Fa.y.toFixed(4),t=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function u1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function d1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Lo(n){return n!==""}function _f(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(n){return n.replace(h1,p1)}var f1=new Map;function p1(n,e){let t=St[e];if(t===void 0){let i=f1.get(e);if(i!==void 0)t=St[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Uu(t)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(n){return n.replace(m1,g1)}function g1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function v1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===d0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function x1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Gs:case Ws:e="ENVMAP_TYPE_CUBE";break;case gl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function y1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ws&&(e="ENVMAP_MODE_REFRACTION"),e}function _1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Of:e="ENVMAP_BLENDING_MULTIPLY";break;case P0:e="ENVMAP_BLENDING_MIX";break;case I0:e="ENVMAP_BLENDING_ADD";break}return e}function b1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function M1(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=v1(t),l=x1(t),u=y1(t),d=_1(t),h=b1(t),m=c1(t),g=u1(s),v=r.createProgram(),p,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lo).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lo).join(`
`),f.length>0&&(f+=`
`)):(p=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),f=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Er?"#define TONE_MAPPING":"",t.toneMapping!==Er?St.tonemapping_pars_fragment:"",t.toneMapping!==Er?a1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,o1("linearToOutputTexel",t.outputColorSpace),l1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),o=Uu(o),o=_f(o,t),o=bf(o,t),a=Uu(a),a=_f(a,t),a=bf(a,t),o=Mf(o),a=Mf(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=w+p+o,C=w+f+a,T=xf(r,r.VERTEX_SHADER,M),E=xf(r,r.FRAGMENT_SHADER,C);r.attachShader(v,T),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function S(b){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(v).trim(),P=r.getShaderInfoLog(T).trim(),U=r.getShaderInfoLog(E).trim(),k=!0,z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,T,E);else{let Y=yf(r,T,"vertex"),j=yf(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+Y+`
`+j)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(P===""||U==="")&&(z=!1);z&&(b.diagnostics={runnable:k,programLog:L,vertexShader:{log:P,prefix:p},fragmentShader:{log:U,prefix:f}})}r.deleteShader(T),r.deleteShader(E),N=new Vs(r,v),O=d1(r,v)}let N;this.getUniforms=function(){return N===void 0&&S(this),N};let O;this.getAttributes=function(){return O===void 0&&S(this),O};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,n1)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}var w1=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ku(e),t.set(e,i)),i}},ku=class{constructor(e){this.id=w1++,this.code=e,this.usedTimes=0}};function S1(n,e,t,i,r,s,o){let a=new Fo,c=new Fu,l=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.reverseDepthBuffer,m=r.vertexTextures,g=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,b,L,P,U){let k=P.fog,z=U.geometry,Y=_.isMeshStandardMaterial?P.environment:null,j=(_.isMeshStandardMaterial?t:e).get(_.envMap||Y),ye=j&&j.mapping===gl?j.image.height:null,ve=v[_.type];_.precision!==null&&(g=r.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let xe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,$=xe!==void 0?xe.length:0,K=0;z.morphAttributes.position!==void 0&&(K=1),z.morphAttributes.normal!==void 0&&(K=2),z.morphAttributes.color!==void 0&&(K=3);let q,ie,ue,he;if(ve){let Lt=Oi[ve];q=Lt.vertexShader,ie=Lt.fragmentShader}else q=_.vertexShader,ie=_.fragmentShader,c.update(_),ue=c.getVertexShaderID(_),he=c.getFragmentShaderID(_);let _e=n.getRenderTarget(),se=U.isInstancedMesh===!0,fe=U.isBatchedMesh===!0,Ee=!!_.map,Le=!!_.matcap,H=!!j,lt=!!_.aoMap,ct=!!_.lightMap,dt=!!_.bumpMap,we=!!_.normalMap,Ge=!!_.displacementMap,Ie=!!_.emissiveMap,R=!!_.metalnessMap,A=!!_.roughnessMap,J=_.anisotropy>0,le=_.clearcoat>0,be=_.dispersion>0,ge=_.iridescence>0,Ne=_.sheen>0,ke=_.transmission>0,Be=J&&!!_.anisotropyMap,st=le&&!!_.clearcoatMap,Ae=le&&!!_.clearcoatNormalMap,He=le&&!!_.clearcoatRoughnessMap,ot=ge&&!!_.iridescenceMap,$e=ge&&!!_.iridescenceThicknessMap,Ue=Ne&&!!_.sheenColorMap,pt=Ne&&!!_.sheenRoughnessMap,We=!!_.specularMap,At=!!_.specularColorMap,W=!!_.specularIntensityMap,Xe=ke&&!!_.transmissionMap,ce=ke&&!!_.thicknessMap,Se=!!_.gradientMap,oe=!!_.alphaMap,Me=_.alphaTest>0,Oe=!!_.alphaHash,it=!!_.extensions,xt=Er;_.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(xt=n.toneMapping);let Ke={shaderID:ve,shaderType:_.type,shaderName:_.name,vertexShader:q,fragmentShader:ie,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:he,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:fe,batchingColor:fe&&U._colorsTexture!==null,instancing:se,instancingColor:se&&U.instanceColor!==null,instancingMorph:se&&U.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Ir,alphaToCoverage:!!_.alphaToCoverage,map:Ee,matcap:Le,envMap:H,envMapMode:H&&j.mapping,envMapCubeUVHeight:ye,aoMap:lt,lightMap:ct,bumpMap:dt,normalMap:we,displacementMap:m&&Ge,emissiveMap:Ie,normalMapObjectSpace:we&&_.normalMapType===V0,normalMapTangentSpace:we&&_.normalMapType===Zf,metalnessMap:R,roughnessMap:A,anisotropy:J,anisotropyMap:Be,clearcoat:le,clearcoatMap:st,clearcoatNormalMap:Ae,clearcoatRoughnessMap:He,dispersion:be,iridescence:ge,iridescenceMap:ot,iridescenceThicknessMap:$e,sheen:Ne,sheenColorMap:Ue,sheenRoughnessMap:pt,specularMap:We,specularColorMap:At,specularIntensityMap:W,transmission:ke,transmissionMap:Xe,thicknessMap:ce,gradientMap:Se,opaque:_.transparent===!1&&_.blending===Os&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:Me,alphaHash:Oe,combine:_.combine,mapUv:Ee&&p(_.map.channel),aoMapUv:lt&&p(_.aoMap.channel),lightMapUv:ct&&p(_.lightMap.channel),bumpMapUv:dt&&p(_.bumpMap.channel),normalMapUv:we&&p(_.normalMap.channel),displacementMapUv:Ge&&p(_.displacementMap.channel),emissiveMapUv:Ie&&p(_.emissiveMap.channel),metalnessMapUv:R&&p(_.metalnessMap.channel),roughnessMapUv:A&&p(_.roughnessMap.channel),anisotropyMapUv:Be&&p(_.anisotropyMap.channel),clearcoatMapUv:st&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:pt&&p(_.sheenRoughnessMap.channel),specularMapUv:We&&p(_.specularMap.channel),specularColorMapUv:At&&p(_.specularColorMap.channel),specularIntensityMapUv:W&&p(_.specularIntensityMap.channel),transmissionMapUv:Xe&&p(_.transmissionMap.channel),thicknessMapUv:ce&&p(_.thicknessMap.channel),alphaMapUv:oe&&p(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(we||J),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Ee||oe),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:h,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:K,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:Ee&&_.map.isVideoTexture===!0&&Wt.getTransfer(_.map.colorSpace)===Qt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dn,flipSided:_.side===zn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:it&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&_.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function w(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)b.push(L),b.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(M(b,_),C(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function M(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function C(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),_.push(a.mask)}function T(_){let b=v[_.type],L;if(b){let P=Oi[b];L=pv.clone(P.uniforms)}else L=_.uniforms;return L}function E(_,b){let L;for(let P=0,U=u.length;P<U;P++){let k=u[P];if(k.cacheKey===b){L=k,++L.usedTimes;break}}return L===void 0&&(L=new M1(n,b,_,s),u.push(L)),L}function S(_){if(--_.usedTimes===0){let b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),_.destroy()}}function N(_){c.remove(_)}function O(){c.dispose()}return{getParameters:f,getProgramCacheKey:w,getUniforms:T,acquireProgram:E,releaseProgram:S,releaseShaderCache:N,programs:u,dispose:O}}function E1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function A1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Sf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ef(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,h,m,g,v,p){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:m,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=m,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=p),e++,f}function a(d,h,m,g,v,p){let f=o(d,h,m,g,v,p);m.transmission>0?i.push(f):m.transparent===!0?r.push(f):t.push(f)}function c(d,h,m,g,v,p){let f=o(d,h,m,g,v,p);m.transmission>0?i.unshift(f):m.transparent===!0?r.unshift(f):t.unshift(f)}function l(d,h){t.length>1&&t.sort(d||A1),i.length>1&&i.sort(h||Sf),r.length>1&&r.sort(h||Sf)}function u(){for(let d=e,h=n.length;d<h;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function T1(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Ef,n.set(i,[o])):r>=s.length?(o=new Ef,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function C1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new Mt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function R1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var P1=0;function I1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function L1(n){let e=new C1,t=R1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Z);let r=new Z,s=new Jt,o=new Jt;function a(l){let u=0,d=0,h=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let m=0,g=0,v=0,p=0,f=0,w=0,M=0,C=0,T=0,E=0,S=0;l.sort(I1);for(let O=0,_=l.length;O<_;O++){let b=l[O],L=b.color,P=b.intensity,U=b.distance,k=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=L.r*P,d+=L.g*P,h+=L.b*P;else if(b.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(b.sh.coefficients[z],P);S++}else if(b.isDirectionalLight){let z=e.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let Y=b.shadow,j=t.get(b);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=b.shadow.matrix,w++}i.directional[m]=z,m++}else if(b.isSpotLight){let z=e.get(b);z.position.setFromMatrixPosition(b.matrixWorld),z.color.copy(L).multiplyScalar(P),z.distance=U,z.coneCos=Math.cos(b.angle),z.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),z.decay=b.decay,i.spot[v]=z;let Y=b.shadow;if(b.map&&(i.spotLightMap[T]=b.map,T++,Y.updateMatrices(b),b.castShadow&&E++),i.spotLightMatrix[v]=Y.matrix,b.castShadow){let j=t.get(b);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=k,C++}v++}else if(b.isRectAreaLight){let z=e.get(b);z.color.copy(L).multiplyScalar(P),z.halfWidth.set(b.width*.5,0,0),z.halfHeight.set(0,b.height*.5,0),i.rectArea[p]=z,p++}else if(b.isPointLight){let z=e.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),z.distance=b.distance,z.decay=b.decay,b.castShadow){let Y=b.shadow,j=t.get(b);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,j.shadowCameraNear=Y.camera.near,j.shadowCameraFar=Y.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=b.shadow.matrix,M++}i.point[g]=z,g++}else if(b.isHemisphereLight){let z=e.get(b);z.skyColor.copy(b.color).multiplyScalar(P),z.groundColor.copy(b.groundColor).multiplyScalar(P),i.hemi[f]=z,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let N=i.hash;(N.directionalLength!==m||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==p||N.hemiLength!==f||N.numDirectionalShadows!==w||N.numPointShadows!==M||N.numSpotShadows!==C||N.numSpotMaps!==T||N.numLightProbes!==S)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=C+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=S,N.directionalLength=m,N.pointLength=g,N.spotLength=v,N.rectAreaLength=p,N.hemiLength=f,N.numDirectionalShadows=w,N.numPointShadows=M,N.numSpotShadows=C,N.numSpotMaps=T,N.numLightProbes=S,i.version=P1++)}function c(l,u){let d=0,h=0,m=0,g=0,v=0,p=u.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let M=l[f];if(M.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),d++}else if(M.isSpotLight){let C=i.spot[m];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let C=i.rectArea[g];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let C=i.point[h];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){let C=i.hemi[v];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function Af(n){let e=new L1(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function D1(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Af(n),e.set(r,[a])):s>=o.length?(a=new Af(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ou=class extends Rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=B0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bu=class extends Rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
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
}`;function F1(n,e,t){let i=new ko,r=new Dt,s=new Dt,o=new jt,a=new Ou({depthPacking:z0}),c=new Bu,l={},u=t.maxTextureSize,d={[Ar]:zn,[zn]:Ar,[Dn]:Dn},h=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:N1,fragmentShader:U1}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let g=new Nn;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kf;let f=this.type;this.render=function(E,S,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let O=n.getRenderTarget(),_=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Sr),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=f!==Qi&&this.type===Qi,U=f===Qi&&this.type!==Qi;for(let k=0,z=E.length;k<z;k++){let Y=E[k],j=Y.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let ye=j.getFrameExtents();if(r.multiply(ye),s.copy(j.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ye.x),r.x=s.x*ye.x,j.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ye.y),r.y=s.y*ye.y,j.mapSize.y=s.y)),j.map===null||P===!0||U===!0){let xe=this.type!==Qi?{minFilter:pi,magFilter:pi}:{};j.map!==null&&j.map.dispose(),j.map=new or(r.x,r.y,xe),j.map.texture.name=Y.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let ve=j.getViewportCount();for(let xe=0;xe<ve;xe++){let $=j.getViewport(xe);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),L.viewport(o),j.updateMatrices(Y,xe),i=j.getFrustum(),C(S,N,j.camera,Y,this.type)}j.isPointLightShadow!==!0&&this.type===Qi&&w(j,N),j.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(O,_,b)};function w(E,S){let N=e.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new or(r.x,r.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(S,null,N,h,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(S,null,N,m,v,null)}function M(E,S,N,O){let _=null,b=N.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(b!==void 0)_=b;else if(_=N.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let L=_.uuid,P=S.uuid,U=l[L];U===void 0&&(U={},l[L]=U);let k=U[P];k===void 0&&(k=_.clone(),U[P]=k,S.addEventListener("dispose",T)),_=k}if(_.visible=S.visible,_.wireframe=S.wireframe,O===Qi?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:d[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,N.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=n.properties.get(_);L.light=N}return _}function C(E,S,N,O,_){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Qi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,E.matrixWorld);let P=e.update(E),U=E.material;if(Array.isArray(U)){let k=P.groups;for(let z=0,Y=k.length;z<Y;z++){let j=k[z],ye=U[j.materialIndex];if(ye&&ye.visible){let ve=M(E,ye,O,_);E.onBeforeShadow(n,E,S,N,P,ve,j),n.renderBufferDirect(N,null,P,ve,E,j),E.onAfterShadow(n,E,S,N,P,ve,j)}}}else if(U.visible){let k=M(E,U,O,_);E.onBeforeShadow(n,E,S,N,P,k,null),n.renderBufferDirect(N,null,P,k,E,null),E.onAfterShadow(n,E,S,N,P,k,null)}}let L=E.children;for(let P=0,U=L.length;P<U;P++)C(L[P],S,N,O,_)}function T(E){E.target.removeEventListener("dispose",T);for(let N in l){let O=l[N],_=E.target.uuid;_ in O&&(O[_].dispose(),delete O[_])}}}var k1={[Hc]:Gc,[Wc]:jc,[qc]:Yc,[Hs]:Xc,[Gc]:Hc,[jc]:Wc,[Yc]:qc,[Xc]:Hs};function O1(n){function e(){let W=!1,Xe=new jt,ce=null,Se=new jt(0,0,0,0);return{setMask:function(oe){ce!==oe&&!W&&(n.colorMask(oe,oe,oe,oe),ce=oe)},setLocked:function(oe){W=oe},setClear:function(oe,Me,Oe,it,xt){xt===!0&&(oe*=it,Me*=it,Oe*=it),Xe.set(oe,Me,Oe,it),Se.equals(Xe)===!1&&(n.clearColor(oe,Me,Oe,it),Se.copy(Xe))},reset:function(){W=!1,ce=null,Se.set(-1,0,0,0)}}}function t(){let W=!1,Xe=!1,ce=null,Se=null,oe=null;return{setReversed:function(Me){Xe=Me},setTest:function(Me){Me?ue(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(Me){ce!==Me&&!W&&(n.depthMask(Me),ce=Me)},setFunc:function(Me){if(Xe&&(Me=k1[Me]),Se!==Me){switch(Me){case Hc:n.depthFunc(n.NEVER);break;case Gc:n.depthFunc(n.ALWAYS);break;case Wc:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case qc:n.depthFunc(n.EQUAL);break;case Xc:n.depthFunc(n.GEQUAL);break;case jc:n.depthFunc(n.GREATER);break;case Yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=Me}},setLocked:function(Me){W=Me},setClear:function(Me){oe!==Me&&(n.clearDepth(Me),oe=Me)},reset:function(){W=!1,ce=null,Se=null,oe=null}}}function i(){let W=!1,Xe=null,ce=null,Se=null,oe=null,Me=null,Oe=null,it=null,xt=null;return{setTest:function(Ke){W||(Ke?ue(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(Ke){Xe!==Ke&&!W&&(n.stencilMask(Ke),Xe=Ke)},setFunc:function(Ke,Lt,Bt){(ce!==Ke||Se!==Lt||oe!==Bt)&&(n.stencilFunc(Ke,Lt,Bt),ce=Ke,Se=Lt,oe=Bt)},setOp:function(Ke,Lt,Bt){(Me!==Ke||Oe!==Lt||it!==Bt)&&(n.stencilOp(Ke,Lt,Bt),Me=Ke,Oe=Lt,it=Bt)},setLocked:function(Ke){W=Ke},setClear:function(Ke){xt!==Ke&&(n.clearStencil(Ke),xt=Ke)},reset:function(){W=!1,Xe=null,ce=null,Se=null,oe=null,Me=null,Oe=null,it=null,xt=null}}}let r=new e,s=new t,o=new i,a=new WeakMap,c=new WeakMap,l={},u={},d=new WeakMap,h=[],m=null,g=!1,v=null,p=null,f=null,w=null,M=null,C=null,T=null,E=new Mt(0,0,0),S=0,N=!1,O=null,_=null,b=null,L=null,P=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,z=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),k=z>=1):Y.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),k=z>=2);let j=null,ye={},ve=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),$=new jt().fromArray(ve),K=new jt().fromArray(xe);function q(W,Xe,ce,Se){let oe=new Uint8Array(4),Me=n.createTexture();n.bindTexture(W,Me),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<ce;Oe++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Xe,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(Xe+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return Me}let ie={};ie[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ue(n.DEPTH_TEST),s.setFunc(Hs),ct(!1),dt(Ih),ue(n.CULL_FACE),H(Sr);function ue(W){l[W]!==!0&&(n.enable(W),l[W]=!0)}function he(W){l[W]!==!1&&(n.disable(W),l[W]=!1)}function _e(W,Xe){return u[W]!==Xe?(n.bindFramebuffer(W,Xe),u[W]=Xe,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Xe),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Xe),!0):!1}function se(W,Xe){let ce=h,Se=!1;if(W){ce=d.get(Xe),ce===void 0&&(ce=[],d.set(Xe,ce));let oe=W.textures;if(ce.length!==oe.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Oe=oe.length;Me<Oe;Me++)ce[Me]=n.COLOR_ATTACHMENT0+Me;ce.length=oe.length,Se=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,Se=!0);Se&&n.drawBuffers(ce)}function fe(W){return m!==W?(n.useProgram(W),m=W,!0):!1}let Ee={[rs]:n.FUNC_ADD,[f0]:n.FUNC_SUBTRACT,[p0]:n.FUNC_REVERSE_SUBTRACT};Ee[m0]=n.MIN,Ee[g0]=n.MAX;let Le={[v0]:n.ZERO,[x0]:n.ONE,[y0]:n.SRC_COLOR,[zc]:n.SRC_ALPHA,[E0]:n.SRC_ALPHA_SATURATE,[w0]:n.DST_COLOR,[b0]:n.DST_ALPHA,[_0]:n.ONE_MINUS_SRC_COLOR,[Vc]:n.ONE_MINUS_SRC_ALPHA,[S0]:n.ONE_MINUS_DST_COLOR,[M0]:n.ONE_MINUS_DST_ALPHA,[A0]:n.CONSTANT_COLOR,[T0]:n.ONE_MINUS_CONSTANT_COLOR,[C0]:n.CONSTANT_ALPHA,[R0]:n.ONE_MINUS_CONSTANT_ALPHA};function H(W,Xe,ce,Se,oe,Me,Oe,it,xt,Ke){if(W===Sr){g===!0&&(he(n.BLEND),g=!1);return}if(g===!1&&(ue(n.BLEND),g=!0),W!==h0){if(W!==v||Ke!==N){if((p!==rs||M!==rs)&&(n.blendEquation(n.FUNC_ADD),p=rs,M=rs),Ke)switch(W){case Os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFunc(n.ONE,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}f=null,w=null,C=null,T=null,E.set(0,0,0),S=0,v=W,N=Ke}return}oe=oe||Xe,Me=Me||ce,Oe=Oe||Se,(Xe!==p||oe!==M)&&(n.blendEquationSeparate(Ee[Xe],Ee[oe]),p=Xe,M=oe),(ce!==f||Se!==w||Me!==C||Oe!==T)&&(n.blendFuncSeparate(Le[ce],Le[Se],Le[Me],Le[Oe]),f=ce,w=Se,C=Me,T=Oe),(it.equals(E)===!1||xt!==S)&&(n.blendColor(it.r,it.g,it.b,xt),E.copy(it),S=xt),v=W,N=!1}function lt(W,Xe){W.side===Dn?he(n.CULL_FACE):ue(n.CULL_FACE);let ce=W.side===zn;Xe&&(ce=!ce),ct(ce),W.blending===Os&&W.transparent===!1?H(Sr):H(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),s.setFunc(W.depthFunc),s.setTest(W.depthTest),s.setMask(W.depthWrite),r.setMask(W.colorWrite);let Se=W.stencilWrite;o.setTest(Se),Se&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ge(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(W){O!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),O=W)}function dt(W){W!==c0?(ue(n.CULL_FACE),W!==_&&(W===Ih?n.cullFace(n.BACK):W===u0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),_=W}function we(W){W!==b&&(k&&n.lineWidth(W),b=W)}function Ge(W,Xe,ce){W?(ue(n.POLYGON_OFFSET_FILL),(L!==Xe||P!==ce)&&(n.polygonOffset(Xe,ce),L=Xe,P=ce)):he(n.POLYGON_OFFSET_FILL)}function Ie(W){W?ue(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function R(W){W===void 0&&(W=n.TEXTURE0+U-1),j!==W&&(n.activeTexture(W),j=W)}function A(W,Xe,ce){ce===void 0&&(j===null?ce=n.TEXTURE0+U-1:ce=j);let Se=ye[ce];Se===void 0&&(Se={type:void 0,texture:void 0},ye[ce]=Se),(Se.type!==W||Se.texture!==Xe)&&(j!==ce&&(n.activeTexture(ce),j=ce),n.bindTexture(W,Xe||ie[W]),Se.type=W,Se.texture=Xe)}function J(){let W=ye[j];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function le(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function be(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ne(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ke(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function He(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $e(W){$.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),$.copy(W))}function Ue(W){K.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),K.copy(W))}function pt(W,Xe){let ce=c.get(Xe);ce===void 0&&(ce=new WeakMap,c.set(Xe,ce));let Se=ce.get(W);Se===void 0&&(Se=n.getUniformBlockIndex(Xe,W.name),ce.set(W,Se))}function We(W,Xe){let Se=c.get(Xe).get(W);a.get(Xe)!==Se&&(n.uniformBlockBinding(Xe,Se,W.__bindingPointIndex),a.set(Xe,Se))}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},j=null,ye={},u={},d=new WeakMap,h=[],m=null,g=!1,v=null,p=null,f=null,w=null,M=null,C=null,T=null,E=new Mt(0,0,0),S=0,N=!1,O=null,_=null,b=null,L=null,P=null,$.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ue,disable:he,bindFramebuffer:_e,drawBuffers:se,useProgram:fe,setBlending:H,setMaterial:lt,setFlipSided:ct,setCullFace:dt,setLineWidth:we,setPolygonOffset:Ge,setScissorTest:Ie,activeTexture:R,bindTexture:A,unbindTexture:J,compressedTexImage2D:le,compressedTexImage3D:be,texImage2D:He,texImage3D:ot,updateUBOMapping:pt,uniformBlockBinding:We,texStorage2D:st,texStorage3D:Ae,texSubImage2D:ge,texSubImage3D:Ne,compressedTexSubImage2D:ke,compressedTexSubImage3D:Be,scissor:$e,viewport:Ue,reset:At}}function Tf(n,e,t,i){let r=B1(i);switch(t){case Gf:return n*e;case qf:return n*e;case Xf:return n*e*2;case jf:return n*e/r.components*r.byteLength;case ad:return n*e/r.components*r.byteLength;case Yf:return n*e*2/r.components*r.byteLength;case ld:return n*e*2/r.components*r.byteLength;case Wf:return n*e*3/r.components*r.byteLength;case Ri:return n*e*4/r.components*r.byteLength;case cd:return n*e*4/r.components*r.byteLength;case Va:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eu:case nu:return Math.max(n,16)*Math.max(e,8)/4;case Qc:case tu:return Math.max(n,8)*Math.max(e,8)/2;case iu:case ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case lu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case uu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case du:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qa:case _u:case bu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $f:case Mu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wu:case Su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function B1(n){switch(n){case sr:case zf:return{byteLength:1,components:1};case No:case Vf:case Ho:return{byteLength:2,components:1};case sd:case od:return{byteLength:2,components:4};case as:case rd:case ir:return{byteLength:4,components:1};case Hf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function z1(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,u=new WeakMap,d,h=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,A){return m?new OffscreenCanvas(R,A):Ka("canvas")}function v(R,A,J){let le=1,be=Ie(R);if((be.width>J||be.height>J)&&(le=J/Math.max(be.width,be.height)),le<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(le*be.width),Ne=Math.floor(le*be.height);d===void 0&&(d=g(ge,Ne));let ke=A?g(ge,Ne):d;return ke.width=ge,ke.height=Ne,ke.getContext("2d").drawImage(R,0,0,ge,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+ge+"x"+Ne+")."),ke}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),R;return R}function p(R){return R.generateMipmaps&&R.minFilter!==pi&&R.minFilter!==Ci}function f(R){n.generateMipmap(R)}function w(R,A,J,le,be=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge=A;if(A===n.RED&&(J===n.FLOAT&&(ge=n.R32F),J===n.HALF_FLOAT&&(ge=n.R16F),J===n.UNSIGNED_BYTE&&(ge=n.R8)),A===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ge=n.R8UI),J===n.UNSIGNED_SHORT&&(ge=n.R16UI),J===n.UNSIGNED_INT&&(ge=n.R32UI),J===n.BYTE&&(ge=n.R8I),J===n.SHORT&&(ge=n.R16I),J===n.INT&&(ge=n.R32I)),A===n.RG&&(J===n.FLOAT&&(ge=n.RG32F),J===n.HALF_FLOAT&&(ge=n.RG16F),J===n.UNSIGNED_BYTE&&(ge=n.RG8)),A===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ge=n.RG8UI),J===n.UNSIGNED_SHORT&&(ge=n.RG16UI),J===n.UNSIGNED_INT&&(ge=n.RG32UI),J===n.BYTE&&(ge=n.RG8I),J===n.SHORT&&(ge=n.RG16I),J===n.INT&&(ge=n.RG32I)),A===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ge=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ge=n.RGB16UI),J===n.UNSIGNED_INT&&(ge=n.RGB32UI),J===n.BYTE&&(ge=n.RGB8I),J===n.SHORT&&(ge=n.RGB16I),J===n.INT&&(ge=n.RGB32I)),A===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ge=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ge=n.RGBA16UI),J===n.UNSIGNED_INT&&(ge=n.RGBA32UI),J===n.BYTE&&(ge=n.RGBA8I),J===n.SHORT&&(ge=n.RGBA16I),J===n.INT&&(ge=n.RGBA32I)),A===n.RGB&&J===n.UNSIGNED_INT_5_9_9_9_REV&&(ge=n.RGB9_E5),A===n.RGBA){let Ne=be?Ya:Wt.getTransfer(le);J===n.FLOAT&&(ge=n.RGBA32F),J===n.HALF_FLOAT&&(ge=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ge=Ne===Qt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return(ge===n.R16F||ge===n.R32F||ge===n.RG16F||ge===n.RG32F||ge===n.RGBA16F||ge===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function M(R,A){let J;return R?A===null||A===as||A===qs?J=n.DEPTH24_STENCIL8:A===ir?J=n.DEPTH32F_STENCIL8:A===No&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===as||A===qs?J=n.DEPTH_COMPONENT24:A===ir?J=n.DEPTH_COMPONENT32F:A===No&&(J=n.DEPTH_COMPONENT16),J}function C(R,A){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==pi&&R.minFilter!==Ci?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function T(R){let A=R.target;A.removeEventListener("dispose",T),S(A),A.isVideoTexture&&u.delete(A)}function E(R){let A=R.target;A.removeEventListener("dispose",E),O(A)}function S(R){let A=i.get(R);if(A.__webglInit===void 0)return;let J=R.source,le=h.get(J);if(le){let be=le[A.__cacheKey];be.usedTimes--,be.usedTimes===0&&N(R),Object.keys(le).length===0&&h.delete(J)}i.remove(R)}function N(R){let A=i.get(R);n.deleteTexture(A.__webglTexture);let J=R.source,le=h.get(J);delete le[A.__cacheKey],o.memory.textures--}function O(R){let A=i.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(A.__webglFramebuffer[le]))for(let be=0;be<A.__webglFramebuffer[le].length;be++)n.deleteFramebuffer(A.__webglFramebuffer[le][be]);else n.deleteFramebuffer(A.__webglFramebuffer[le]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[le])}else{if(Array.isArray(A.__webglFramebuffer))for(let le=0;le<A.__webglFramebuffer.length;le++)n.deleteFramebuffer(A.__webglFramebuffer[le]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let le=0;le<A.__webglColorRenderbuffer.length;le++)A.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[le]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let J=R.textures;for(let le=0,be=J.length;le<be;le++){let ge=i.get(J[le]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(J[le])}i.remove(R)}let _=0;function b(){_=0}function L(){let R=_;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),_+=1,R}function P(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function U(R,A){let J=i.get(R);if(R.isVideoTexture&&we(R),R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){let le=R.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(J,R,A);return}}t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+A)}function k(R,A){let J=i.get(R);if(R.version>0&&J.__version!==R.version){K(J,R,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+A)}function z(R,A){let J=i.get(R);if(R.version>0&&J.__version!==R.version){K(J,R,A);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+A)}function Y(R,A){let J=i.get(R);if(R.version>0&&J.__version!==R.version){q(J,R,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+A)}let j={[Jc]:n.REPEAT,[nr]:n.CLAMP_TO_EDGE,[Kc]:n.MIRRORED_REPEAT},ye={[pi]:n.NEAREST,[O0]:n.NEAREST_MIPMAP_NEAREST,[ga]:n.NEAREST_MIPMAP_LINEAR,[Ci]:n.LINEAR,[oc]:n.LINEAR_MIPMAP_NEAREST,[os]:n.LINEAR_MIPMAP_LINEAR},ve={[H0]:n.NEVER,[Y0]:n.ALWAYS,[G0]:n.LESS,[Jf]:n.LEQUAL,[W0]:n.EQUAL,[j0]:n.GEQUAL,[q0]:n.GREATER,[X0]:n.NOTEQUAL};function xe(R,A){if(A.type===ir&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ci||A.magFilter===oc||A.magFilter===ga||A.magFilter===os||A.minFilter===Ci||A.minFilter===oc||A.minFilter===ga||A.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,j[A.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,j[A.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,j[A.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ye[A.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ye[A.minFilter]),A.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ve[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===pi||A.minFilter!==ga&&A.minFilter!==os||A.type===ir&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function $(R,A){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",T));let le=A.source,be=h.get(le);be===void 0&&(be={},h.set(le,be));let ge=P(A);if(ge!==R.__cacheKey){be[ge]===void 0&&(be[ge]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),be[ge].usedTimes++;let Ne=be[R.__cacheKey];Ne!==void 0&&(be[R.__cacheKey].usedTimes--,Ne.usedTimes===0&&N(A)),R.__cacheKey=ge,R.__webglTexture=be[ge].texture}return J}function K(R,A,J){let le=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(le=n.TEXTURE_3D);let be=$(R,A),ge=A.source;t.bindTexture(le,R.__webglTexture,n.TEXTURE0+J);let Ne=i.get(ge);if(ge.version!==Ne.__version||be===!0){t.activeTexture(n.TEXTURE0+J);let ke=Wt.getPrimaries(Wt.workingColorSpace),Be=A.colorSpace===wr?null:Wt.getPrimaries(A.colorSpace),st=A.colorSpace===wr||ke===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Ae=v(A.image,!1,r.maxTextureSize);Ae=Ge(A,Ae);let He=s.convert(A.format,A.colorSpace),ot=s.convert(A.type),$e=w(A.internalFormat,He,ot,A.colorSpace,A.isVideoTexture);xe(le,A);let Ue,pt=A.mipmaps,We=A.isVideoTexture!==!0,At=Ne.__version===void 0||be===!0,W=ge.dataReady,Xe=C(A,Ae);if(A.isDepthTexture)$e=M(A.format===Xs,A.type),At&&(We?t.texStorage2D(n.TEXTURE_2D,1,$e,Ae.width,Ae.height):t.texImage2D(n.TEXTURE_2D,0,$e,Ae.width,Ae.height,0,He,ot,null));else if(A.isDataTexture)if(pt.length>0){We&&At&&t.texStorage2D(n.TEXTURE_2D,Xe,$e,pt[0].width,pt[0].height);for(let ce=0,Se=pt.length;ce<Se;ce++)Ue=pt[ce],We?W&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ue.width,Ue.height,He,ot,Ue.data):t.texImage2D(n.TEXTURE_2D,ce,$e,Ue.width,Ue.height,0,He,ot,Ue.data);A.generateMipmaps=!1}else We?(At&&t.texStorage2D(n.TEXTURE_2D,Xe,$e,Ae.width,Ae.height),W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae.width,Ae.height,He,ot,Ae.data)):t.texImage2D(n.TEXTURE_2D,0,$e,Ae.width,Ae.height,0,He,ot,Ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){We&&At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,$e,pt[0].width,pt[0].height,Ae.depth);for(let ce=0,Se=pt.length;ce<Se;ce++)if(Ue=pt[ce],A.format!==Ri)if(He!==null)if(We){if(W)if(A.layerUpdates.size>0){let oe=Tf(Ue.width,Ue.height,A.format,A.type);for(let Me of A.layerUpdates){let Oe=Ue.data.subarray(Me*oe/Ue.data.BYTES_PER_ELEMENT,(Me+1)*oe/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Me,Ue.width,Ue.height,1,He,Oe,0,0)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ue.width,Ue.height,Ae.depth,He,Ue.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,$e,Ue.width,Ue.height,Ae.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ue.width,Ue.height,Ae.depth,He,ot,Ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,$e,Ue.width,Ue.height,Ae.depth,0,He,ot,Ue.data)}else{We&&At&&t.texStorage2D(n.TEXTURE_2D,Xe,$e,pt[0].width,pt[0].height);for(let ce=0,Se=pt.length;ce<Se;ce++)Ue=pt[ce],A.format!==Ri?He!==null?We?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Ue.width,Ue.height,He,Ue.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,$e,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?W&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ue.width,Ue.height,He,ot,Ue.data):t.texImage2D(n.TEXTURE_2D,ce,$e,Ue.width,Ue.height,0,He,ot,Ue.data)}else if(A.isDataArrayTexture)if(We){if(At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,$e,Ae.width,Ae.height,Ae.depth),W)if(A.layerUpdates.size>0){let ce=Tf(Ae.width,Ae.height,A.format,A.type);for(let Se of A.layerUpdates){let oe=Ae.data.subarray(Se*ce/Ae.data.BYTES_PER_ELEMENT,(Se+1)*ce/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,Ae.width,Ae.height,1,He,ot,oe)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,He,ot,Ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$e,Ae.width,Ae.height,Ae.depth,0,He,ot,Ae.data);else if(A.isData3DTexture)We?(At&&t.texStorage3D(n.TEXTURE_3D,Xe,$e,Ae.width,Ae.height,Ae.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,He,ot,Ae.data)):t.texImage3D(n.TEXTURE_3D,0,$e,Ae.width,Ae.height,Ae.depth,0,He,ot,Ae.data);else if(A.isFramebufferTexture){if(At)if(We)t.texStorage2D(n.TEXTURE_2D,Xe,$e,Ae.width,Ae.height);else{let ce=Ae.width,Se=Ae.height;for(let oe=0;oe<Xe;oe++)t.texImage2D(n.TEXTURE_2D,oe,$e,ce,Se,0,He,ot,null),ce>>=1,Se>>=1}}else if(pt.length>0){if(We&&At){let ce=Ie(pt[0]);t.texStorage2D(n.TEXTURE_2D,Xe,$e,ce.width,ce.height)}for(let ce=0,Se=pt.length;ce<Se;ce++)Ue=pt[ce],We?W&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,He,ot,Ue):t.texImage2D(n.TEXTURE_2D,ce,$e,He,ot,Ue);A.generateMipmaps=!1}else if(We){if(At){let ce=Ie(Ae);t.texStorage2D(n.TEXTURE_2D,Xe,$e,ce.width,ce.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,He,ot,Ae)}else t.texImage2D(n.TEXTURE_2D,0,$e,He,ot,Ae);p(A)&&f(le),Ne.__version=ge.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function q(R,A,J){if(A.image.length!==6)return;let le=$(R,A),be=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+J);let ge=i.get(be);if(be.version!==ge.__version||le===!0){t.activeTexture(n.TEXTURE0+J);let Ne=Wt.getPrimaries(Wt.workingColorSpace),ke=A.colorSpace===wr?null:Wt.getPrimaries(A.colorSpace),Be=A.colorSpace===wr||Ne===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let st=A.isCompressedTexture||A.image[0].isCompressedTexture,Ae=A.image[0]&&A.image[0].isDataTexture,He=[];for(let Se=0;Se<6;Se++)!st&&!Ae?He[Se]=v(A.image[Se],!0,r.maxCubemapSize):He[Se]=Ae?A.image[Se].image:A.image[Se],He[Se]=Ge(A,He[Se]);let ot=He[0],$e=s.convert(A.format,A.colorSpace),Ue=s.convert(A.type),pt=w(A.internalFormat,$e,Ue,A.colorSpace),We=A.isVideoTexture!==!0,At=ge.__version===void 0||le===!0,W=be.dataReady,Xe=C(A,ot);xe(n.TEXTURE_CUBE_MAP,A);let ce;if(st){We&&At&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,pt,ot.width,ot.height);for(let Se=0;Se<6;Se++){ce=He[Se].mipmaps;for(let oe=0;oe<ce.length;oe++){let Me=ce[oe];A.format!==Ri?$e!==null?We?W&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,oe,0,0,Me.width,Me.height,$e,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,oe,pt,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,oe,0,0,Me.width,Me.height,$e,Ue,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,oe,pt,Me.width,Me.height,0,$e,Ue,Me.data)}}}else{if(ce=A.mipmaps,We&&At){ce.length>0&&Xe++;let Se=Ie(He[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,pt,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ae){We?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,He[Se].width,He[Se].height,$e,Ue,He[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pt,He[Se].width,He[Se].height,0,$e,Ue,He[Se].data);for(let oe=0;oe<ce.length;oe++){let Oe=ce[oe].image[Se].image;We?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,oe+1,0,0,Oe.width,Oe.height,$e,Ue,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,oe+1,pt,Oe.width,Oe.height,0,$e,Ue,Oe.data)}}else{We?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,$e,Ue,He[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pt,$e,Ue,He[Se]);for(let oe=0;oe<ce.length;oe++){let Me=ce[oe];We?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,oe+1,0,0,$e,Ue,Me.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,oe+1,pt,$e,Ue,Me.image[Se])}}}p(A)&&f(n.TEXTURE_CUBE_MAP),ge.__version=be.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function ie(R,A,J,le,be,ge){let Ne=s.convert(J.format,J.colorSpace),ke=s.convert(J.type),Be=w(J.internalFormat,Ne,ke,J.colorSpace);if(!i.get(A).__hasExternalTextures){let Ae=Math.max(1,A.width>>ge),He=Math.max(1,A.height>>ge);be===n.TEXTURE_3D||be===n.TEXTURE_2D_ARRAY?t.texImage3D(be,ge,Be,Ae,He,A.depth,0,Ne,ke,null):t.texImage2D(be,ge,Be,Ae,He,0,Ne,ke,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),dt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,be,i.get(J).__webglTexture,0,ct(A)):(be===n.TEXTURE_2D||be>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,be,i.get(J).__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(R,A,J){if(n.bindRenderbuffer(n.RENDERBUFFER,R),A.depthBuffer){let le=A.depthTexture,be=le&&le.isDepthTexture?le.type:null,ge=M(A.stencilBuffer,be),Ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=ct(A);dt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,ge,A.width,A.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,ge,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ge,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,R)}else{let le=A.textures;for(let be=0;be<le.length;be++){let ge=le[be],Ne=s.convert(ge.format,ge.colorSpace),ke=s.convert(ge.type),Be=w(ge.internalFormat,Ne,ke,ge.colorSpace),st=ct(A);J&&dt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,Be,A.width,A.height):dt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,Be,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Be,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),U(A.depthTexture,0);let le=i.get(A.depthTexture).__webglTexture,be=ct(A);if(A.depthTexture.format===Bs)dt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(A.depthTexture.format===Xs)dt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function _e(R){let A=i.get(R),J=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let le=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),le){let be=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,le.removeEventListener("dispose",be)};le.addEventListener("dispose",be),A.__depthDisposeCallback=be}A.__boundDepthTexture=le}if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");he(A.__webglFramebuffer,R)}else if(J){A.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[le]),A.__webglDepthbuffer[le]===void 0)A.__webglDepthbuffer[le]=n.createRenderbuffer(),ue(A.__webglDepthbuffer[le],R,!1);else{let be=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=A.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ue(A.__webglDepthbuffer,R,!1);else{let le=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(R,A,J){let le=i.get(R);A!==void 0&&ie(le.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&_e(R)}function fe(R){let A=R.texture,J=i.get(R),le=i.get(A);R.addEventListener("dispose",E);let be=R.textures,ge=R.isWebGLCubeRenderTarget===!0,Ne=be.length>1;if(Ne||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=A.version,o.memory.textures++),ge){J.__webglFramebuffer=[];for(let ke=0;ke<6;ke++)if(A.mipmaps&&A.mipmaps.length>0){J.__webglFramebuffer[ke]=[];for(let Be=0;Be<A.mipmaps.length;Be++)J.__webglFramebuffer[ke][Be]=n.createFramebuffer()}else J.__webglFramebuffer[ke]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){J.__webglFramebuffer=[];for(let ke=0;ke<A.mipmaps.length;ke++)J.__webglFramebuffer[ke]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let ke=0,Be=be.length;ke<Be;ke++){let st=i.get(be[ke]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&dt(R)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ke=0;ke<be.length;ke++){let Be=be[ke];J.__webglColorRenderbuffer[ke]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[ke]);let st=s.convert(Be.format,Be.colorSpace),Ae=s.convert(Be.type),He=w(Be.internalFormat,st,Ae,Be.colorSpace,R.isXRRenderTarget===!0),ot=ct(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,He,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,J.__webglColorRenderbuffer[ke])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(J.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),xe(n.TEXTURE_CUBE_MAP,A);for(let ke=0;ke<6;ke++)if(A.mipmaps&&A.mipmaps.length>0)for(let Be=0;Be<A.mipmaps.length;Be++)ie(J.__webglFramebuffer[ke][Be],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Be);else ie(J.__webglFramebuffer[ke],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0);p(A)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ke=0,Be=be.length;ke<Be;ke++){let st=be[ke],Ae=i.get(st);t.bindTexture(n.TEXTURE_2D,Ae.__webglTexture),xe(n.TEXTURE_2D,st),ie(J.__webglFramebuffer,R,st,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,0),p(st)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let ke=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ke=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ke,le.__webglTexture),xe(ke,A),A.mipmaps&&A.mipmaps.length>0)for(let Be=0;Be<A.mipmaps.length;Be++)ie(J.__webglFramebuffer[Be],R,A,n.COLOR_ATTACHMENT0,ke,Be);else ie(J.__webglFramebuffer,R,A,n.COLOR_ATTACHMENT0,ke,0);p(A)&&f(ke),t.unbindTexture()}R.depthBuffer&&_e(R)}function Ee(R){let A=R.textures;for(let J=0,le=A.length;J<le;J++){let be=A[J];if(p(be)){let ge=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ne=i.get(be).__webglTexture;t.bindTexture(ge,Ne),f(ge),t.unbindTexture()}}}let Le=[],H=[];function lt(R){if(R.samples>0){if(dt(R)===!1){let A=R.textures,J=R.width,le=R.height,be=n.COLOR_BUFFER_BIT,ge=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(R),ke=A.length>1;if(ke)for(let Be=0;Be<A.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Be=0;Be<A.length;Be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(be|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(be|=n.STENCIL_BUFFER_BIT)),ke){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Be]);let st=i.get(A[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,J,le,0,0,J,le,be,n.NEAREST),c===!0&&(Le.length=0,H.length=0,Le.push(n.COLOR_ATTACHMENT0+Be),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Le.push(ge),H.push(ge),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,H)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ke)for(let Be=0;Be<A.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Be]);let st=i.get(A[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let A=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ct(R){return Math.min(r.maxSamples,R.samples)}function dt(R){let A=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function we(R){let A=o.render.frame;u.get(R)!==A&&(u.set(R,A),R.update())}function Ge(R,A){let J=R.colorSpace,le=R.format,be=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==Ir&&J!==wr&&(Wt.getTransfer(J)===Qt?(le!==Ri||be!==sr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),A}function Ie(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=b,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=z,this.setTextureCube=Y,this.rebindTextures=se,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=dt}function V1(n,e){function t(i,r=wr){let s,o=Wt.getTransfer(r);if(i===sr)return n.UNSIGNED_BYTE;if(i===sd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===od)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zf)return n.BYTE;if(i===Vf)return n.SHORT;if(i===No)return n.UNSIGNED_SHORT;if(i===rd)return n.INT;if(i===as)return n.UNSIGNED_INT;if(i===ir)return n.FLOAT;if(i===Ho)return n.HALF_FLOAT;if(i===Gf)return n.ALPHA;if(i===Wf)return n.RGB;if(i===Ri)return n.RGBA;if(i===qf)return n.LUMINANCE;if(i===Xf)return n.LUMINANCE_ALPHA;if(i===Bs)return n.DEPTH_COMPONENT;if(i===Xs)return n.DEPTH_STENCIL;if(i===jf)return n.RED;if(i===ad)return n.RED_INTEGER;if(i===Yf)return n.RG;if(i===ld)return n.RG_INTEGER;if(i===cd)return n.RGBA_INTEGER;if(i===Va||i===Ha||i===Ga||i===Wa)if(o===Qt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qc||i===eu||i===tu||i===nu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===iu||i===ru||i===su)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===iu||i===ru)return o===Qt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===su)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ou||i===au||i===lu||i===cu||i===uu||i===du||i===hu||i===fu||i===pu||i===mu||i===gu||i===vu||i===xu||i===yu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ou)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===au)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===du)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qa||i===_u||i===bu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===qa)return o===Qt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_u)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$f||i===Mu||i===wu||i===Su)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===qa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Mu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Su)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var zu=class extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Bi=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},H1={type:"move"},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),f=this._getHandJoint(l,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&h>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H1)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W1=`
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

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new ai,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vi({vertexShader:G1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new $s(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends Tr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,m=null,g=null,v=new Vu,p=t.getContextAttributes(),f=null,w=null,M=[],C=[],T=new Dt,E=null,S=new Qn;S.layers.enable(1),S.viewport=new jt;let N=new Qn;N.layers.enable(2),N.viewport=new jt;let O=[S,N],_=new zu;_.layers.enable(1),_.layers.enable(2);let b=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=M[q];return ie===void 0&&(ie=new Do,M[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=M[q];return ie===void 0&&(ie=new Do,M[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=M[q];return ie===void 0&&(ie=new Do,M[q]=ie),ie.getHandSpace()};function P(q){let ie=C.indexOf(q.inputSource);if(ie===-1)return;let ue=M[ie];ue!==void 0&&(ue.update(q.inputSource,q.frame,l||o),ue.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",k);for(let q=0;q<M.length;q++){let ie=C[q];ie!==null&&(C[q]=null,M[q].disconnect(ie))}b=null,L=null,v.reset(),e.setRenderTarget(f),m=null,h=null,d=null,r=null,w=null,K.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",U),r.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),r.renderState.layers===void 0){let ie={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new or(m.framebufferWidth,m.framebufferHeight,{format:Ri,type:sr,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ie=null,ue=null,he=null;p.depth&&(he=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=p.stencil?Xs:Bs,ue=p.stencil?qs:as);let _e={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};d=new XRWebGLBinding(r,t),h=d.createProjectionLayer(_e),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new or(h.textureWidth,h.textureHeight,{format:Ri,type:sr,depthTexture:new sl(h.textureWidth,h.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),K.setContext(r),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(q){for(let ie=0;ie<q.removed.length;ie++){let ue=q.removed[ie],he=C.indexOf(ue);he>=0&&(C[he]=null,M[he].disconnect(ue))}for(let ie=0;ie<q.added.length;ie++){let ue=q.added[ie],he=C.indexOf(ue);if(he===-1){for(let se=0;se<M.length;se++)if(se>=C.length){C.push(ue),he=se;break}else if(C[se]===null){C[se]=ue,he=se;break}if(he===-1)break}let _e=M[he];_e&&_e.connect(ue)}}let z=new Z,Y=new Z;function j(q,ie,ue){z.setFromMatrixPosition(ie.matrixWorld),Y.setFromMatrixPosition(ue.matrixWorld);let he=z.distanceTo(Y),_e=ie.projectionMatrix.elements,se=ue.projectionMatrix.elements,fe=_e[14]/(_e[10]-1),Ee=_e[14]/(_e[10]+1),Le=(_e[9]+1)/_e[5],H=(_e[9]-1)/_e[5],lt=(_e[8]-1)/_e[0],ct=(se[8]+1)/se[0],dt=fe*lt,we=fe*ct,Ge=he/(-lt+ct),Ie=Ge*-lt;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ie),q.translateZ(Ge),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),_e[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let R=fe+Ge,A=Ee+Ge,J=dt-Ie,le=we+(he-Ie),be=Le*Ee/A*R,ge=H*Ee/A*R;q.projectionMatrix.makePerspective(J,le,be,ge,R,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ye(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ie=q.near,ue=q.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),_.near=N.near=S.near=ie,_.far=N.far=S.far=ue,(b!==_.near||L!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,L=_.far);let he=q.parent,_e=_.cameras;ye(_,he);for(let se=0;se<_e.length;se++)ye(_e[se],he);_e.length===2?j(_,S,N):_.projectionMatrix.copy(S.projectionMatrix),ve(q,_,he)};function ve(q,ie,ue){ue===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(ue.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Au*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let xe=null;function $(q,ie){if(u=ie.getViewerPose(l||o),g=ie,u!==null){let ue=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let he=!1;ue.length!==_.cameras.length&&(_.cameras.length=0,he=!0);for(let se=0;se<ue.length;se++){let fe=ue[se],Ee=null;if(m!==null)Ee=m.getViewport(fe);else{let H=d.getViewSubImage(h,fe);Ee=H.viewport,se===0&&(e.setRenderTargetTextures(w,H.colorTexture,h.ignoreDepthValues?void 0:H.depthStencilTexture),e.setRenderTarget(w))}let Le=O[se];Le===void 0&&(Le=new Qn,Le.layers.enable(se),Le.viewport=new jt,O[se]=Le),Le.matrix.fromArray(fe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(fe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),se===0&&(_.matrix.copy(Le.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),he===!0&&_.cameras.push(Le)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let se=d.getDepthInformation(ue[0]);se&&se.isValid&&se.texture&&v.init(e,se,r.renderState)}}for(let ue=0;ue<M.length;ue++){let he=C[ue],_e=M[ue];he!==null&&_e!==void 0&&_e.update(he,ie,l||o)}xe&&xe(q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}let K=new tp;K.setAnimationLoop($),this.setAnimationLoop=function(q){xe=q},this.dispose=function(){}}},ns=new zi,q1=new Jt;function X1(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,ep(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function r(p,f,w,M,C){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(p,f):f.isMeshToonMaterial?(s(p,f),d(p,f)):f.isMeshPhongMaterial?(s(p,f),u(p,f)):f.isMeshStandardMaterial?(s(p,f),h(p,f),f.isMeshPhysicalMaterial&&m(p,f,C)):f.isMeshMatcapMaterial?(s(p,f),g(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),v(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,w,M):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===zn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===zn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let w=e.get(f),M=w.envMap,C=w.envMapRotation;M&&(p.envMap.value=M,ns.copy(C),ns.x*=-1,ns.y*=-1,ns.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),p.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(ns)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,w,M){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*w,p.scale.value=M*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,w){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){let w=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function j1(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){let C=M.program;i.uniformBlockBinding(w,C)}function l(w,M){let C=r[w.id];C===void 0&&(g(w),C=u(w),r[w.id]=C,w.addEventListener("dispose",p));let T=M.program;i.updateUBOMapping(w,T);let E=e.render.frame;s[w.id]!==E&&(h(w),s[w.id]=E)}function u(w){let M=d();w.__bindingPointIndex=M;let C=n.createBuffer(),T=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,C),C}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){let M=r[w.id],C=w.uniforms,T=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,S=C.length;E<S;E++){let N=Array.isArray(C[E])?C[E]:[C[E]];for(let O=0,_=N.length;O<_;O++){let b=N[O];if(m(b,E,O,T)===!0){let L=b.__offset,P=Array.isArray(b.value)?b.value:[b.value],U=0;for(let k=0;k<P.length;k++){let z=P[k],Y=v(z);typeof z=="number"||typeof z=="boolean"?(b.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,L+U,b.__data)):z.isMatrix3?(b.__data[0]=z.elements[0],b.__data[1]=z.elements[1],b.__data[2]=z.elements[2],b.__data[3]=0,b.__data[4]=z.elements[3],b.__data[5]=z.elements[4],b.__data[6]=z.elements[5],b.__data[7]=0,b.__data[8]=z.elements[6],b.__data[9]=z.elements[7],b.__data[10]=z.elements[8],b.__data[11]=0):(z.toArray(b.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,M,C,T){let E=w.value,S=M+"_"+C;if(T[S]===void 0)return typeof E=="number"||typeof E=="boolean"?T[S]=E:T[S]=E.clone(),!0;{let N=T[S];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return T[S]=E,!0}else if(N.equals(E)===!1)return N.copy(E),!0}return!1}function g(w){let M=w.uniforms,C=0,T=16;for(let S=0,N=M.length;S<N;S++){let O=Array.isArray(M[S])?M[S]:[M[S]];for(let _=0,b=O.length;_<b;_++){let L=O[_],P=Array.isArray(L.value)?L.value:[L.value];for(let U=0,k=P.length;U<k;U++){let z=P[U],Y=v(z),j=C%T,ye=j%Y.boundary,ve=j+ye;C+=ye,ve!==0&&T-ve<Y.storage&&(C+=T-ve),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=C,C+=Y.storage}}}let E=C%T;return E>0&&(C+=T-E),w.__size=C,w.__cache={},this}function v(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function p(w){let M=w.target;M.removeEventListener("dispose",p);let C=o.indexOf(M.__bindingPointIndex);o.splice(C,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}var ol=class{constructor(e={}){let{canvas:t=Z0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let m=new Uint32Array(4),g=new Int32Array(4),v=null,p=null,f=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oi,this.toneMapping=Er,this.toneMappingExposure=1;let M=this,C=!1,T=0,E=0,S=null,N=-1,O=null,_=new jt,b=new jt,L=null,P=new Mt(0),U=0,k=t.width,z=t.height,Y=1,j=null,ye=null,ve=new jt(0,0,k,z),xe=new jt(0,0,k,z),$=!1,K=new ko,q=!1,ie=!1,ue=new Jt,he=new Jt,_e=new Z,se=new jt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Le(){return S===null?Y:1}let H=i;function lt(D,Q){return t.getContext(D,Q)}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),H===null){let Q="webgl2";if(H=lt(Q,D),H===null)throw lt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ct,dt,we,Ge,Ie,R,A,J,le,be,ge,Ne,ke,Be,st,Ae,He,ot,$e,Ue,pt,We,At,W;function Xe(){ct=new c_(H),ct.init(),We=new V1(H,ct),dt=new i_(H,ct,e,We),we=new O1(H),dt.reverseDepthBuffer&&we.buffers.depth.setReversed(!0),Ge=new h_(H),Ie=new E1,R=new z1(H,ct,we,Ie,dt,We,Ge),A=new s_(M),J=new l_(M),le=new yv(H),At=new t_(H,le),be=new u_(H,le,Ge,At),ge=new p_(H,be,le,Ge),$e=new f_(H,dt,R),Ae=new r_(Ie),Ne=new S1(M,A,J,ct,dt,At,Ae),ke=new X1(M,Ie),Be=new T1,st=new D1(ct),ot=new e_(M,A,J,we,ge,h,c),He=new F1(M,ge,dt),W=new j1(H,Ge,dt,we),Ue=new n_(H,ct,Ge),pt=new d_(H,ct,Ge),Ge.programs=Ne.programs,M.capabilities=dt,M.extensions=ct,M.properties=Ie,M.renderLists=Be,M.shadowMap=He,M.state=we,M.info=Ge}Xe();let ce=new Hu(M,H);this.xr=ce,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let D=ct.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=ct.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(D){D!==void 0&&(Y=D,this.setSize(k,z,!1))},this.getSize=function(D){return D.set(k,z)},this.setSize=function(D,Q,ae=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=D,z=Q,t.width=Math.floor(D*Y),t.height=Math.floor(Q*Y),ae===!0&&(t.style.width=D+"px",t.style.height=Q+"px"),this.setViewport(0,0,D,Q)},this.getDrawingBufferSize=function(D){return D.set(k*Y,z*Y).floor()},this.setDrawingBufferSize=function(D,Q,ae){k=D,z=Q,Y=ae,t.width=Math.floor(D*ae),t.height=Math.floor(Q*ae),this.setViewport(0,0,D,Q)},this.getCurrentViewport=function(D){return D.copy(_)},this.getViewport=function(D){return D.copy(ve)},this.setViewport=function(D,Q,ae,de){D.isVector4?ve.set(D.x,D.y,D.z,D.w):ve.set(D,Q,ae,de),we.viewport(_.copy(ve).multiplyScalar(Y).round())},this.getScissor=function(D){return D.copy(xe)},this.setScissor=function(D,Q,ae,de){D.isVector4?xe.set(D.x,D.y,D.z,D.w):xe.set(D,Q,ae,de),we.scissor(b.copy(xe).multiplyScalar(Y).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(D){we.setScissorTest($=D)},this.setOpaqueSort=function(D){j=D},this.setTransparentSort=function(D){ye=D},this.getClearColor=function(D){return D.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(D=!0,Q=!0,ae=!0){let de=0;if(D){let ne=!1;if(S!==null){let Fe=S.texture.format;ne=Fe===cd||Fe===ld||Fe===ad}if(ne){let Fe=S.texture.type,Ye=Fe===sr||Fe===as||Fe===No||Fe===qs||Fe===sd||Fe===od,Qe=ot.getClearColor(),tt=ot.getClearAlpha(),ft=Qe.r,gt=Qe.g,rt=Qe.b;Ye?(m[0]=ft,m[1]=gt,m[2]=rt,m[3]=tt,H.clearBufferuiv(H.COLOR,0,m)):(g[0]=ft,g[1]=gt,g[2]=rt,g[3]=tt,H.clearBufferiv(H.COLOR,0,g))}else de|=H.COLOR_BUFFER_BIT}Q&&(de|=H.DEPTH_BUFFER_BIT,H.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ae&&(de|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Be.dispose(),st.dispose(),Ie.dispose(),A.dispose(),J.dispose(),ge.dispose(),At.dispose(),W.dispose(),Ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ln),ce.removeEventListener("sessionend",ui),Cn.stop()};function Se(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let D=Ge.autoReset,Q=He.enabled,ae=He.autoUpdate,de=He.needsUpdate,ne=He.type;Xe(),Ge.autoReset=D,He.enabled=Q,He.autoUpdate=ae,He.needsUpdate=de,He.type=ne}function Me(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Oe(D){let Q=D.target;Q.removeEventListener("dispose",Oe),it(Q)}function it(D){xt(D),Ie.remove(D)}function xt(D){let Q=Ie.get(D).programs;Q!==void 0&&(Q.forEach(function(ae){Ne.releaseProgram(ae)}),D.isShaderMaterial&&Ne.releaseShaderCache(D))}this.renderBufferDirect=function(D,Q,ae,de,ne,Fe){Q===null&&(Q=fe);let Ye=ne.isMesh&&ne.matrixWorld.determinant()<0,Qe=xs(D,Q,ae,de,ne);we.setMaterial(de,Ye);let tt=ae.index,ft=1;if(de.wireframe===!0){if(tt=be.getWireframeAttribute(ae),tt===void 0)return;ft=2}let gt=ae.drawRange,rt=ae.attributes.position,Nt=gt.start*ft,Xt=(gt.start+gt.count)*ft;Fe!==null&&(Nt=Math.max(Nt,Fe.start*ft),Xt=Math.min(Xt,(Fe.start+Fe.count)*ft)),tt!==null?(Nt=Math.max(Nt,0),Xt=Math.min(Xt,tt.count)):rt!=null&&(Nt=Math.max(Nt,0),Xt=Math.min(Xt,rt.count));let Yt=Xt-Nt;if(Yt<0||Yt===1/0)return;At.setup(ne,de,Qe,ae,tt);let Gn,kt=Ue;if(tt!==null&&(Gn=le.get(tt),kt=pt,kt.setIndex(Gn)),ne.isMesh)de.wireframe===!0?(we.setLineWidth(de.wireframeLinewidth*Le()),kt.setMode(H.LINES)):kt.setMode(H.TRIANGLES);else if(ne.isLine){let Je=de.linewidth;Je===void 0&&(Je=1),we.setLineWidth(Je*Le()),ne.isLineSegments?kt.setMode(H.LINES):ne.isLineLoop?kt.setMode(H.LINE_LOOP):kt.setMode(H.LINE_STRIP)}else ne.isPoints?kt.setMode(H.POINTS):ne.isSprite&&kt.setMode(H.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)kt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))kt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Je=ne._multiDrawStarts,vn=ne._multiDrawCounts,Ft=ne._multiDrawCount,kn=tt?le.get(tt).bytesPerElement:1,ur=Ie.get(de).currentProgram.getUniforms();for(let Pn=0;Pn<Ft;Pn++)ur.setValue(H,"_gl_DrawID",Pn),kt.render(Je[Pn]/kn,vn[Pn])}else if(ne.isInstancedMesh)kt.renderInstances(Nt,Yt,ne.count);else if(ae.isInstancedBufferGeometry){let Je=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,vn=Math.min(ae.instanceCount,Je);kt.renderInstances(Nt,Yt,vn)}else kt.render(Nt,Yt)};function Ke(D,Q,ae){D.transparent===!0&&D.side===Dn&&D.forceSinglePass===!1?(D.side=zn,D.needsUpdate=!0,Rn(D,Q,ae),D.side=Ar,D.needsUpdate=!0,Rn(D,Q,ae),D.side=Dn):Rn(D,Q,ae)}this.compile=function(D,Q,ae=null){ae===null&&(ae=D),p=st.get(ae),p.init(Q),w.push(p),ae.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Q.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),D!==ae&&D.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Q.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),p.setupLights();let de=new Set;return D.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Fe=ne.material;if(Fe)if(Array.isArray(Fe))for(let Ye=0;Ye<Fe.length;Ye++){let Qe=Fe[Ye];Ke(Qe,ae,ne),de.add(Qe)}else Ke(Fe,ae,ne),de.add(Fe)}),w.pop(),p=null,de},this.compileAsync=function(D,Q,ae=null){let de=this.compile(D,Q,ae);return new Promise(ne=>{function Fe(){if(de.forEach(function(Ye){Ie.get(Ye).currentProgram.isReady()&&de.delete(Ye)}),de.size===0){ne(D);return}setTimeout(Fe,10)}ct.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Lt=null;function Bt(D){Lt&&Lt(D)}function ln(){Cn.stop()}function ui(){Cn.start()}let Cn=new tp;Cn.setAnimationLoop(Bt),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(D){Lt=D,ce.setAnimationLoop(D),D===null?Cn.stop():Cn.start()},ce.addEventListener("sessionstart",ln),ce.addEventListener("sessionend",ui),this.render=function(D,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(Q),Q=ce.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,Q,S),p=st.get(D,w.length),p.init(Q),w.push(p),he.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),K.setFromProjectionMatrix(he),ie=this.localClippingEnabled,q=Ae.init(this.clippingPlanes,ie),v=Be.get(D,f.length),v.init(),f.push(v),ce.enabled===!0&&ce.isPresenting===!0){let Fe=M.xr.getDepthSensingMesh();Fe!==null&&_i(Fe,Q,-1/0,M.sortObjects)}_i(D,Q,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(j,ye),Ee=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ee&&ot.addToRenderList(v,D),this.info.render.frame++,q===!0&&Ae.beginShadows();let ae=p.state.shadowsArray;He.render(ae,D,Q),q===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=v.opaque,ne=v.transmissive;if(p.setupLights(),Q.isArrayCamera){let Fe=Q.cameras;if(ne.length>0)for(let Ye=0,Qe=Fe.length;Ye<Qe;Ye++){let tt=Fe[Ye];Mi(de,ne,D,tt)}Ee&&ot.render(D);for(let Ye=0,Qe=Fe.length;Ye<Qe;Ye++){let tt=Fe[Ye];bi(v,D,tt,tt.viewport)}}else ne.length>0&&Mi(de,ne,D,Q),Ee&&ot.render(D),bi(v,D,Q);S!==null&&(R.updateMultisampleRenderTarget(S),R.updateRenderTargetMipmap(S)),D.isScene===!0&&D.onAfterRender(M,D,Q),At.resetDefaultState(),N=-1,O=null,w.pop(),w.length>0?(p=w[w.length-1],q===!0&&Ae.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function _i(D,Q,ae,de){if(D.visible===!1)return;if(D.layers.test(Q.layers)){if(D.isGroup)ae=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Q);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||K.intersectsSprite(D)){de&&se.setFromMatrixPosition(D.matrixWorld).applyMatrix4(he);let Ye=ge.update(D),Qe=D.material;Qe.visible&&v.push(D,Ye,Qe,ae,se.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||K.intersectsObject(D))){let Ye=ge.update(D),Qe=D.material;if(de&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),se.copy(D.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),se.copy(Ye.boundingSphere.center)),se.applyMatrix4(D.matrixWorld).applyMatrix4(he)),Array.isArray(Qe)){let tt=Ye.groups;for(let ft=0,gt=tt.length;ft<gt;ft++){let rt=tt[ft],Nt=Qe[rt.materialIndex];Nt&&Nt.visible&&v.push(D,Ye,Nt,ae,se.z,rt)}}else Qe.visible&&v.push(D,Ye,Qe,ae,se.z,null)}}let Fe=D.children;for(let Ye=0,Qe=Fe.length;Ye<Qe;Ye++)_i(Fe[Ye],Q,ae,de)}function bi(D,Q,ae,de){let ne=D.opaque,Fe=D.transmissive,Ye=D.transparent;p.setupLightsView(ae),q===!0&&Ae.setGlobalState(M.clippingPlanes,ae),de&&we.viewport(_.copy(de)),ne.length>0&&wi(ne,Q,ae),Fe.length>0&&wi(Fe,Q,ae),Ye.length>0&&wi(Ye,Q,ae),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Mi(D,Q,ae,de){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[de.id]===void 0&&(p.state.transmissionRenderTarget[de.id]=new or(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Ho:sr,minFilter:os,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let Fe=p.state.transmissionRenderTarget[de.id],Ye=de.viewport||_;Fe.setSize(Ye.z,Ye.w);let Qe=M.getRenderTarget();M.setRenderTarget(Fe),M.getClearColor(P),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear(),Ee&&ot.render(ae);let tt=M.toneMapping;M.toneMapping=Er;let ft=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),p.setupLightsView(de),q===!0&&Ae.setGlobalState(M.clippingPlanes,de),wi(D,ae,de),R.updateMultisampleRenderTarget(Fe),R.updateRenderTargetMipmap(Fe),ct.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let rt=0,Nt=Q.length;rt<Nt;rt++){let Xt=Q[rt],Yt=Xt.object,Gn=Xt.geometry,kt=Xt.material,Je=Xt.group;if(kt.side===Dn&&Yt.layers.test(de.layers)){let vn=kt.side;kt.side=zn,kt.needsUpdate=!0,on(Yt,ae,de,Gn,kt,Je),kt.side=vn,kt.needsUpdate=!0,gt=!0}}gt===!0&&(R.updateMultisampleRenderTarget(Fe),R.updateRenderTargetMipmap(Fe))}M.setRenderTarget(Qe),M.setClearColor(P,U),ft!==void 0&&(de.viewport=ft),M.toneMapping=tt}function wi(D,Q,ae){let de=Q.isScene===!0?Q.overrideMaterial:null;for(let ne=0,Fe=D.length;ne<Fe;ne++){let Ye=D[ne],Qe=Ye.object,tt=Ye.geometry,ft=de===null?Ye.material:de,gt=Ye.group;Qe.layers.test(ae.layers)&&on(Qe,Q,ae,tt,ft,gt)}}function on(D,Q,ae,de,ne,Fe){D.onBeforeRender(M,Q,ae,de,ne,Fe),D.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ne.onBeforeRender(M,Q,ae,de,D,Fe),ne.transparent===!0&&ne.side===Dn&&ne.forceSinglePass===!1?(ne.side=zn,ne.needsUpdate=!0,M.renderBufferDirect(ae,Q,de,ne,D,Fe),ne.side=Ar,ne.needsUpdate=!0,M.renderBufferDirect(ae,Q,de,ne,D,Fe),ne.side=Dn):M.renderBufferDirect(ae,Q,de,ne,D,Fe),D.onAfterRender(M,Q,ae,de,ne,Fe)}function Rn(D,Q,ae){Q.isScene!==!0&&(Q=fe);let de=Ie.get(D),ne=p.state.lights,Fe=p.state.shadowsArray,Ye=ne.state.version,Qe=Ne.getParameters(D,ne.state,Fe,Q,ae),tt=Ne.getProgramCacheKey(Qe),ft=de.programs;de.environment=D.isMeshStandardMaterial?Q.environment:null,de.fog=Q.fog,de.envMap=(D.isMeshStandardMaterial?J:A).get(D.envMap||de.environment),de.envMapRotation=de.environment!==null&&D.envMap===null?Q.environmentRotation:D.envMapRotation,ft===void 0&&(D.addEventListener("dispose",Oe),ft=new Map,de.programs=ft);let gt=ft.get(tt);if(gt!==void 0){if(de.currentProgram===gt&&de.lightsStateVersion===Ye)return kr(D,Qe),gt}else Qe.uniforms=Ne.getUniforms(D),D.onBeforeCompile(Qe,M),gt=Ne.acquireProgram(Qe,tt),ft.set(tt,gt),de.uniforms=Qe.uniforms;let rt=de.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(rt.clippingPlanes=Ae.uniform),kr(D,Qe),de.needsLights=kl(D),de.lightsStateVersion=Ye,de.needsLights&&(rt.ambientLightColor.value=ne.state.ambient,rt.lightProbe.value=ne.state.probe,rt.directionalLights.value=ne.state.directional,rt.directionalLightShadows.value=ne.state.directionalShadow,rt.spotLights.value=ne.state.spot,rt.spotLightShadows.value=ne.state.spotShadow,rt.rectAreaLights.value=ne.state.rectArea,rt.ltc_1.value=ne.state.rectAreaLTC1,rt.ltc_2.value=ne.state.rectAreaLTC2,rt.pointLights.value=ne.state.point,rt.pointLightShadows.value=ne.state.pointShadow,rt.hemisphereLights.value=ne.state.hemi,rt.directionalShadowMap.value=ne.state.directionalShadowMap,rt.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,rt.spotShadowMap.value=ne.state.spotShadowMap,rt.spotLightMatrix.value=ne.state.spotLightMatrix,rt.spotLightMap.value=ne.state.spotLightMap,rt.pointShadowMap.value=ne.state.pointShadowMap,rt.pointShadowMatrix.value=ne.state.pointShadowMatrix),de.currentProgram=gt,de.uniformsList=null,gt}function $n(D){if(D.uniformsList===null){let Q=D.currentProgram.getUniforms();D.uniformsList=Vs.seqWithValue(Q.seq,D.uniforms)}return D.uniformsList}function kr(D,Q){let ae=Ie.get(D);ae.outputColorSpace=Q.outputColorSpace,ae.batching=Q.batching,ae.batchingColor=Q.batchingColor,ae.instancing=Q.instancing,ae.instancingColor=Q.instancingColor,ae.instancingMorph=Q.instancingMorph,ae.skinning=Q.skinning,ae.morphTargets=Q.morphTargets,ae.morphNormals=Q.morphNormals,ae.morphColors=Q.morphColors,ae.morphTargetsCount=Q.morphTargetsCount,ae.numClippingPlanes=Q.numClippingPlanes,ae.numIntersection=Q.numClipIntersection,ae.vertexAlphas=Q.vertexAlphas,ae.vertexTangents=Q.vertexTangents,ae.toneMapping=Q.toneMapping}function xs(D,Q,ae,de,ne){Q.isScene!==!0&&(Q=fe),R.resetTextureUnits();let Fe=Q.fog,Ye=de.isMeshStandardMaterial?Q.environment:null,Qe=S===null?M.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ir,tt=(de.isMeshStandardMaterial?J:A).get(de.envMap||Ye),ft=de.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,gt=!!ae.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),rt=!!ae.morphAttributes.position,Nt=!!ae.morphAttributes.normal,Xt=!!ae.morphAttributes.color,Yt=Er;de.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Yt=M.toneMapping);let Gn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,kt=Gn!==void 0?Gn.length:0,Je=Ie.get(de),vn=p.state.lights;if(q===!0&&(ie===!0||D!==O)){let Zn=D===O&&de.id===N;Ae.setState(de,D,Zn)}let Ft=!1;de.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==vn.state.version||Je.outputColorSpace!==Qe||ne.isBatchedMesh&&Je.batching===!1||!ne.isBatchedMesh&&Je.batching===!0||ne.isBatchedMesh&&Je.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&Je.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&Je.instancing===!1||!ne.isInstancedMesh&&Je.instancing===!0||ne.isSkinnedMesh&&Je.skinning===!1||!ne.isSkinnedMesh&&Je.skinning===!0||ne.isInstancedMesh&&Je.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Je.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Je.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Je.instancingMorph===!1&&ne.morphTexture!==null||Je.envMap!==tt||de.fog===!0&&Je.fog!==Fe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Ae.numPlanes||Je.numIntersection!==Ae.numIntersection)||Je.vertexAlphas!==ft||Je.vertexTangents!==gt||Je.morphTargets!==rt||Je.morphNormals!==Nt||Je.morphColors!==Xt||Je.toneMapping!==Yt||Je.morphTargetsCount!==kt)&&(Ft=!0):(Ft=!0,Je.__version=de.version);let kn=Je.currentProgram;Ft===!0&&(kn=Rn(de,Q,ne));let ur=!1,Pn=!1,ho=!1,rn=kn.getUniforms(),Ni=Je.uniforms;if(we.useProgram(kn.program)&&(ur=!0,Pn=!0,ho=!0),de.id!==N&&(N=de.id,Pn=!0),ur||O!==D){dt.reverseDepthBuffer?(ue.copy(D.projectionMatrix),K0(ue),Q0(ue),rn.setValue(H,"projectionMatrix",ue)):rn.setValue(H,"projectionMatrix",D.projectionMatrix),rn.setValue(H,"viewMatrix",D.matrixWorldInverse);let Zn=rn.map.cameraPosition;Zn!==void 0&&Zn.setValue(H,_e.setFromMatrixPosition(D.matrixWorld)),dt.logarithmicDepthBuffer&&rn.setValue(H,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&rn.setValue(H,"isOrthographic",D.isOrthographicCamera===!0),O!==D&&(O=D,Pn=!0,ho=!0)}if(ne.isSkinnedMesh){rn.setOptional(H,ne,"bindMatrix"),rn.setOptional(H,ne,"bindMatrixInverse");let Zn=ne.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),rn.setValue(H,"boneTexture",Zn.boneTexture,R))}ne.isBatchedMesh&&(rn.setOptional(H,ne,"batchingTexture"),rn.setValue(H,"batchingTexture",ne._matricesTexture,R),rn.setOptional(H,ne,"batchingIdTexture"),rn.setValue(H,"batchingIdTexture",ne._indirectTexture,R),rn.setOptional(H,ne,"batchingColorTexture"),ne._colorsTexture!==null&&rn.setValue(H,"batchingColorTexture",ne._colorsTexture,R));let Or=ae.morphAttributes;if((Or.position!==void 0||Or.normal!==void 0||Or.color!==void 0)&&$e.update(ne,ae,kn),(Pn||Je.receiveShadow!==ne.receiveShadow)&&(Je.receiveShadow=ne.receiveShadow,rn.setValue(H,"receiveShadow",ne.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(Ni.envMap.value=tt,Ni.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&Q.environment!==null&&(Ni.envMapIntensity.value=Q.environmentIntensity),Pn&&(rn.setValue(H,"toneMappingExposure",M.toneMappingExposure),Je.needsLights&&Fl(Ni,ho),Fe&&de.fog===!0&&ke.refreshFogUniforms(Ni,Fe),ke.refreshMaterialUniforms(Ni,de,Y,z,p.state.transmissionRenderTarget[D.id]),Vs.upload(H,$n(Je),Ni,R)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Vs.upload(H,$n(Je),Ni,R),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&rn.setValue(H,"center",ne.center),rn.setValue(H,"modelViewMatrix",ne.modelViewMatrix),rn.setValue(H,"normalMatrix",ne.normalMatrix),rn.setValue(H,"modelMatrix",ne.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let Zn=de.uniformsGroups;for(let ys=0,Ol=Zn.length;ys<Ol;ys++){let Jo=Zn[ys];W.update(Jo,kn),W.bind(Jo,kn)}}return kn}function Fl(D,Q){D.ambientLightColor.needsUpdate=Q,D.lightProbe.needsUpdate=Q,D.directionalLights.needsUpdate=Q,D.directionalLightShadows.needsUpdate=Q,D.pointLights.needsUpdate=Q,D.pointLightShadows.needsUpdate=Q,D.spotLights.needsUpdate=Q,D.spotLightShadows.needsUpdate=Q,D.rectAreaLights.needsUpdate=Q,D.hemisphereLights.needsUpdate=Q}function kl(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(D,Q,ae){Ie.get(D.texture).__webglTexture=Q,Ie.get(D.depthTexture).__webglTexture=ae;let de=Ie.get(D);de.__hasExternalTextures=!0,de.__autoAllocateDepthBuffer=ae===void 0,de.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),de.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,Q){let ae=Ie.get(D);ae.__webglFramebuffer=Q,ae.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(D,Q=0,ae=0){S=D,T=Q,E=ae;let de=!0,ne=null,Fe=!1,Ye=!1;if(D){let tt=Ie.get(D);if(tt.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(H.FRAMEBUFFER,null),de=!1;else if(tt.__webglFramebuffer===void 0)R.setupRenderTarget(D);else if(tt.__hasExternalTextures)R.rebindTextures(D,Ie.get(D.texture).__webglTexture,Ie.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let rt=D.depthTexture;if(tt.__boundDepthTexture!==rt){if(rt!==null&&Ie.has(rt)&&(D.width!==rt.image.width||D.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(D)}}let ft=D.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(Ye=!0);let gt=Ie.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(gt[Q])?ne=gt[Q][ae]:ne=gt[Q],Fe=!0):D.samples>0&&R.useMultisampledRTT(D)===!1?ne=Ie.get(D).__webglMultisampledFramebuffer:Array.isArray(gt)?ne=gt[ae]:ne=gt,_.copy(D.viewport),b.copy(D.scissor),L=D.scissorTest}else _.copy(ve).multiplyScalar(Y).floor(),b.copy(xe).multiplyScalar(Y).floor(),L=$;if(we.bindFramebuffer(H.FRAMEBUFFER,ne)&&de&&we.drawBuffers(D,ne),we.viewport(_),we.scissor(b),we.setScissorTest(L),Fe){let tt=Ie.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt.__webglTexture,ae)}else if(Ye){let tt=Ie.get(D.texture),ft=Q||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,tt.__webglTexture,ae||0,ft)}N=-1},this.readRenderTargetPixels=function(D,Q,ae,de,ne,Fe,Ye){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=Ie.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ye!==void 0&&(Qe=Qe[Ye]),Qe){we.bindFramebuffer(H.FRAMEBUFFER,Qe);try{let tt=D.texture,ft=tt.format,gt=tt.type;if(!dt.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=D.width-de&&ae>=0&&ae<=D.height-ne&&H.readPixels(Q,ae,de,ne,We.convert(ft),We.convert(gt),Fe)}finally{let tt=S!==null?Ie.get(S).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(D,Q,ae,de,ne,Fe,Ye){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=Ie.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ye!==void 0&&(Qe=Qe[Ye]),Qe){let tt=D.texture,ft=tt.format,gt=tt.type;if(!dt.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=D.width-de&&ae>=0&&ae<=D.height-ne){we.bindFramebuffer(H.FRAMEBUFFER,Qe);let rt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,rt),H.bufferData(H.PIXEL_PACK_BUFFER,Fe.byteLength,H.STREAM_READ),H.readPixels(Q,ae,de,ne,We.convert(ft),We.convert(gt),0);let Nt=S!==null?Ie.get(S).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,Nt);let Xt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await J0(H,Xt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,rt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Fe),H.deleteBuffer(rt),H.deleteSync(Xt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,Q=null,ae=0){D.isTexture!==!0&&(Xa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,D=arguments[1]);let de=Math.pow(2,-ae),ne=Math.floor(D.image.width*de),Fe=Math.floor(D.image.height*de),Ye=Q!==null?Q.x:0,Qe=Q!==null?Q.y:0;R.setTexture2D(D,0),H.copyTexSubImage2D(H.TEXTURE_2D,ae,0,0,Ye,Qe,ne,Fe),we.unbindTexture()},this.copyTextureToTexture=function(D,Q,ae=null,de=null,ne=0){D.isTexture!==!0&&(Xa("WebGLRenderer: copyTextureToTexture function signature has changed."),de=arguments[0]||null,D=arguments[1],Q=arguments[2],ne=arguments[3]||0,ae=null);let Fe,Ye,Qe,tt,ft,gt;ae!==null?(Fe=ae.max.x-ae.min.x,Ye=ae.max.y-ae.min.y,Qe=ae.min.x,tt=ae.min.y):(Fe=D.image.width,Ye=D.image.height,Qe=0,tt=0),de!==null?(ft=de.x,gt=de.y):(ft=0,gt=0);let rt=We.convert(Q.format),Nt=We.convert(Q.type);R.setTexture2D(Q,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Q.unpackAlignment);let Xt=H.getParameter(H.UNPACK_ROW_LENGTH),Yt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Gn=H.getParameter(H.UNPACK_SKIP_PIXELS),kt=H.getParameter(H.UNPACK_SKIP_ROWS),Je=H.getParameter(H.UNPACK_SKIP_IMAGES),vn=D.isCompressedTexture?D.mipmaps[ne]:D.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,vn.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,vn.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Qe),H.pixelStorei(H.UNPACK_SKIP_ROWS,tt),D.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ne,ft,gt,Fe,Ye,rt,Nt,vn.data):D.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ne,ft,gt,vn.width,vn.height,rt,vn.data):H.texSubImage2D(H.TEXTURE_2D,ne,ft,gt,Fe,Ye,rt,Nt,vn),H.pixelStorei(H.UNPACK_ROW_LENGTH,Xt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Yt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Gn),H.pixelStorei(H.UNPACK_SKIP_ROWS,kt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Je),ne===0&&Q.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),we.unbindTexture()},this.copyTextureToTexture3D=function(D,Q,ae=null,de=null,ne=0){D.isTexture!==!0&&(Xa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,de=arguments[1]||null,D=arguments[2],Q=arguments[3],ne=arguments[4]||0);let Fe,Ye,Qe,tt,ft,gt,rt,Nt,Xt,Yt=D.isCompressedTexture?D.mipmaps[ne]:D.image;ae!==null?(Fe=ae.max.x-ae.min.x,Ye=ae.max.y-ae.min.y,Qe=ae.max.z-ae.min.z,tt=ae.min.x,ft=ae.min.y,gt=ae.min.z):(Fe=Yt.width,Ye=Yt.height,Qe=Yt.depth,tt=0,ft=0,gt=0),de!==null?(rt=de.x,Nt=de.y,Xt=de.z):(rt=0,Nt=0,Xt=0);let Gn=We.convert(Q.format),kt=We.convert(Q.type),Je;if(Q.isData3DTexture)R.setTexture3D(Q,0),Je=H.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)R.setTexture2DArray(Q,0),Je=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Q.unpackAlignment);let vn=H.getParameter(H.UNPACK_ROW_LENGTH),Ft=H.getParameter(H.UNPACK_IMAGE_HEIGHT),kn=H.getParameter(H.UNPACK_SKIP_PIXELS),ur=H.getParameter(H.UNPACK_SKIP_ROWS),Pn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Yt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Yt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,tt),H.pixelStorei(H.UNPACK_SKIP_ROWS,ft),H.pixelStorei(H.UNPACK_SKIP_IMAGES,gt),D.isDataTexture||D.isData3DTexture?H.texSubImage3D(Je,ne,rt,Nt,Xt,Fe,Ye,Qe,Gn,kt,Yt.data):Q.isCompressedArrayTexture?H.compressedTexSubImage3D(Je,ne,rt,Nt,Xt,Fe,Ye,Qe,Gn,Yt.data):H.texSubImage3D(Je,ne,rt,Nt,Xt,Fe,Ye,Qe,Gn,kt,Yt),H.pixelStorei(H.UNPACK_ROW_LENGTH,vn),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ft),H.pixelStorei(H.UNPACK_SKIP_PIXELS,kn),H.pixelStorei(H.UNPACK_SKIP_ROWS,ur),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Pn),ne===0&&Q.generateMipmaps&&H.generateMipmap(Je),we.unbindTexture()},this.initRenderTarget=function(D){Ie.get(D).__webglFramebuffer===void 0&&R.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?R.setTextureCube(D,0):D.isData3DTexture?R.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?R.setTexture2DArray(D,0):R.setTexture2D(D,0),we.unbindTexture()},this.resetState=function(){T=0,E=0,S=null,we.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ud?"display-p3":"srgb",t.unpackColorSpace=Wt.workingColorSpace===vl?"display-p3":"srgb"}};var Ks=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Qs=class extends Rr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},al=new Z,ll=new Z,Cf=new Jt,Po=new Uo,ka=new js,kc=new Z,Rf=new Z,Oo=class extends Vn{constructor(e=new Nn,t=new Qs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)al.fromBufferAttribute(t,r-1),ll.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=al.distanceTo(ll);e.setAttribute("lineDistance",new un(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(r),ka.radius+=s,e.ray.intersectsSphere(ka)===!1)return;Cf.copy(r).invert(),Po.copy(e.ray).applyMatrix4(Cf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=l){let f=u.getX(v),w=u.getX(v+1),M=Oa(this,e,Po,c,f,w);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(g-1),p=u.getX(m),f=Oa(this,e,Po,c,v,p);f&&t.push(f)}}else{let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=l){let f=Oa(this,e,Po,c,v,v+1);f&&t.push(f)}if(this.isLineLoop){let v=Oa(this,e,Po,c,g-1,m);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Oa(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(al.fromBufferAttribute(o,r),ll.fromBufferAttribute(o,s),t.distanceSqToSegment(al,ll,kc,Rf)>i)return;kc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(kc);if(!(c<e.near||c>e.far))return{distance:c,point:Rf.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Pf=new Z,If=new Z,Gu=class extends Oo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Pf.fromBufferAttribute(t,r),If.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Pf.distanceTo(If);e.setAttribute("lineDistance",new un(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bo=class extends ai{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cl=class n extends Nn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new Z,h=new Z,m=[],g=[],v=[],p=[];for(let f=0;f<=i;f++){let w=[],M=f/i,C=0;f===0&&o===0?C=.5/t:f===i&&c===Math.PI&&(C=-.5/t);for(let T=0;T<=t;T++){let E=T/t;d.x=-e*Math.cos(r+E*s)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(r+E*s)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),p.push(E+C,1-M),w.push(l++)}u.push(w)}for(let f=0;f<i;f++)for(let w=0;w<t;w++){let M=u[f][w+1],C=u[f][w],T=u[f+1][w],E=u[f+1][w+1];(f!==0||o>0)&&m.push(M,C,E),(f!==i-1||c<Math.PI)&&m.push(C,T,E)}this.setIndex(m),this.setAttribute("position",new un(g,3)),this.setAttribute("normal",new un(v,3)),this.setAttribute("uv",new un(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pr=class extends Rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zf,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ul=class extends Pr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ba(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Y1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var eo=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wu=class extends eo{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fh:s=e,a=2*t-i;break;case kh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Fh:o=e,c=2*i-t;break;case kh:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,g=(i-t)/(r-t),v=g*g,p=v*g,f=-h*p+2*h*v-h*g,w=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,M=(-1-m)*p+(1.5+m)*v+.5*g,C=m*p-m*v;for(let T=0;T!==a;++T)s[T]=f*o[u+T]+w*o[l+T]+M*o[c+T]+C*o[d+T];return s}},qu=class extends eo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*d+o[c+h]*u;return s}},Xu=class extends eo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Pi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ja:t=this.InterpolantFactoryMethodDiscrete;break;case Eu:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return Eu;case this.InterpolantFactoryMethodSmooth:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Y1(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ac,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,h=d-i,m=d+i;for(let g=0;g!==i;++g){let v=t[d+g];if(v!==t[h+g]||v!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let m=0;m!==i;++m)t[h+m]=t[d+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Eu;var cs=class extends Pi{constructor(e,t,i){super(e,t,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ja;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ju=class extends Pi{};ju.prototype.ValueTypeName="color";var Yu=class extends Pi{};Yu.prototype.ValueTypeName="number";var $u=class extends eo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Cr.slerpFlat(s,0,o,l-a,o,l,c);return s}},dl=class extends Pi{InterpolantFactoryMethodLinear(e){return new $u(this.times,this.values,this.getValueSize(),e)}};dl.prototype.ValueTypeName="quaternion";dl.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Pi{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ja;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends Pi{};Zu.prototype.ValueTypeName="vector";var Ju=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let m=l[d],g=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},$1=new Ju,Ku=class{constructor(e){this.manager=e!==void 0?e:$1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ku.DEFAULT_MATERIAL_NAME="__DEFAULT";var zo=class extends Vn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},hl=class extends zo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Oc=new Jt,Lf=new Z,Df=new Z,fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ko,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Df),t.updateMatrixWorld(),Oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Nf=new Jt,Io=new Z,Bc=new Z,Qu=class extends fl{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Io.setFromMatrixPosition(e.matrixWorld),i.position.copy(Io),Bc.copy(i.position),Bc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Bc),i.updateMatrixWorld(),r.makeTranslation(-Io.x,-Io.y,-Io.z),Nf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nf)}},pl=class extends zo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ed=class extends fl{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vo=class extends zo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new ed}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hd="\\[\\]\\.:\\/",Z1=new RegExp("["+hd+"]","g"),fd="[^"+hd+"]",J1="[^"+hd.replace("\\.","")+"]",K1=/((?:WC+[\/:])*)/.source.replace("WC",fd),Q1=/(WCOD+)?/.source.replace("WCOD",J1),eb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fd),tb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fd),nb=new RegExp("^"+K1+Q1+eb+tb+"$"),ib=["material","materials","bones","map"],td=class{constructor(e,t,i){let r=i||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z1,"")}static parseTrackName(e){let t=nb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ib.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=td;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xM=new Float32Array(1);var Uf=new Jt,ds=class{constructor(e,t,i=0,r=1/0){this.ray=new Uo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uf),this}intersectObject(e,t=!0,i=[]){return nd(e,this,i,t),i.sort(Ff),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)nd(e[r],this,i,t);return i.sort(Ff),i}};function Ff(n,e){return n.distance-e.distance}function nd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)nd(s[o],e,t,!0)}}var za=new mi,ml=class extends Gu{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Nn;s.setIndex(new _n(i,1)),s.setAttribute("position",new _n(r,3)),super(s,new Qs({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&za.setFromObject(this.object),za.isEmpty())return;let t=za.min,i=za.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var no=(n,e,t)=>Mo(n,e,Object.entries(t)),ar=Math.PI/180,Hi=n=>+n.toFixed(3),rb=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),hs=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function pd(){let n=yt("date"),e=Date.parse(yt("fromDay")),t=Date.parse(yt("toDay"));if(yt("period")==="day")return[n];if(yt("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function md(n,e,t,i){let[r,s,o]=n.local,a=s*s+o*o;if(a<1e-8||n.alt<=0||s<=0)return null;let c=(i*o+Math.sqrt(Math.max(0,i*i*o*o+a*(e*e-i*i))))/a;return[t-r*c,Math.atan2(i-o*c,s*c)/ar]}function sb({m:n,times:e,position:t,mode:i}){let r=Math.max(cn("radius"),Math.ceil(n.radius+3)),s=cn("margin"),o=[],a=i==="calendar"?[720]:e;for(let d of pd())for(let h of a){let m=t(h,Kt(d));for(let g of[-1,1])for(let v=-6;v<=6;v++){let p=md(m,r,g*(n.cols*n.axial/2),v/6*n.rows*n.pitch/2);p&&o.push(p)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let c=Math.min(354,Math.ceil(o.reduce((d,h)=>Math.max(d,Math.abs(h[1])*2),15)+2*s/r/ar)),l=Array.from({length:41},(d,h)=>{let m=(h/40-.5)*c,g=o.filter(f=>Math.abs(m-f[1])<c/40+8+s/r/ar);g.length||(g=[o.reduce((f,w)=>Math.abs(f[1]-m)<Math.abs(w[1]-m)?f:w)]);let v=g.reduce((f,w)=>Math.min(f,w[0]),1/0)-s,p=g.reduce((f,w)=>Math.max(f,w[0]),-1/0)+s;return[Hi((v+p)/2),Hi(Math.max(n.length*.55,p-v))]}),u=Math.max(...l.map(([d,h])=>2*Math.abs(d)+h));if(u>cn("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");Ve("radius").value=r,Ve("aperture").value=c;for(let d of["rx","ry","rz","tilt"])Ve(d).value=0;return["orbit","sella","petal","double"].includes(yt("receiver"))||(Ve("receiver").value="orbit"),Ve("envelope").value=JSON.stringify({rows:l,width:u}),o.length+" puntos \xB7 "+pd().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function ap({m:n,marks:e,scale:t,titles:i,color:r="#26363a"}){let s=Math.min(400,Math.ceil(Math.max(n.radius*t,n.length*.14*t))),o=14,a=n.planar?n.height/2:n.radius,c=[];for(let{s:f}of e.filter(w=>w.program))for(let w of[-1,1])for(let M of[-1,1]){let C=md(f,s,w*n.length/2,M*a);C&&Math.abs(C[1])<150&&c.push(C)}if(!c.length)return null;let l=Math.min(300,Math.max(180,Math.ceil(2*Math.max(...c.map(f=>Math.abs(f[1])))+22/s/ar))),u=Math.min(...c.map(f=>f[0]))-o,d=Math.max(...c.map(f=>f[0]))+o,h=Hi(d-u),m=s*l*ar,g={hours:[],frame:[],signature:[]},v=3.6;g.frame.push([[1,1],[h-1,1],[h-1,m-1],[1,m-1],[1,1]]);let p=[];for(let{s:f,label:w,major:M}of e){let C=md(f,s,0,0);if(!C)continue;let T=Hi((C[1]/l+.5)*m);if(T<9||T>m-9)continue;let E=M?3.4:1.7;g.hours.push([[1,T],[1+E,T]],[[h-1-E,T],[h-1,T]]),M&&w&&p.every(S=>Math.abs(S-T)>v*1.25)&&p.push(T)&&g.signature.push({x:5.4,y:T+v*.35,t:w,f:v},{x:h-5.4,y:T+v*.35,t:w,f:v,a:"end"})}return g.signature.push({x:h/2,y:6,t:i[0],f:v*.86,a:"middle"},{x:h/2,y:m-4,t:i[1],f:v*.86,a:"middle"}),{r:s,arc:l,profile:{rows:[[Hi((u+d)/2),h],[Hi((u+d)/2),h]],width:h},art:{layers:g,w:h,h:m,stroke:.3,font:v,exclusion:0,color:r}}}function gd(n,{position:e}){let t=n.width,i=n.height,r=yt("date").slice(0,4),s=yt("date"),o={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},a=(v,p,f)=>o.signature.push({x:v,y:p,t:f}),c=(v,p)=>{p.length>1&&o[v].push(p)};function l(v,p){let f=e(v,Kt(p));if(f.alt<=0)return null;let w=n.trace(new Z,new Z(...f.world).negate());return w?.face.materialIndex===0?[Hi(w.uv.x*t),Hi((1-w.uv.y)*i)]:null}function u(v,p){let f=[];for(let w of p)(!w||f.length&&Math.abs(f.at(-1)[1]-w[1])>i*.55)&&(c(v,f),f=[]),w&&f.push(w);c(v,f)}let d=Math.max(1,cn("spacing"));if(yt("grid")==="polar"){for(let v=0;v<360;v+=30)c("grid",[[t/2,i/2],[t/2+Math.min(t,i)*.47*Math.cos(v*ar),i/2+Math.min(t,i)*.47*Math.sin(v*ar)]]);for(let v=d;v<Math.min(t,i)/2;v+=d)c("grid",Array.from({length:73},(p,f)=>[t/2+v*Math.cos(f*5*ar),i/2+v*Math.sin(f*5*ar)]))}else if(yt("grid")!=="off"){for(let v=d;v<t;v+=d)c("grid",[[v,0],[v,i]]);for(let v=d;v<i;v+=d)c("grid",[[0,v],[t,v]])}let h=Array.from({length:12},(v,p)=>r+"-"+String(p+1).padStart(2,"0")+"-21"),m=[r+"-12-21",r+"-03-20",r+"-06-21"];if(yt("lines")!=="off"){for(let v of yt("lines")==="monthly"?h:[s,...m])u("tracks",Array.from({length:73},(p,f)=>l(360+f*10,v)));for(let v=360;v<=1080;v+=Math.max(1,cn("hourStep")))u("hours",Array.from({length:13},(p,f)=>l(v,new Date(Date.UTC(+r,5,21+f*15)).toISOString().slice(0,10)))),v%60===0&&yt("lines")==="monthly"&&u("analemmas",[...h,h[0]].map(p=>{let f=xo(p,v,cn("lon"),yt("zone")).match(/(\d\d):(\d\d)/);if(!f)return null;let w=60*+f[1]+ +f[2]-v;return w-=1440*Math.round(w/1440),l(v-w,p)}))}if(yt("border")!=="off")for(let v of yt("border")==="two"?[.6,1.2]:[.6])c("frame",[[v,v],[t-v,v],[t-v,i-v],[v,i-v],[v,v]]);let g=n.o.kind==="screen"&&yt("marks")?JSON.parse(yt("marks")):null;return g&&(o.hours.push(...g.layers.hours),o.signature.push(...g.layers.signature),yt("border")==="off"&&o.frame.push(...g.layers.frame)),yt("importArt")&&(o.external=JSON.parse(yt("importArt")).map(v=>v.map(([p,f])=>[p*t,f*i]))),yt("legendText")&&!g&&a(cn("tx"),cn("ty"),yt("legendText")),yt("coords")==="yes"&&a(2,i-2,yt("lat")+"\xB0  "+yt("lon")+"\xB0  "+yt("elev")+" m"),{layers:o,w:t,h:i,stroke:cn("stroke"),font:cn("letterSize"),exclusion:cn("reserve"),color:g&&yt("inkColor")==="#885627"?g.color:yt("inkColor")}}function Wo(n,e,t){let{w:i,h:r,layers:s,color:o,font:a,stroke:c,exclusion:l}=n;if(!/^#[a-f0-9]{6}$/i.test(o)||![i,r,c,a,l].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-l)/2+" 0h"+l+"v"+r+"h-"+l+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-l)/2,0,l,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=c,e.font=a+"px Georgia");for(let[d,h]of Object.entries(s))if(!(!/^[a-z]+$/.test(d)||t&&t!==d)){u+='<g id="'+d+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+c+'" fill="none">';for(let m of h){if(m.t!=null){if(![m.x,m.y].every(Number.isFinite))continue;let v=Number.isFinite(m.f)?m.f:a,p=["middle","end"].includes(m.a)?m.a:"start";e&&(e.font=v+"px Georgia",e.textAlign=p==="middle"?"center":p,e.fillText(m.t,m.x,m.y)),u+='<text x="'+m.x+'" y="'+m.y+'" font-size="'+v+'" text-anchor="'+p+'" font-family="Georgia" stroke="none" fill="'+o+'">'+rb(m.t)+"</text>";continue}let g="M"+m.map(v=>v.map(Hi).join(" ")).join("L");e&&e.stroke(new Path2D(g)),u+='<path d="'+g+'"/>'}u+="</g>"}return e&&e.restore(),hs(i,r,u)}function lp(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))Ve("receiver").add(new Option(e,n));Ve("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art"><input type="hidden" id="marks">'+no("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+hi("margin","Margen \xB7 mm",3,0,25)+hi("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),Ve("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+no("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+no("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+no("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+no("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+no("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+hi("spacing","Paso \xB7 mm",5,1,50)+hi("stroke","Trazo \xB7 mm",.12,.02,1)+hi("letterSize","Texto \xB7 mm",2,.5,8)+hi("reserve","Franja libre \xB7 mm",0,0,100)+hi("tx","X \xB7 mm",2,0,600)+hi("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function cp(n,e,t,i){Ve("emptyLines").onclick=()=>{Ve("importArt").value="",Ve("applyArt").click()},Ve("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),c=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!c||c.length!==4||!c.every(Number.isFinite)||c[2]<=0||c[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let l=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let d=u.localName==="line"?["x1","y1","x2","y2"].map(h=>u.getAttribute(h)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!d||/[^0-9ML., +\s-]/.test(d))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let h of d.split("M").filter(Boolean)){let m=h.trim().split(/[ ,L\s]+/).map(Number);if(m.length<4||m.length%2||!m.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");l.push(Array.from({length:m.length/2},(g,v)=>[(m[2*v]-c[0])/c[2],(m[2*v+1]-c[1])/c[3]]))}}if(!l.length)throw Error("No hay trayectorias lineales.");Ve("importArt").value=JSON.stringify(l),Ve("applyArt").click()}catch(o){Ve("artInfo").textContent=o.message}finally{s.target.value=""}},Ve("adapt").onclick=async()=>{let s=Ve("adaptInfo");try{let o=sb(n());Ve("art").value="",e(!1);let{m:a,viewer:c,times:l,position:u,mode:d}=n(),h=c.receiver,m=d==="calendar"?[720]:l,g=pd(),v=Ve("cover"),p=v.getContext("2d");v.hidden=!1,p.clearRect(0,0,480,180);let f=0,w=0;for(let[M,C]of g.entries()){if(c.receiver!==h)return;for(let[T,E]of m.entries()){let S=i(h,a,u(E,Kt(C)));p.fillStyle=S.open?S.hits===S.open?"#479f83":S.hits?"#d19a41":"#c55043":"#566465",p.fillRect(480*T/m.length,180*M/g.length,480/m.length-1,180/g.length-1),f+=S.open,w+=S.hits}s.textContent=o+" "+w+"/"+f+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=n().viewer.receiver;if(!s){Ve("artInfo").textContent="Activa primero un receptor.";return}return gd(s,n())}Ve("applyArt").onclick=()=>{let s=r();s&&(Ve("art").value=JSON.stringify(s),e(!1),Ve("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},Ve("clearArt").onclick=()=>{Ve("art").value="",e(!1)},Ve("svgArt").onclick=()=>{let s=r();s&&t("svg",Wo(s),"inscripciones")}}function up(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,o=t.H+i.radius+55,a=t.foot+15,c=i.radius+25,l=Hi,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',d=(U,k,z,Y)=>u+='<rect x="'+U+'" y="'+k+'" width="'+z+'" height="'+Y+'"/>';d(a+t.B,c-i.radius*.58,i.length,i.radius),d(a-5,c+18,10,r),d(a-t.foot,c+t.H,2*t.foot,7),d(a-6,c-6,12,24),d(a+4,c-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+c+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(c+t.H+12)+"M6 "+c+"H"+(s-6)+'"/></g>';let h=(U,k,z)=>'<text x="'+U+'" y="'+k+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+z+"</text>";u+=h(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+h(a+t.B,c-i.radius*.58-3,"L "+l(i.length)+" \xD7 R "+i.radius)+h(a+8,c+18,"Eje \xD84 \xB7 Z")+h(a+8,c+20+r/2,"\xD810 \xD7 "+r)+h(a-t.foot,c+t.H+13,"\xD8"+l(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let m={"planos/alzado.svg":hs(s,o,u)};if(!n)return m;m["receptor/completo.svg"]=Wo(e);for(let U of Object.keys(e.layers))m["receptor/"+U+".svg"]=Wo(e,null,U);let{o:g,width:v,height:p}=n,f=["screen","orbit","petal","double"].includes(g.kind),w=Array.from({length:121},(U,k)=>f?n.section(k/120):[0,v]),M=Math.min(...w.map(([U,k])=>U-k/2)),C=Math.max(...w.map(([U,k])=>U+k/2));function T([U,k]){let[z,Y]=f?n.section(Math.max(0,Math.min(1,k/p))):[0,v];return[l(z-M+(U/v-.5)*Y),l(k)]}let E=[...w.map((U,k)=>T([0,p*k/120])),...w.map((U,k)=>T([v,p*k/120])).reverse()],S=["sphere","sella","spiral"].includes(g.kind),N=S?"receptor/mapa-uv":"receptor/desarrollo-interior";E.push(E[0]);let O=[[S?"UV":"CUT",E]];for(let[U,k]of Object.entries(e.layers))for(let z of k)if(Array.isArray(z)){let Y=[];for(let j=1;j<z.length;j++){let[ye,ve]=z[j-1],[xe,$]=z[j],K=Math.min(240,Math.max(1,Math.ceil(Math.hypot(xe-ye,$-ve))));for(let q=0;q<=K;q++){let ie=[ye+(xe-ye)*q/K,ve+($-ve)*q/K];e.exclusion>0&&Math.abs(ie[0]-v/2)<e.exclusion/2?(Y.length>1&&O.push([U,Y]),Y=[]):Y.push(T(ie))}}Y.length>1&&O.push([U,Y])}let _=O.map(([U,k])=>'<polyline data-layer="'+U+'" stroke="'+(U==="CUT"?"#d02824":"#175791")+'" points="'+k.map(z=>z.join(",")).join(" ")+'"/>'),b=U=>hs(l(C-M),l(p),'<g fill="none" stroke-width="'+e.stroke+'">'+U+"</g>");m[N+".svg"]=b(_.join("")),m[N+"-contorno.svg"]=b(_[0]);let L=["0","SECTION","2","ENTITIES"];for(let[U,k]of O)for(let z=1;z<k.length;z++){let[Y,j]=k[z-1],[ye,ve]=k[z];(Y!==ye||j!==ve)&&L.push(0,"LINE",8,U,10,l(Y),20,l(p-j),30,0,11,l(ye),21,l(p-ve),31,0)}m[N+".dxf"]=L.concat(0,"ENDSEC",0,"EOF","").join(`
`);let P=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let U=0;U<=12;U++){let k=0;for(let Y=0;Y<80;Y++)k+=n.point(Y/80,U/12).distanceTo(n.point((Y+1)/80,U/12));let z=w[U*10][1];P.push([l(U/12),l(z),l(k),l(k-z)].join(";"))}return m["receptor/deformacion.csv"]=P.join(`
`),m}var dp={magic:"0.22.0",dial:"0.12.0",digital:"0.13.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.11.0",engine:"0.7.0",custom:"0.8.0",planar:"0.14.0",shadow:"0.5.2"};var io=n=>!["off","flat","cylinder"].includes(n),vd=(n,e,t=1)=>n.map((i,r)=>i+e[r]*t),hp=(n,e,t)=>n+(e-n)*t,pp=(n,e,t)=>Math.max(e,Math.min(t,n)),xd=n=>Math.sqrt(pp(n,30,260)/60),mp=(n,e)=>({rim:Math.max(0,e.width/2-n.length/2),clear:3.4*xd(e.o.r)+2.5});function gp(n,e){let{rim:t,clear:i}=mp(n,e),r=xd(e.o.r);return t+i+1.5+2.2*r+3.4*r+13.5}function fp(n,e){let t=r=>n[pp(r,0,n.length-1)],i=[];for(let r=0;r<n.length-1;r++)for(let s=0;s<e;s++){let o=s/e,[a,c,l,u]=[t(r-1),t(r),t(r+1),t(r+2)];i.push(c.map((d,h)=>.5*(2*c[h]+(l[h]-a[h])*o+(2*a[h]-5*c[h]+4*l[h]-u[h])*o*o+(3*c[h]-a[h]-3*l[h]+u[h])*o**3)))}return[...i,n.at(-1)]}function vp({lib:n,m:e,s:t,kit:i,rec:r}){let s=n.Manifold,o=[],a=T=>(o.push(T),T),c={mounts:[],error:"",parts:[]},{r:l,thick:u,arc:d}=r.o,h=r.width,m=r.height,g=xd(l),{rim:v,clear:p}=mp(e,r),f=(T,E,S)=>t.inverse(r.point(T/h,.5+E/m,S).toArray()),w=(T,E)=>{let S=O=>a(new s(new n.Mesh({numProp:3,vertProperties:new Float32Array(T.flat()),triVerts:new Uint32Array(O.flat())}))),N=S(E);if(N.status()!=="NoError"||Math.abs(N.volume())<1)throw Error("Geometr\xEDa del soporte no v\xE1lida");return N.volume()<0?S(E.map(O=>[O[0],O[2],O[1]])):N},M=T=>{let E=a(s.sphere(1,28)),S=T.map(([N,O,_,b])=>a(a(E.scale(b)).translate([N,O,_])));return a(s.union(S.slice(1).map((N,O)=>a(s.hull([S[O],N])))))};function C(T){let E=Math.max(24,Math.ceil(d/3)),S=12,N=(E+1)*(S+1),O=[],_=[];for(let P of[-T,u])for(let U=0;U<=E;U++)for(let k=0;k<=S;k++)O.push(t.inverse(r.point(k/S,U/E,P).toArray()));let b=(P,U,k)=>P*N+U*(S+1)+k,L=(P,U,k,z)=>_.push([P,U,k],[P,k,z]);for(let P=0;P<E;P++){for(let U=0;U<S;U++)L(b(0,P,U),b(0,P+1,U),b(0,P+1,U+1),b(0,P,U+1)),L(b(1,P,U),b(1,P,U+1),b(1,P+1,U+1),b(1,P+1,U));L(b(0,P,0),b(1,P,0),b(1,P+1,0),b(0,P+1,0)),L(b(0,P,S),b(0,P+1,S),b(1,P+1,S),b(1,P,S))}for(let P=0;P<S;P++)L(b(0,0,P),b(0,0,P+1),b(1,0,P+1),b(1,0,P)),L(b(0,E,P),b(1,E,P),b(1,E,P+1),b(0,E,P+1));return w(O,_)}try{let T=w(r.mesh.vertices.map(j=>t.inverse(j)),r.mesh.faces),E=w(i.parts[0].mesh.vertices.map(j=>t.inverse(vd(j,i.center,-1))),i.parts[0].mesh.faces),S=f(-p*.55,0,u+2.6*g),N=[-(e.length/2+v+p+1.5),-i.y-3.2],O=S[1]-N[1],_=fp([[N[0]+1,N[1]+1,0,3.7],[N[0],N[1]-4,0,4.2],[N[0]-2.2*g,N[1]+O*.42,hp(0,S[2],.42),3.2*g],[N[0]-1.2*g,N[1]+O*.78,hp(0,S[2],.78),3.5*g],[...S,4.4*g],[...f(h*.16,0,u+2*g),4.5*g]],9),b=Math.min(m*.43,l*1.35),L=j=>fp([[h*.05,0,3.9*g],[h*.3,j*b*.07,3.6*g],[h*.47,j*b*.3,3.2*g],[h*.52,j*b*.65,2.6*g],[h*.5,j*b,1.9*g]],7).map(([ye,ve,xe])=>[...f(ye,ve,u+xe*.35),xe]),U=a(s.difference([a(s.union([M(_),M(L(-1)),M(L(1))])),C(Math.min(12,l*.3)),T,E])).decompose().map(a).sort((j,ye)=>ye.volume()-j.volume())[0];if(!U||U.status()!=="NoError")throw Error("No se pudo cerrar el soporte");let k=U.getMesh(),z=[],Y=[];for(let j=0;j<k.vertProperties.length;j+=k.numProp)z.push(vd(t.forward(Array.from(k.vertProperties.slice(j,j+3))),i.center));for(let j=0;j<k.triVerts.length;j+=3)Y.push(Array.from(k.triVerts.slice(j,j+3)));c.mounts=[-1,1].map(j=>vd(t.forward(f(h*.5,j*b*.9,u)),i.center)),c.parts.push({name:"16-soporte",material:"Cer\xE1mica",dir:t.forward([0,-1,0]),volume:+U.volume().toFixed(3),mesh:{vertices:z,faces:Y},smooth:!0,note:"Una pieza, con asiento a medida en el portacartucho y en la espalda de la pantalla. Se pega con epoxi. Medidas ya cocidas: para porcelana, ampl\xEDa el molde seg\xFAn la contracci\xF3n de tu pasta. Tambi\xE9n vale en resina con esmalte en fr\xEDo"})}catch(T){c.error=T.message}finally{o.reverse().forEach(T=>T.delete())}return c}function xp(n){let e=new TextEncoder,t=[],i=[],r=(...a)=>{let c=new Uint8Array(a.reduce((d,h)=>d+(Array.isArray(h)?4:2),0)),l=new DataView(c.buffer),u=0;for(let d of a)Array.isArray(d)?(l.setUint32(u,d[0],!0),u+=4):(l.setUint16(u,d,!0),u+=2);return c},s=0,o=0;for(let[a,c]of Object.entries(n)){let l=e.encode(a),u=typeof c=="string"?e.encode(c):new Uint8Array(c),d=-1;for(let v of u){d^=v;for(let p=0;p<8;p++)d=d>>>1^(d&1?3988292384:0)}let h=[20,2048,0,0,33,[~d],[u.length],[u.length],l.length,0],m=r([67324752],...h),g=r([33639248],20,...h,0,0,0,[0],[s]);t.push(m,l,u),i.push(g,l),s+=m.length+l.length+u.length,o+=g.length+l.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[o],[s],0)],{type:"application/zip"})}var Vt=n=>+n.toFixed(3),gi=Math.PI/180;function vi(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function yd(n,e,t,i,r,s=0,o=!0,a=0,c=0){let l=n.Manifold,u=[],d=_=>(u.push(_),_),h=(_,b,L,P)=>d(_.translate([b,L,P])),m=(_,b,L,P,U,k)=>h(d(l.cube([P,U,k],!0)),_,b,L),g=(_,b,L=0,P=0,U=0,k=2,z=72)=>{let Y=d(l.cylinder(b,_,_,z,!0));return k!==2&&(Y=d(Y.rotate(k===0?[0,90,0]:[-90,0,0]))),h(Y,L,P,U)},v=(..._)=>d(l.difference(_)),p=(..._)=>d(l.union(_)),f=e.radius,w=e.length,M=19+f*.67+(e.reach||0),C=i+18,T=Math.max(32,f*1.54+6)+c,E=Math.min(3.2,f*.185),S=[],N=[];function O(_,b,L,P,U,k=!1){if(L.status()!=="NoError"||L.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+_);let z=k?d(L.rotate([0,0,r])):L,Y=z.getMesh(),j={vertices:vi(Y.vertProperties),faces:vi(Y.triVerts)};return S.push({name:_,material:b,mesh:j,note:P,dir:U,volume:Vt(z.volume())}),L}try{let Y=function(R,A,J,le,be){let ge=Math.max(8,Math.ceil(J/gi)),Ne=[];for(let[Be,st]of[[R,1],[A,-1]])for(let Ae=0;Ae<=ge;Ae++){let He=st*J*(2*Ae/ge-1);Ne.push([Be*Math.sin(He),Be*Math.cos(He)-e.bend])}let ke=d(new n.CrossSection([Ne]));return h(d(d(ke.extrude(be-le)).rotate([0,90,0])),le,L,0)},j=function(R,A){let{inner:J,outer:le,angle:be}=b,ge=Math.min(t,.1);return v(Y(J,le,be,R,A),Y(Math.max(.1,J-9),le+9,e.edge-k/e.bend,M+k,M+w-k),...[0,e.separation].map(Ne=>Y(e.bend+Ne-ge,e.bend+Ne+e.thickness+ge,e.edge+t/e.bend,M-t,M+w+t)))},ye=function(R,A){if(b)return j(R,A);let J=(R+A)/2,le=A-R;return v(m(J,L+_/2,0,le,_+2*U,2*(f+t+P)),m(M+w/2,L+_/2,0,w-2*k,_+20,2*(f-k)),...z())},ve=function(R,A){let J=R+A*(E-2)/2,le=v(g(f+t+1,E+2,J,L,0,0),m(J,L-f-2,0,E+4,2*f+2,2*f+8)),be=g(f+t,E+1,R+A*(E+1)/2,L,0,0);return v(le,be,m(R+A*(E+1)/2,L-f,0,E+1,2*f,2*f+6))},_=e.planar?e.separation+e.thickness:0,b=e.curved?hh(e,t,bs):null,L=b?-(b.lo+b.hi)/2:e.planar?-_/2:-f*.42,{wall:P,cover:U,lip:k}=bs,z=()=>[0,e.separation].map(R=>m(M+w/2,L+R+e.thickness/2,0,w+2*t,e.thickness+2*Math.min(t,.1),2*(f+t))),xe=d(l.hull([m(14,0,0,1,6,9),b?Y(b.inner,b.outer,b.angle*.7,M-2.4,M-1.3):e.planar?m(M-2,0,0,1.3,_+2*U,f*1.35):m(M-1.6,0,0,1.3,Math.max(3,f*.65),f*1.35)])),$=v(p(g(5.8,11.8),m(8,0,0,13,6,9),xe,e.planar?ye(M-2.4,M+w-1.4):ve(M,1)),g(3.025,14)),K=e.planar?null:h(d(d(l.sphere(f,64)).scale([.68,1,1])),M+w+1,L,0),q=e.planar?null:d(l.intersection([K,m(M+w+1+f/2,L+f/2,0,f,f,2*f+2)])),ie=e.planar?ye(M+w-1.4,M+w+2.4):p(ve(M+w,-1),q);O("01-portacartucho","Aluminio",$,(e.planar?(b?"Marco curvo de radio interior "+Vt(e.bend)+" mm con dos ranuras de ":"Marco con dos ranuras de ")+Vt(e.thickness+2*Math.min(t,.1))+" mm":"Cajera R"+Vt(f+t)+" \xB7 fondo 2")+" \xB7 alojamiento \xD86,05",[-1,0,0],!0),O(e.planar?"02-cierre":"02-nariz","Resina opaca",ie,e.planar?"Testero del marco. Se pega cuando las dos l\xE1minas est\xE1n dentro":"Cajera R"+Vt(f+t)+" \xB7 fondo 2 \xB7 labio "+Vt(E),[2,0,0],!0);let ue=v(p(m(-9,-15.9,0,9,4.2,12),m(-13,-7,0,5,17,12),g(4,27,-24.5,0,0,0),...[-1,1].map(R=>p(m(0,-7,R*7.8,12,14,3.6),g(6,3.6,0,0,R*7.8))),m(0,-15.9,0,12,4.2,19.2)),g(2.15,24),g(1.05,12,-27,0,0,2),g(1.05,12,-27,0,0,1));O("03-horquilla","Aluminio",ue,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let he=v(g(3,11.7),g(2.05,14));O("04-casquillo","Bronce",he,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let _e=(R,A,J,le)=>h(d(d(l.cylinder(J,R,A,96,!0)).rotate([-90,0,0])),0,le+J/2,0),se=T*.88,fe=i-12,Ee=p(_e(se,se,3,-C),_e(se,se*.95,fe*.49,-C+2),_e(se*.95,10,fe*.51+1,-C+2+fe*.49),_e(10,8,7,-27.5),g(6,4,0,-20,0,1)),Le=v(_e(se-3,6,fe,-C-.1),g(6,i+1,0,-C+i/2,0,1)),H=v(Ee,Le,g(1.65,14,0,-24,0,1),g(1.65,14,0,-C+6,0,1));O("05-pedestal","Aluminio",H,"Campana \xD8"+Vt(2*se)+" \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let lt=v(p(g(T,5,0,-C-4.5,0,1),_e(T,T-2,2,-C-2)),g(2.2,10,0,-C-3,0,1),g(4,5,0,-C-5.3,0,1));O("06-base","Lat\xF3n",lt,"\xD8"+Vt(2*T)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),O("07-apoyo","Elast\xF3mero",v(g(T-1,1,0,-C-7.5,0,1),g(5,3,0,-C-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let ct=v(g(13,.8,0,0,-10),g(2.25,2,0,0,-10));O("08-limbo","Lat\xF3n",ct,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),O("09-eje","Acero",p(g(2,25,0,0,2.1),g(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),O("10-tuerca","Acero",v(g(4.04,3.2,0,0,11.2,2,6),g(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let dt=(R,A,J)=>p(g(3.5,J,0,R+A*J/2,0,1),g(1.63,12.1,0,R-A*5.95,0,1));O("11-fijacion-superior","Acero",g(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),O("12-fijacion-inferior","Acero",dt(-C-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let we=d(g(4.075,65,0,0,0,0).rotate([0,0,s])),Ge=(R,A)=>d(d(g(R,A).rotate([a,0,0])).rotate([0,0,s])),Ie=v(p(d(g(9,18,0,0,0,0).rotate([0,0,s])),g(5,15,0,-10.5,0,1)),we,Ge(1.1,28),g(1.65,10,0,-14,0,1));O("14-cojinete-polar","Bronce",Ie,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),O("15-pasador","Acero",Ge(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Vt(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let R of o?[...new Set([...Array.from({length:61},(A,J)=>J-30),r])]:[]){let A=d($.rotate([0,0,R])),J=d(l.intersection([A,ue])).volume();N.push([R,Vt(J)])}return{parts:S,tests:N,B:M,H:C,y:L,angle:r,foot:T,gap:t}}finally{u.reverse().forEach(_=>_.delete())}}function bp(n){let[e,t,i]=n.forward([1,0,0]),r=Math.asin(Math.max(-1,Math.min(1,t)))/gi,s=Math.atan2(-i,e)/gi,o=d=>{let h=Math.cos(s*gi),m=Math.sin(s*gi);return[d[0]*h-d[2]*m,d[1],d[0]*m+d[2]*h]},[a,c,l]=o(n.forward([0,1,0])),u=-a*Math.sin(r*gi)+c*Math.cos(r*gi);return{lat:Vt(r),turn:s,index:Vt(Math.atan2(l,u)/gi)}}function Mp(n,e,t,i,r,s=0){let o=i.forward([-27,0,0]),a=o.map(l=>-l),c=(l,u)=>l.map((d,h)=>d+u[h]);n.center=c(t.forward([n.B+e.length/2,n.y,0]),a);for(let l of n.parts){let u=parseInt(l.name),d=u<=2?t.forward:[3,4,8,9,10].includes(u)?i.forward:null;if((u===14||u===15)&&s){let h=Math.cos(s*gi),m=Math.sin(s*gi);l.mesh.vertices=l.mesh.vertices.map(([g,v,p])=>[g*h+p*m,v,-g*m+p*h])}d&&(l.mesh.vertices=l.mesh.vertices.map(h=>c(d(h),a)),l.dir=d(l.dir))}return n.lat=r,n}function yl(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function wp(n,e,t,i,r,s,o){let a=i&&io(i.o.kind);e.reach=a?Math.max(0,gp(e,i)-19-e.radius*.67):0;let c=0,l=0,u=s(0,0),d=()=>({name:"13-receptor",material:i.o.material,mesh:{vertices:i.mesh.vertices.map(g=>g.map((v,p)=>v+u.center[p])),faces:i.mesh.faces}});if(a){let g=12-(u.center[1]+u.H+8+i.minY);g>0&&(u=s(c=Math.ceil(g),0));let v=()=>Sp(n,[...u.parts.filter(p=>/^(05|06|07|14)-/.test(p.name)),d()]).some(p=>p.includes("13-receptor"));for(let p=0;p<10&&v();p++)u=s(c+=15,l)}let h=()=>{if(i&&o)try{ab(n,e,t,u,i)}catch(g){u.mountError=g.message}};h();let m={name:"00",material:"Resina opaca",mesh:{vertices:vi(r.points).map(g=>t.forward(g).map((v,p)=>v+u.center[p])),faces:vi(r.indices)}};for(let g=0;g<16;g++){let{weight:v,X:p,Z:f}=Ep([m,...u.parts,...a?[d()]:[]]),w=u.foot-1-Math.hypot(p,f)/v;if(w>=10)break;u=s(c,l+=Math.ceil((13-w)/2.4)),h()}return u}function ab(n,e,t,i,r){if(!io(r.o.kind))return lb(n,i,r);let s=vp({lib:n,m:e,s:t,kit:i,rec:r});i.parts.push(...s.parts),i.mounts=[],i.arms=s.mounts,i.mountError=s.error}function lb(n,e,t){let i=n.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(yl(n,t.mesh)),c=s(a.translate(e.center));if(c.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let l=[.22,.78,.5,.38,.62].flatMap(h=>Array.from({length:15},(m,g)=>t.point(h,.15+.05*g,t.o.thick).toArray().map((v,p)=>v+e.center[p]))).sort((h,m)=>h[1]-m[1]),u=[],d=0;for(let[h,m,g]of l){if(m-o<12||Math.hypot(h,g)<e.foot+8||u.some(S=>Math.hypot(S[0]-h,S[1]-g)<18))continue;if(++d>24)break;let v=(S,N,O)=>s(s(i.cylinder(N,S,S,32)).rotate([-90,0,0])).translate([h,O,g]),p=s(v(2.5,m-o+10,o)),f=s(v(7,3,o)),w=s(v(1.25,10,o-1)),T=s(i.difference([s(i.union([p,f])),w,c])).decompose().map(s).find(S=>S.boundingBox().min[1]<o+.01);if(!T||T.boundingBox().max[1]>m+9.99)continue;let E=T.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:T.volume(),mesh:{vertices:vi(E.vertProperties),faces:vi(E.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Vt(h)+" Z "+Vt(g)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([h,g]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function Sp(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=yl(n,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let c=0;c<t.length-1;c++){let l=t[c],u=l.boundingBox();if(o.some((h,m)=>h>=u.max[m]-1e-5||a[m]<=u.min[m]+1e-5))continue;let d=n.Manifold.intersection([s,l]);try{if(d.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let h=d.volume();h>1e-4&&i.push([e[c].name,r.name,h.toFixed(5)].join(";"))}finally{d.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function yp(n,e,t,i){let r=(c,l)=>[Vt(13+l*Math.sin(c*gi)),Vt(13-l*Math.cos(c*gi))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',o="";function a(c,l,u){let[d,h]=r(c,12-l),[m,g]=r(c,12);if(s+='<path d="M'+d+" "+h+"L"+m+" "+g+'"/>',u!=null){let[v,p]=r(c,9.3);o+='<text x="'+v+'" y="'+p+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(n==="calendar")for(let c=1;c<=12;c++){let l=Kt(yt("date").slice(0,4)+"-"+String(c).padStart(2,"0")+"-21"),u=t==="digital"?Xr(l,Math.min(330,i)):l,d=r(u,12),h=c<7?1.8:24.2,m=5+(c-1)%6*3;s+='<path d="M'+d.join(" ")+"L"+h+" "+m+'"/>',o+='<text x="'+(h-1)+'" y="'+m+'">'+c+"</text>"}else if(n==="vernier")for(let c=0;c<=10;c++)a(c*.9,c%5?1:2,c%5?null:c);else for(let c=-90;c<=90;c+=e)a(c,c%10===0?2:c%5===0?1.4:.75,c%10?null:c);return hs(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+o+"</g>")}function _p({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let d=0;d<=e.cols-i;d++){let h=e.columns.slice(d,d+i).reduce((m,g)=>m+g.cuts.length,0);h>s&&(s=h,r=d)}let o=(e.columns[r].x+e.columns[r+i-1].x)/2,a=yl(n,{vertices:vi(t.points),faces:vi(t.indices)}),c=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),l=c.translate([o,0,0]),u=n.Manifold.intersection([a,l]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let d=u.getMesh();return{first:r+1,count:i,mesh:{vertices:vi(d.vertProperties).map(([h,m,g])=>[h-o,-g,m]),faces:vi(d.triVerts)}}}finally{for(let d of[u,l,c,a])d.delete()}}var cb={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Resina blanca":1.24,"Negro de proyecci\xF3n":1.24,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2};function Ep(n){let e=0,t=0,i=0,r=[];for(let{name:s,material:o,mesh:{vertices:a,faces:c}}of n){let l=0,u=0,d=0;for(let[p,f,w]of c){let[M,C,T]=a[p],[E,S,N]=a[f],[O,_,b]=a[w],L=M*(S*b-N*_)-C*(E*b-N*O)+T*(E*_-S*O);l+=L,u+=L*(M+E+O),d+=L*(T+N+b)}if(Math.abs(l)<1e-8)throw Error("Volumen nulo \xB7 "+s);let h=cb[o]||1,m=h*Math.abs(l)/6e3,g=u/(4*l),v=d/(4*l);r.push([s,h,Vt(m),Vt(g),Vt(v)].join(";")),e+=m,t+=m*g,i+=m*v}return{weight:e,X:t,Z:i,rows:r}}function Ap(){Ve("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),Ve("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function Tp(n,e){let t;function i(){let{m:s,mesh:o,lib:a,valid:c,viewer:l}=n();if(!c)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...l.kit,parts:[...l.kit.parts]};u.tests=yd(a,s,u.gap,u.H-18,-cn("trim"),cn("lat")).tests;let d={vertices:vi(o.points).map(([T,E,S])=>n().sun.forward([T,E,S]).map((N,O)=>N+u.center[O])),faces:vi(o.indices)};u.parts.unshift({name:s.planar?"00-laminas":"00-matriz",mesh:d,volume:o.volume,material:yt("process")==="filament"?"Filamento opaco":yt("process")==="own"?"Material personalizado":"Resina opaca",note:s.planar?"Dos l\xE1minas de "+s.thickness+" mm. Corta los SVG de l\xE1minas y desliza cada una en su ranura"+(s.curved?". Se curvan al entrar":""):"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],l.receiver&&t.push({name:"13-receptor",mesh:{vertices:l.receiver.mesh.vertices.map(T=>T.map((E,S)=>E+u.center[S])),faces:l.receiver.mesh.faces},material:yt("surface"),note:"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=Sp(a,t);let h=u.tests.some(T=>T[1]>1e-4),m=s.axial-s.slot,g=d.vertices.reduce((T,E)=>Math.min(T,E[1]),1/0)+u.H+8;Ve("measures").textContent="Barrido terminal / horquilla \xB7 "+(h?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Vt(m)+" mm"+(m<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Vt(g)+" mm"+(g<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let{weight:v,X:p,Z:f,rows:w}=Ep(t);u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm",...w];let M=u.foot-1-Math.hypot(p,f)/v;u.balance="Masa estimada "+Vt(v)+" g \xB7 margen est\xE1tico "+Vt(M)+" mm sobre el apoyo. "+(M<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",Ve("measures").textContent+=" "+u.balance+(l.receiver?(u.arms?u.arms.length?" \xB7 Soporte de la pantalla en una pieza. ":" \xB7 Sin soporte para la pantalla. ":" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. ")+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let C=Ve("parts");C.replaceChildren();for(let T of t){let E=document.createElement("button");E.textContent=T.name+" \xB7 STL",E.onclick=()=>e("stl",Si(T.mesh),T.name);let S=document.createElement("p");S.textContent=T.note,C.append(E,S)}return u}function r(s){try{s()}catch(o){Ve("measures").textContent=o.message,console.error(o)}}return Ve("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let o=_p(s);e("stl",Si(o.mesh),"probeta-"+o.first+"-"+(o.first+o.count-1))}),Ve("inspect").onclick=()=>r(i),Ve("collection").onchange=()=>{let[s,o,a,c]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][Ve("collection").selectedIndex];Ve("finish").value=s,Ve("surface").value=o,Ve("sheen").value=a,Ve("inkColor").value=c},Ve("scale").onclick=()=>e("svg",yp("angular",cn("tick")),"limbo"),Ve("exportKit").onclick=()=>{Ve("files").close(),Ve("machine").open=!0,Ve("machine").scrollIntoView(),Ve("package").click()},Ve("package").onclick=()=>r(()=>{let s=i(),o=n(),a=o.viewer.receiver,c={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:dp},null,2)},l=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[d,h]of t.entries()){let m=(d===0||h.name.startsWith("02-")||o.m.planar&&d===1?"aditiva/":d===7?"corte/":d>=9&&d<=12?"comerciales/":h.name.startsWith("13-")?"receptor/":h.name.startsWith("15-")?"comerciales/":"cnc/")+h.name;c[m+".stl"]=Si(h.mesh),h.mesh.faces.length<=35e3&&(c[m+".step"]=jr(h.mesh)),l.push([h.name,1,h.material,h.note].join(";")),u.push('color("'+(d===0?"DimGray":d%2?"Goldenrod":"Silver")+'") import("'+m+'.stl");')}if(a&&!s.arms?.length){let d=(s.mounts||[]).map(([h,m])=>'<circle cx="'+Vt(h+300)+'" cy="'+Vt(m+300)+'" r="1.7"/>').join("");c["planos/anclajes.svg"]=hs(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+d+"</g>"),c["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}if(o.m.planar)for(let[d,h]of[["front","salida"],["back","entrada"]])c["laminas/"+h+".svg"]=sa(o.m,d),o.m.curved&&(c["laminas/"+h+"-curva.stl"]=Si(ra(o.m,d)));else try{let d=_p(o);c["control/probeta.stl"]=Si(d.mesh),c["control/probeta.txt"]="Columnas "+d.first+" a "+(d.first+d.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(d){c["control/probeta.txt"]=d.message}c["solapes.csv"]=s.clashes.join(`
`),c["ajustes.csv"]=`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,c["masas.csv"]=s.mass.join(`
`),c["equilibrio.txt"]=s.balance,c["limites-de-fabricacion.txt"]=Ve("buildAdvice").textContent+`
`+Ve("measures").textContent,c["origen.txt"]="Referencia de proporciones y principio \xF3ptico: Digital Sundial, Mojoptix, https://www.thingiverse.com/thing:1068443 \xB7 Creative Commons Attribution. Geometr\xEDa param\xE9trica nueva, cartucho, articulaci\xF3n y base propios de SunMagic.",c["bom.csv"]=l.join(`
`),c["montaje.scad"]=u.join(`
`),c["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(d=>d.join(";")).join(`
`),c["montaje.txt"]=[o.m.planar?"SUNPLANAR \xB7 MONTAJE":"SUNDIGITAL \xB7 MONTAJE","Medidas en mil\xEDmetros. Prueba cada uni\xF3n en seco antes de pegar.","",o.m.curved?"1. L\xE1minas. Corta los dos SVG en plano. La entrada es m\xE1s larga que la salida. Curva cada una con la mano, sin marcar pliegues, y desl\xEDzala por el extremo en su ranura, con la entrada en la exterior y hacia el Sol. Tambi\xE9n puedes imprimir los STL curvos de la carpeta laminas. Pega el testero 02 por los largueros, sin tocar las aberturas.":o.m.planar?"1. L\xE1minas. Desliza las dos en las ranuras del marco, con los bordes alineados y la entrada hacia el Sol. Pega el testero 02 por los largueros, sin tocar las aberturas.":"1. Cartucho. Mide el di\xE1metro impreso. El juego radial es de "+s.gap+" mm. Pega el portacartucho y la nariz por los labios, sin manchar los canales.","2. Cojinete. Repasa el alojamiento del casquillo a 6,05 mm. Pega el casquillo centrado y comprueba que el eje M4 pasa sin roce. En el cojinete debe quedar un tramo de eje sin rosca.","3. Base. Rosca el pedestal a M4 por los dos extremos. Atornilla la base desde abajo y el cojinete con un esp\xE1rrago desde arriba. Pega el apoyo al final.","4. Cabezal. Pega el limbo, centra el terminal, introduce el eje y aprieta la tuerca. El cabezal debe girar con la mano y quedarse quieto al soltarlo.","5. Giro de 90\xB0. Introduce el mu\xF1\xF3n en el cojinete y suj\xE9talo con el pasador. Para cambiar de posici\xF3n, retira el pasador, gira y vuelve a colocarlo. A\xF1ade un tope para bloquear el \xE1ngulo.",s.arms?.length?"6. Pantalla. Presenta el soporte bajo el portacartucho y apoya la pantalla en sus dos ramas, con el borde inferior junto al codo. Comprueba que las cifras caen dentro. Pega las dos uniones con epoxi y sujeta el conjunto hasta que cure.":"6. Receptor. F\xEDjalo y comprueba que el conjunto no vuelca antes de soltarlo.","","Para cambiar de programa retira la tuerca y el eje M4, y saca el cartucho completo.","","ARCHIVOS","bom.csv contiene la lista de piezas y roscas. Las roscas no tienen h\xE9lice en el s\xF3lido. La torniller\xEDa se representa por su n\xFAcleo.","inspeccion.csv recoge los choques entre terminal y horquilla seg\xFAn la inclinaci\xF3n.","Los desarrollos no compensan el plegado. Los mapas UV no son contornos de corte. Los DXF no llevan texto.","Los STEP son facetados, hasta 35 000 caras.","","Dise\xF1o sin validaci\xF3n f\xEDsica ni certificaci\xF3n de tolerancias o resistencia."].join(`
`);for(let d of["angular","calendar","vernier"])c["escalas/"+d+".svg"]=yp(d,cn("tick"),o.mode,(cn("count")-1)*o.step/2);Object.assign(c,up(a,a?gd(a,o):null,s,o.m,s.H-18)),c["planos/alzado.svg"]=ub(o.lib,t),e("zip",xp(c),"fabricacion")}),()=>{Ve("parts").replaceChildren(),Ve("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function ub(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,o=[];for(let l of e){let u=yl(n,l.mesh);try{let d=u.project();try{let h="";for(let m of d.toPolygons()){for(let[g,[v,p]]of m.entries())t=Math.min(t,v),i=Math.max(i,v),r=Math.min(r,p),s=Math.max(s,p),h+=(g?"L":"M")+Vt(v)+" "+Vt(-p);h+="Z"}o.push('<path id="p-'+l.name+'" d="'+h+'"/>')}finally{d.delete()}}finally{u.delete()}}let a=Vt(i-t),c=Vt(s-r);return hs(Math.max(110,a+16),c+26,'<g transform="translate('+Vt(8-t)+" "+Vt(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(c+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+c+" mm \xB7 1:1</text>")}var _l=Math.PI/180,An=(...n)=>new Z(...n),fs="Negro de proyecci\xF3n",so="Resina blanca",Lr={shadow:[9,12,13],direct:[36,41,43],table:[27,32,33],signal:[255,221,150]};function Rp(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art")||(n("receiver")==="screen"?n("marks"):""),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),engrave:n("marking")}}function bl(n,e,t){let{kind:i,r,arc:s,thick:o}=n;if(i==="off")return null;let a=i==="flat"||i==="axial",c=i==="sphere",l=i==="spiral",u=["screen","orbit","sella","petal","double"].includes(i),d=u?n.profile:null,h=s*_l,m=d?.width||e.length+6,g=Math.min(2.6,m/r),[v,p,f]=i==="cylinder"||i==="flat"?[An(0,1,0),An(-1,0,0),An(0,0,1)]:[An(...t.forward([1,0,0])),An(...t.forward([0,1,0])),An(...t.forward([0,0,1]))];p.applyAxisAngle(v,n.tilt*_l),f.applyAxisAngle(v,n.tilt*_l);let w=An(n.x,n.y,n.z),M=s===360&&!a&&!l,C=c?32:i==="sella"?12:1,T=a?1:Math.max(8,Math.ceil(s/3)),E=c?r*g:m,S=a?m:r*h*(l?1.2:1);function N(ue){let he=d?.rows.length-1,_e=Math.floor(ue*he),se=ue*he-_e,[fe,Ee]=d?d.rows[_e].map((H,lt)=>H*(1-se)+d.rows[Math.min(_e+1,he)][lt]*se):[0,m],Le=i==="double"?1+.15*Math.sin(2*Math.PI*ue)**2:i==="petal"?1+.12*Math.sin(Math.PI*ue):1;return[fe,Ee*Le]}function O(ue,he,_e=0){let se=(he-.5)*h,fe=(ue-.5)*g,Ee=r*(l?1+.4*he:i==="sella"?1+.12*((2*ue-1)**2-Math.sin(Math.PI*he)**2):1)+_e,Le=Ee*(c?Math.cos(fe):1),[H,lt]=N(he);return w.clone().addScaledVector(v,c?Ee*Math.sin(fe):H+(ue-.5)*lt).addScaledVector(p,a?-Ee:-Le*Math.cos(se)).addScaledVector(f,a?(he-.5)*m:Le*Math.sin(se))}let _=[],b=[],L=[],P=[],U=[],k=[];for(let ue=0;ue<2;ue++)for(let he=0;he<=T;he++)for(let _e=0;_e<=C;_e++)_.push(O(_e/C,he/T,ue*o).toArray()),L.push(_e/C,1-he/T);let z=(C+1)*(T+1);function Y(ue,he,_e,se,fe){ue.push([he,_e,se],[he,se,fe])}for(let ue=0;ue<T;ue++)for(let he=0;he<C;he++){let _e=ue*(C+1)+he,se=_e+1,fe=se+C+1,Ee=fe-1;Y(P,_e,Ee,fe,se),Y(U,_e+z,se+z,fe+z,Ee+z),he===0&&Y(k,_e,_e+z,Ee+z,Ee),he===C-1&&Y(k,se,fe,fe+z,se+z),!M&&ue===0&&Y(k,_e,se,se+z,_e+z),!M&&ue===T-1&&Y(k,Ee,Ee+z,fe+z,fe)}let j=new Map,ye=[],ve=_.map((ue,he)=>{let _e=M&&he%z>=z-(C+1)?he-T*(C+1):he;return j.has(_e)||(j.set(_e,ye.length),ye.push(_[_e])),j.get(_e)});for(let ue of[...P,...U,...k])b.push(ue.map(he=>ve[he]));let xe=new Nn;xe.setAttribute("position",new un(_.flat(),3)),xe.setAttribute("uv",new un(L,2)),xe.setIndex([...P,...U,...k].flat()),xe.addGroup(0,P.length*3,0),xe.addGroup(P.length*3,U.length*3,1),xe.addGroup(3*(P.length+U.length),k.length*3,2),xe.computeVertexNormals();let $=new li({side:Dn}),K=new qt(xe,[$,$,$]),q=Math.min(..._.map(ue=>ue[1]));function ie(ue,he){return new ds(ue,he,.001).intersectObject(K,!1)[0]}return{point:O,section:N,width:E,height:S,minY:q,g:xe,trace:ie,inner:P,vertices:_,mesh:{vertices:ye,faces:b},o:n,dispose(){xe.dispose(),$.dispose()}}}var db=.533*_l;function Pp(n,e){let t=n*db,i=Math.min(e.axial||1/0,e.pitch||1/0);if(!Number.isFinite(i))return{edge:t,clear:1};let r=Math.PI*t/(2*i),s=.5,o=.5;for(let a=1;a<30;a++)s*=-r*r/4/(a*(a+1)),o+=s;return{edge:t,clear:r<3.83?2*o:0}}function Cp(n,e,t,i,r){let s=An(...e).normalize(),o=An(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/i);let a=s.clone().cross(o),c=r/2-t.dot(o),l=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:d,indices:h}of n){let m=new Float32Array(d.length),g=An();for(let v=0;v<d.length;v+=3)g.fromArray(d,v),m[v]=g.dot(o)+c,m[v+1]=g.dot(a)+l,m[v+2]=g.dot(s);for(let v=0;v<h.length;v+=3){let p=3*h[v],f=3*h[v+1],w=3*h[v+2];m[p+1]>m[f+1]&&([p,f]=[f,p]),m[f+1]>m[w+1]&&([f,w]=[w,f]),m[p+1]>m[f+1]&&([p,f]=[f,p]);let M=m[p+1],C=m[f+1],T=m[w+1];for(let E=Math.max(0,Math.ceil(M-.5));E<Math.min(r,T-.5);E++){let S=E+.5,N=S<C?p:f,O=S<C?f:w,_=(S-M)/(T-M),b=(S-m[N+1])/(m[O+1]-m[N+1]),L=m[p]+(m[w]-m[p])*_,P=m[N]+(m[O]-m[N])*b,U=m[p+2]+(m[w+2]-m[p+2])*_,k=m[N+2]+(m[O+2]-m[N+2])*b;L>P&&([L,P]=[P,L],[U,k]=[k,U]);let z=(k-U)/(P-L);for(let Y=Math.max(0,Math.ceil(L-.5));Y<Math.min(r,P-.5);Y++){let j=E*r+Y;u[j]=Math.max(u[j],U+(Y+.5-L)*z)}}}}return(d,h)=>{let m=Math.floor(d.dot(o)+c),g=Math.floor(d.dot(a)+l);return m>=0&&m<r&&g>=0&&g<r&&u[g*r+m]>d.dot(s)+h}}function _d(n,e,t){let i=n.length/2,r=n.planar?n.height/2:n.radius;if(n.curved){let o=Math.ceil(n.edge*60),a=[],c=[];for(let l=0;l<=o;l++){let u=n.edge*(2*l/o-1);for(let d of[-i,i])a.push(...An(...e.forward([d,n.bend*(Math.cos(u)-1),n.bend*Math.sin(u)])).add(t).toArray());l&&c.push(2*l-2,2*l-1,2*l,2*l-1,2*l+1,2*l)}return{points:new Float32Array(a),indices:c,fine:!0}}let s=[[-i,-r],[i,-r],[i,r],[-i,r]].flatMap(([o,a])=>An(...e.forward([o,0,a])).add(t).toArray());return{points:new Float32Array(s),indices:[0,1,2,0,2,3],fine:n.planar}}var ro;function Ip(n,e,t,i,r,s,o){let a=r,c=a.getContext("2d");ro??(ro=document.createElement("canvas"));let l=ro.width=s?a.width/2:a.width,u=ro.height=s?a.height/2:a.height,d=ro.getContext("2d"),h=d.createImageData(l,u),m=h.data,g=2.1*Math.max(...n.vertices.map(O=>An(...O).length())),v=o?.fine&&!s?2048:1024,p=qr(t.world,s?1:7),f=new Uint8Array(l*u),w=new Uint8Array(l*u),M=An();if(n.coords?.length!==l*u*3){let O=n.coords=new Float32Array(l*u*3);for(let _=0;_<u;_++)for(let b=0;b<l;b++)n.point((b+.5)/l,(_+.5)/u).toArray(O,3*(_*l+b))}if(n.facing?.length!==l*u*3){let O=n.facing=new Float32Array(l*u*3),_=An();for(let b=0;b<u;b++)for(let L=0;L<l;L++){let P=(L+.5)/l,U=(b+.5)/u;_.copy(n.point(P,U,0)).sub(n.point(P,U,1)).normalize().toArray(O,3*(b*l+L))}}let C=An(...t.world).normalize();if(t.alt>0)for(let O of p){if(O[1]<=0)continue;let _=Cp(e,O,i,g,v),b=o&&Cp([o],O,i,g,v);for(let L=0;L<f.length;L++)_(M.fromArray(n.coords,3*L).add(i),g/v*1.6)||(f[L]++,b?.(M,g/v*1.6)&&w[L]++)}let T={Cer\u00E1mica:[251,247,238],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230],[so]:[250,249,245]}[n.o.material],E=n.o.material===fs,S=p.length,N=O=>Math.max(0,Math.min(1,M.fromArray(n.facing,3*O).dot(C)*1.6));for(let O=0;O<f.length;O++){if(E){let b=N(O),L=b*(f[O]-w[O])/S,P=b*(w[O]/S)**(o?.fine?.5:.8);for(let U=0;U<3;U++)m[4*O+U]=Lr.shadow[U]*Math.max(0,1-L-P)+Lr.direct[U]*L+Lr.signal[U]*P;m[4*O+3]=255;continue}let _=.17+.83*N(O)*((f[O]-w[O])/S+(w[O]/S)**(o?.fine?.5:.8));for(let b=0;b<3;b++)m[4*O+b]=T[b]*_;m[4*O+3]=255}if(d.putImageData(h,0,0),c.imageSmoothingEnabled=!0,c.drawImage(ro,0,0,a.width,a.height),n.o.art&&Wo(JSON.parse(n.o.art),c),n.o.engrave!=="Ninguno"){let{width:O,height:_}=a;c.fillStyle=E?"#e9d9b4":[so,"Cer\xE1mica"].includes(n.o.material)?"#26363a":"#765235";for(let b=0;b<=20;b++)c.fillRect(0,b*(_-2)/20,b%5?7:15,2);n.o.engrave==="Escala y nombre"&&(c.font="bold 14px Georgia",c.fillText("SunMagic",20,18))}}function oo(n,e,t,i=!1){let r=0,s=0,o=0,a=0,c=An(...t.world).normalize(),l=c.clone().negate();if(t.alt>0)for(let u of e.cells){if(!fr(e,u,t.local).open)continue;r++;let d=An(...t.forward([u.x,u.y||0,u.z])),h=n.trace(d,l);if(!(!h||h.face.materialIndex!==0)){if(n.trace(d,c)){o++;continue}s++,a+=1-Math.abs(h.face.normal.dot(c))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=g=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[g]+"</svg>",i=["digital","planar","shadow","ring","dial"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=g=>g==="custom"?n[g]:"Sun"+n[g],a=g=>g==="digital"?"SunClock":o(g);function c(g){try{return localStorage.getItem("solar.nav."+g)}catch{}}function l(g,v){try{localStorage.setItem("solar.nav."+g,v)}catch{}}function u(g){let v=c(g);return r.includes(v)?v:"digital"}function d(g,v){return"#"+(g==="ring"?"ring":(g==="planar"?"planar/":"")+v)}function h(){let g=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||c("last")||"digital",[v,p]=g.split("/"),f=v==="planar"||v==="lab"?"planar":v==="ring"?"ring":"digital",w=f==="planar"||p&&v==="digital"?p:v;return{family:f,mode:r.includes(w)?w:u(f)}}function m(g,v=!1,p=!1){let f=k=>document.querySelector(k),w=v?"lab":g,M=document.createElement("style");M.textContent=`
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
`,document.head.append(M);let C=document.createElement("button"),T=matchMedia("(prefers-color-scheme: light)");C.id="tone",f("#help").before(C);let E="auto";try{E=localStorage.getItem("solar.theme")||E}catch{}function S(){document.documentElement.dataset.theme=E==="auto"?T.matches?"light":"dark":E;let k=Y=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+Y+"</svg>";C.innerHTML=k({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[E]);let z=f("button#reset[aria-label*=Restablecer]");z&&(z.innerHTML=k('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),C.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[E]+" \xB7 Cambiar",C.setAttribute("aria-label",C.title)}C.onclick=()=>{E={auto:"light",light:"dark",dark:"auto"}[E];try{localStorage.setItem("solar.theme",E)}catch{}S()},T.addListener(S),S(),document.addEventListener("DOMContentLoaded",S),addEventListener("storage",k=>{k.key==="solar.theme"&&(E=k.newValue||"auto",S())}),f("header").id="bar",f("#brand").href="/sunmagic/",f("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",f("#help").textContent=p?"Taller":"Manual";let N=f("nav");N.id="tools",N.setAttribute("aria-label","Instrumentos");let O=f("h1");O.className=p?"guideTitle":"instrument",M.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let _=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,b={};for(let k of i){let z=b[k]=document.createElement("a");z.innerHTML=t(k)+"<span>"+o(k)+"</span>",z.onclick=Y=>{Y.ctrlKey||Y.metaKey||Y.shiftKey||Y.altKey||(k==="shadow"||k==="dial")&&g!==k||(_&&k!=="ring"?(Y.preventDefault(),parent.postMessage({sunFamily:k},location.origin)):!p&&z.hasAttribute("aria-current")&&Y.preventDefault())},N.append(z)}let L=f("link[rel=icon]")||document.createElement("link");L.rel="icon",document.head.append(L);function P(k,z,Y=""){let j=k==="ring";!p&&k!=="shadow"&&k!=="dial"&&(l("last",d(k,z).slice(1)),j||l(k,z));for(let ve of i){let xe=b[ve];xe.removeAttribute("aria-current"),ve===k&&xe.setAttribute("aria-current","page"),xe.href=ve==="dial"||ve==="shadow"?"/sunmagic/"+ve+"/":(p||j||g==="shadow"||g==="dial"?"/sunmagic/":"")+d(ve,u(ve)),_&&(xe.target="_top")}O.innerHTML="";let ye=j?"ring":z;if(p)O.innerHTML=t(ye)+"Manual \xB7 "+(k==="planar"?"SunPlanar \xB7 ":"")+a(ye);else if(k==="dial"){O.innerHTML="";let ve=document.createElement("span");ve.className="caption",ve.textContent=Y,O.append(ve)}else{let ve=document.createElement("label"),xe=document.createElement("select");ve.innerHTML=t(ye),xe.id="variant",xe.setAttribute("aria-label","Modo de "+o(k));for(let K of j?Object.keys(s):r)xe.add(new Option(j?s[K]:a(K),K));xe.value=z,xe.onchange=()=>{j?f('#forms [data-mode="'+xe.value+'"]')?.click():location.hash=d(k,xe.value)},ve.append(xe),O.append(ve);let $=document.createElement("span");$.className="caption",$.textContent=Y,O.append($)}L.href="data:image/svg+xml,"+encodeURIComponent(t(k).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=P,P(g==="dial"?"dial":g==="shadow"?"shadow":g==="ring"?"ring":v?"planar":"digital",g==="ring"?"movil1":g),f("#brand").href="/sunmagic/changelog.html#magic",f("#brand").title="Versiones e historial de SunMagic",p&&_&&(f("#help").href="./")}globalThis.SunIdentity={mount:m,icon:t,route:h,last:u,hash:d,label:o,program:a}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
html[data-theme] body .dock{position:absolute;z-index:4;left:10px;top:50%;transform:translateY(-50%);box-sizing:border-box;display:flex;flex-direction:column;flex-wrap:nowrap;gap:2px;width:auto;max-height:calc(100% - 16px);margin:0;padding:4px;overflow:hidden auto;scrollbar-width:none;border:1px solid var(--line);border-radius:13px;background:color-mix(in srgb,var(--panel) 94%,transparent)}
html[data-theme] body .dock[hidden],html[data-theme] body .dock button[hidden]{display:none}
html[data-theme] body .dock button{box-sizing:border-box;flex:none;display:flex;align-items:center;justify-content:center;gap:0;width:36px;min-width:36px;height:36px;min-height:36px;margin:0;padding:0;border:0!important;border-radius:9px;background:transparent!important;color:var(--ink)!important;font-size:0;box-shadow:none!important}
html[data-theme] body .dock button:hover{background:var(--paper)!important}
html[data-theme] body .dock.dock button[aria-pressed=true]{background:#edc489!important;color:#221e15!important;border:0!important;box-shadow:none!important}
html[data-theme] body .dock button:not(:focus-visible){outline:0!important}
html body .dock button::before{content:"";flex:none;width:21px;height:21px;background:currentColor;-webkit-mask:var(--icon) center/contain no-repeat;mask:var(--icon) center/contain no-repeat}
.dockTip{position:absolute;z-index:5;left:62px;transform:translateY(-50%);padding:6px 10px;border-radius:8px;background:#0d1a1ef2;color:#fff4db;font:500 13px/1.2 system-ui;white-space:nowrap;pointer-events:none}
.dockTip[hidden]{display:none}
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
`,document.head.append(e);let t='<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',i='<path d="M12 2.5l7 3-7 3-7-3zM5 12l7 3 7-3M5 18l7 3 7-3"/>',r='<path d="M20 12a8 8 0 1 1-2.6-5.9M20 3v4.5h-4.5"/>',s='<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',o='<path d="M3 4l12 12M9 3l9 9M3 10l9 9M18 21h-6M21 18v-6"/>',c={sceneView:t,scene:t,detail:s,piece:s,shadow:'<circle cx="8" cy="7" r="4"/><path d="M11 11l9 9M4 20h16M7 11.5V20"/>',rays:o,beamView:o,explode:i,splitView:i,spin:r,turn:r,readView:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l4 2.5"/>',mounted:'<circle cx="12" cy="8" r="5"/><path d="M12 13v5M5 21h14M8 18h8"/>',fold:'<path d="M12 5v15M12 5C9 3 5 3 3 4v14c3-1 6-1 9 2 3-3 6-3 9-2V4c-2-1-6-1-9 1"/>',flat:'<path d="M3 6h18v12H3zM8 6v12M13 6v12M18 6v12"/>',follow:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 1.5V6M12 18v4.5M1.5 12H6M18 12h4.5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',aim:'<circle cx="12" cy="17" r="4"/><circle cx="12" cy="17" r=".8"/><path d="M20 3l-6.5 10M13 9.5v4l4-1"/>',source:'<path d="M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0v1.5h-7z"/>',orbit:'<ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)"/><circle cx="12" cy="12" r="2.5"/>',museum:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'};function l(T){if(T.closest(".visorCard"))return;let E=T.parentElement,S=document.createElement("div"),N=document.createElement("div"),O=document.createElement("p");S.className="visorCard",N.className="underCard",O.className="visorHint",O.textContent="Arrastra para girar. Pellizca o usa la rueda para ampliar.";let _=T.nextElementSibling;for(T.before(S),S.append(T);_;){let b=_;_=b.nextElementSibling,(b.matches(".sizer")?S:N).append(b)}S.append(O),S.after(N),E.classList.add("splitCards")}SunIdentity.dock=function(T,E){let S=document.createElement("span"),N;S.className="dockTip",S.hidden=!0,S.setAttribute("aria-hidden","true"),T.className="dock";let O=()=>{clearTimeout(N),S.hidden=!0},_=(b,L)=>{O(),S.textContent=b.textContent.trim(),S.hidden=!1;let P=b.getBoundingClientRect(),U=E.getBoundingClientRect();S.style.top=P.top-U.top+P.height/2+"px",L&&(N=setTimeout(O,L))};for(let b of T.querySelectorAll("button")){let L=c[b.dataset.view||b.id];if(!L)throw Error("Falta el icono de "+b.textContent);b.style.setProperty("--icon",'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+L+"</svg>")+'")'),b.title&&(b.setAttribute("aria-description",b.title),b.removeAttribute("title")),b.addEventListener("pointerenter",P=>{P.pointerType==="mouse"&&_(b)}),b.addEventListener("pointerleave",P=>{P.pointerType==="mouse"&&O()}),b.addEventListener("focus",()=>{b.matches(":focus-visible")&&_(b)}),b.addEventListener("blur",O),b.addEventListener("click",()=>setTimeout(()=>_(b,1400)))}E.append(T,S),l(E)};let u=T=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[T][1]+'"/></svg>';SunIdentity.glyph=u,SunIdentity.about=T=>n[T]?.[0]||"",SunIdentity.help=function({title:T,art:E,lead:S,rows:N=[],more:O=[],link:_}){let b=document.getElementById("helpBox"),L=(Y,j)=>{let ye=document.createElement(Y);return j&&(ye.textContent=j),ye};b||(b=L("dialog"),b.id="helpBox",b.onclick=Y=>{Y.target===b&&b.close()},document.body.append(b));let P=L("div"),U=L("button","\xD7"),k=L("div");if(P.className="helpBar",U.type="button",U.setAttribute("aria-label","Cerrar"),U.onclick=()=>b.close(),P.append(L("h2",T),U),k.className="helpText",E){let Y=L("figure");Y.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+E+"</svg>",k.append(Y)}for(let Y of[S].flat().filter(Boolean))k.append(L("p",Y));let z=Y=>{let j=L("dl");for(let[ye,ve]of Y)j.append(L("dt",ye),L("dd",ve));k.append(j)};N.length&&z(N);for(let Y of O)k.append(L("h3",Y.title),L("p",Y.lead)),Y.rows?.length&&z(Y.rows);if(_){let Y=L("a",_[0]);Y.href=_[1],k.append(Y)}b.setAttribute("aria-label",T),b.replaceChildren(P,k),b.showModal(),b.scrollTop=0},SunIdentity.infoButton=function(T,E){let S=document.createElement("button");return S.type="button",S.className="infoBtn",S.setAttribute("aria-label","Informaci\xF3n \xB7 "+T),S.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',S.onclick=N=>{N.preventDefault(),N.stopPropagation(),E()},S};let d="solar.open",h="solar.before",m="/sunmagic/abrir/",g=16e3,v=3e7,p=T=>{let E="";for(let S=0;S<T.length;S+=8192)E+=String.fromCharCode(...T.subarray(S,S+8192));return btoa(E).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")},f=T=>Uint8Array.from(atob(T.replaceAll("-","+").replaceAll("_","/")),E=>E.charCodeAt(0));async function w(T){let E=[],S=T.getReader(),N=0;for(;;){let{done:O,value:_}=await S.read();if(O)break;if(N+=_.length,N>v)throw S.cancel(),Error("tama\xF1o");E.push(_)}return new Uint8Array(await new Blob(E).arrayBuffer())}SunIdentity.pack=async function(T){let E=new TextEncoder().encode(JSON.stringify(T));return globalThis.CompressionStream?"z"+p(await w(new Blob([E]).stream().pipeThrough(new CompressionStream("deflate-raw")))):"j"+p(E)},SunIdentity.unpack=async function(T){let E=f(T.slice(1));if(T[0]==="z")E=await w(new Blob([E]).stream().pipeThrough(new DecompressionStream("deflate-raw")));else if(T[0]!=="j")throw Error("formato");return JSON.parse(new TextDecoder().decode(E))},SunIdentity.receive=async function(T){try{let E=await SunIdentity.unpack(location.hash.slice(1)),S=SunIdentity.owner(E);if(!S)throw Error("tipo");sessionStorage.setItem(d,JSON.stringify(E)),sessionStorage.setItem(d+".shared","1"),location.replace(S.url)}catch(E){console.warn(E),T()}},SunIdentity.owner=function(T){if(!T||typeof T!="object")return null;if(typeof T.type=="string"&&T.type.startsWith("sundial-")){let E=T.model||"libra";return/^[a-z]+$/.test(E)?{family:"dial",mode:E,url:"/sunmagic/dial/#"+E}:null}if(T.type==="sunshadow-1"||T.state?.parts&&Array.isArray(T.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(T.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof T.mode=="string"&&T.values&&typeof T.values=="object"){let E=T.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(T.mode)?{family:E,mode:T.mode,url:"/sunmagic/"+SunIdentity.hash(E,T.mode)}:null}return null},SunIdentity.project=function({panel:T,here:E,save:S,open:N,restore:O,inset:_=!1}){let b=(se,fe,Ee)=>{let Le=document.createElement(se);return fe&&!document.getElementById(fe)&&(Le.id=fe),Ee&&(Le.textContent=Ee),Le},L=b("summary","","Proyecto"),P=b("div"),U=b("p","projectNote"),k=b("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),z=b("button","save","Guardar archivo"),Y=b("button","open","Abrir archivo"),j=b("button","","Restaurar modelo"),ye=b("button","share","Copiar enlace"),ve=b("input","load");for(let se of[z,Y,ye,j])se.type="button";P.className="projectActions",U.setAttribute("role","status"),ve.type="file",ve.accept=".json,application/json",ve.hidden=!0,ve.setAttribute("aria-label","Archivo de proyecto");let xe=b("div");xe.className=_?"projectInset":"",P.append(z,Y,ye,j),xe.append(P,ve,U,k),T.append(L,xe);let $=se=>U.textContent=se;L.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Copiar enlace","Prepara una direcci\xF3n con el dise\xF1o dentro, incluido el lugar. Quien la abra lo ver\xE1 en su navegador. No se sube a ning\xFAn servidor."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),z.onclick=()=>{try{let se=E(),fe=S(),Ee=document.createElement("a"),Le=new Date,H=lt=>String(lt).padStart(2,"0");Ee.href=URL.createObjectURL(new Blob([JSON.stringify(fe,null,1)],{type:"application/json"})),Ee.download="sun"+se.family+(se.mode===se.family?"":"-"+se.mode)+"-"+Le.getFullYear()+H(Le.getMonth()+1)+H(Le.getDate())+".json",Ee.click(),setTimeout(()=>URL.revokeObjectURL(Ee.href),3e4),$("Proyecto guardado en "+Ee.download+".")}catch(se){$("No se pudo guardar el proyecto."),console.error(se)}},Y.onclick=()=>ve.click(),j.onclick=()=>{O(),$("Modelo restaurado.")};async function K(se){try{return await N(se),$("Proyecto abierto."),!0}catch(fe){$("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(fe)}}ve.onchange=async()=>{let se=ve.files[0];if(se)try{if(se.size>3e7)throw Error("tama\xF1o");let fe=JSON.parse(await se.text()),Ee=SunIdentity.owner(fe),Le=E();if(!Ee)throw Error("tipo");if(Ee.family===Le.family&&(Ee.mode===Le.mode||!["digital","planar"].includes(Ee.family)))return await K(fe);try{sessionStorage.setItem(d,JSON.stringify(fe))}catch{return $("Este proyecto es de Sun"+Ee.family[0].toUpperCase()+Ee.family.slice(1)+". \xC1brelo desde ese taller.")}let H=window.top,lt=new URL(Ee.url,location.origin).pathname===H.location.pathname;H.location.href=Ee.url,lt&&H.location.reload()}catch(fe){$("El archivo no es un proyecto de SunMagic."),console.warn(fe)}finally{ve.value=""}};async function q(){let se=await SunIdentity.pack(S());if(se.length>g)throw RangeError("largo");return location.origin+m+"#"+se}ye.onclick=async()=>{ye.disabled=!0;try{let se=q(),fe=!0;try{await navigator.clipboard.write([new ClipboardItem({"text/plain":se.then(Ee=>new Blob([Ee],{type:"text/plain"}))})])}catch{let Ee=await se;try{await navigator.clipboard.writeText(Ee)}catch{fe=!1,ie(Ee)}}await se,fe&&$("Enlace copiado. Lleva el dise\xF1o completo, incluido el lugar.")}catch(se){$(se instanceof RangeError?"Este dise\xF1o no cabe en un enlace. Usa Guardar archivo y env\xEDalo.":"No se pudo crear el enlace."),se instanceof RangeError||console.error(se)}finally{ye.disabled=!1}};function ie(se){let fe=b("input");fe.readOnly=!0,fe.value=se,fe.setAttribute("aria-label","Enlace del dise\xF1o"),U.replaceChildren("Copia este enlace:",fe),fe.focus(),fe.select()}let ue=()=>{let{family:se,mode:fe}=E();return h+"."+(["ring","shadow"].includes(se)?se:se+"."+fe)};function he(){let se=ue(),fe;try{fe=JSON.parse(localStorage.getItem(se))}catch{}SunIdentity.owner(fe)&&_e("Est\xE1s viendo un dise\xF1o compartido.",fe,se)}function _e(se,fe,Ee){document.querySelector(".shareNote")?.remove();let Le=b("div"),H=b("span","",se),lt=b("button","","Volver al m\xEDo"),ct=b("button","","\xD7");Le.className="shareNote",Le.setAttribute("role","status"),ct.setAttribute("aria-label",fe?"Quedarme con este dise\xF1o":"Cerrar aviso");for(let we of[lt,ct])we.type="button";let dt=()=>{Le.remove(),Ee&&localStorage.removeItem(Ee)};lt.onclick=async()=>{lt.disabled=!0,await K(fe),dt()},ct.onclick=dt,Le.append(...fe?[H,lt,ct]:[H,ct]),document.body.append(Le)}return{say:$,resume(){let se;try{se=JSON.parse(sessionStorage.getItem(d))}catch{}let fe=SunIdentity.owner(se),Ee=E();if(!fe||fe.family!==Ee.family||["digital","planar"].includes(fe.family)&&fe.mode!==Ee.mode)return he(),!1;let Le=sessionStorage.getItem(d+".shared");if(sessionStorage.removeItem(d),sessionStorage.removeItem(d+".shared"),T.open=!0,Le){let H=ue();try{localStorage.getItem(H)||localStorage.setItem(H,JSON.stringify(S()))}catch{}K(se).then(lt=>{lt?he():(localStorage.removeItem(H),_e("El enlace no contiene un dise\xF1o v\xE1lido. Se conserva el tuyo."))})}else K(se);return!0}}},SunIdentity.chooser=function(T,E,S){let N=document.createElement("dialog");N.className="modeMenu",N.setAttribute("aria-label",T);let O=document.createElement("div"),_=document.createElement("strong"),b=document.createElement("button"),L=document.createElement("div");return O.className="menuBar",_.textContent=T,b.type="button",b.textContent="\xD7",b.setAttribute("aria-label","Cerrar"),b.onclick=()=>N.close(),O.append(_,b),L.className="menuGrid",N.append(O,L),document.body.append(N),N.onclick=P=>{P.target===N&&N.close()},N.fill=P=>{L.replaceChildren();for(let U of E()){let k=document.createElement("button"),z=document.createElement("span"),Y=document.createElement("strong"),j=document.createElement("small"),ye=document.createElement("i");k.type="button",k.dataset.model=U.key,ye.innerHTML=u(U.key),Y.textContent=U.name,j.textContent=U.text||n[U.key][0],z.append(Y,j),k.append(ye,z),k.setAttribute("aria-pressed",String(U.key===P)),k.onclick=()=>{N.close(),U.key!==P&&S(U.key)},L.append(k)}},N.show_=P=>{N.fill(P),N.showModal(),N.querySelector("[aria-pressed=true]")?.focus()},N},SunIdentity.face=(T,E,S)=>{T.innerHTML=u(E)+'<span></span><em aria-hidden="true">\u25BE</em>',T.children[1].textContent=S};function M(T){let E=document.createElement("button");E.type="button",E.className="modeOpen",E.setAttribute("aria-haspopup","dialog");let S=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",N=SunIdentity.chooser(S+" \xB7 Elige modalidad",()=>[...T.options].map(b=>({key:b.value,name:b.text})),b=>{T.value=b,T.dispatchEvent(new Event("change",{bubbles:!0}))});T.after(E),T.classList.add("enhanced"),T.tabIndex=-1,T.setAttribute("aria-hidden","true");function O(){let b=T.selectedOptions[0];!b||!n[b.value]||(SunIdentity.face(E,b.value,b.text),E.setAttribute("aria-label","Modo \xB7 "+b.text))}T.addEventListener("change",()=>queueMicrotask(O)),T.syncMenu=O,O(),E.onclick=b=>{b.preventDefault(),N.show_(T.value)};let _=new MutationObserver(()=>{T.isConnected||(N.remove(),_.disconnect())});_.observe(T.closest("h1")||T.parentNode,{childList:!0,subtree:!0})}function C(){for(let T of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))T.options.length&&[...T.options].every(E=>n[E.value])&&M(T)}addEventListener("DOMContentLoaded",()=>{C(),new MutationObserver(C).observe(document.body,{childList:!0,subtree:!0})})})();var $t=n=>document.getElementById(n),bd=()=>Rp(n=>$t(n).value);function Lp({receptor:n,height:e,check:t},i,r){$t("scene").hidden=i,$t("unfold").hidden=!i,$t("surfaceInfo").hidden=!n,$t("controls").hidden=$t("flat").hidden=$t("wallFormats").hidden=!n,$t("shadow").hidden=!!n,$t("aperture").closest("label").hidden=["axial","flat","screen"].includes(n?.o.kind);let s=n?.o.kind==="screen";for(let o of["radius","tilt","rx","ry","rz"])$t(o).closest("label").hidden=s;if($t("screenSize").closest("label").hidden=!s,$t("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?"":" Elige la geometr\xEDa del receptor."),!!n){if(r&&io(n.o.kind)&&n.o.kind!=="axial"){let{edge:o,clear:a}=Pp(n.o.r,r);$t("wallInfo").textContent+=" Los bordes se difuminan "+o.toFixed(1).replace(".",",")+" mm."+(a<.35?" Las cifras no se leer\xE1n bien. Reduce el di\xE1metro de la pantalla.":a<.6?" Las cifras pierden contraste. Con una pantalla menor se leen mejor.":""),$t("wallInfo").classList.toggle("warn",a<.6)}else $t("wallInfo").classList.remove("warn");$t("mounts").options[0].text=io(n.o.kind)?document.body.dataset.family==="planar"?"Unida a las l\xE1minas":"Unida al gnomon":"Dos pies atornillados",$t("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",$t("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 ")}}function Dp({refresh:n,save:e,viewer:t,get:i,stop:r}){$t("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),c=o.width,l=o.height,u=o.o.engrave==="Ninguno"?"":Array.from({length:21},(h,m)=>'<path d="M0 '+m*l/20+"h"+(m%5?7:15)*c/512+'"/>').join(""),d='<svg xmlns="http://www.w3.org/2000/svg" width="'+c+'mm" height="'+l+'mm" viewBox="0 0 '+c+" "+l+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+c+'" height="'+l+'"/>'+u+"</g>"+(o.o.engrave==="Escala y nombre"?'<text x="'+20*c/512+'" y="'+18*l/512+'" font-size="'+14*l/512+'">SunMagic</text>':"")+"</svg>";e(a,a==="svg"?d:a==="step"?jr(o.mesh):Si(o.mesh),"receptor")},$t("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:c}=i();if(!s)return;r();let l,u=$t("searchResult");$t("searchWall").disabled=!0;try{let d=o.filter((h,m)=>m%Math.ceil(o.length/7)===0);for(let h of["coax","cylinder","sphere","spiral","flat"])for(let m of[1.6,2.1,2.7].map(g=>Math.ceil(g*s.radius))){let g={...bd(),kind:h,r:m,arc:h==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(m<10||m>180)continue;let v=bl(g,s,a(o[0])),p=0,f=0,w=0;for(let M of d){let C=oo(v,s,a(M));f+=C.hits,w+=C.open,p+=(C.hits*(1-.35*C.stretch)-C.blocked)/(C.open||1)}if(p=p/d.length-8e-4*(2*m+Math.max(0,-v.minY)),v.dispose(),w&&f&&(!l||l.score<p)&&(l={o:g,score:p,hits:f,total:w}),u.textContent="Comparando "+h+" \xB7 "+m+" mm\u2026",await new Promise(M=>setTimeout(M,0)),c!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!l){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}$t("receiver").value=l.o.kind,$t("radius").value=l.o.r,$t("aperture").value=l.o.arc;for(let h of["rx","ry","rz","tilt"])$t(h).value=0;n(),u.textContent=l.hits+"/"+l.total+" rayos sobre "+d.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{$t("searchWall").disabled=!1}}}async function hb(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:x}=await import("node:module");var o=x(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function x(V,X,pe=(Pe=>Pe)){if(X)for(let Pe of X)V.push_back(pe(Pe));return V}function y(V=0){return typeof V!="object"&&(V={segments:V}),{...t._DefaultCircularQuality(),...V}}t.segmentsFor=function(V,X){return t._SegmentsFor(y(X),V)},t.forDivisions=function(V,X){return t._ForDivisions(V,X)};function I(V,X=(pe=>pe)){let pe=[],Pe=V.size();for(let ze=0;ze<Pe;ze++)pe.push(X(V.get(ze)));return pe}function F(V,X,pe){let Pe={failed:!1,failure:void 0},ze=Hd(V(Pe),X),nt;try{nt=pe(ze)}finally{Gd(ze)}if(Pe.failed)throw nt.delete(),Pe.failure;return nt}function G(V){return V._IsEmpty()?V.status():"NoError"}function ee(V){let X=G(V);if(X!=="NoError")throw new t.ManifoldError(X)}function re(V){for(let X of V){let pe=G(X);if(pe!=="NoError"){for(let Pe of V)Pe.delete();throw new t.ManifoldError(pe)}}return V}function te(V){return re([V])[0]}function me(V){return typeof V?.[0]=="number"||typeof V?.x=="number"}function Te(V){let X=Array.isArray(V)?V:[...V];if(X.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};me(X[0])&&(X=[X]);let pe=X.length,Pe=0,ze=X!==V;for(let an=0;an<pe;an++){let ni=X[an];Array.isArray(ni)||(ze||(X=X.slice(),ze=!0),ni=[...ni],X[an]=ni),Pe+=ni.length}let nt=new Float64Array(Pe*2),zt=new Uint32Array(pe+1),bt=0,Zt=0;for(let an=0;an<pe;an++){let ni=X[an],en=ni.length;for(let po=0;po<en;po++){let mo=ni[po];Array.isArray(mo)?(nt[bt++]=mo[0],nt[bt++]=mo[1]):(nt[bt++]=mo.x,nt[bt++]=mo.y)}Zt+=en,zt[an+1]=Zt}return{points:nt,offsets:zt}}function Re(V){return V[0]instanceof Array?{x:V[0][0],y:V[0][1]}:typeof V[0]=="number"?{x:V[0],y:V[1]??0}:V[0]}function De(V){return V[0]instanceof Array?{x:V[0][0],y:V[0][1],z:V[0][2]}:typeof V[0]=="number"?{x:V[0],y:V[1]??0,z:V[2]??0}:V[0]}function je(V){if(V==="Square")return 0;if(V==="Round")return 1;if(V==="Miter")return 2;if(V==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ze(V,X){if(V.length!==X)throw new TypeError(`Expected matrix with ${X} elements`)}let et=t.CrossSection;function at(V,X){if(V instanceof et)return X(V);let pe=new t.CrossSection(V);try{return X(pe)}finally{pe.delete()}}t.CrossSection.prototype.translate=function(...V){return this._Translate(Re(V))},t.CrossSection.prototype.scale=function(V){return typeof V=="number"?this._Scale({x:V,y:V}):this._Scale(Re([V]))},t.CrossSection.prototype.transform=function(V){return Ze(V,9),this._Transform(V)},t.CrossSection.prototype.mirror=function(V){return this._Mirror(Re([V]))},t.CrossSection.prototype.warp=function(V){return F(X=>function(pe){if(!X.failed)try{let Pe=Ge(pe,"double"),ze=Ge(pe+8,"double"),nt=[Pe,ze];V(nt),R(pe,nt[0],"double"),R(pe+8,nt[1],"double")}catch(Pe){X.failed=!0,X.failure=Pe}},"vi",X=>this._Warp(X))},t.CrossSection.prototype.warpBatch=function(V){return F(X=>function(pe,Pe){if(!X.failed)try{let ze=t.HEAPF64??k;if(!ze)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let nt=new Float64Array(ze.buffer,pe,Pe*2).slice();V(nt,Pe);let zt=t.HEAPF64??k;new Float64Array(zt.buffer,pe,Pe*2).set(nt)}catch(ze){X.failed=!0,X.failure=ze}},"vii",X=>this._WarpBatch(X))},t.CrossSection.prototype.decompose=function(){let V=this._Decompose(),X=I(V);return V.delete(),X},t.CrossSection.prototype.bounds=function(){let V=this._Bounds();return{min:["x","y"].map(X=>V.min[X]),max:["x","y"].map(X=>V.max[X])}},t.CrossSection.prototype.windingNumber=function(V){let X=new t.Vector_vec2;for(let ze of V)X.push_back(Re([ze]));let pe=this._WindingNumber(X);X.delete();let Pe=I(pe);return pe.delete(),Pe},t.CrossSection.prototype.offset=function(V,X="Round",pe=2,Pe=0){return this._Offset(V,je(X),pe,y(Pe))},t.CrossSection.prototype.simplify=function(V=0){return this._Simplify(V)},t.CrossSection.prototype.extrude=function(V,X=0,pe=0,Pe=[1,1],ze=!1){typeof Pe=="number"&&(Pe=[Pe,Pe]),Pe=Re([Pe]);let nt=this._ToPolygons(),zt=t._Extrude(nt,V,X,pe,Pe);nt.delete();let bt=te(zt);if(!ze)return bt;let Zt=bt._Translate({x:0,y:0,z:-V/2});return bt.delete(),Zt},t.CrossSection.prototype.revolve=function(V=0,X=360){let pe=this._ToPolygons(),Pe=t._Revolve(pe,y(V),X);return pe.delete(),te(Pe)},t.CrossSection.prototype.add=function(V){return at(V,X=>this._add(X))},t.CrossSection.prototype.subtract=function(V){return at(V,X=>this._subtract(X))},t.CrossSection.prototype.intersect=function(V){return at(V,X=>this._intersect(X))},t.CrossSection.prototype.toPolygons=function(){let{points:V,offsets:X}=this._ToPolygonsPacked(),pe=X.length-1,Pe=new Array(pe);for(let ze=0;ze<pe;ze++){let nt=X[ze],zt=X[ze+1],bt=new Array(zt-nt);for(let Zt=nt,an=0;Zt<zt;Zt++,an++)bt[an]=[V[Zt*2],V[Zt*2+1]];Pe[ze]=bt}return Pe},t.Manifold.prototype.warp=function(V){let X=F(pe=>function(Pe){if(!pe.failed)try{let ze=Ge(Pe,"double"),nt=Ge(Pe+8,"double"),zt=Ge(Pe+16,"double"),bt=[ze,nt,zt];V(bt),R(Pe,bt[0],"double"),R(Pe+8,bt[1],"double"),R(Pe+16,bt[2],"double")}catch(ze){pe.failed=!0,pe.failure=ze}},"vi",pe=>this._Warp(pe));return te(X)},t.Manifold.prototype.warpBatch=function(V){let X=F(pe=>function(Pe,ze){if(!pe.failed)try{let nt=t.HEAPF64??k;if(!nt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let zt=new Float64Array(nt.buffer,Pe,ze*3).slice();V(zt,ze);let bt=t.HEAPF64??k;new Float64Array(bt.buffer,Pe,ze*3).set(zt)}catch(nt){pe.failed=!0,pe.failure=nt}},"vii",pe=>this._WarpBatch(pe));return te(X)};for(let V of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let X=t.Manifold.prototype["_"+V[0].toUpperCase()+V.slice(1)];t.Manifold.prototype[V]=function(...pe){return te(X.apply(this,pe))}}t.Manifold.prototype.asOriginal=function(V=-1){return te(this._AsOriginal(V))};for(let V of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let X=t.Manifold.prototype["_"+V[0].toUpperCase()+V.slice(1)];t.Manifold.prototype[V]=function(...pe){return ee(this),X.apply(this,pe)}}t.Manifold.prototype.getPrecision=function(){let V=this._GetPrecision();return ee(this),V},t.Manifold.prototype.minGap=function(V,X){return ee(this),ee(V),this._MinGap(V,X)},t.Manifold.prototype.calculateNormals=function(V=52.5){return te(this._CalculateNormals(V))},t.Manifold.prototype.smoothByNormals=function(){return te(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(V,X){let pe=this._NumProp(),Pe=F(ze=>function(nt,zt,bt){if(!ze.failed)try{let Zt=[];for(let en=0;en<V;++en)Zt[en]=Ge(nt+8*en,"double");let an=[];for(let en=0;en<3;++en)an[en]=Ge(zt+8*en,"double");let ni=[];for(let en=0;en<pe;++en)ni[en]=Ge(bt+8*en,"double");X(Zt,an,ni);for(let en=0;en<V;++en)R(nt+8*en,Zt[en],"double")}catch(Zt){ze.failed=!0,ze.failure=Zt}},"viii",ze=>this._SetProperties(V,ze));return te(Pe)},t.Manifold.prototype.translate=function(...V){return this._Translate(De(V))},t.Manifold.prototype.rotate=function(V,X,pe){return Array.isArray(V)?this._Rotate(...V):this._Rotate(V,X??0,pe??0)},t.Manifold.prototype.scale=function(V){return typeof V=="number"?this._Scale({x:V,y:V,z:V}):this._Scale(De([V]))},t.Manifold.prototype.transform=function(V){return Ze(V,16),this._Transform(V)},t.Manifold.prototype.mirror=function(V){return this._Mirror(De([V]))},t.Manifold.prototype.trimByPlane=function(V,X=0){return this._TrimByPlane(De([V]),X)},t.Manifold.prototype.slice=function(V=0){ee(this);let X=this._Slice(V),pe=new et(X);return X.delete(),pe},t.Manifold.prototype.project=function(){ee(this);let V=this._Project(),X=new et(V);return V.delete(),X},t.Manifold.prototype.windingNumber=function(V){ee(this);let X=new t.Vector_vec3;for(let ze of V)X.push_back(De([ze]));let pe=this._WindingNumber(X);X.delete();let Pe=I(pe);return pe.delete(),Pe},t.Manifold.prototype.rayCast=function(V,X){ee(this);let pe=this._RayCast(De([V]),De([X])),Pe=I(pe,ze=>({originalID:ze.originalID,faceID:ze.faceID,distance:ze.distance,position:["x","y","z"].map(nt=>ze.position[nt]),normal:["x","y","z"].map(nt=>ze.normal[nt]),crossing:ze.crossing}));return pe.delete(),Pe},t.Manifold.prototype.split=function(V){let X=this._Split(V),pe=I(X);return X.delete(),re(pe)},t.Manifold.prototype.splitByPlane=function(V,X=0){let pe=this._SplitByPlane(De([V]),X),Pe=I(pe);return pe.delete(),re(Pe)},t.Manifold.prototype.decompose=function(){let V=this._Decompose(),X=I(V);return V.delete(),re(X)},t.Manifold.prototype.boundingBox=function(){ee(this);let V=this._boundingBox();return{min:["x","y","z"].map(X=>V.min[X]),max:["x","y","z"].map(X=>V.max[X])}},t.Manifold.prototype.simplify=function(V=0){return te(this._Simplify(V))};class mt{constructor(X,{numProp:pe=3,triVerts:Pe=new Uint32Array,vertProperties:ze=new X,mergeFromVert:nt=new Uint32Array,mergeToVert:zt=new Uint32Array,runIndex:bt=new Uint32Array,runOriginalID:Zt=new Uint32Array,faceID:an=new Uint32Array,halfedgeTangent:ni=new X,runTransform:en=new X,runFlags:po=new Uint8Array}={}){this.numProp=pe,this.triVerts=Pe,this.vertProperties=ze,this.mergeFromVert=nt,this.mergeToVert=zt,this.runIndex=bt,this.runOriginalID=Zt,this.faceID=an,this.halfedgeTangent=ni,this.runTransform=en,this.runFlags=po}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(X){return this.triVerts.subarray(3*X,3*(X+1))}position(X){return this.vertProperties.subarray(this.numProp*X,this.numProp*X+3)}extras(X){return this.vertProperties.subarray(this.numProp*X+3,this.numProp*(X+1))}tangent(X){return this.halfedgeTangent.subarray(4*X,4*(X+1))}transform(X){let pe=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(X>=0&&12*(X+1)<=(this.runTransform?.length??0)))return pe;for(let Pe of[0,1,2,3])for(let ze of[0,1,2])pe[4*Pe+ze]=this.runTransform[12*X+3*Pe+ze];return pe}backside(X){return this.runFlags!=null&&X<this.runFlags.length&&(this.runFlags[X]&1)!==0}hasNormals(X){return this.runFlags!=null&&X<this.runFlags.length&&(this.runFlags[X]&2)!==0}}class _t extends mt{constructor(X){super(Float32Array,X)}merge(X=0){return new _t(t._Merge(this,X))}}class Ht extends mt{constructor(X){super(Float64Array,X)}merge(X=0){return new Ht(t._Merge64(this,X))}}let Gt=Symbol.for("manifold-3d.Mesh64");Ht.prototype[Gt]=!0,t.Mesh=_t,t.Mesh64=Ht,t.Manifold.prototype.getMesh=function(){return ee(this),new _t(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return ee(this),new Ht(this._GetMesh64JS())},t.ManifoldError=function(X,...pe){let Pe=t._ErrorMessage(t.status[X]?.value??-1),ze=Error.apply(this,[Pe,...pe]);ze.name=this.name="ManifoldError",this.message=ze.message,this.stack=ze.stack,this.code=X},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(V){let{points:X,offsets:pe}=Te(V);return t._OfPolygonsPacked(X,pe)},t.CrossSection.evenOdd=function(V){let{points:X,offsets:pe}=Te(V);return t._EvenOdd(X,pe)},t.CrossSection.nonZero=function(V){let{points:X,offsets:pe}=Te(V);return t._NonZero(X,pe)},t.CrossSection.square=function(...V){let X;V.length==0?X={x:1,y:1}:typeof V[0]=="number"?X={x:V[0],y:V[0]}:X=Re(V);let pe=V[1]||!1;return t._Square(X,pe)},t.CrossSection.circle=function(V,X=0){return t._Circle(V,y(X))};function Sn(V){return function(...X){X.length==1&&(X=X[0]);let pe=new t.Vector_crossSection;for(let ze of X)at(ze,nt=>pe.push_back(nt));let Pe=t["_crossSection"+V](pe);return pe.delete(),Pe}}t.CrossSection.union=Sn("UnionN"),t.CrossSection.difference=Sn("DifferenceN"),t.CrossSection.intersection=Sn("IntersectionN");function xn(V,X){x(V,X,pe=>pe instanceof Array?{x:pe[0],y:pe[1]}:pe)}t.CrossSection.hull=function(...V){V.length==1&&(V=V[0]);let X=new t.Vector_vec2;for(let Pe of V)if(Pe instanceof et)t._crossSectionCollectVertices(X,Pe);else if(me(Pe))xn(X,[Pe]);else{let ze=me(Pe[0])?[Pe]:Pe;for(let nt of ze)xn(X,nt)}let pe=t._crossSectionHullPoints(X);return X.delete(),pe},t.CrossSection.prototype=Object.create(et.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>V=>V instanceof et});let In=t.Manifold;t.Manifold=function(V){return te(V?.[Gt]?t._FromMesh64(V):t._FromMesh(V))},t.Manifold.tetrahedron=function(){return te(t._Tetrahedron())},t.Manifold.cube=function(...V){let X;V.length==0?X={x:1,y:1,z:1}:typeof V[0]=="number"?X={x:V[0],y:V[0],z:V[0]}:X=De(V);let pe=V[1]||!1;return te(t._Cube(X,pe))},t.Manifold.cylinder=function(V,X,pe=-1,Pe=0,ze=!1){return te(t._Cylinder(V,X,pe,y(Pe),ze))},t.Manifold.sphere=function(V,X=0){return te(t._Sphere(V,y(X)))},t.Manifold.extrude=function(V,X,pe=0,Pe=0,ze=[1,1],nt=!1){return at(V,zt=>zt.extrude(X,pe,Pe,ze,nt))},t.Manifold.revolve=function(V,X=0,pe=360){return at(V,Pe=>Pe.revolve(X,pe))},t.Manifold.reserveIDs=function(V){return t._ReserveIDs(V)};function Ln(V){return function(...X){X.length==1&&(X=X[0]);let pe=new t.Vector_manifold;for(let ze of X)pe.push_back(ze);let Pe=t["_manifold"+V+"N"](pe);return pe.delete(),Pe}}t.Manifold.union=Ln("Union"),t.Manifold.difference=Ln("Difference"),t.Manifold.intersection=Ln("Intersection");function Jn(V,X,pe){return F(Pe=>function(ze){if(Pe.failed)return X-1;try{let nt=Ge(ze,"double"),zt=Ge(ze+8,"double"),bt=Ge(ze+16,"double");return V([nt,zt,bt])}catch(nt){return Pe.failed=!0,Pe.failure=nt,X-1}},"di",pe)}t.Manifold.levelSet=function(V,X,pe,Pe=0,ze=-1){let nt={min:{x:X.min[0],y:X.min[1],z:X.min[2]},max:{x:X.max[0],y:X.max[1],z:X.max[2]}};return te(Jn(V,Pe,zt=>t._LevelSet(zt,nt,pe,Pe,ze)))},t.ExecutionContext.prototype.fromMesh=function(V){return te(V?.[Gt]?this._FromMesh64(V):this._FromMesh(V))},t.ExecutionContext.prototype.levelSet=function(V,X,pe,Pe=0,ze=-1){let nt={min:{x:X.min[0],y:X.min[1],z:X.min[2]},max:{x:X.max[0],y:X.max[1],z:X.max[2]}};return te(Jn(V,Pe,zt=>this._LevelSet(zt,nt,pe,Pe,ze)))};function ti(V,X){x(V,X,pe=>pe instanceof Array?{x:pe[0],y:pe[1],z:pe[2]}:pe)}t.Manifold.hull=function(...V){V.length==1&&(V=V[0]);let X=[],pe=new t.Vector_vec3;for(let bt of V)bt instanceof In?X.push(bt):me(bt)?ti(pe,[bt]):ti(pe,bt);if(pe.size()==0){let bt=new t.Vector_manifold;x(bt,X),pe.delete();let Zt=t._manifoldHull(bt);return bt.delete(),te(Zt)}let Pe=1/0;for(let bt of X){let Zt=G(bt);if(Zt!=="NoError")throw pe.delete(),new t.ManifoldError(Zt);t._manifoldCollectVertices(pe,bt),bt._IsEmpty()||(Pe=Math.min(Pe,bt._GetPrecision()))}let ze=t._manifoldHullPoints(pe);if(pe.delete(),!isFinite(Pe)||Pe==ze._GetPrecision())return te(ze);let nt=ze._WithPrecision(Pe);ze.delete();let zt=nt._Hull();return nt.delete(),te(zt)},t.Manifold.prototype=Object.create(In.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>V=>V instanceof In}),t.triangulate=function(V,X=-1,pe=!0){let{points:Pe,offsets:ze}=Te(V),nt=t._Triangulate(Pe,ze,X,pe),zt=nt.length/3,bt=new Array(zt);for(let Zt=0,an=0;Zt<zt;Zt++,an+=3)bt[Zt]=[nt[an],nt[an+1],nt[an+2]];return bt},t.version=function(){let V=t._Version();return[V[0],V[1],V[2]]}};var c=[],l="./this.program",u=(x,y)=>{throw y},d=document.currentScript.src,h="";function m(x){return t.locateFile?t.locateFile(x,h):h+x}var g,v;if(s){var p=o("node:fs");d.startsWith("file:")&&(h=o("node:path").dirname(o("node:url").fileURLToPath(d))+"/"),v=x=>{x=T(x)?new URL(x):x;var y=p.readFileSync(x);return y},g=async(x,y=!0)=>{x=T(x)?new URL(x):x;var I=p.readFileSync(x,y?void 0:"utf8");return I},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),u=(x,y)=>{throw process.exitCode=x,y}}else if(i||r){try{h=new URL(".",d).href}catch{}r&&(v=x=>{var y=new XMLHttpRequest;return y.open("GET",x,!1),y.responseType="arraybuffer",y.send(null),new Uint8Array(y.response)}),g=async x=>{if(T(x))return new Promise((I,F)=>{var G=new XMLHttpRequest;G.open("GET",x,!0),G.responseType="arraybuffer",G.onload=()=>{if(G.status==200||G.status==0&&G.response){I(G.response);return}F(G.status)},G.onerror=F,G.send(null)});var y=await fetch(x,{credentials:"same-origin"});if(y.ok)return y.arrayBuffer();throw new Error(y.status+" : "+y.url)}}var f=console.log.bind(console),w=console.error.bind(console),M,C=!1,T=x=>x.startsWith("file://"),E,S,N,O,_,b,L,P,U,k,z,Y,j=!1;function ye(){var x=Ko.buffer;N=new Int8Array(x),_=new Int16Array(x),O=new Uint8Array(x),b=new Uint16Array(x),L=new Int32Array(x),P=new Uint32Array(x),U=new Float32Array(x),k=new Float64Array(x),z=new BigInt64Array(x),Y=new BigUint64Array(x)}function ve(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)we(t.preRun.shift());H(dt)}function xe(){j=!0,Vr.K()}function $(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)ct(t.postRun.shift());H(lt)}function K(x){t.onAbort?.(x),x="Aborted("+x+")",w(x),C=!0,x+=". Build with -sASSERTIONS for more info.";var y=new WebAssembly.RuntimeError(x);throw S?.(y),y}var q;function ie(){return t.locateFile?m("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function ue(x){if(x==q&&M)return new Uint8Array(M);if(v)return v(x);throw"both async and sync fetching of the wasm failed"}async function he(x){if(!M)try{var y=await g(x);return new Uint8Array(y)}catch{}return ue(x)}async function _e(x,y){try{var I=await he(x),F=await WebAssembly.instantiate(I,y);return F}catch(G){w(`failed to asynchronously prepare wasm: ${G}`),K(G)}}async function se(x,y,I){if(!x&&!T(y)&&!s)try{var F=fetch(y,{credentials:"same-origin"}),G=await WebAssembly.instantiateStreaming(F,I);return G}catch(ee){w(`wasm streaming compile failed: ${ee}`),w("falling back to ArrayBuffer instantiation")}return _e(y,I)}function fe(){var x={a:Qm};return x}async function Ee(){function x(ee,re){return Vr=ee.exports,Vr=eg(Vr),Km(Vr),ye(),Vr}function y(ee){return x(ee.instance)}var I=fe();if(t.instantiateWasm)return new Promise((ee,re)=>{t.instantiateWasm(I,(te,me)=>{ee(x(te,me))})});q??(q=ie());var F=await se(M,q,I),G=y(F);return G}class Le{constructor(y){Xd(this,"name","ExitStatus");this.message=`Program terminated with exit(${y})`,this.status=y}}var H=x=>{for(;x.length>0;)x.shift()(t)},lt=[],ct=x=>lt.push(x),dt=[],we=x=>dt.push(x);function Ge(x,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":return N[x>>>0];case"i8":return N[x>>>0];case"i16":return _[x>>>1>>>0];case"i32":return L[x>>>2>>>0];case"i64":return z[x>>>3>>>0];case"float":return U[x>>>2>>>0];case"double":return k[x>>>3>>>0];case"*":return P[x>>>2>>>0];default:K(`invalid type for getValue: ${y}`)}}var Ie=!0;function R(x,y,I="i8"){switch(I.endsWith("*")&&(I="*"),I){case"i1":N[x>>>0]=y;break;case"i8":N[x>>>0]=y;break;case"i16":_[x>>>1>>>0]=y;break;case"i32":L[x>>>2>>>0]=y;break;case"i64":z[x>>>3>>>0]=BigInt(y);break;case"float":U[x>>>2>>>0]=y;break;case"double":k[x>>>3>>>0]=y;break;case"*":P[x>>>2>>>0]=y;break;default:K(`invalid type for setValue: ${I}`)}}class A{constructor(y){this.excPtr=y,this.ptr=y-24}set_type(y){P[this.ptr+4>>>2>>>0]=y}get_type(){return P[this.ptr+4>>>2>>>0]}set_destructor(y){P[this.ptr+8>>>2>>>0]=y}get_destructor(){return P[this.ptr+8>>>2>>>0]}set_caught(y){y=y?1:0,N[this.ptr+12>>>0]=y}get_caught(){return N[this.ptr+12>>>0]!=0}set_rethrown(y){y=y?1:0,N[this.ptr+13>>>0]=y}get_rethrown(){return N[this.ptr+13>>>0]!=0}init(y,I){this.set_adjusted_ptr(0),this.set_type(y),this.set_destructor(I)}set_adjusted_ptr(y){P[this.ptr+16>>>2>>>0]=y}get_adjusted_ptr(){return P[this.ptr+16>>>2>>>0]}}var J=0,le=0;function be(x,y,I){x>>>=0,y>>>=0,I>>>=0;var F=new A(x);throw F.init(y,I),J=x,le++,J}var ge=()=>K(""),Ne={},ke=x=>{for(;x.length;){var y=x.pop(),I=x.pop();I(y)}};function Be(x){return this.fromWireType(P[x>>>2>>>0])}var st={},Ae={},He={},ot=class extends Error{constructor(y){super(y),this.name="InternalError"}},$e=x=>{throw new ot(x)},Ue=(x,y,I)=>{x.forEach(te=>He[te]=y);function F(te){var me=I(te);me.length!==x.length&&$e("Mismatched type converter count");for(var Te=0;Te<x.length;++Te)ce(x[Te],me[Te])}var G=new Array(y.length),ee=[],re=0;for(let[te,me]of y.entries())Ae.hasOwnProperty(me)?G[te]=Ae[me]:(ee.push(me),st.hasOwnProperty(me)||(st[me]=[]),st[me].push(()=>{G[te]=Ae[me],++re,re===ee.length&&F(G)}));ee.length===0&&F(G)},pt=function(x){x>>>=0;var y=Ne[x];delete Ne[x];var I=y.rawConstructor,F=y.rawDestructor,G=y.fields,ee=G.map(re=>re.getterReturnType).concat(G.map(re=>re.setterArgumentType));Ue([x],ee,re=>{var te={};for(var[me,Te]of G.entries()){let Re=re[me],De=Te.getter,je=Te.getterContext,Ze=re[me+G.length],et=Te.setter,at=Te.setterContext;te[Te.fieldName]={read:mt=>Re.fromWireType(De(je,mt)),write:(mt,_t)=>{var Ht=[];et(at,mt,Ze.toWireType(Ht,_t)),ke(Ht)},optional:Re.optional}}return[{name:y.name,fromWireType:Re=>{var De={};for(var je in te)De[je]=te[je].read(Re);return F(Re),De},toWireType:(Re,De)=>{for(var je in te)if(!(je in De)&&!te[je].optional)throw new TypeError(`Missing field: "${je}"`);var Ze=I();for(je in te)te[je].write(Ze,De[je]);return Re!==null&&Re.push(F,Ze),Ze},readValueFromPointer:Be,destructorFunction:F}]})},We=x=>{x>>>=0;for(var y="";;){var I=O[x++>>>0];if(!I)return y;y+=String.fromCharCode(I)}},At=class extends Error{constructor(y){super(y),this.name="BindingError"}},W=x=>{throw new At(x)};function Xe(x,y,I={}){var F=y.name;if(x||W(`type "${F}" must have a positive integer typeid pointer`),Ae.hasOwnProperty(x)){if(I.ignoreDuplicateRegistrations)return;W(`Cannot register type '${F}' twice`)}if(Ae[x]=y,delete He[x],st.hasOwnProperty(x)){var G=st[x];delete st[x],G.forEach(ee=>ee())}}function ce(x,y,I={}){return Xe(x,y,I)}var Se=(x,y,I)=>{switch(y){case 1:return I?F=>N[F>>>0]:F=>O[F>>>0];case 2:return I?F=>_[F>>>1>>>0]:F=>b[F>>>1>>>0];case 4:return I?F=>L[F>>>2>>>0]:F=>P[F>>>2>>>0];case 8:return I?F=>z[F>>>3>>>0]:F=>Y[F>>>3>>>0];default:throw new TypeError(`invalid integer width (${y}): ${x}`)}},oe=function(x,y,I,F,G){x>>>=0,y>>>=0,I>>>=0,y=We(y);let ee=F===0n,re=te=>te;if(ee){let te=I*8;re=me=>BigInt.asUintN(te,me),G=re(G)}ce(x,{name:y,fromWireType:re,toWireType:(te,me)=>(typeof me=="number"&&(me=BigInt(me)),me),readValueFromPointer:Se(y,I,!ee),destructorFunction:null})};function Me(x,y,I,F){x>>>=0,y>>>=0,y=We(y),ce(x,{name:y,fromWireType:function(G){return!!G},toWireType:function(G,ee){return ee?I:F},readValueFromPointer:function(G){return this.fromWireType(O[G>>>0])},destructorFunction:null})}var Oe=x=>({count:x.count,deleteScheduled:x.deleteScheduled,preservePointerOnDelete:x.preservePointerOnDelete,ptr:x.ptr,ptrType:x.ptrType,smartPtr:x.smartPtr,smartPtrType:x.smartPtrType}),it=x=>{function y(I){return I.$$.ptrType.registeredClass.name}W(y(x)+" instance already deleted")},xt=!1,Ke=x=>{},Lt=x=>{x.smartPtr?x.smartPtrType.rawDestructor(x.smartPtr):x.ptrType.registeredClass.rawDestructor(x.ptr)},Bt=x=>{x.count.value-=1;var y=x.count.value===0;y&&Lt(x)},ln=x=>globalThis.FinalizationRegistry?(xt=new FinalizationRegistry(y=>{Bt(y.$$)}),ln=y=>{var I=y.$$,F=!!I.smartPtr;if(F){var G={$$:I};xt.register(y,G,y)}return y},Ke=y=>xt.unregister(y),ln(x)):(ln=y=>y,x),ui=[],Cn=()=>{for(;ui.length;){var x=ui.pop();x.$$.deleteScheduled=!1,x.delete()}},_i,bi=()=>{let x=Mi.prototype;Object.assign(x,{isAliasOf(I){if(!(this instanceof Mi)||!(I instanceof Mi))return!1;var F=this.$$.ptrType.registeredClass,G=this.$$.ptr;I.$$=I.$$;for(var ee=I.$$.ptrType.registeredClass,re=I.$$.ptr;F.baseClass;)G=F.upcast(G),F=F.baseClass;for(;ee.baseClass;)re=ee.upcast(re),ee=ee.baseClass;return F===ee&&G===re},clone(){if(this.$$.ptr||it(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var I=ln(Object.create(Object.getPrototypeOf(this),{$$:{value:Oe(this.$$)}}));return I.$$.count.value+=1,I.$$.deleteScheduled=!1,I},delete(){this.$$.ptr||it(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&W("Object already scheduled for deletion"),Ke(this),Bt(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||it(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&W("Object already scheduled for deletion"),ui.push(this),ui.length===1&&_i&&_i(Cn),this.$$.deleteScheduled=!0,this}});let y=Symbol.dispose;y&&(x[y]=x.delete)};function Mi(){}var wi=(x,y)=>Object.defineProperty(y,"name",{value:x}),on={},Rn=(x,y,I)=>{if(x[y].overloadTable===void 0){var F=x[y];x[y]=function(...G){return x[y].overloadTable.hasOwnProperty(G.length)||W(`Function '${I}' called with an invalid number of arguments (${G.length}) - expects one of (${x[y].overloadTable})!`),x[y].overloadTable[G.length].apply(this,G)},x[y].overloadTable=[],x[y].overloadTable[F.argCount]=F}},$n=(x,y,I)=>{t.hasOwnProperty(x)?((I===void 0||t[x].overloadTable!==void 0&&t[x].overloadTable[I]!==void 0)&&W(`Cannot register public name '${x}' twice`),Rn(t,x,x),t[x].overloadTable.hasOwnProperty(I)&&W(`Cannot register multiple overloads of a function with the same number of arguments (${I})!`),t[x].overloadTable[I]=y):(t[x]=y,t[x].argCount=I)},kr=48,xs=57,Fl=x=>{x=x.replace(/[^a-zA-Z0-9_]/g,"$");var y=x.charCodeAt(0);return y>=kr&&y<=xs?`_${x}`:x};function kl(x,y,I,F,G,ee,re,te){this.name=x,this.constructor=y,this.instancePrototype=I,this.rawDestructor=F,this.baseClass=G,this.getActualType=ee,this.upcast=re,this.downcast=te,this.pureVirtualFunctions=[]}var D=(x,y,I)=>{for(;y!==I;)y.upcast||W(`Expected null or instance of ${I.name}, got an instance of ${y.name}`),x=y.upcast(x),y=y.baseClass;return x},Q=x=>{if(x===null)return"null";var y=typeof x;return y==="object"||y==="array"||y==="function"?x.toString():""+x};function ae(x,y){if(y===null)return this.isReference&&W(`null is not a valid ${this.name}`),0;y.$$||W(`Cannot pass "${Q(y)}" as a ${this.name}`),y.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`);var I=y.$$.ptrType.registeredClass,F=D(y.$$.ptr,I,this.registeredClass);return F}function de(x,y){var I;if(y===null)return this.isReference&&W(`null is not a valid ${this.name}`),this.isSmartPointer?(I=this.rawConstructor(),x!==null&&x.push(this.rawDestructor,I),I):0;(!y||!y.$$)&&W(`Cannot pass "${Q(y)}" as a ${this.name}`),y.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&y.$$.ptrType.isConst&&W(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);var F=y.$$.ptrType.registeredClass;if(I=D(y.$$.ptr,F,this.registeredClass),this.isSmartPointer)switch(y.$$.smartPtr===void 0&&W("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:y.$$.smartPtrType===this?I=y.$$.smartPtr:W(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:I=y.$$.smartPtr;break;case 2:if(y.$$.smartPtrType===this)I=y.$$.smartPtr;else{var G=y.clone();I=this.rawShare(I,dn.toHandle(()=>G.delete())),x!==null&&x.push(this.rawDestructor,I)}break;default:W("Unsupported sharing policy")}return I}function ne(x,y){if(y===null)return this.isReference&&W(`null is not a valid ${this.name}`),0;y.$$||W(`Cannot pass "${Q(y)}" as a ${this.name}`),y.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`),y.$$.ptrType.isConst&&W(`Cannot convert argument of type ${y.$$.ptrType.name} to parameter type ${this.name}`);var I=y.$$.ptrType.registeredClass,F=D(y.$$.ptr,I,this.registeredClass);return F}var Fe=(x,y,I)=>{if(y===I)return x;if(I.baseClass===void 0)return null;var F=Fe(x,y,I.baseClass);return F===null?null:I.downcast(F)},Ye={},Qe=(x,y)=>{for(y===void 0&&W("ptr should not be undefined");x.baseClass;)y=x.upcast(y),x=x.baseClass;return y},tt=(x,y)=>(y=Qe(x,y),Ye[y]),ft=(x,y)=>{(!y.ptrType||!y.ptr)&&$e("makeClassHandle requires ptr and ptrType");var I=!!y.smartPtrType,F=!!y.smartPtr;return I!==F&&$e("Both smartPtrType and smartPtr must be specified"),y.count={value:1},ln(Object.create(x,{$$:{value:y,writable:!0}}))};function gt(x){var y=this.getPointee(x);if(!y)return this.destructor(x),null;var I=tt(this.registeredClass,y);if(I!==void 0){if(I.$$.count.value===0)return I.$$.ptr=y,I.$$.smartPtr=x,I.clone();var F=I.clone();return this.destructor(x),F}function G(){return this.isSmartPointer?ft(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:y,smartPtrType:this,smartPtr:x}):ft(this.registeredClass.instancePrototype,{ptrType:this,ptr:x})}var ee=this.registeredClass.getActualType(y),re=on[ee];if(!re)return G.call(this);var te;this.isConst?te=re.constPointerType:te=re.pointerType;var me=Fe(y,this.registeredClass,te.registeredClass);return me===null?G.call(this):this.isSmartPointer?ft(te.registeredClass.instancePrototype,{ptrType:te,ptr:me,smartPtrType:this,smartPtr:x}):ft(te.registeredClass.instancePrototype,{ptrType:te,ptr:me})}var rt=()=>{Object.assign(Nt.prototype,{getPointee(x){return this.rawGetPointee&&(x=this.rawGetPointee(x)),x},destructor(x){this.rawDestructor?.(x)},readValueFromPointer:Be,fromWireType:gt})};function Nt(x,y,I,F,G,ee,re,te,me,Te,Re){this.name=x,this.registeredClass=y,this.isReference=I,this.isConst=F,this.isSmartPointer=G,this.pointeeType=ee,this.sharingPolicy=re,this.rawGetPointee=te,this.rawConstructor=me,this.rawShare=Te,this.rawDestructor=Re,!G&&y.baseClass===void 0?F?(this.toWireType=ae,this.destructorFunction=null):(this.toWireType=ne,this.destructorFunction=null):this.toWireType=de}var Xt=(x,y,I)=>{t.hasOwnProperty(x)||$e("Replacing nonexistent public symbol"),t[x].overloadTable!==void 0&&I!==void 0?t[x].overloadTable[I]=y:(t[x]=y,t[x].argCount=I)},Yt=x=>fo.get(x),Gn=(x,y,I=[],F=!1)=>{var G=Yt(y),ee=G(...I);function re(te){return x[0]=="p"?te>>>0:te}return re(ee)},kt=(x,y,I=!1)=>(...F)=>Gn(x,y,F,I),Je=(x,y,I=!1)=>{x=We(x);function F(){if(x.includes("p"))return kt(x,y,I);var ee=Yt(y);return ee}var G=F();return typeof G!="function"&&W(`unknown function pointer with signature ${x}: ${y}`),G};class vn extends Error{}var Ft=x=>{var y=Wd(x),I=We(y);return Xi(y),I},kn=(x,y)=>{var I=[],F={};function G(ee){if(!F[ee]&&!Ae[ee]){if(He[ee]){He[ee].forEach(G);return}I.push(ee),F[ee]=!0}}throw y.forEach(G),new vn(`${x}: `+I.map(Ft).join([", "]))};function ur(x,y,I,F,G,ee,re,te,me,Te,Re,De,je){x>>>=0,y>>>=0,I>>>=0,F>>>=0,G>>>=0,ee>>>=0,re>>>=0,te>>>=0,me>>>=0,Te>>>=0,Re>>>=0,De>>>=0,je>>>=0,Re=We(Re),ee=Je(G,ee),te&&(te=Je(re,te)),Te&&(Te=Je(me,Te)),je=Je(De,je);var Ze=Fl(Re);$n(Ze,function(){kn(`Cannot construct ${Re} due to unbound types`,[F])}),Ue([x,y,I],F?[F]:[],et=>{var Ln;et=et[0];var at,mt;F?(at=et.registeredClass,mt=at.instancePrototype):mt=Mi.prototype;var _t=wi(Re,function(...Jn){if(Object.getPrototypeOf(this)!==Ht)throw new At(`Use 'new' to construct ${Re}`);if(Gt.constructor_body===void 0)throw new At(`${Re} has no accessible constructor`);var ti=Gt.constructor_body[Jn.length];if(ti===void 0)throw new At(`Tried to invoke ctor of ${Re} with invalid number of parameters (${Jn.length}) - expected (${Object.keys(Gt.constructor_body).toString()}) parameters instead!`);return ti.apply(this,Jn)}),Ht=Object.create(mt,{constructor:{value:_t}});_t.prototype=Ht;var Gt=new kl(Re,_t,Ht,je,at,ee,te,Te);Gt.baseClass&&((Ln=Gt.baseClass).__derivedClasses??(Ln.__derivedClasses=[]),Gt.baseClass.__derivedClasses.push(Gt));var Sn=new Nt(Re,Gt,!0,!1,!1),xn=new Nt(Re+"*",Gt,!1,!1,!1),In=new Nt(Re+" const*",Gt,!1,!0,!1);return on[x]={pointerType:xn,constPointerType:In},Xt(Ze,_t),[Sn,xn,In]})}var Pn=(x,y)=>{for(var I=[],F=0;F<x;F++)I.push(P[y+F*4>>>2>>>0]);return I};function ho(x){for(var y=1;y<x.length;++y)if(x[y]!==null&&x[y].destructorFunction===void 0)return!0;return!1}var rn={ftfn:function(y,I,F,G,ee,re,te,me){return function(Te){var Re=me(null,Te),De=F(G,Re),je=re(De);return je}},ftf:function(y,I,F,G,ee,re,te){return function(){var me=F(G),Te=re(me);return Te}},tffn:function(y,I,F,G,ee,re,te){return function(){var me=te(null,this);F(G,me)}},ttfn:function(y,I,F,G,ee,re,te){return function(){var me=te(null,this),Te=F(G,me),Re=re(Te);return Re}},ttfnn:function(y,I,F,G,ee,re,te,me){return function(Te){var Re=te(null,this),De=me(null,Te),je=F(G,Re,De),Ze=re(je);return Ze}},ttfnntnnn:function(y,I,F,G,ee,re,te,me,Te,Re,De,je,Ze){return function(et,at,mt,_t,Ht){var Gt=te(null,this),Sn=me(null,et),xn=Te(null,at),In=Re(null,mt),Ln=De(null,_t),Jn=je(null,Ht),ti=F(G,Gt,Sn,xn,In,Ln,Jn);Ze(xn);var V=re(ti);return V}},tffnt:function(y,I,F,G,ee,re,te,me,Te){return function(Re){var De=te(null,this),je=me(null,Re);F(G,De,je),Te(je)}},tffnnt:function(y,I,F,G,ee,re,te,me,Te,Re){return function(De,je){var Ze=te(null,this),et=me(null,De),at=Te(null,je);F(G,Ze,et,at),Re(at)}},ttfnnt:function(y,I,F,G,ee,re,te,me,Te,Re){return function(De,je){var Ze=te(null,this),et=me(null,De),at=Te(null,je),mt=F(G,Ze,et,at);Re(at);var _t=re(mt);return _t}},tffnn:function(y,I,F,G,ee,re,te,me){return function(Te){var Re=te(null,this),De=me(null,Te);F(G,Re,De)}},tffnnn:function(y,I,F,G,ee,re,te,me,Te){return function(Re,De){var je=te(null,this),Ze=me(null,Re),et=Te(null,De);F(G,je,Ze,et)}},ttfnnn:function(y,I,F,G,ee,re,te,me,Te){return function(Re,De){var je=te(null,this),Ze=me(null,Re),et=Te(null,De),at=F(G,je,Ze,et),mt=re(at);return mt}},ttfnt:function(y,I,F,G,ee,re,te,me,Te){return function(Re){var De=te(null,this),je=me(null,Re),Ze=F(G,De,je);Te(je);var et=re(Ze);return et}},ttfnnnnt:function(y,I,F,G,ee,re,te,me,Te,Re,De,je){return function(Ze,et,at,mt){var _t=te(null,this),Ht=me(null,Ze),Gt=Te(null,et),Sn=Re(null,at),xn=De(null,mt),In=F(G,_t,Ht,Gt,Sn,xn);je(xn);var Ln=re(In);return Ln}},ftfnn:function(y,I,F,G,ee,re,te,me,Te){return function(Re,De){var je=me(null,Re),Ze=Te(null,De),et=F(G,je,Ze),at=re(et);return at}},ftftn:function(y,I,F,G,ee,re,te,me,Te,Re){return function(De,je){var Ze=me(null,De),et=Te(null,je),at=F(G,Ze,et);Re(Ze);var mt=re(at);return mt}},ftfnt:function(y,I,F,G,ee,re,te,me,Te,Re){return function(De,je){var Ze=me(null,De),et=Te(null,je),at=F(G,Ze,et);Re(et);var mt=re(at);return mt}},fffnn:function(y,I,F,G,ee,re,te,me,Te){return function(Re,De){var je=me(null,Re),Ze=Te(null,De);F(G,je,Ze)}},ttfntn:function(y,I,F,G,ee,re,te,me,Te,Re){return function(De,je){var Ze=te(null,this),et=me(null,De),at=Te(null,je),mt=F(G,Ze,et,at);Re(et);var _t=re(mt);return _t}},ttfnnnn:function(y,I,F,G,ee,re,te,me,Te,Re){return function(De,je,Ze){var et=te(null,this),at=me(null,De),mt=Te(null,je),_t=Re(null,Ze),Ht=F(G,et,at,mt,_t),Gt=re(Ht);return Gt}},ttfntt:function(y,I,F,G,ee,re,te,me,Te,Re,De){return function(je,Ze){var et=te(null,this),at=me(null,je),mt=Te(null,Ze),_t=F(G,et,at,mt);Re(at),De(mt);var Ht=re(_t);return Ht}},ftfnnntn:function(y,I,F,G,ee,re,te,me,Te,Re,De,je,Ze){return function(et,at,mt,_t,Ht){var Gt=me(null,et),Sn=Te(null,at),xn=Re(null,mt),In=De(null,_t),Ln=je(null,Ht),Jn=F(G,Gt,Sn,xn,In,Ln);Ze(In);var ti=re(Jn);return ti}},ftfnnnnt:function(y,I,F,G,ee,re,te,me,Te,Re,De,je,Ze){return function(et,at,mt,_t,Ht){var Gt=me(null,et),Sn=Te(null,at),xn=Re(null,mt),In=De(null,_t),Ln=je(null,Ht),Jn=F(G,Gt,Sn,xn,In,Ln);Ze(Ln);var ti=re(Jn);return ti}},ftfnnnn:function(y,I,F,G,ee,re,te,me,Te,Re,De){return function(je,Ze,et,at){var mt=me(null,je),_t=Te(null,Ze),Ht=Re(null,et),Gt=De(null,at),Sn=F(G,mt,_t,Ht,Gt),xn=re(Sn);return xn}},ftfntn:function(y,I,F,G,ee,re,te,me,Te,Re,De){return function(je,Ze,et){var at=me(null,je),mt=Te(null,Ze),_t=Re(null,et),Ht=F(G,at,mt,_t);De(mt);var Gt=re(Ht);return Gt}},ftfntnnn:function(y,I,F,G,ee,re,te,me,Te,Re,De,je,Ze){return function(et,at,mt,_t,Ht){var Gt=me(null,et),Sn=Te(null,at),xn=Re(null,mt),In=De(null,_t),Ln=je(null,Ht),Jn=F(G,Gt,Sn,xn,In,Ln);Ze(Sn);var ti=re(Jn);return ti}},fff:function(y,I,F,G,ee,re,te){return function(){F(G)}}};function Ni(x,y,I,F){let G=[y?"t":"f",I?"t":"f",F?"t":"f"];for(let ee=y?1:2;ee<x.length;++ee){let re=x[ee],te="";re.destructorFunction===void 0?te="u":re.destructorFunction===null?te="n":te="t",G.push(te)}return G.join("")}function Or(x,y,I,F,G,ee){var re=y.length;re<2&&W("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var te=y[1]!==null&&I!==null,me=ho(y),Te=!y[0].isVoid,Re=y[0],De=y[1],je=[x,W,F,G,ke,Re.fromWireType.bind(Re),De?.toWireType.bind(De)],Ze=2;Ze<re;++Ze){var et=y[Ze];je.push(et.toWireType.bind(et))}if(!me)for(var Ze=te?1:2;Ze<y.length;++Ze)y[Ze].destructorFunction!==null&&je.push(y[Ze].destructorFunction);var at=Ni(y,te,Te,ee),mt=rn[at](...je);return wi(x,mt)}var Zn=function(x,y,I,F,G,ee){x>>>=0,I>>>=0,F>>>=0,G>>>=0,ee>>>=0;var re=Pn(y,I);G=Je(F,G),Ue([],[x],te=>{te=te[0];var me=`constructor ${te.name}`;if(te.registeredClass.constructor_body===void 0&&(te.registeredClass.constructor_body=[]),te.registeredClass.constructor_body[y-1]!==void 0)throw new At(`Cannot register multiple constructors with identical number of parameters (${y-1}) for class '${te.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return te.registeredClass.constructor_body[y-1]=()=>{kn(`Cannot construct ${te.name} due to unbound types`,re)},Ue([],re,Te=>(Te.splice(1,0,null),te.registeredClass.constructor_body[y-1]=Or(me,Te,null,G,ee),[])),[]})},ys=x=>{x=x.trim();let y=x.indexOf("(");return y===-1?x:x.slice(0,y)},Ol=function(x,y,I,F,G,ee,re,te,me,Te){x>>>=0,y>>>=0,F>>>=0,G>>>=0,ee>>>=0,re>>>=0;var Re=Pn(I,F);y=We(y),y=ys(y),ee=Je(G,ee,me),Ue([],[x],De=>{De=De[0];var je=`${De.name}.${y}`;y.startsWith("@@")&&(y=Symbol[y.substring(2)]),te&&De.registeredClass.pureVirtualFunctions.push(y);function Ze(){kn(`Cannot call ${je} due to unbound types`,Re)}var et=De.registeredClass.instancePrototype,at=et[y];return at===void 0||at.overloadTable===void 0&&at.className!==De.name&&at.argCount===I-2?(Ze.argCount=I-2,Ze.className=De.name,et[y]=Ze):(Rn(et,y,je),et[y].overloadTable[I-2]=Ze),Ue([],Re,mt=>{var _t=Or(je,mt,De,ee,re,me);return et[y].overloadTable===void 0?(_t.argCount=I-2,et[y]=_t):et[y].overloadTable[I-2]=_t,[]}),[]})},Jo=function(x,y,I){x>>>=0,y>>>=0,x=We(x),Ue([],[y],F=>(F=F[0],t[x]=F.fromWireType(I),[]))},Dd=[],Br=[0,1,,1,null,1,!0,1,!1,1];function Bl(x){x>>>=0,x>9&&--Br[x+1]===0&&(Br[x]=void 0,Dd.push(x))}var dn={toValue:x=>(x||W(`Cannot use deleted val. handle = ${x}`),Br[x]),toHandle:x=>{switch(x){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let y=Dd.pop()||Br.length;return Br[y]=x,Br[y+1]=1,y}}}},Nd={name:"emscripten::val",fromWireType:x=>{var y=dn.toValue(x);return Bl(x),y},toWireType:(x,y)=>dn.toHandle(y),readValueFromPointer:Be,destructorFunction:null};function Kp(x){return x>>>=0,ce(x,Nd)}var zl=(x,y,I)=>{switch(y){case 1:return I?function(F){return this.fromWireType(N[F>>>0])}:function(F){return this.fromWireType(O[F>>>0])};case 2:return I?function(F){return this.fromWireType(_[F>>>1>>>0])}:function(F){return this.fromWireType(b[F>>>1>>>0])};case 4:return I?function(F){return this.fromWireType(L[F>>>2>>>0])}:function(F){return this.fromWireType(P[F>>>2>>>0])};default:throw new TypeError(`invalid integer width (${y}): ${x}`)}};function Qp(x){return x===0?"object":x===1?"number":"string"}function em(x,y,I,F,G){x>>>=0,y>>>=0,I>>>=0,y=We(y);let ee=Qp(G);switch(ee){case"object":{let Te=function(){};Te.values={},ce(x,{name:y,constructor:Te,valueType:ee,fromWireType:function(Re){return this.constructor.values[Re]},toWireType:(Re,De)=>De.value,readValueFromPointer:zl(y,I,F),destructorFunction:null}),$n(y,Te);break}case"number":{var re={};ce(x,{name:y,keysMap:re,valueType:ee,fromWireType:Te=>Te,toWireType:(Te,Re)=>Re,readValueFromPointer:zl(y,I,F),destructorFunction:null}),$n(y,re),delete t[y].argCount;break}case"string":{var te={},me={},re={};ce(x,{name:y,valuesMap:te,reverseMap:me,keysMap:re,valueType:ee,fromWireType:function(Re){return this.reverseMap[Re]},toWireType:function(Re,De){return this.valuesMap[De]},readValueFromPointer:zl(y,I,F),destructorFunction:null}),$n(y,re),delete t[y].argCount;break}}}var Ud=(x,y)=>{var I=Ae[x];return I===void 0&&W(`${y} has unknown type ${Ft(x)}`),I};function tm(x,y,I){x>>>=0,y>>>=0;var F=Ud(x,"enum");switch(y=We(y),F.valueType){case"object":{var G=F.constructor,ee=Object.create(F.constructor.prototype,{value:{value:I},constructor:{value:wi(`${F.name}_${y}`,function(){})}});G.values[I]=ee,G[y]=ee;break}case"number":{F.keysMap[y]=I;break}case"string":{F.valuesMap[y]=I,F.reverseMap[I]=y,F.keysMap[y]=y;break}}}var nm=(x,y)=>{switch(y){case 4:return function(I){return this.fromWireType(U[I>>>2>>>0])};case 8:return function(I){return this.fromWireType(k[I>>>3>>>0])};default:throw new TypeError(`invalid float width (${y}): ${x}`)}},im=function(x,y,I){x>>>=0,y>>>=0,I>>>=0,y=We(y),ce(x,{name:y,fromWireType:F=>F,toWireType:(F,G)=>G,readValueFromPointer:nm(y,I),destructorFunction:null})};function rm(x,y,I,F,G,ee,re,te){x>>>=0,I>>>=0,F>>>=0,G>>>=0,ee>>>=0;var me=Pn(y,I);x=We(x),x=ys(x),G=Je(F,G,re),$n(x,function(){kn(`Cannot call ${x} due to unbound types`,me)},y-1),Ue([],me,Te=>{var Re=[Te[0],null].concat(Te.slice(1));return Xt(x,Or(x,Re,null,G,ee,re),y-1),[]})}var sm=function(x,y,I,F,G){x>>>=0,y>>>=0,I>>>=0,y=We(y);let ee=F===0,re=me=>me;if(ee){var te=32-8*I;re=me=>me<<te>>>te,G=re(G)}ce(x,{name:y,fromWireType:re,toWireType:(me,Te)=>Te,readValueFromPointer:Se(y,I,F!==0),destructorFunction:null})},om=(x,y,I)=>{let F=(G,ee)=>{let re=0;return{next(){if(re>=G)return{done:!0};let te=re;return re++,{value:ee(te),done:!1}},[Symbol.iterator](){return this}}};x[Symbol.iterator]||(x[Symbol.iterator]=function(){let G=this[y]();return F(G,ee=>this[I](ee))})},am=function(x,y,I,F){x>>>=0,y>>>=0,I>>>=0,F>>>=0,I=We(I),F=We(F),Ue([],[x,y],G=>{let ee=G[0];return om(ee.registeredClass.instancePrototype,I,F),[]})};function lm(x,y,I){x>>>=0,I>>>=0;var F=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],G=F[y];function ee(re){var te=P[re>>>2>>>0],me=P[re+4>>>2>>>0];return new G(N.buffer,me,te)}I=We(I),ce(x,{name:I,fromWireType:ee,readValueFromPointer:ee},{ignoreDuplicateRegistrations:!0})}var cm=Object.assign({optional:!0},Nd);function um(x,y){x>>>=0,y>>>=0,ce(x,cm)}var dm=(x,y,I,F)=>{if(I>>>=0,!(F>0))return 0;for(var G=I,ee=I+F-1,re=0;re<x.length;++re){var te=x.codePointAt(re);if(te<=127){if(I>=ee)break;y[I++>>>0]=te}else if(te<=2047){if(I+1>=ee)break;y[I++>>>0]=192|te>>6,y[I++>>>0]=128|te&63}else if(te<=65535){if(I+2>=ee)break;y[I++>>>0]=224|te>>12,y[I++>>>0]=128|te>>6&63,y[I++>>>0]=128|te&63}else{if(I+3>=ee)break;y[I++>>>0]=240|te>>18,y[I++>>>0]=128|te>>12&63,y[I++>>>0]=128|te>>6&63,y[I++>>>0]=128|te&63,re++}}return y[I>>>0]=0,I-G},hm=(x,y,I)=>dm(x,O,y,I),fm=x=>{for(var y=0,I=0;I<x.length;++I){var F=x.charCodeAt(I);F<=127?y++:F<=2047?y+=2:F>=55296&&F<=57343?(y+=4,++I):y+=3}return y},Fd=globalThis.TextDecoder&&new TextDecoder,kd=(x,y,I,F)=>{var G=y+I;if(F)return G;for(;x[y]&&!(y>=G);)++y;return y},pm=(x,y=0,I,F)=>{y>>>=0;var G=kd(x,y,I,F);if(G-y>16&&x.buffer&&Fd)return Fd.decode(x.subarray(y,G));for(var ee="";y<G;){var re=x[y++];if(!(re&128)){ee+=String.fromCharCode(re);continue}var te=x[y++]&63;if((re&224)==192){ee+=String.fromCharCode((re&31)<<6|te);continue}var me=x[y++]&63;if((re&240)==224?re=(re&15)<<12|te<<6|me:re=(re&7)<<18|te<<12|me<<6|x[y++]&63,re<65536)ee+=String.fromCharCode(re);else{var Te=re-65536;ee+=String.fromCharCode(55296|Te>>10,56320|Te&1023)}}return ee},mm=(x,y,I)=>(x>>>=0,x?pm(O,x,y,I):"");function gm(x,y){x>>>=0,y>>>=0,y=We(y);var I=!0;ce(x,{name:y,fromWireType(F){var G=P[F>>>2>>>0],ee=F+4,re;if(I)re=mm(ee,G,!0);else{re="";for(var te=0;te<G;++te)re+=String.fromCharCode(O[ee+te>>>0])}return Xi(F),re},toWireType(F,G){G instanceof ArrayBuffer&&(G=new Uint8Array(G));var ee,re=typeof G=="string";re||ArrayBuffer.isView(G)&&G.BYTES_PER_ELEMENT==1||W("Cannot pass non-string to std::string"),I&&re?ee=fm(G):ee=G.length;var te=Wl(4+ee+1),me=te+4;if(P[te>>>2>>>0]=ee,re)if(I)hm(G,me,ee+1);else for(var Te=0;Te<ee;++Te){var Re=G.charCodeAt(Te);Re>255&&(Xi(te),W("String has UTF-16 code units that do not fit in 8 bits")),O[me+Te>>>0]=Re}else O.set(G,me>>>0);return F!==null&&F.push(Xi,te),te},readValueFromPointer:Be,destructorFunction(F){Xi(F)}})}var Od=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,vm=(x,y,I)=>{var F=x>>>1,G=kd(b,F,y/2,I);if(G-F>16&&Od)return Od.decode(b.subarray(F>>>0,G>>>0));for(var ee="",re=F;re<G;++re){var te=b[re>>>0];ee+=String.fromCharCode(te)}return ee},xm=(x,y,I)=>{if(I??(I=2147483647),I<2)return 0;I-=2;for(var F=y,G=I<x.length*2?I/2:x.length,ee=0;ee<G;++ee){var re=x.charCodeAt(ee);_[y>>>1>>>0]=re,y+=2}return _[y>>>1>>>0]=0,y-F},ym=x=>x.length*2,_m=(x,y,I)=>{for(var F="",G=x>>>2,ee=0;!(ee>=y/4);ee++){var re=P[G+ee>>>0];if(!re&&!I)break;F+=String.fromCodePoint(re)}return F},bm=(x,y,I)=>{if(y>>>=0,I??(I=2147483647),I<4)return 0;for(var F=y,G=F+I-4,ee=0;ee<x.length;++ee){var re=x.codePointAt(ee);if(re>65535&&ee++,L[y>>>2>>>0]=re,y+=4,y+4>G)break}return L[y>>>2>>>0]=0,y-F},Mm=x=>{for(var y=0,I=0;I<x.length;++I){var F=x.codePointAt(I);F>65535&&I++,y+=4}return y};function wm(x,y,I){x>>>=0,y>>>=0,I>>>=0,I=We(I);var F,G,ee;y===2?(F=vm,G=xm,ee=ym):(F=_m,G=bm,ee=Mm),ce(x,{name:I,fromWireType:re=>{var te=P[re>>>2>>>0],me=F(re+4,te*y,!0);return Xi(re),me},toWireType:(re,te)=>{typeof te!="string"&&W(`Cannot pass non-string to C++ string type ${I}`);var me=ee(te),Te=Wl(4+me+y);return P[Te>>>2>>>0]=me/y,G(te,Te+4,me+y),re!==null&&re.push(Xi,Te),Te},readValueFromPointer:Be,destructorFunction(re){Xi(re)}})}function Sm(x,y,I,F,G,ee){x>>>=0,y>>>=0,I>>>=0,F>>>=0,G>>>=0,ee>>>=0,Ne[x]={name:We(y),rawConstructor:Je(I,F),rawDestructor:Je(G,ee),fields:[]}}function Em(x,y,I,F,G,ee,re,te,me,Te){x>>>=0,y>>>=0,I>>>=0,F>>>=0,G>>>=0,ee>>>=0,re>>>=0,te>>>=0,me>>>=0,Te>>>=0,Ne[x].fields.push({fieldName:We(y),getterReturnType:I,getter:Je(F,G),getterContext:ee,setterArgumentType:re,setter:Je(te,me),setterContext:Te})}var Am=function(x,y){x>>>=0,y>>>=0,y=We(y),ce(x,{isVoid:!0,name:y,fromWireType:()=>{},toWireType:(I,F)=>{}})};function Tm(x,y){x>>>=0,y>>>=0,x=dn.toValue(x),y=dn.toValue(y),x.set(y)}var Vl=[],Cm=x=>{var y=Vl.length;return Vl.push(x),y},Rm=(x,y)=>{for(var I=new Array(x),F=0;F<x;++F)I[F]=Ud(P[y+F*4>>>2>>>0],`parameter ${F}`);return I},Pm=(x,y,I)=>{var F=[],G=x(F,I);return F.length&&(P[y>>>2>>>0]=dn.toHandle(F)),G},Im={},Bd=x=>{var y=Im[x];return y===void 0?We(x):y},Lm=function(x,y,I){y>>>=0;var F=8,[G,...ee]=Rm(x,y),re=G.toWireType.bind(G),te=ee.map(De=>De.readValueFromPointer.bind(De));x--;var me=new Array(x),Te=(De,je,Ze,et)=>{for(var at=0,mt=0;mt<x;++mt)me[mt]=te[mt](et+at),at+=F;var _t;switch(I){case 0:_t=dn.toValue(De).apply(null,me);break;case 2:_t=Reflect.construct(dn.toValue(De),me);break;case 3:_t=me[0];break;case 1:_t=dn.toValue(De)[Bd(je)](...me);break}return Pm(re,Ze,_t)},Re=`methodCaller<(${ee.map(De=>De.name)}) => ${G.name}>`;return Cm(wi(Re,Te))};function Dm(x,y){return x>>>=0,y>>>=0,x=dn.toValue(x),y=dn.toValue(y),x==y}function Nm(x,y){return x>>>=0,y>>>=0,x=dn.toValue(x),y=dn.toValue(y),dn.toHandle(x[y])}function Um(x){x>>>=0,x>9&&(Br[x+1]+=1)}function Fm(x,y,I,F,G){return x>>>=0,y>>>=0,I>>>=0,F>>>=0,G>>>=0,Vl[x](y,I,F,G)}function km(x){return x>>>=0,dn.toHandle(Bd(x))}function Om(){return dn.toHandle({})}function Bm(x){x>>>=0;var y=dn.toValue(x);ke(y),Bl(x)}function zm(x,y,I){x>>>=0,y>>>=0,I>>>=0,x=dn.toValue(x),y=dn.toValue(y),I=dn.toValue(I),x[y]=I}var Vm=()=>4294901760,Hm=(x,y)=>Math.ceil(x/y)*y,Gm=x=>{var y=Ko.buffer.byteLength,I=(x-y+65535)/65536|0;try{return Ko.grow(I),ye(),1}catch{}};function Wm(x){x>>>=0;var y=O.length,I=Vm();if(x>I)return!1;for(var F=1;F<=4;F*=2){var G=y*(1+.2/F);G=Math.min(G,x+100663296);var ee=Math.min(I,Hm(Math.max(x,G),65536)),re=Gm(ee);if(re)return!0}return!1}var qm=(x,y)=>{if(zr)for(var I=x;I<x+y;I++){var F=Yt(I);F&&zr.set(F,I)}},zr,Xm=x=>(zr||(zr=new WeakMap,qm(0,fo.length)),zr.get(x)||0),Hl=[],jm=()=>Hl.length?Hl.pop():fo.grow(1),Gl=(x,y)=>fo.set(x,y),zd=x=>{let y=x.length;return[y%128|128,y>>7,...x]},Ym={i:127,p:127,j:126,f:125,d:124,e:111},Vd=x=>zd(Array.from(x,y=>{var I=Ym[y];return I})),$m=(x,y)=>{var I=Uint8Array.of(0,97,115,109,1,0,0,0,1,...zd([1,96,...Vd(y.slice(1)),...Vd(y[0]==="v"?"":y[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),F=new WebAssembly.Module(I),G=new WebAssembly.Instance(F,{e:{f:x}}),ee=G.exports.f;return ee},Hd=(x,y)=>{var I=Xm(x);if(I)return I;var F=jm();try{Gl(F,x)}catch(ee){if(!(ee instanceof TypeError))throw ee;var G=$m(x,y);Gl(F,G)}return zr.set(x,F),F},Gd=x=>{zr.delete(Yt(x)),Gl(x,null),Hl.push(x)};if(bi(),rt(),t.noExitRuntime&&(Ie=t.noExitRuntime),t.print&&(f=t.print),t.printErr&&(w=t.printErr),t.wasmBinary&&(M=t.wasmBinary),t.arguments&&(c=t.arguments),t.thisProgram&&(l=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=Hd,t.removeFunction=Gd;var Wd,Wl,Xi,Zm,Jm,Ko,fo;function Km(x){Wd=x.L,Wl=x.N,Xi=x.O,Zm=Ko=x.J,Jm=fo=x.M}var Qm={q:be,C:ge,l:pt,x:oe,F:Me,i:ur,k:Zn,a:Ol,I:Jo,D:Kp,A:em,z:tm,w:im,c:rm,j:sm,n:am,d:lm,o:um,E:gm,s:wm,m:Sm,h:Em,G:Am,r:Tm,g:Lm,b:Bl,p:Dm,H:Nm,y:Um,f:Fm,t:km,u:Om,e:Bm,v:zm,B:Wm};function eg(x){x=Object.assign({},x);var y=F=>G=>F(G)>>>0,I=F=>()=>F()>>>0;return x.L=y(x.L),x.N=y(x.N),x._emscripten_stack_alloc=y(x._emscripten_stack_alloc),x.emscripten_stack_get_current=I(x.emscripten_stack_get_current),x}function tg(){ve();function x(){t.calledRun=!0,!C&&(xe(),E?.(t),t.onRuntimeInitialized?.(),$())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),x()},1)):x()}var Vr;return Vr=await Ee(),tg(),j?e=t:e=new Promise((x,y)=>{E=x,S=y}),e}var Np=hb;function Up(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,r=[new Z,new Z,new Z],s=new Z,o=new Z,a=new Z,c=new Z;function l(v){let p=~~(v.x*i),f=~~(v.y*i),w=~~(v.z*i);return`${p},${f},${w}`}let u=n.index?n.toNonIndexed():n,d=u.attributes.position,h={};for(let v=0,p=d.count/3;v<p;v++){let f=3*v,w=r[0].fromBufferAttribute(d,f+0),M=r[1].fromBufferAttribute(d,f+1),C=r[2].fromBufferAttribute(d,f+2);s.subVectors(C,M),o.subVectors(w,M);let T=new Z().crossVectors(s,o).normalize();for(let E=0;E<3;E++){let S=r[E],N=l(S);N in h||(h[N]=[]),h[N].push(T)}}let m=new Float32Array(d.count*3),g=new _n(m,3,!1);for(let v=0,p=d.count/3;v<p;v++){let f=3*v,w=r[0].fromBufferAttribute(d,f+0),M=r[1].fromBufferAttribute(d,f+1),C=r[2].fromBufferAttribute(d,f+2);s.subVectors(C,M),o.subVectors(w,M),a.crossVectors(s,o).normalize();for(let T=0;T<3;T++){let E=r[T],S=l(E),N=h[S];c.set(0,0,0);for(let O=0,_=N.length;O<_;O++){let b=N[O];a.dot(b)>t&&c.add(b)}c.normalize(),g.setXYZ(f+T,c.x,c.y,c.z)}}return u.setAttribute("normal",g),u}var Ml=class extends Ks{constructor(){super();let e=new ls;e.deleteAttribute("uv");let t=new Pr({side:zn}),i=new Pr,r=new pl(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new qt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new qt(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new qt(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new qt(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new qt(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new qt(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new qt(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let h=new qt(e,ao(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let m=new qt(e,ao(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let g=new qt(e,ao(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new qt(e,ao(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let p=new qt(e,ao(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let f=new qt(e,ao(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ao(n){let e=new li;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function o(l,u){n.dispatchEvent(new PointerEvent(l,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:l==="pointerdown"?1:0,bubbles:!0}))}function a(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let l of e.values())l.sent||(l.sent=!0,o("pointerdown",l.start))}}function c(l){if(l.pointerType!=="touch"||!l.isTrusted)return;let u=l.pointerId,d=e.get(u);if(l.type==="pointerdown"){l.stopImmediatePropagation(),e.set(u,{start:l}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(a,350)):e.size===2&&a();return}if((!d||!d.sent)&&l.stopImmediatePropagation(),!!d){if(l.type==="pointermove"){if(!i&&Math.hypot(l.clientX-d.start.clientX,l.clientY-d.start.clientY)>7){if(!r&&Math.abs(l.clientX-d.start.clientX)>1.4*Math.abs(l.clientY-d.start.clientY)){a();return}clearTimeout(t),n.classList.remove("touchPending"),r=!0}return}clearTimeout(t),!i&&!r&&l.type==="pointerup"&&(o("pointerdown",d.start),o("pointerup",l)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let l of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(l,c,!0);n.addEventListener("touchmove",l=>{i&&l.cancelable&&l.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",l=>l.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let l of e.values())l.sent&&o("pointercancel",l.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarFrame=function(n,e,t,i,r=1.12){return Math.max(1,i,t*e/Math.max(1,n))*r};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:r=8,low:s=-1.5,high:o=1.5,joint:a,home:c,begin:l,drag:u,finish:d,interrupt:h,pan:m=!0,anchor:g,direction:v=1}={}){let p=(K,q,ie)=>Math.max(q,Math.min(K,ie)),f=e.active,w=!1,M,C,T,E=0,S=0,N,O=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",_=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function b(){E||(E=requestAnimationFrame(()=>{E=0,t()}))}function L(K,q){if(!m)return;let ie=n.clientWidth,ue=n.clientHeight;e.panX=p(e.panX+K,-ie*.95,ie*.95),e.panY=p(e.panY+q,-ue*.95,ue*.95)}function P(K,q,ie){let ue=n.getBoundingClientRect(),he=p(K,i,r),_e=he/e.magnify,[se,fe]=g?.()||[ue.width/2,ue.height/2];L((q-ue.left-se-e.panX)*(1-_e),(ie-ue.top-fe-e.panY)*(1-_e)),e.magnify=he}function U(){clearTimeout(N),cancelAnimationFrame(S),S=0,e.wheeling=!1}e.cancelCamera=U;function k(){let[K,q]=f.values();return{x:(K.x+q.x)/2,y:(K.y+q.y)/2,d:Math.hypot(K.x-q.x,K.y-q.y)}}function z(){T!=null&&d?.(T),T=null}function Y(){U(),z(),w=!1,f.clear(),C=M=null,n.style.cursor=O()?"move":"grab",b()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",K=>{if(!(K.button===2||f.size>=2)){if(U(),h?.(),K.pointerType!=="touch"&&n.setPointerCapture(K.pointerId),f.set(K.pointerId,{x:K.clientX,y:K.clientY}),n.style.cursor="grabbing",f.size===2){w=!0,M=C=null,z(),n.dispatchEvent(new Event("panning"));return}M={x:K.clientX,y:K.clientY,t:K.timeStamp,button:K.button},!O()&&K.button===0&&(T=l?.(K))}}),n.addEventListener("pointermove",K=>{let q=f.get(K.pointerId);if(!q)return;let ie=f.size===2?k():null,ue=K.clientX,he=K.clientY,_e=ue-q.x,se=he-q.y;if(f.set(K.pointerId,{x:ue,y:he}),w){if(!ie)return;let fe=k();L(fe.x-ie.x,fe.y-ie.y),ie.d>=10&&fe.d>=10&&P(e.magnify*fe.d/ie.d,fe.x,fe.y)}else{if(!M)return;Math.hypot(ue-M.x,he-M.y)>5&&(M.moved=!0,C=null);let fe=O()||M.button===1,Ee=fe?null:a?.();if(T!=null&&!fe){u?.(T,_e,se,K);return}if(Ee&&Ee!=="camera"){let Le=document.querySelector('[data-joint="'+Ee+'"]');Le&&(Le.value=String(+Le.value+(_e-se)*.5),Le.dispatchEvent(new Event("input",{bubbles:!0})))}else if(m&&(fe||K.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),L(_e,se);else{let Le=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=v*_e*Le,e.pitch=p(e.pitch+se*Le,s,o)}}b()});function j(K){f.delete(K.pointerId)&&(!w&&M&&!M.moved&&M.button===0&&K.type==="pointerup"&&K.timeStamp-M.t<260&&Math.hypot(K.clientX-M.x,K.clientY-M.y)<7?C&&K.timeStamp-C.t<320&&Math.hypot(M.x-C.x,M.y-C.y)<24?(c?.(),C=null):C=M:C=null,M=null,z(),f.size||(w=!1,n.style.cursor=O()?"move":"grab"),b())}for(let K of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(K,j);window.addEventListener("blur",Y);let ye,ve,xe;function $(){let K=Math.log(ye/e.magnify),q=_()||Math.abs(K)<.002;P(q?ye:e.magnify*Math.exp(.46*K),ve,xe),S=q?0:requestAnimationFrame($),t()}return n.addEventListener("wheel",K=>{if(K.preventDefault(),f.size)return;h?.();let q=K.deltaY*(K.deltaMode===1?16:K.deltaMode===2?n.clientHeight:1);ye=p((S?ye:e.magnify)*Math.exp(-p(q,-300,300)*.0015),i,r),ve=K.clientX,xe=K.clientY,S||(S=requestAnimationFrame($)),e.wheeling=!0,clearTimeout(N),N=setTimeout(()=>{e.wheeling=!1,b()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(b),e.observer.observe(n)):window.addEventListener("resize",b),e};function Fp(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{t.cancelCamera?.(),Object.assign(t,{auto:!0,yaw:-1,pitch:1,magnify:1,panX:0,panY:0}),i()},t.home(),n.addEventListener("pointerdown",()=>t.auto=!1),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home,anchor:()=>[(n.clientWidth-Math.min(48,n.clientWidth*.15))/2,n.clientHeight/2]}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}var Xn=n=>new Z(...n),xw=new Z(0,1,0),yw=2*Math.PI,wl=(n,e,t)=>Math.max(e,Math.min(n,t));function kp(n,e,t,i,r,s,o){let a=qr(e,o),c=new Uint8Array(t*t),l=new Uint8Array(t*t),u=t/i;for(let[d,h,m]of a){if(h<=0){for(let g=0;g<c.length;g++)c[g]++;continue}l.fill(0);for(let{points:g,indices:v}of n){let p=new Float32Array(g.length);for(let f=0;f<g.length;f+=3)p[f]=(g[f]-g[f+1]*d/h-r)*u+t/2,p[f+1]=(g[f+2]-g[f+1]*m/h-s)*u+t/2;for(let f=0;f<v.length;f+=3){let w=3*v[f],M=3*v[f+1],C=3*v[f+2];p[w+1]>p[M+1]&&([w,M]=[M,w]),p[M+1]>p[C+1]&&([M,C]=[C,M]),p[w+1]>p[M+1]&&([w,M]=[M,w]);let T=p[w+1],E=p[M+1],S=p[C+1];if(!(S<=0||T>=t||T===S))for(let N=Math.max(0,Math.ceil(T-.5));N<Math.min(t,S-.5);N++){let O=N+.5,_=O<E?w:M,b=O<E?M:C,L=p[w]+(O-T)*(p[C]-p[w])/(S-T),P=p[_]+(O-p[_+1])*(p[b]-p[_])/(p[b+1]-p[_+1]),U=Math.max(0,Math.ceil(Math.min(L,P)-.5)),k=Math.min(t,Math.ceil(Math.max(L,P)-.5));U<k&&l.fill(1,N*t+U,N*t+k)}}}for(let g=0;g<c.length;g++)c[g]+=l[g]}return c}function El(n,e=.34,t=.76){return new Pr({color:n,roughness:e,metalness:t,side:Dn})}function Md(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function Sl(n,e,t,i){let r=new qt(e,t);return r.position.copy(Xn(i)),n.add(r),r}function fb(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}var pb=El(13145420,.28,.85),Op=(n=8369062)=>new ul({color:n,roughness:.34,metalness:0,clearcoat:.85,clearcoatRoughness:.12,side:Dn});function Bp(n){let e=new Ks,t=new Zs(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new ol({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let we=new Ml,Ge=new Js(i);e.environment=Ge.fromScene(we,.04).texture,we.dispose(),Ge.dispose(),e.environmentIntensity=.75,i.toneMapping=id,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new hl(16775404,9008482,.9),o=new Vo(16770747,3),a=new Vo(13891327,2.4);a.position.set(-1,1,-2);let c=new Bi,l=new Bi,u=new Bi;e.add(c,l,u,s,o,a);let d=document.createElement("canvas");d.width=d.height=1024;let h=new Bo(d);h.colorSpace=oi;let m=new li({map:h,side:Dn,toneMapped:!1});h.anisotropy=8;let g=El(8873025),v=new li({map:h,side:Dn,toneMapped:!1,color:13816530}),p,f,w,M=0,C=!1,T=document.createElement("canvas"),E=T.getContext("2d"),S=n.clientWidth<500?1152:1536,N=S;T.width=T.height=N;let O=new Bo(T);O.colorSpace=oi,O.anisotropy=4;let _=Sl(e,new $s(1,1),new li({map:O,toneMapped:!1,side:Dn}),[0,0,0]);_.rotation.x=-Math.PI/2,e.background=new Mt(1449504);let b=Fp(n,dt),L=new ml(c,14920258);L.visible=!1,e.add(L);let P=-1,U=-1;function k(we){if(we===U)return;U=we;let Ge=[c,f,l][we];L.visible=!!Ge,Ge&&L.setFromObject(Ge),dt()}n.addEventListener("part",we=>k(we.detail<0?P:we.detail)),n.addEventListener("pick",we=>{P=we.detail,k(P)}),n.addEventListener("pointerleave",()=>k(P)),n.addEventListener("pointermove",we=>{if(we.buttons||we.pointerType!=="mouse")return;let Ge=n.getBoundingClientRect(),Ie=new ds;Ie.setFromCamera(new Dt(2*(we.clientX-Ge.left)/Ge.width-1,1-2*(we.clientY-Ge.top)/Ge.height),t);let R=Ie.intersectObjects([c,f,l].filter(A=>A?.visible),!0)[0]?.object;for(;R&&![c,f,l].includes(R);)R=R.parent;k(R?[c,f,l].indexOf(R):P)});let z;n.addEventListener("pointerdown",we=>z=b.active.size>1?null:[we.clientX,we.clientY]),n.addEventListener("pointerup",we=>{if(!z||Math.hypot(we.clientX-z[0],we.clientY-z[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let Ge=n.getBoundingClientRect(),Ie=new ds;Ie.setFromCamera(new Dt(2*(we.clientX-Ge.left)/Ge.width-1,1-2*(we.clientY-Ge.top)/Ge.height),t);let R=Ie.intersectObjects([c,f,l].filter(A=>A?.visible),!0)[0];R&&n.dispatchEvent(new CustomEvent("pick",{detail:R.object===f?1:R.object.parent===c?0:2}))});let Y,j,ye,ve,xe,$="scene",K=[],q=new Z,ie=150,ue,he,_e,se,fe=!1,Ee,Le=12683846,H=1516327;function lt(we,Ge,Ie){ye=we,ve=Ge,Ee=Ie,Md(c);let R=new Nn;R.setAttribute("position",new _n(Ge.points,3)),R.setIndex(new _n(Ge.indices,1));let A=R.toNonIndexed();A.computeVertexNormals(),R.dispose();let J=new Mt(Ie),le=[],be=A.attributes.position;for(let Ne=0;Ne<be.count;Ne+=3){let ke=we.planar||[Ne,Ne+1,Ne+2].every(st=>Math.hypot(be.getY(st),be.getZ(st))>we.radius*.998)||[Ne,Ne+1,Ne+2].every(st=>Math.abs(be.getX(st))>we.length/2-.001)||[Ne,Ne+1,Ne+2].every(st=>be.getY(st)<.001),Be=J.clone().multiplyScalar(ke?1.38:.055);for(let st=0;st<3;st++)le.push(Be.r,Be.g,Be.b)}A.setAttribute("color",new un(le,3));let ge=El(16777215,.34,.54);ge.vertexColors=!0,ge.envMapIntensity=.48,Sl(c,A,ge,[0,0,0]),we.planar&&(A.userData.assembled=be.array.slice())}function ct(we,Ge,Ie,R){(Ge!==ve||Ee!==R.finish)&&lt(we,Ge,R.finish),xe=Ie,xe.references=R.references,$=R.view,b.fixed=$==="shadow"||$==="sun",fe=R.explode,Md(u);let A=we.radius,J=we.length,le=[[1,0,0],[0,1,0],[0,0,1]].map(oe=>Xn(Ie.forward(oe)));c.quaternion.setFromRotationMatrix(new Jt().makeBasis(...le));let be=le[0].y>=0?-1:1,ge=Math.min(...[0,1].map(oe=>oe*le[1].y))-Math.abs(le[2].y),Ne=JSON.stringify([R.receiver,le,J]);if(C=R.follow,w!==Ne&&(f&&e.remove(f),p?.dispose(),f=null,p=bl(R.receiver,we,Ie),w=Ne,p)){let oe=Oe=>Ie.inverse(Oe);(p.vertices.some(Oe=>{let[it,xt,Ke]=oe(Oe);return Math.abs(it)<J/2&&xt>=0&&Math.hypot(xt,Ke)<A})||R.receiver.r<=A&&["coax","spiral"].includes(R.receiver.kind))&&(p.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),f=new qt(p.g,R.receiver.material===fs?[m,v,v]:R.receiver.material==="Cer\xE1mica"?[m,Op(16183524),pb]:[m,g,g]),e.add(f),g.color.set({Cer\u00E1mica:16183524,[so]:16184558,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388,[fs]:1317146}[R.receiver.material]),g.transparent=m.transparent=R.receiver.finish==="Transl\xFAcido",g.opacity=m.opacity=g.transparent?.65:1,g.roughness=R.receiver.finish==="Mate"?.84:.32,g.metalness=["Cer\xE1mica",so].includes(R.receiver.material)?.05:.52}let ke=JSON.stringify([we.planar,we.separation,we.curved,we.arc,we.bend,we.edge,le,J,A,R.post,R.gap,R.lift,R.lat,R.polar.forward([1,0,0]),R.polar.forward([0,1,0]),R.receiver,R.mounts,R.indexAngle,fe]);if(ke!==j){Md(l);let oe=bp(R.polar),Me=(Oe,it)=>Mp(yd(R.lib,we,R.gap,R.post+R.lift+Oe,0,oe.lat,!1,oe.index,it),we,Ie,R.polar,oe.lat,oe.turn);Y=wp(R.lib,we,Ie,p,ve,Me,R.mounts),p&&R.mounts&&(Y.arms?Y.mountError:Y.mounts?.length!==2)&&(p.warning="Sujeci\xF3n incompleta. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.");for(let Oe of Y.parts){let it=new Nn;it.setAttribute("position",new un(Oe.mesh.vertices.flat(),3)),it.setIndex(Oe.mesh.faces.flat());let xt=Oe.smooth?Up(it,.7):it.toNonIndexed();Oe.smooth||xt.computeVertexNormals(),xt!==it&&it.dispose();let Ke={Lat\u00F3n:Le,Aluminio:2372408,"Resina opaca":2372408,[so]:16184558,Cer\u00E1mica:16051424,Bronce:11959875,Acero:11188412}[Oe.material]||H;Sl(l,xt,Oe.material==="Cer\xE1mica"?Op():El(Ke),Oe.dir.map(Lt=>fe?Lt*(Oe.name==="16-soporte"?A*1.5+30:9):0))}j=ke}let Be=Xn([0,Y.H+8,0]);l.position.copy(Be),he=Be.clone().add(Xn(Y.center));let st=he.y;if(c.position.copy(he),f){f.position.copy(he);let oe=Y.parts.find(Me=>Me.name==="16-soporte")?.dir;fe&&oe?f.position.addScaledVector(Xn(oe),A*1.5):fe&&(f.position.z+=A*2)}if(we.planar){let oe=c.children[0].geometry,Me=oe.attributes.position;if(oe.userData.expanded!==fe){let Oe=oe.userData.assembled;for(let it=1;it<Oe.length;it+=3)Me.array[it]=Oe[it]+(fe&&it>=3*ve.split?A*.7:0);Me.needsUpdate=!0,oe.computeBoundingSphere(),oe.userData.expanded=fe}}else fe&&c.position.addScaledVector(le[0],10);if(o.position.copy(Xn(Ie.world)).multiplyScalar(200),o.intensity=Ie.alt>0?3.5:0,e.updateMatrixWorld(!0),K=[...c.children,...l.children].map(fb),f){let oe=f.geometry.attributes.position.clone().applyMatrix4(f.matrixWorld).array;K.push({points:oe,indices:f.geometry.index.array,color:g.color,wall:!0}),Ip(p,K,Ie,he,d,R.fast,_d(we,Ie,he)),h.needsUpdate=!0}if(f&&C&&b.auto&&$==="scene"&&Ie.alt>0&&!we.seasonal){let oe=Xn(Ie.world).addScaledVector(le[0],-Xn(Ie.world).dot(le[0])).normalize(),Me=Ie.world[2]>0?-1:1;M=R.fast&&M?wl(Me,M-.12,M+.12):Me;let Oe=oe.applyAxisAngle(le[0],48*M*Math.PI/180);Oe.y+=.35,Oe.normalize(),b.yaw=Math.atan2(Oe.x,Oe.z),b.pitch=wl(Math.asin(Oe.y),.3,1.3)}let Ae=Xn(Ie.world),He=oe=>oe.clone().addScaledVector(Ae,-oe.y/Ae.y);ue=Ie.alt>.5?He(he):new Z;let ot=new mi;for(let oe of[he,ue,new Z,Be])ot.expandByPoint(oe);let $e=new mi;for(let oe of[-J/2,J/2])for(let Me of[-A,A]){let Oe=he.clone().addScaledVector(le[0],oe).addScaledVector(le[2],Me);ot.expandByPoint(Oe),ot.expandByPoint(Oe.clone().addScaledVector(le[1],A)),Ie.alt>2&&$e.expandByPoint(He(Oe))}Ie.alt>2&&ot.union($e),q=ot.getCenter(new Z);let Ue=ot.getSize(new Z);if(ie=Math.max(Ue.x,Ue.z,Ue.y,J)*1.09,$==="detail"&&(q=he.clone().addScaledVector(le[1],A*.4),ie=J*1.1),$==="shadow"&&Ie.alt>2){q=ue.clone();let oe=$e.getSize(new Z);ie=Math.max(oe.x,oe.z,A*2)*1.12}if(se=q.clone(),se.y=0,_e=ie*2.45,$==="scene"&&(q=he.clone().multiplyScalar(.5),ie=Math.max(J*2,st*2),se=q.clone(),se.y=0,_e=Math.max(ie*3.2,...Ie.references.filter(oe=>oe.alt>=12).map(oe=>2.35*(st+J/2+A)/oe.world[1]))),$==="scene"&&C&&!f&&Ie.alt>0&&(se.copy(ue).multiplyScalar(.5),se.y=0,_e=Math.max(_e,2.4*ue.length()+J*2),ie=Math.max(ie,ue.length())),$==="scene"&&f&&(_e=Math.max(_e,Math.max(...p.vertices.map(oe=>Xn(oe).length()))*3)),R.rays&&Ie.alt>0&&!fe){let oe=0,Me=0;for(let Oe of we.cells){let it=fr(we,Oe,Ie.local);if(it.open?oe>=16:Me>=5)continue;it.open?oe++:Me++;let xt=he.clone().add(Xn(Ie.forward([Oe.x,Oe.y||0,Oe.z]))),Ke=it.open&&p?.trace(xt.clone().sub(he),Ae.clone().negate()),Lt=Ke?Ke.point.clone().add(he):it.open?He(xt):xt,Bt=xt.clone().addScaledVector(Ae,it.open?A*2.35:it.end/Math.max(.001,Ie.local[1])),ln=new Oo(new Nn().setFromPoints([Bt,Lt]),new Qs({color:it.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));ln.renderOrder=5,u.add(ln),it.open&&Sl(u,new cl(.31,8,6),new li({color:16757557}),Lt)}}let pt=R.fast;N=pt?Math.round(S*2/3):S,T.width!==N&&(O.dispose(),T.width=T.height=N);let We=pt?1:7,At=Ie.alt>0?kp(K,Ie.world,N,_e,se.x,se.z,We):null,W=Ie.alt>0&&!f?kp([_d(we,Ie,he)],Ie.world,N,_e,se.x,se.z,1):null,Xe=E.createImageData(N,N),ce=Xe.data,Se=327;for(let oe=0;oe<N*N;oe++){let Me=oe%N/N-.5,Oe=Math.floor(oe/N)/N-.5;Se=Se*16807%2147483647;let it=(Se/2147483647*7-3.5)*wl((.5-Math.max(Math.abs(Me),Math.abs(Oe)))*22,0,1),xt=At?1-At[oe]/We:0,Ke=(At?1:0)+wl((.5-Math.max(Math.abs(Me),Math.abs(Oe)))*22,0,1)*(xt-(At?1:0)+.012*Math.sin(75*Me+12*Oe)),Lt=W?.[oe]?Lr.signal:Lr.table;for(let Bt=0;Bt<3;Bt++)ce[4*oe+Bt]=Lr.shadow[Bt]+(Lt[Bt]-Lr.shadow[Bt])*Ke+it*.35;ce[4*oe+3]=255}return E.putImageData(Xe,0,0),O.wrapS=O.wrapT=nr,_.position.copy(se),_.scale.set(_e,_e,1),e.background.set(Ie.alt>0?1777697:790545),O.needsUpdate=!0,dt(),{receptor:p,height:st,check:p&&!R.fast?oo(p,we,Ie):null}}function dt(){if(L.visible&&[c,f,l][U]&&L.setFromObject([c,f,l][U]),!ye||!n.clientWidth||!n.clientHeight)return;if($==="flat"&&p){let $e=document.getElementById("unfold");$e.width=d.width,$e.height=d.height,$e.getContext("2d").drawImage(d,0,0),$e.style.aspectRatio=p.width+"/"+p.height;return}let we=n.clientWidth,Ge=n.clientHeight,Ie=we/Ge,{yaw:R,pitch:A}=b,J=new Z(Math.sin(R)*Math.cos(A),Math.sin(A),Math.cos(R)*Math.cos(A));$==="shadow"&&J.set(0,1,1e-5),$==="sun"&&(J=Xn(xe.world)),_.visible=$!=="sun",t.up.set(0,1,0),$==="shadow"&&t.up.set(...ye.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(q).addScaledVector(J,ie*3),t.lookAt(q),t.updateMatrixWorld();let le=new mi,be=new Z,ge=Xn(xe.world),Ne=$e=>le.expandByPoint($e.clone().applyMatrix4(t.matrixWorldInverse));for(let $e of K.slice(0,$==="detail"||$==="shadow"?1:K.length)){let Ue=$e.points;for(let pt=0;pt<Ue.length;pt+=3)be.fromArray(Ue,pt),$!=="shadow"&&Ne(be),$==="scene"&&C&&!f&&xe.alt>2&&Ne(be.clone().addScaledVector(ge,-be.y/ge.y)),$==="shadow"&&xe.alt>2&&Ne(be.addScaledVector(ge,-be.y/ge.y))}if($==="scene"&&!f)for(let $e of C?[xe]:xe.references.slice(0,1)){if($e.alt<=(C?0:12))continue;let Ue=Xn($e.world),pt=K[0].points;for(let We=0;We<pt.length;We+=3)be.fromArray(pt,We),Ne(be.addScaledVector(Ue,-be.y/Math.max(Ue.y,.045)))}le.isEmpty()&&Ne(q);let ke=le.getSize(new Z),Be=le.getCenter(new Z),st=2*Math.min(48,we*.15),Ae=globalThis.solarFrame(we-st,Ge,ke.x,Math.max(ye.radius*1.6,ke.y),1.12)/b.magnify,He=Be.x-b.panX*Ae/Ge,ot=Be.y+b.panY*Ae/Ge;if(Object.assign(t,{left:He-Ae*Ie/2,right:He+Ae*Ie/2,top:ot+Ae/2,bottom:ot-Ae/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),f&&(f.visible=$!=="shadow"),c.visible=l.visible=$!=="shadow",u.visible=$==="scene",i)i.setPixelRatio(b.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(we,Ge,!1),i.render(e,t);else{n.width=we,n.height=Ge;let $e=oe=>{let Me=oe.project(t);return[(1+Me.x)*we/2,(1-Me.y)*Ge/2,Me.z]},Ue=(oe,Me)=>$e(se.clone().add(new Z(oe,0,Me))),[pt,We]=Ue(-_e/2,-_e/2),[At,W]=Ue(_e/2,-_e/2),[Xe,ce]=Ue(-_e/2,_e/2);if(r.fillStyle=xe.alt>0?"#1b2021":"#0c1011",r.fillRect(0,0,we,Ge),r.save(),r.setTransform(At-pt,W-We,Xe-pt,ce-We,pt,We),_.visible&&r.drawImage(T,0,0,1,1),r.restore(),$==="shadow")return;let Se=[];for(let{points:oe,indices:Me,color:Oe,wall:it}of K){let xt=[];for(let Ke=0;Ke<oe.length;Ke+=3)xt.push($e(new Z().fromArray(oe,Ke)));for(let Ke=0;Ke<Me.length;Ke+=3){let[Lt,Bt,ln]=[xt[Me[Ke]],xt[Me[Ke+1]],xt[Me[Ke+2]]];if((Bt[0]-Lt[0])*(ln[1]-Lt[1])>(ln[0]-Lt[0])*(Bt[1]-Lt[1]))continue;let ui=new tr(...[0,1,2].map(Cn=>new Z().fromArray(oe,Me[Ke+Cn]*3))).getNormal(new Z);if(it&&Ke<p.inner.length*3){let Cn=p.g.attributes.uv,_i=[Me[Ke],Me[Ke+1],Me[Ke+2]].map(bi=>[Cn.getX(bi)*d.width,(1-Cn.getY(bi))*d.height]);Se.push([Lt,Bt,ln,Lt[2]+Bt[2]+ln[2],_i]);continue}Se.push([Lt,Bt,ln,Lt[2]+Bt[2]+ln[2],(oe===K[0].points?new Mt(Ee):Oe.clone()).multiplyScalar(.45+Math.max(0,ui.dot(Xn(xe.world)))).getStyle()])}}for(let[oe,Me,Oe,,it]of Se.sort((xt,Ke)=>Ke[3]-xt[3])){if(Array.isArray(it)){let _i=function(on){let Rn=((Me[on]-oe[on])*(ui-Ke)-(Oe[on]-oe[on])*(Bt-Ke))/Cn,$n=((Oe[on]-oe[on])*(Lt-xt)-(Me[on]-oe[on])*(ln-xt))/Cn;return[Rn,$n,oe[on]-Rn*xt-$n*Ke]},[[xt,Ke],[Lt,Bt],[ln,ui]]=it,Cn=(Lt-xt)*(ui-Ke)-(ln-xt)*(Bt-Ke),bi=_i(0),Mi=_i(1);r.save(),r.beginPath();let wi=Math.sign((Me[0]-oe[0])*(Oe[1]-oe[1])-(Oe[0]-oe[0])*(Me[1]-oe[1]));for(let[on,Rn]of[[oe,Me],[Me,Oe],[Oe,oe]]){let $n=.8*wi/(Math.hypot(Rn[0]-on[0],Rn[1]-on[1])||1),kr=(Rn[1]-on[1])*$n,xs=(on[0]-Rn[0])*$n;r.lineTo(on[0]+kr,on[1]+xs),r.lineTo(Rn[0]+kr,Rn[1]+xs)}r.closePath(),r.clip(),r.setTransform(bi[0],Mi[0],bi[1],Mi[1],bi[2],Mi[2]),r.drawImage(d,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=it,r.lineWidth=.55,r.beginPath(),r.moveTo(...oe.slice(0,2)),r.lineTo(...Me.slice(0,2)),r.lineTo(...Oe.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let oe of u.children.filter(Me=>Me.isLine)){let Me=oe.geometry.attributes.position;r.strokeStyle=oe.material.color.getStyle(),r.beginPath();for(let Oe=0;Oe<2;Oe++)r.lineTo(...$e(new Z().fromBufferAttribute(Me,Oe)).slice(0,2));r.stroke()}}}return{update:ct,state:b,draw:dt,webgl:!!i,get kit(){return Y},get receiver(){return p},surface:d}}var Al,zp,B=n=>document.getElementById(n),Gp=n=>document.querySelector(n),Un=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Vp=n=>Math.round(n*100)+" %",mb=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function gb(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=mb[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function vb(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function Tl(n,e,t,i){if(i?.startsWith("Micro"))return Xl(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,c)=>Array.from({length:e},(l,u)=>+(o[4*(c*e+u)+3]>85)))}var Td=n=>n.map(e=>B("font").value==="Digital"?gb(Un(e)):B("font").value==="Typewriter"?vb(Un(e)):Tl(Un(e),31,13,B("font").value)),Di=SunIdentity,Cl=Di.route(),Pt=Cl.family==="ring"?Di.last("digital"):Cl.mode,It=Cl.family==="planar",lo=!1,ht=n=>Number(B(n).value),Ul=new URL(".",document.currentScript.src);Di.mount(Pt,It);B("date").value=new Date().toISOString().slice(0,10);mh();lp();Ap();Ph(B);Yd(B);B("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Forma de las l\xE1minas<select id="shape"><option value="flat">Planas</option><option value="curved">Curvas</option></select></label><label id="arcLabel">Arco<select id="arc"><option value="auto">Autom\xE1tico</option>'+[...ia].reverse().map(n=>'<option value="'+n+'">'+n+"\xB0</option>").join("")+'</select></label><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="40" value="4" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="3" value=".1" required></label><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');B("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var Rl=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),vs=()=>Object.fromEntries(Rl.map(n=>[n.id,n.value])),Hp=vs(),Pl,Cd;function Wi(n){for(let e of Rl)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var xb=["lat","lon","city","zone","date","locality","elev"],wd=()=>It&&B("shape").value==="curved",Wp=()=>(It?"planar.":"")+Pt;function qp(n){if(n){let{trim:i,offset:r,lift:s,tracking:o,...a}=n;n=a}if(n?.surface==="Blanco mate"&&(n={...n,surface:"Cer\xE1mica"}),!(n&&("screenSize"in n?["3.4","2.6","2"].includes(n.screenSize):n.receiver==="off")))return n;let t=["screenSize","mounts",..."screenSize"in n?n.surface===fs?["surface"]:[]:["receiver","surface","sheen"]];return Object.fromEntries(Object.entries(n).filter(([i])=>!t.includes(i)))}function Xp(){Pl=(It?"sunmagic.planar.3.":"sunmagic.3.")+Pt;let n=Pt==="digital";Wi(Hp),B("font").value=Pt==="poem"?"MicroPlus":It||Pt==="custom"?"Micro":"Digital",B("count").value=n?19:Pt==="video"?7:3,B("center").value=n?"13:00":"12:00",B("width").value=It?.24:n?.66:Pt==="calendar"?.64:.52,B("webMin").value=n&&!It?Hp.webMin:.4,B("program").value="custom",Cd=vs();try{let i=JSON.parse(localStorage.getItem(Pl));Wi(qp(i)),Wi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}document.body.dataset.family=It?"planar":"digital";let e={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},t=B("defaults");Di.refresh(document.body.dataset.family,Pt,e[Pt]),t.textContent="Restaurar modelo",B("variant").parentElement.after(t),document.title=(It?"SunPlanar \xB7 ":"")+Di.program(Pt)+" \xB7 Taller solar"}Xp();function jp(){try{let n=JSON.parse(localStorage.getItem(Pl))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var mn=Bp(B("scene"));B("render").textContent=mn.webgl?"WebGL 2":"Canvas 3D";var Ot,Xo=0,Rd=[],jo,Ce,yi,lr,Li,Ut,Gi,Fn,Il,Ll,gn=!1,nn=jp(),Ii="scene",sn=0,Sd="",wn,Yo,ms=n=>B(n).getAttribute("aria-pressed")==="true",jn=(n,e)=>B(n).setAttribute("aria-pressed",String(e));function Hn(){clearTimeout(Il),Il=null,B("play").textContent="\u25B6 Simular"}function uo(){cancelAnimationFrame(Ll),Ll=null,jn("spin",!1)}function $o(n){gn=!1,Xo++,Hn(),B("status").hidden=!1,B("status").textContent=n,B("scene").hidden=!yi,yi&&(B("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),B("fit").disabled=!0,B("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])B(e).disabled=!0}var qi=()=>B("program")?.value==="dual",Ur=()=>({m:Ce,mesh:yi,frames:lr,times:qi()&&Ut?[...Ut.slice(0,-1),...Ut.map(n=>n+360)]:Ut,position:Yn,target:co,lib:jo,sun:wn,viewer:mn,valid:gn,minute:Fn,mode:Pt,center:Li,step:Gi});cp(Ur,Tn,Dr,oo);var yb=Tp(Ur,Dr),_b=gh(Ur,Tn),Rt,cr,gs;function ps(){if(B("sequenceData").value)return JSON.parse(B("sequenceData").value);let n=B("date").value,e=n.slice(0,4),t=ht("count"),i=parseInt(B("interval").value),r=Array.from({length:t},(o,a)=>B("center").valueAsNumber/6e4+(a-(t-1)/2)*i),s=Pt==="digital"?Td(r):Pt==="poem"?oa[0].split(`
`).map(o=>Tl(o,48,14,"MicroPlus")):Pt==="calendar"?["-23","0","+23"].map(o=>Tl(o,17,5,"Micro")):Pt==="custom"?[Xl("SOL",!1)]:r.map((o,a)=>aa(Pt,0,a/Math.max(1,t-1)));return{date:n,n:t,step:i,center:B("center").value,kind:Pt==="calendar"?"point":"series",type:Pt==="digital"?"clock":"custom",preset:B("program").value,font:B("font").value,base:s,art:{},points:Pt==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:n,hour:B("center").value,duration:0}]}}function Ed(n,e=0){let t=ji(n),i=B("font").value;B("font").value=n.font;let r=n.type==="clock"?Td(t.map(u=>u.t+e)):n.base;B("font").value=i;let s=t.map((u,d)=>!e&&n.art[d]||r[d%r.length]),o=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,a=B("resolution").value==="native",c=a?Math.max(...s.map(u=>u[0].length)):ht("mx"),l=a?Math.max(...s.map(u=>u.length)):ht("my");if(!(c>=2&&c<=256&&l>=2&&l<=64))throw Error("Revisa la resoluci\xF3n");if(o&&s.some((u,d)=>n.texts[d]!=null&&(u.length>l||u[0].length>c)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,d)=>a||o&&n.texts[d]!=null?jd(u,c,l):Sh(u,c,l))}function Pd(n){let e=ma(n,ht("lat"));B("sequenceData").value=JSON.stringify(n),B("program").value=e.point?"custom":n.preset,B("font").value=n.font,B("center").value=Un(e.center),B("count").value=e.slots.length,B("interval").value=n.step+" min",B("designDelta").value=e.slots[0].delta.toFixed(3)}function Yp(n){gn&&(Hn(),n.date!==B("date").value?(B("date").value=n.date,Fn=n.t,Tn(!1)):ei(n.t))}var Nr=Th(Wp(),Ed,async n=>{let e=vs(),t=nn;Pd(n),B("date").value=ji(n)[0].date,nn=-1;let i=sn+1;if(await Tn(),sn!==i)return!1;if(!gn){let r=B("status").textContent;throw Wi(e),nn=t,await Tn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},Yp,ps,(n,e)=>Tl(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function Zo(n=!1){let e=ps();Pd(e),Nr.recover(e,n)}Zo(!0);function Id(){cr?.terminate(),cr=null,gs?.(Error("C\xE1lculo cancelado")),gs=null}var ci=Yl(Pt,Ul,()=>{++sn,Id(),Tn(!1,!0)},()=>{gn&&ei(Fn)});function bb(n){return new Promise((e,t)=>{cr??(cr=new Worker(new URL("worker.js?v=070",Ul))),gs=t,cr.onmessage=({data:i})=>{gs=null,i.error?t(Error(i.error)):e(i.mesh)},cr.onerror=i=>{gs=null,cr.terminate(),cr=null,t(Error(i.message||"Motor no disponible"))},cr.postMessage(n)})}async function Tn(n=!0,e=!1){if(!jo)return;B("fit").disabled=!1;let t=++sn;if(gs&&Id(),ci.idle(),e){if(!Al){$o("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),B("generate").disabled=!1;return}Wi(Al),nn=zp}Hn(),clearTimeout(Yo),B("report").textContent="";try{for(let u of Rl)u.removeAttribute("aria-invalid");let i=Rl.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=ps();Rt=ma(r,ht("lat")),Li=Rt.center,lo=Rt.calendar,Gi=+r.step,Ut=Rt.slots.map(u=>u.t);let s=Ut.length;if(!Rt.point&&(s-1)*Gi>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(Rt.point&&Rt.slots.some((u,d)=>Rt.slots.slice(0,d).some(h=>Math.hypot(u.delta-h.delta,(u.t-h.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(B("tracking").value==="auto"&&(B("trim").value=(Rt.point?Rt.tilt:Xr(Kt(B("date").value),(s-1)*Gi/2)).toFixed(2)),xo(B("date").value,Li,ht("lon"),B("zone").value),lr=Ed(r),qi()){let u=Ed(r,360);lr=lr.map((d,h)=>d.map((m,g)=>[...m,0,0,...u[h][g]]))}ci.dimensions(lr[0]);let o=ht("webMin"),a=B("lockD").value==="yes",c=It?{d:ht("diam"),w:ht("width")}:Ch(lr[0].length,ht("diam"),ht("width"),ht("ratio"),o,a,B("lockW").value==="yes");if(a&&c.d>ht("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(c.d*100)/100+" mm o reduce filas.");a||(B("diam").value=Math.ceil(c.d*1e4)/1e4),B("width").value=Math.max(.05,c.w),ci.dimensions(lr[0]);let l=JSON.stringify([o,lr,Rt.slots,Rt.point,It,B("shape").value,B("arc").value,ht("separation"),ht("foil"),ht("diam"),ht("width"),Gi,nn,ht("ratio"),ht("designDelta")]);if(l!==Sd){let u=Zl(lr,ht("diam")/2,ht("width"),Gi,lo,nn);if(It)fh(u,Rt,ht("separation"),ht("foil"),o,B("shape").value,B("arc").value);else{Rt.point?Ah(u,Rt):Kl(u,Rt.slots[0].delta,Gi),u.seasonal=lo;let h=ht("ratio")/100;u.axial*=h,u.slot=Math.min(u.slot*h,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let m of u.columns)m.x*=h;for(let m of u.cells)m.x*=h;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((h,m)=>h+m.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");gn=!1;for(let h of["play","save","export","generate","fit","auto","audit","minute"])B(h).disabled=!0;ci.busy(It?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((h,m)=>h+m.cuts.length,0)+" conductos");let d=await bb(u);if(t!==sn)return;yi=d,Ce=u,Sd=l}Mb();for(let[u,d]of[["col",Ce.cols],["row",Ce.rows]])B(u).max=d,B(u).value=Math.max(1,Math.min(d,Math.round(ht(u))||1));Ot=nh(ht("lat"),Kt(B("date").value)),B("minute").min=Ot.start,B("minute").max=Ot.end,B("rise").textContent=Ot.kind==="normal"?"\u2191 "+Un(Ot.start):Ot.kind==="day"?"D\xEDa polar":"Noche polar",B("set").textContent=(Ot.kind==="normal"?"\u2193 ":"")+Un(Ot.end),B("minute").disabled=B("play").disabled=!1,B("strip").replaceChildren();for(let[u,d]of Ur().times.entries()){let h=document.createElement("button");h.textContent=(Rt.point?Rt.slots[u].date.slice(5)+" \xB7 ":"")+Un(d),h.disabled=!Rt.point&&(d<Ot.start||d>Ot.end||Ot.kind==="night"),h.onclick=()=>{Hn(),Rt.point?Yp(Rt.slots[u]):ei(d)},B("strip").append(h)}B("span").textContent=Ce.cols+" \xD7 "+Ce.rows+" celdas \xB7 "+Un(Ut[0])+" \u2013 "+Un(Ut[s-1]+(qi()?360:0)),B("size").textContent=B("dimensions").textContent=Ce.length.toFixed(1)+" \xD7 "+(2*Ce.radius).toFixed(1)+" \xD7 "+(Ce.curved?Ce.separation+Ce.thickness+Ce.bend*(1-Math.cos(Ce.edge)):It?Ce.separation+Ce.thickness:Ce.radius).toFixed(2)+" mm \xB7 Tabique "+(It?Ce.web:Ce.axial-Ce.slot).toFixed(2)+(Ce.curved?" mm \xB7 Arco "+Ce.arc+"\xB0 \xB7 Radio interior "+Ce.bend.toFixed(1):"")+" mm \xB7 "+(yi.volume/1e3).toFixed(1)+" cm\xB3",B("status").textContent="",B("status").hidden=!0,B("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])B(u).disabled=!1;if(gn=!0,_b(),Nr.refresh(),ci.sync(Ce),Ld(),It){let u=Ce.curved?50*Ce.thickness/Ce.bend:0,d=[Ce.missed?.length?Ce.missed.length===1?"1 hora incompleta":Ce.missed.length+" horas incompletas":"",u>1?"l\xE1mina r\xEDgida para curvar":"",Ce.web<ht("wallLimit")?"tabique fino":"",Ce.width<ht("detailLimit")?"abertura peque\xF1a":"",Ce.merged?Ce.merged+" ventanas unidas":""].filter(Boolean);B("risk").textContent=d.length?"\u26A0 Revisar \xB7 "+d.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",B("buildAdvice").textContent=B("exportAdvice").textContent="Dos l\xE1minas de "+Ce.thickness+" mm. Hueco libre "+(Ce.separation-Ce.thickness).toFixed(3)+" mm. Abertura "+Ce.width+" mm. Tabique m\xEDnimo de dise\xF1o "+Ce.web.toFixed(3)+" mm. "+(Ce.curved?"Radio interior "+Ce.bend.toFixed(1)+" mm. Se cortan en plano, con "+Ce.spans.back.toFixed(1)+" mm de desarrollo la entrada y "+Ce.spans.front.toFixed(1)+" mm la salida, y se curvan al meterlas en el marco. "+(u>1?"Con este grosor se estiran un "+u.toFixed(1)+" % al curvarlas. Usa una l\xE1mina m\xE1s fina o imprime el modelo 3D. ":"El modelo STL ya sale curvado. "):"")+"Comprueba el ancho de corte y las fugas antes de fabricar."}else $d(B,Ce);yb(),Rd=[],Tb(++Xo),ei(n?Ut[Rt.point?0:Math.floor(s/2)]:Fn??Li),Al=vs(),zp=nn;try{localStorage.setItem(Pl,JSON.stringify({...vs(),blocked:nn})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(xb.map(u=>[u,B(u).value]))))}catch{}}catch(i){if(t!==sn)return;$o(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===sn&&(ci.idle(),B("generate").disabled=!1,B("fit").disabled=!gn)}}var Yn=(n,e)=>Wr(ht("lat"),e,n,Li+(qi()&&n>=720?360:0),ht("trim"),lo,ht("offset"));function Mb(){if(B("receiver").value!=="screen")return;let n=Kt(B("date").value),e=[];if(Rt.point)for(let i of Rt.slots)e.push({s:Yn(i.t,i.delta),label:i.date.slice(8)+"/"+i.date.slice(5,7),major:!0,program:!0});else{for(let i of Ut)e.push({s:Yn(i,n),label:Un(i),major:i%60===0||Ut.length<8,program:!0});for(let i=Math.ceil(Ut[0]/60)*60;i<=Ut.at(-1);i+=60)Ut.includes(i)||e.push({s:Yn(i,n),label:Un(i),major:!0})}let t=ap({m:Ce,marks:e,scale:ht("screenSize"),color:B("surface").value===fs?"#e9d9b4":void 0,titles:[Rt.point?"D\xCDA / MES":"HORA SOLAR","LATITUD "+ht("lat").toFixed(1).replace(".",",")+"\xB0"]});if(t){B("radius").value=t.r,B("aperture").value=t.arc,B("envelope").value=JSON.stringify(t.profile),B("marks").value=JSON.stringify(t.art);for(let i of["rx","ry","rz","tilt"])B(i).value=0}}var co=(n,e)=>Rt.point?Eh(Rt,n,e):lo?e<-11.72?0:e>11.72?2:1:Math.round((n-(qi()&&n>=720?360:0)-Ut[0])/Gi);function wb(n=!1){if(gn){Ii==="shadow"&&B("receiver").value!=="off"&&(Ii="flat",jn("shadow",!1),jn("flat",!0)),Ii==="flat"&&B("receiver").value==="off"&&(Ii="scene",jn("flat",!1),jn("sceneView",!0)),B("scene").hidden=!1;let e=mn.update(Ce,yi,wn,{receiver:bd(),indexAngle:-(Li-720)/4+ht("offset"),mounts:B("mounts").value==="yes",lib:jo,lat:ht("lat"),post:ht("post"),gap:ht("clearance"),polar:lo?wn:Wr(ht("lat"),0,720,Li+(qi()&&Fn>=720?360:0),0,!1,ht("offset")),follow:ms("follow"),view:Ii,references:[720,Li].map(t=>Yn(t,Kt(B("date").value))),fast:n,rays:ms("rays"),explode:ms("explode"),lift:ht("lift"),finish:B("finish").value});Lp(e,Ii==="flat",Ce)}}function ei(n,e=!1){if(!gn)return;Fn=n=Math.min(Ot.end,Math.max(Ot.start,Math.round(n))),B("minute").value=n;let t=B("date").value,i=Kt(t);wn=Yn(n,i);let r=$p(n,i),s=ii(Ce,wn,r,!e);Rh(Ce,r,s,Ad),B("state").textContent=Ab[hr(wn,s,r>=0)],Nl(),Gp("output").textContent=Un(n),qi()&&(B("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),B("civil").textContent=xo(t,n,ht("lon"),B("zone").value),B("metrics").innerHTML=["Altura "+wn.alt.toFixed(1)+"\xB0","Se\xF1al "+Vp(s.signal),"Fuga "+Vp(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),B("notice").textContent=[Ce.missed?.length?"Con este arco faltan puntos a las "+Ce.missed.map(({k:a})=>(Rt.point?Rt.slots[a].date.slice(5)+" ":"")+Un(Rt.slots[a].t)).join(", ")+". Reduce el arco o el espesor, o ampl\xEDa la abertura y la separaci\xF3n":"",mn.kit&&mn.receiver&&mn.kit.center[1]+mn.kit.H+8+mn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",wn.alt<=0?"Sol bajo el horizonte":wn.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Ce.axial-Ce.slot<.35?"Tabiques menores de 0,35 mm":"",ms("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",nn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(B("strip").children).forEach((a,c)=>a.setAttribute("aria-pressed",String(Ur().times[c]===n&&(!Rt.point||c===r))));let o=B("strip").querySelector('[aria-pressed="true"]');if(o){let a=B("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}wb(e),Ad()}var Dl=()=>Ce.cells[(ht("row")-1)*Ce.cols+ht("col")-1];function Sb(n,e,t){let[i,r,s]=wn.local,o=Math.floor(e.id/Ce.cols),a=230/(Ce.separation+2*Ce.thickness),c=Ce.bend+Ce.separation,l=p=>300+a*(p-e.z),u=p=>285-a*(p-e.y),d=(p,f,w)=>{let M=(C,T)=>{n.beginPath();for(let E of[p,p+Ce.thickness]){let S=Array.from({length:121},(N,O)=>C+(T-C)*(E===p?O:120-O)/120);for(let N of S)n.lineTo(l(E*Math.sin(N)),u(E*Math.cos(N)-Ce.bend))}n.closePath(),n.fill()};n.fillStyle=w,M(-Ce.edge,Ce.edge),n.fillStyle="#efe5cd";for(let[C,T]of f)M(C,T)},h=Ce.rowsAt.flatMap((p,f)=>Ce.cells[f*Ce.cols+e.col].windows.length?[[p.lo,p.hi]]:[]);d(Ce.bend,h,"#223535"),d(c,Ce.rowsAt.flatMap((p,f)=>Ce.cells[f*Ce.cols+e.col].windows.map(w=>[w.lo,w.hi])),"#223535");let m=t.open?Ce.separation*1.35:t.end,g=s/Math.max(1e-4,r),v=t.open?-Ce.separation*.12:0;n.beginPath(),n.moveTo(l(e.z+g*v),u(e.y+v)),n.lineTo(l(e.z+g*m),u(e.y+m)),n.lineWidth=4,n.strokeStyle=t.open?"#168459":"#b65229",n.stroke(),B("probe").textContent=(wn.alt<=0?"Noche":t.open?"Paso libre":"Bloqueado")+" \xB7 Fila "+(o+1)+" a "+(e.phi*180/Math.PI).toFixed(1)+"\xB0 del centro del arco \xB7 "+Ce.separation+" mm entre l\xE1minas",B("block").textContent=nn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}function Ad(){if(!gn||!Dl())return;let n=B("cut").getContext("2d"),e=Dl(),t=Ce.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),It){let s=fr(Ce,e,wn.local);if(Ce.curved)return Sb(n,e,s);n.fillStyle="#223535";let o=560/Ce.pitch;for(let[a,c]of[[265,Ce.front],[60,Ce.back]]){n.fillRect(20,a,560,12),n.save(),n.fillStyle="#efe5cd";for(let l of c)e.x+Ce.length/2>=l.x&&e.x+Ce.length/2<=l.x+l.w&&Math.abs(l.y+l.h/2-Ce.height/2-e.z)<Ce.pitch/2&&n.fillRect(300+o*(l.y-Ce.height/2-e.z),a,l.h*o,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+o*s.end*wn.local[2]/Math.max(1e-4,wn.local[1]),277-217*s.end/Ce.separation),n.lineWidth=4,n.strokeStyle=s.open?"#168459":"#b65229",n.stroke(),B("probe").textContent=(wn.alt<=0?"Noche":s.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+Ce.separation+" mm",B("block").textContent=nn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";for(let{z:s,slope:o}of Ce.columns[e.col].cuts)n.beginPath(),n.moveTo(s-Ce.width/2,0),n.lineTo(s+Ce.width/2,0),n.lineTo(s+Ce.width/2+o*t,t),n.lineTo(s-Ce.width/2+o*t,t),n.fill();n.restore();let r=fr(Ce,e,wn.local);n.lineWidth=3/i,n.strokeStyle=r.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+r.end*wn.local[2]/Math.max(wn.local[1],1e-8),r.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),B("probe").textContent=wn.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",B("block").textContent=nn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}B("block").onclick=()=>{Dl()&&(nn=nn>=0?-1:Dl().id,Tn(!1))};B("date").onchange=()=>Tn(!1);Gp("aside").onchange=n=>{if(n.target.id==="shape"){Ld();let[e,t]=wd()?[["4","0.24"],["5","0.3"]]:[["5","0.3"],["4","0.24"]];Pt==="digital"&&+B("separation").value==+e[0]&&+B("width").value==+e[1]&&([B("separation").value,B("width").value]=t)}if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&Pt==="digital"){let e=(ht("count")-1)*Gi/2;B("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(B("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(B("city").value="Personalizada"),["row","col"].includes(n.target.id))return Ad();["count","center","interval","font"].includes(n.target.id)&&(nn=-1),Tn(["count","center","interval","program"].includes(n.target.id))}};B("align").onclick=()=>{B("tracking").value="auto",Tn(!1)};B("auto").onclick=async()=>{if(Hn(),B("lockW").value==="yes"){B("notice").textContent="Libera la ranura para optimizar.";return}let n=++sn,e=Kt(B("date").value),t=Math.min(6,Ce.pitch*.89,Ce.pitch-ht("webMin"),Ce.radius*Math.tan(Gi*Math.PI/720)*1.32),i=-1/0,r=Ce.width;B("auto").disabled=!0,B("audit").disabled=!0,B("fit").disabled=!0;let s=Math.max(1,Math.ceil((Ut[Ut.length-1]-Ut[0])*Ce.cells.length*Ut.length/18e4));for(let o=4;o<=13;o++){if(B("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(d=>setTimeout(d,0)),n!==sn)return;let a={...Ce,width:Math.max(.05,o*t/13)},c=0,l=new Set(Ur().times);for(let d=Ut[0];d<=Ut[Ut.length-1];d+=s)l.add(d);let u=Rt.point?Rt.slots:[...l].map(d=>({t:d,delta:e}));for(let{t:d,delta:h}of u){let m=ii(a,Yn(d,h),co(d,h),!0);c+=(Ut.includes(d)?3:1)*((Ms(m)?1:0)+m.signal*.1-m.leak*.25)}c>i&&(i=c,r=a.width)}B("width").value=r.toFixed(3),await Tn(!1),!(!gn||sn!==n+1)&&(B("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};B("minute").oninput=n=>{Hn(),ei(+n.target.value,!0),clearTimeout(Yo),Yo=setTimeout(()=>ei(Fn),160)};B("play").onclick=()=>{if(jn("explode",!1),clearTimeout(Yo),Il){Hn(),ei(Fn);return}Fn>=Ot.end&&ei(Ot.start,!0),B("play").textContent="\u2161 Pausa";let n=performance.now(),e=Fn>=Ot.end?Ot.start:Fn;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*ht("speed"),n=i,e>=Ot.end){Hn(),ei(Ot.end);return}Math.floor(e)!==Fn&&ei(Math.floor(e),!0),Il=setTimeout(t,32)}t()};B("scene").addEventListener("pointerdown",uo);document.addEventListener("visibilitychange",()=>{document.hidden&&(Hn(),uo())});function Fr(n){Ii=n;for(let e of["sceneView","shadow","sun","detail","flat"])jn(e,(e==="sceneView"?"scene":e)===Ii);n!=="scene"&&(uo(),jn("explode",!1),jn("rays",!1)),mn.state.home(),ei(Fn)}B("flat").onclick=()=>Fr("flat");B("follow").onclick=()=>{jn("follow",!ms("follow")),mn.state.auto=!0,ei(Fn)};B("sceneView").onclick=()=>Fr("scene");B("detail").onclick=()=>Fr("detail");B("shadow").onclick=()=>Fr("shadow");B("sun").onclick=()=>Fr("sun");for(let n of["rays","explode"])B(n).onclick=()=>{Hn();let e=ms(n);Ii!=="scene"&&Fr("scene"),jn(n,!e),jn(n==="rays"?"explode":"rays",!1),ei(Fn)};B("spin").onclick=()=>{if(Ll)return uo();Ii!=="scene"&&Fr("scene"),jn("spin",!0);function n(){mn.state.auto=!1,mn.state.yaw+=.009,mn.draw(),Ll=requestAnimationFrame(n)}n()};B("reset").onclick=()=>{uo(),jn("explode",!1),jn("rays",!1),Fr("scene")};for(let n of["minus","plus"])B(n).onclick=()=>{mn.state.cancelCamera(),mn.state.magnify=Math.max(.32,Math.min(8,mn.state.magnify*(n==="plus"?1.25:.8))),mn.draw()};B("audit").onclick=async()=>{if(Rt.point){let d=0,h=++sn;for(let[m,g]of Rt.slots.entries()){if(await new Promise(p=>setTimeout(p,0)),sn!==h)return;let v=Yn(g.t,g.delta);v.alt>0&&Ms(ii(Ce,v,m,!0))&&d++}B("report").textContent=d+" de "+Rt.slots.length+" fechas con lectura clara";return}let n=++sn,e=+B("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=Ms,r=Ur().times,s=[],o=0,a=0,c=0;B("audit").disabled=!0,B("auto").disabled=!0,B("fit").disabled=!0;let l=()=>new Promise(d=>setTimeout(d,0));for(let d=0;d<t;d++){if(d%8===0&&(B("report").textContent="D\xEDa "+(d+1)+" de "+t,await l(),n!==sn))return;let h=Kt(new Date(Date.UTC(e,0,d+1)).toISOString().slice(0,10));i(ii(Ce,Yn(Li,h),co(Li,h),!1))&&o++}let u=Kt(B("date").value);for(let d=r[0];d<=r[r.length-1];d++){if(d%5===0&&(B("report").textContent="Comprobando "+Un(d),await l(),n!==sn))return;let h=i(ii(Ce,Yn(d,u),co(d,u),!0));h||a++,r.includes(d)&&(h?c++:s.push(Un(d)))}B("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+c+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",B("audit").disabled=!1,B("auto").disabled=!1,B("fit").disabled=!1};function Dr(n,e,t="gnomon"){if(!gn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:Pt,planar:It,releases:Ui})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(It?"sunplanar-":"sun")+Pt+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}B("help").onclick=()=>{Hn(),location.href=new URL("guia.html?instrument="+Pt+(It?"&family=planar":""),Ul)};B("export").onclick=()=>B("files").showModal();B("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!gn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return B("save").click();if(e==="png")return mn.draw(),(Ii==="flat"?mn.surface:B("scene")).toBlob(r=>Dr(e,r));if(It&&["stl","step","svg"].includes(e)){let r=B("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return Dr(e,sa(Ce,r),s);let o=ra(Ce,r);return e==="step"&&o.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):Dr(e,(e==="step"?jr:Si)(o),s)}if(e==="step"&&yi.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<yi.points.length;r+=3)t.push(Array.from(yi.points.subarray(r,r+3)));for(let r=0;r<yi.indices.length;r+=3)i.push(Array.from(yi.indices.subarray(r,r+3)));if(e==="openscad")return Dr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");Dr(e,(e==="step"?jr:Si)({vertices:t,faces:i}))};var Eb=Di.project({panel:B("project"),here:()=>({family:It?"planar":"digital",mode:Pt}),save:()=>({mode:Pt,planar:It,version:3,releases:Ui,values:vs(),blocked:nn}),restore:()=>B("defaults").click(),async open(n){let e=vs(),t=nn;try{if(n.mode!==Pt||n.version!==2&&!!n.planar!==It||![2,3].includes(n.version))throw Error("Proyecto incompatible");if(Wi(Cd),n.version===2&&(It?(n.values.gap&&(n.values.separation=n.values.gap),n.values.slit&&(n.values.width=n.values.slit),n.values.thickness&&(n.values.foil=n.values.thickness)):delete n.values.width),n.values.designDelta||(B("designDelta").value=0),Wi(qp(n.values)),nn=Number.isInteger(n.blocked)?n.blocked:-1,Zo(),await Tn(),!gn)throw Error("Geometr\xEDa no v\xE1lida")}catch(i){throw Wi(e),nn=t,Zo(),await Tn(),i}}});B("defaults").onclick=()=>{Hn(),Nr.pause(),ci.profile(Pt,It);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(e=>B(e)).map(e=>[e,B(e).value]));Wi(Cd),Wi(n),ms("pan")&&B("pan").click(),nn=-1,Zo(),Tn(),B("reset").click()};B("tone").addEventListener("click",()=>{gn&&Nl()});var Ab={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},$p=(n,e)=>Rt.point?co(n,e):n<Ut[0]||n>Ut[Ut.length-1]+(qi()?360:0)?-1:co(n,e);function Nl(){let n=B("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=c=>i*(c-Ot.start)/Math.max(1,Ot.end-Ot.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(Ut[0]),0,s(Ut[Ut.length-1]+(qi()?360:0))-s(Ut[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[c,l,u,d,h]of Rd)t.fillStyle=a[d],t.fillRect(s(c),109,Math.ceil(s(c+h)-s(c)),10),t.fillStyle="#81d6bc",t.fillRect(s(c),104-l*96,Math.ceil(s(c+h)-s(c)),l*96),t.fillStyle="#ff857c",u&&t.fillRect(s(c),104-u*96,Math.ceil(s(c+h)-s(c)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let c=0;c<1440;c+=120)s(c)>29&&s(c)<i-29&&t.fillText(Un(c),s(c),145);Number.isFinite(Fn)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(Fn)),0,3,118))}async function Tb(n){let e=Kt(B("date").value),t=Math.max(1,Math.ceil((Ot.end-Ot.start)/350));B("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...Ur().times.filter(a=>a>=Ot.start&&a<=Ot.end),Ot.end])];for(let a=Ot.start;a<Ot.end;a+=t)i.push(a);let r=[...new Set(i)].sort((a,c)=>a-c),s=0,o=performance.now();for(let[a,c]of r.entries()){if(n!==Xo)return;let l=Yn(c,e),u=$p(c,e),d=ii(Ce,l,u,!1),h=hr(l,d,u>=0);Rd.push([c,d.signal,d.leak,h,(r[a+1]??c+1)-c]),h==="clear"&&s++,performance.now()-o>14&&(Nl(),await new Promise(m=>setTimeout(m,10)),o=performance.now())}n===Xo&&(Nl(),B("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}B("curve").onclick=n=>{if(!gn)return;Hn();let e=n.target.getBoundingClientRect();ei(Ot.start+(Ot.end-Ot.start)*(n.clientX-e.left)/e.width)};B("six").hidden=Pt!=="digital";B("six").onclick=()=>{B("program").value="custom",B("center").value="13:00",B("count").value=1+360/parseInt(B("interval").value),nn=-1,B("lockW").value!=="yes"&&(B("width").value=(.66*ht("diam")/30).toFixed(3)),B("designDelta").value=Kt(B("date").value).toFixed(2),B("align").click()};B("fit").onclick=async()=>{if(!gn)return;if(Rt.point||ps().type!=="clock"||Object.keys(ps().art).length||B("lockW").value==="yes"){B("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(qi()||B("resolution").value!=="native"||ht("webMin")){B("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Hn();let n=++sn,e=Kt(B("date").value),t=(Ut[Ut.length-1]-Ut[0])/2,i=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];B("fit").disabled=!0,B("auto").disabled=B("audit").disabled=!0;try{for(let o of i){let a=Array.from({length:1+2*t/o},(l,u)=>Li-t+u*o),c=Td(a);if(!(c.flat(2).reduce((l,u)=>l+u,0)>8500))for(let l of[...new Set(B("lockD").value==="yes"?[ht("diam")]:[18,24,30,40,ht("diam")])]){let u=Zl(c,l/2,.5,o,!1,nn);Kl(u,ht("designDelta"),o);let d=ht("ratio")/100;if(u.slot*=d,u.axial*=d,!(u.axial-u.slot<.35)){for(let h of B("lockW").value==="yes"?[ht("width")]:[.32,.48,.66,.72,1.05]){if(h>=u.pitch*.9)continue;u.width=h;let m=0,g=0,v=Math.ceil(a.length/13),p=0;for(let f=0;f<a.length;f+=v){let w=ii(u,Yn(a[f],e),f,!1),M=Ms(w);if(M&&g++,m+=Number(M)+w.signal*.3-w.leak*.45,p++,f+1<a.length){let C=ii(u,Yn(a[f]+o*.35,e),f,!1);m+=.2*C.signal-.15*C.leak}}m=m/p-.003*l-.003*o,s.push({score:m,diameter:l,width:h,interval:o,count:a.length,clear:g,n:p,base:{...u},seq:a})}if(B("notice").textContent="Comparando \xD8 "+l+" mm \xB7 "+o+" min\u2026",await new Promise(h=>setTimeout(h,0)),n!==sn)return}}}for(let o of s.sort((a,c)=>c.score-a.score).slice(0,4)){let a=0;for(let[l,u]of o.seq.entries()){let d=ii(o.base,Yn(u,e),l,!0);if(Ms(d)&&a++,l%3===0&&(B("notice").textContent="Validando finalistas \xB7 "+Un(u),await new Promise(h=>setTimeout(h,0)),n!==sn))return}let c=o.score+2*a/o.count;(!r||c>r.score)&&(r={...o,score:c,clear:a,n:o.count})}if(!r){B("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}B("diam").value=r.diameter,B("width").value=r.width,B("count").value=r.count,B("interval").value=r.interval+" min",Pd({...ps(),n:r.count,step:r.interval,preset:"custom"}),Nr.recover(ps()),await Tn(!1),B("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{gn&&(B("fit").disabled=B("audit").disabled=B("auto").disabled=!1)}};Dp({refresh:()=>Tn(!1),save:Dr,viewer:mn,get:()=>({m:Ce,times:Ut,position:n=>Yn(n,Kt(B("date").value)),token:sn}),stop:Hn});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=B(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=sn;ci.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===sn&&await t(i)}finally{r===sn&&ci.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=B(n).onclick;e&&(B(n).onclick=async t=>{ci.busy(B(n).title||B(n).textContent);try{await e(t)}finally{gs||ci.idle()}})}B("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');B("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');B("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');function Ld(){B("arcLabel").hidden=!wd(),B("sheetLabel").previousElementSibling.textContent=It?wd()?"L\xE1minas curvas. El SVG es el corte en plano. STL y STEP salen curvados":"L\xE1minas independientes":"Gnomon"}function Zp(){ci.profile(Pt,It),B("sheetLabel").hidden=B("laser").hidden=!It,B("files").querySelector("h2").textContent=It?"Exportar SunPlanar":"Exportar gnomon",Ld(),B("formats").nextElementSibling.hidden=It,B("transfer").textContent="Copiar a "+(It?"SunDigital":"SunPlanar"),B("generate").textContent=It?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",B("width").closest("label").firstChild.textContent=It?"Abertura \xB7 mm":"Ranura \xB7 mm",B("six").hidden=It||Pt!=="digital"}var qo,xi;B("transfer").onclick=()=>{try{let n=It?"digital":"planar",e=(It?"":"planar.")+Pt,t=Nr.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;qo={dest:n,mode:Pt,draft:t},location.hash=Di.hash(n,Pt)}catch(n){B("pending").textContent=n.message}};function Jp(){let n=Di.route();++sn,++Xo,Hn(),uo(),Nr.pause(),clearTimeout(Yo),Id(),ci.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(xi)return;xi=document.createElement("iframe"),xi.title="SunRing",xi.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",xi.src="/sunring-design/?v="+encodeURIComponent(Ui.ring),document.body.append(xi);return}if(xi){xi.remove(),xi=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(Pt=n.mode,It=n.family==="planar",nn=-1,Al=null,Sd="",yi=null,Ce=null,gn=!1,Xp(),nn=jp(),Zp(),Nr.profile(Wp()),Zo(!0),qo?.dest===n.family&&qo.mode===Pt)try{Nr.loadDraft(qo.draft),B("sequence").open=!0,B("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){B("pending").textContent=e.message}qo=null,B("reset").click(),$o("Preparando "+Di.label(n.family)+"\u2026"),Tn()}addEventListener("message",n=>{if(n.origin!==location.origin||!xi||n.source!==xi.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=Di.hash(e,Di.last(e)))});addEventListener("hashchange",Jp);Zp();Cl.family==="ring"&&(history.replaceState(null,"","#ring"),Jp());$o("Preparando geometr\xEDa\u2026");Np({locateFile:()=>new URL("geometry.wasm",Ul).href}).then(n=>{jo=n,jo.setup(),xi||Promise.resolve(Tn()).then(()=>Eb.resume())}).catch(n=>{$o("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
